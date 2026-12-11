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

test("visible, hidden and disconnected audiences produce distinct values", () => {
  const { pulse, advance } = room(2);
  assert.equal(pulse.sample(), 15);
  pulse.setPresence("p1", false);
  advance(60000);
  assert.equal(pulse.sample(), 7.8);
  pulse.setPresence("p0", null);
  advance(120000);
  assert.equal(pulse.sample(), 0);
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

test("PULSE defines a separate capability and reserves it from paid plans", () => {
  for (const plan of ["FREE", "SPEAKER", "SPEAKER_PRO"]) {
    assert.equal(featureAccessForPlan(plan).capabilities[PULSE], false);
  }
});
