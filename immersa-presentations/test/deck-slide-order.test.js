const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const {
  readDeckSlideOrder, readEnglishSlideOrder, saveDeckSlideOrder,
  acquireDeckReplacementLock, createDeckSlideOrderGate
} = require("../deck-slide-order");
const { augmentManifest } = require("../public/shared/video-deck-config-bridge");

async function fixture(t, slides, options = {}) {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "immersa-slide-order-"));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  await fs.writeFile(path.join(directory, "manifest.json"), JSON.stringify({ ...options, slides }));
  return directory;
}

function save(directory, expectedRevision, ids, beforePublish = async () => {}) {
  return saveDeckSlideOrder(directory, { expectedRevision, ids, beforePublish });
}

test("a video and its missing-ID slide stay together when reordering 105 slides", async t => {
  const slides = Array.from({ length: 105 }, (_, index) => ({
    src: "slides/image-" + index + ".jpg",
    thumb: "thumbs/image-" + index + ".jpg"
  }));
  slides[0].id = "intro";
  const directory = await fixture(t, slides);
  const before = await readDeckSlideOrder(directory);
  const config = { videos: [{
    id: "video-1", slide_id: "slide-002", source: {
      type: "youtube", video_id: "dQw4w9WgXcQ", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    }
  }] };
  const settings = JSON.stringify(config);
  await fs.writeFile(path.join(directory, "interactions.json"), settings);
  const ids = [...before.originalIds];
  ids.push(...ids.splice(1, 1));

  await save(directory, before.revision, ids);
  const after = await readDeckSlideOrder(directory);
  assert.deepEqual(after.originalIds, before.originalIds);
  assert.deepEqual(after.manifest.slides.map(item => item.id), ids);
  const presentation = augmentManifest(after.manifest, config);
  assert.equal(presentation.slides[1].type, undefined);
  assert.equal(presentation.slides.at(-1).type, "video");
  assert.equal(presentation.slides.at(-1).poster, "slides/image-1.jpg");
  assert.equal(await fs.readFile(path.join(directory, "interactions.json"), "utf8"), settings);
});

test("legacy visibility, prompter, and video config resolve against the saved slide IDs", async t => {
  const { createDeckInteractionHandlers } = require("../deck-interactions-api");
  const root = await fixture(t, []);
  const deckId = "stage-test";
  const directory = path.join(root, deckId);
  await fs.mkdir(directory);
  await fs.writeFile(path.join(directory, "manifest.json"), JSON.stringify({ slides: [{ src: "a.jpg" }, { src: "b.jpg" }] }));
  const config = {
    hidden_slide_indexes: [1],
    prompter: { "slide-002": "Second slide" },
    videos: [{ id: "v1", slide_id: "slide-002" }]
  };
  await fs.writeFile(path.join(directory, "interactions.json"), JSON.stringify(config));
  const before = await readDeckSlideOrder(directory);
  await save(directory, before.revision, ["slide-002", "slide-001"]);

  const handlers = createDeckInteractionHandlers({ dataDecksDir: root, staticDecksDir: root });
  const after = await handlers.readDeckConfig(deckId);
  assert.deepEqual(after.slides.map(item => item.id), ["slide-002", "slide-001"]);
  assert.deepEqual(after.hidden_slide_ids, ["slide-002"]);
  assert.deepEqual(after.hidden_slide_indexes, [0]);
  assert.deepEqual(after.prompter, config.prompter);
  assert.deepEqual(after.videos, config.videos);
});

test("a stale request and a failed publish preserve the current ordered deck", async t => {
  const directory = await fixture(t, [{ id: "a" }, { id: "b" }]);
  const baseline = await readDeckSlideOrder(directory);
  const first = await save(directory, baseline.revision, ["b", "a"]);

  await assert.rejects(save(directory, baseline.revision, ["a", "b"]), { code: "SLIDE_ORDER_CHANGED" });
  await assert.rejects(save(directory, first.revision, ["a", "b"], () => { throw new Error("publication failed"); }), /publication failed/);
  assert.deepEqual((await readDeckSlideOrder(directory)).manifest.slides, [{ id: "b" }, { id: "a" }]);
  assert.deepEqual((await fs.readdir(directory)).sort(), [".slide-order.json", "manifest.json"]);
});

test("invalid and ambiguous slide IDs cannot be published", async t => {
  const directory = await fixture(t, [{ id: "a" }, { id: "b" }]);
  const baseline = await readDeckSlideOrder(directory);
  await assert.rejects(save(directory, baseline.revision, ["b", "b"]), { code: "INVALID_SLIDE_ORDER" });
  const ambiguous = await fixture(t, [{ id: "slide-002" }, { src: "two.jpg" }]);
  const ambiguousState = await readDeckSlideOrder(ambiguous);
  await assert.rejects(save(ambiguous, ambiguousState.revision, ["slide-002"]), { code: "DUPLICATE_SLIDE_IDS" });
});

test("English slides follow the same revision and stable IDs", async t => {
  const directory = await fixture(t, [{ id: "a" }, { id: "b" }], { locales: { en: { active: true } } });
  const english = path.join(directory, "locales", "en");
  await fs.mkdir(english, { recursive: true });
  await fs.writeFile(path.join(english, "manifest.json"), JSON.stringify({
    slides: [{ id: "a", src: "first.jpg" }, { id: "b", src: "second.jpg" }]
  }));
  const before = await readDeckSlideOrder(directory);
  await save(directory, before.revision, ["b", "a"]);
  const after = await readDeckSlideOrder(directory);
  const aligned = await readEnglishSlideOrder(directory, after);
  assert.equal(aligned.slideRevision, after.revision);
  assert.deepEqual(aligned.slides.map(item => item.src), ["second.jpg", "first.jpg"]);
});

test("an organizer publish waits out new joins and sees existing joins", async () => {
  const gate = createDeckSlideOrderGate();
  const endJoin = await gate.beginJoin("deck");
  await gate.publish("deck", joining => assert.equal(joining(), true));
  endJoin();

  let completeSave;
  const saving = gate.publish("deck", async joining => {
    await new Promise(resolve => { completeSave = resolve; });
    assert.equal(joining(), false);
  });
  let joined = false;
  const join = gate.beginJoin("deck").then(end => { joined = true; end(); });
  await assert.rejects(gate.publish("deck", () => {}), { code: "REPLACEMENT_IN_PROGRESS" });
  assert.equal(joined, false);
  completeSave();
  await Promise.all([saving, join]);
  assert.equal(joined, true);
});

test("a competing deck replacement cannot release a lock it did not acquire", async t => {
  const directory = await fixture(t, []);
  const release = await acquireDeckReplacementLock(directory, "deck");
  await assert.rejects(acquireDeckReplacementLock(directory, "deck"), { code: "REPLACEMENT_IN_PROGRESS" });
  await assert.rejects(acquireDeckReplacementLock(directory, "deck"), { code: "REPLACEMENT_IN_PROGRESS" });
  await release();
  const next = await acquireDeckReplacementLock(directory, "deck");
  await next();
});
