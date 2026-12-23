const test = require("node:test");
const assert = require("node:assert/strict");
const { PULSE, PulseRuntime, PulseRepository, summarizePulse } = require("../pulse-runtime");
const { featureAccessForPlan } = require("../auth/plan-features");

const slides = [
  { id: "a", number: 1, thumbnail: "/decks/demo/a.jpg" },
  { id: "b", number: 2, thumbnail: "/decks/demo/b.jpg" }
];

function room(size = 0) {
  let now = 100000;
  const values = [];
  const pulse = new PulseRuntime({ emit: value => values.push(value), now: () => now });
  pulse.setSlide(slides[0]);
  for (let i = 0; i < size; i += 1) pulse.setPresence("p" + i, true);
  return { pulse, values, advance(ms) { now += ms; } };
}

function record(pulse, id, kind, count = 1) {
  for (let i = 0; i < count; i += 1) pulse.record(kind, pulse.capture(id));
}

test("a connected attendee contributes the same minimum in the foreground and background", () => {
  const { pulse, advance } = room(2);
  assert.equal(pulse.sample(), 15);
  pulse.setPresence("p1", false);
  advance(60000);
  assert.equal(pulse.sample(), 15);
  pulse.setPresence("p0", null);
  advance(120000);
  assert.equal(pulse.sample(), 15);
  pulse.setPresence("p1", null);
  assert.equal(pulse.sample(), null);
});

test("proportional audiences can hit 100 with reactions alone and a single attendee cannot dominate", () => {
  for (const size of [25, 5000]) {
    const { pulse, advance } = room(size);
    record(pulse, "p0", "reaction", 80);
    assert.ok(pulse.sample() < 18);
    for (let i = 0; i < size * 0.6; i += 1) record(pulse, "p" + i, "reaction", 5);
    advance(5000);
    assert.equal(pulse.sample(), 100);
    pulse.setSlide(slides[1]);
    assert.equal(pulse.sample(), 100);
    advance(31000);
    assert.ok(pulse.sample() > 15 && pulse.sample() < 100);
    advance(180000);
    assert.equal(pulse.sample(), 15);
  }
});

test("playback holds the score, adds fresh reactions and cools gradually after stopping", () => {
  const { pulse, advance } = room(1);
  record(pulse, "p0", "reaction", 2);
  const warm = pulse.sample();
  advance(1000);
  pulse.setPlayback(true);
  advance(90000);
  assert.equal(pulse.sample(), warm);

  // A fresh reaction should also increase a held score above its regular target.
  record(pulse, "p0", "reaction");
  advance(5000);
  const boosted = pulse.sample();
  assert.ok(boosted > warm && boosted < 100);

  advance(120000);
  assert.equal(pulse.sample(), boosted);
  pulse.setPlayback(false);
  assert.equal(pulse.sample(), boosted);
  advance(5000);
  assert.ok(pulse.sample() < boosted && pulse.score > 15);
  advance(180000);
  assert.equal(pulse.sample(), 15);
});

test("direct participation raises the score on the next sample and releases it gradually", () => {
  let now = 100000;
  let floor = 0;
  let observed = null;
  const pulse = new PulseRuntime({ emit: value => { observed = value; }, now: () => now, activityFloor: () => floor });
  for (const id of ["a", "b", "c", "d", "e"]) pulse.setPresence(id, true);
  pulse.start("session", slides[0]);
  assert.equal(observed, 15);
  floor = 80;
  now += 5000;
  assert.equal(pulse.sample(), 80);
  floor = 100;
  now += 5000;
  assert.equal(pulse.sample(), 100);
  assert.equal(pulse.collector.chunk.samples.at(-1).value, 100);
  floor = 0;
  now += 5000;
  assert.ok(pulse.sample() > 15 && observed < 100);
  now += 180000;
  assert.equal(pulse.sample(), 15);
});

test("an empty room goes neutral during playback and new attendees start at the floor", () => {
  const { pulse, values, advance } = room(1);
  pulse.setPlayback(true);
  advance(1000);
  record(pulse, "p0", "reaction", 3);
  assert.equal(pulse.sample(), 100);
  pulse.setPresence("p0", null);
  assert.equal(values.at(-1), null);
  pulse.setPresence("new-attendee", false);
  assert.equal(values.at(-1), 15);
});

test("the tutorial holds warmth and adds a small independent signal through batched reports", () => {
  const { pulse, advance } = room(2);
  pulse.start("session", slides[0]);
  record(pulse, "p0", "reaction", 2);
  const warm = pulse.sample();
  for (let i = 0; i < 14; i += 1) {
    pulse.setTutorial("p0", true);
    advance(5000);
    assert.equal(pulse.sample(), warm);
  }
  pulse.local("p0", [{ kind: "tutorial", age: 0 }]);
  assert.equal(pulse.sample(), warm);
  pulse.local("p0", [{ kind: "tutorial", age: 0 }], pulse.now(), true);
  pulse.local("p0", [{ kind: "tutorial", age: 0 }], pulse.now(), true);
  assert.equal(pulse.sample(), warm + 1);
  assert.deepEqual(pulse.period(pulse.exposure).counts, { reaction: 2, tutorial: 1 });

  pulse.setTutorial("p1", true);
  pulse.setTutorial("p0", false);
  advance(5000);
  assert.equal(pulse.sample(), warm + 1);
  advance(15000);
  assert.ok(pulse.sample() < warm + 1);
  assert.ok(pulse.score > 15);
  advance(180000);
  assert.equal(pulse.sample(), 15);
});

test("historical averages exclude periods with no audience while tracking foreground presence", async () => {
  const { pulse, advance } = room();
  const chunks = [];
  const repository = new PulseRepository({
    async execute(_sql, args) { chunks.push(JSON.parse(args[3])); }
  });
  pulse.start("session", slides[0]);
  advance(10000);
  pulse.setPresence("viewer", false);
  advance(2000);
  pulse.setPresence("viewer", null);
  advance(10000);
  await repository.flush(pulse.finish(), { final: true });
  const data = summarizePulse(chunks);
  assert.equal(data.duration, 22000);
  assert.equal(data.average, 15);
  assert.equal(data.slides[0].average, 15);
  assert.equal(data.active, 0);
});

test("records delayed exploration and asynchronous responses on the exposed slide across transitions", async () => {
  const { pulse, advance } = room(2);
  const chunks = [];
  const repository = new PulseRepository({
    async execute(_sql, args) { chunks.push(JSON.parse(args[3])); }
  });
  pulse.start("session", slides[0]);
  advance(1000);
  const answering = pulse.capture("p0");
  const clickingAt = answering.at;
  advance(1000);
  pulse.setSlide(slides[1]);
  record(pulse, "p0", "reaction", 4);
  pulse.local("p0", [{ kind: "download", age: 1000, at: clickingAt }]);
  pulse.local("p0", [{ kind: "download", age: 1000, at: clickingAt }]);
  pulse.record("question", answering);
  pulse.marker("poll");
  advance(3000);
  pulse.sample();
  pulse.setSlide(slides[0]);
  await repository.flush(pulse.collector);
  pulse.setPresence("p0", null);
  pulse.setPresence("p0", true);
  record(pulse, "p0", "poll");
  advance(2000);
  await repository.flush(pulse.finish(), { final: true });
  const data = summarizePulse(chunks);
  assert.deepEqual(data.periods.map(row => row.slide), [1, 2, 1]);
  assert.deepEqual(data.periods.map(row => row.reactions), [0, 4, 0]);
  assert.equal(data.periods[0].average, 15);
  assert.equal(data.periods[0].peak, 15);
  assert.ok(data.periods[1].peak > data.periods[1].average);
  assert.ok(data.periods[2].average > data.periods[0].average);
  assert.deepEqual(data.slides.map(row => row.duration), [4000, 3000]);
  assert.deepEqual(data.slides.map(row => row.counts), [{ download: 1, question: 1, poll: 1 }, { reaction: 4 }]);
  assert.equal(data.audience, 2);
  assert.equal(data.participants, 1);
  assert.equal(data.participation, 50);
  assert.equal(data.slides[0].participation, 50);
  assert.equal(data.slides[0].active, 100);
  assert.equal(data.duration, 7000);
  assert.equal(data.markers[0].kind, "poll");
});

test("a failed checkpoint retries the same key and preserves later samples", async () => {
  const { pulse, advance } = room(1);
  const sequences = [];
  let fail = true;
  const repository = new PulseRepository({
    async execute(_sql, args) {
      sequences.push(args[2]);
      if (fail) throw new Error("database unavailable");
    }
  });
  pulse.start("session", slides[0]);
  await assert.rejects(repository.flush(pulse.collector), /unavailable/);
  fail = false;
  advance(4000);
  pulse.sample();
  await repository.flush(pulse.finish(), { final: true });
  assert.deepEqual(sequences, [0, 0, 1]);
});

test("records media changes on the session timeline without duplicating continuing playback", () => {
  const { pulse, advance } = room(1);
  const video = { kind: "video", label: "Presentación del producto" };
  const guest = { kind: "live-guest" };
  pulse.setMedia(video, null);
  pulse.start("session", slides[0]);
  advance(1000);
  pulse.setMedia(video, null);
  pulse.marker("trivia", undefined, { label: "Preguntas del producto" });
  advance(1000);
  pulse.setSlide(slides[1]);
  pulse.setMedia(null, guest);
  advance(1000);
  pulse.setMedia(null, null);
  assert.deepEqual(pulse.collector.chunk.markers, [
    { kind: "video", at: 100000, label: video.label, phase: "start" },
    { kind: "trivia", at: 101000, label: "Preguntas del producto" },
    { kind: "video", at: 102000, label: video.label, phase: "end" },
    { kind: "live-guest", at: 102000, phase: "start" },
    { kind: "live-guest", at: 103000, phase: "end" }
  ]);
});

test("PULSE defines a separate capability and reserves it from paid plans", () => {
  for (const plan of ["FREE", "SPEAKER", "SPEAKER_PRO"]) {
    assert.equal(featureAccessForPlan(plan).capabilities[PULSE], false);
  }
});
