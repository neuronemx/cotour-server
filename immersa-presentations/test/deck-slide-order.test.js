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

test("a mixed image revision preserves replacements, detaches deleted videos, and publishes both image sizes", async t => {
  const sharp = require("sharp");
  const { createDeckInteractionHandlers } = require("../deck-interactions-api");
  const root = await fixture(t, []);
  const deckId = "mixed";
  const directory = path.join(root, deckId);
  const staging = path.join(root, "staged");
  await fs.mkdir(directory);
  await fs.mkdir(staging);
  const original = { slides: [{ id: "cover", src: "slides/old-cover.jpg" }, { id: "remove", src: "slides/old-second.jpg" }] };
  const links = [{ id: "keep", slide_id: "cover" }, { id: "detach", slide_id: "remove" }];
  await fs.writeFile(path.join(directory, "manifest.json"), JSON.stringify(original));
  await fs.writeFile(path.join(directory, "interactions.json"), JSON.stringify({ videos: links, audiovisual: [] }));
  await fs.writeFile(path.join(directory, "library-video.mp4"), "media must remain");
  const addedId = "slide-aaaaaaaa-bbbb-4ccc-addd-eeeeeeeeeeee";
  const png = path.join(staging, "cover.png");
  const jpeg = path.join(staging, "added.jpg");
  await sharp({ create: { width: 480, height: 720, channels: 4, background: "#8822ff80" } }).png().toFile(png);
  await sharp({ create: { width: 524, height: 438, channels: 3, background: "#21449a" } }).jpeg().toFile(jpeg);
  const { revision } = await readDeckSlideOrder(directory);
  const draft = {
    expectedRevision: revision,
    ids: [addedId, "cover"],
    editImages: true,
    files: [
      { fieldname: "cover", path: png, originalname: "cover.png" },
      { fieldname: addedId, path: jpeg, originalname: "added.jpg" }
    ],
    stageDir: staging,
    beforePublish: async () => {}
  };
  await assert.rejects(saveDeckSlideOrder(directory, draft), { code: "SLIDE_VIDEO_DELETE_CONFIRMATION" });
  const saved = await saveDeckSlideOrder(directory, { ...draft, confirmedVideoDeletes: ["remove"] });
  const reopened = await readDeckSlideOrder(directory);
  assert.equal(reopened.revision, saved.revision);
  const [added, cover] = reopened.manifest.slides;
  assert.equal(added.id, addedId);
  assert.equal(cover.id, "cover");
  assert.equal(cover.orientation, "portrait");
  assert.equal((await sharp(path.join(directory, cover.src)).metadata()).hasAlpha, true);
  assert.equal((await sharp(path.join(directory, cover.thumb)).metadata()).height, 320);
  assert.notEqual(cover.src, original.slides[0].src);
  assert.deepEqual(reopened.retiredIds, ["remove"]);
  const handlers = createDeckInteractionHandlers({ dataDecksDir: root, staticDecksDir: root });
  assert.deepEqual((await handlers.readDeckConfig(deckId)).videos, links.slice(0, 1));
  assert.equal(await fs.readFile(path.join(directory, "library-video.mp4"), "utf8"), "media must remain");
});

test("a failed image publication rolls back metered storage and keeps the previous assets and revision", async t => {
  const sharp = require("sharp");
  const directory = await fixture(t, [{ id: "a", src: "original.jpg" }]);
  const staging = await fixture(t, []);
  const file = path.join(staging, "image.webp");
  await sharp({ create: { width: 420, height: 100, channels: 3, background: "purple" } }).webp().toFile(file);
  const before = await readDeckSlideOrder(directory);
  let metered = 500;
  await assert.rejects(saveDeckSlideOrder(directory, {
    expectedRevision: before.revision, ids: ["a"], editImages: true, stageDir: staging,
    files: [{ fieldname: "a", path: file, originalname: "image.webp" }],
    measureStorage: async () => metered,
    accountForStorage: async size => { assert.ok(size > 500); metered = size; },
    rollbackStorage: async size => { metered = size; },
    beforePublish: async () => { throw new Error("publication interrupted"); }
  }), /publication interrupted/);
  assert.equal(metered, 500);
  assert.equal((await readDeckSlideOrder(directory)).revision, before.revision);
  assert.deepEqual(await fs.readdir(path.join(directory, "slides")), []);
  assert.deepEqual(await fs.readdir(path.join(directory, "thumbs")), []);
});

test("unpaired new slides pause English and deleting them recovers the paired variant", async t => {
  const sharp = require("sharp");
  const directory = await fixture(t, [{ id: "a" }, { id: "b" }], { locales: { en: { active: true, slides: 2 } } });
  const english = path.join(directory, "locales", "en");
  await fs.mkdir(english, { recursive: true });
  await fs.writeFile(path.join(english, "manifest.json"), JSON.stringify({ slides: [{ id: "a" }, { id: "b" }] }));
  const staging = await fixture(t, []);
  const file = path.join(staging, "image.webp");
  await sharp({ create: { width: 860, height: 720, channels: 3, background: "purple" } }).webp().toFile(file);
  const before = await readDeckSlideOrder(directory);
  const addedId = "slide-aaaaaaaa-bbbb-4ccc-addd-eeeeeeeeeeee";
  await saveDeckSlideOrder(directory, {
    expectedRevision: before.revision, ids: ["b", addedId], editImages: true, stageDir: staging,
    files: [{ fieldname: addedId, path: file, originalname: "image.webp" }],
    beforePublish: async () => {}
  });
  const edited = await readDeckSlideOrder(directory);
  assert.equal(edited.manifest.locales.en.active, false);
  assert.equal(edited.manifest.locales.en.requiresCorrection, true);
  await saveDeckSlideOrder(directory, {
    expectedRevision: edited.revision, ids: ["b"], editImages: true, beforePublish: async () => {}
  });
  const after = await readDeckSlideOrder(directory);
  assert.equal(after.manifest.locales.en.active, true);
  assert.equal(after.manifest.locales.en.slides, 1);
  assert.deepEqual((await readEnglishSlideOrder(directory, after)).slides.map(slide => slide.id), ["b"]);
  assert.deepEqual(await fs.readdir(path.join(directory, "slides")), []);
});

test("a bilingual save keeps English active and follows shared images through replacement and reorder", async t => {
  const sharp = require("sharp");
  const directory = await fixture(t, [{ id: "a", src: "slides/es.jpg" }], { locales: { en: { active: true, slides: 1 } } });
  const english = path.join(directory, "locales", "en");
  await fs.mkdir(english, { recursive: true });
  await fs.writeFile(path.join(english, "manifest.json"), JSON.stringify({ slides: [{ id: "a", src: "slides/en.jpg" }] }));
  const staging = await fixture(t, []);
  const file = path.join(staging, "image.webp");
  await sharp({ create: { width: 322, height: 242, channels: 3, background: "purple" } }).webp().toFile(file);
  const before = await readDeckSlideOrder(directory);
  const translated = "slide-aaaaaaaa-bbbb-4ccc-addd-eeeeeeeeeeee";
  const shared = "slide-bbbbbbbb-bbbb-4ccc-addd-eeeeeeeeeeee";
  const upload = id => ({ fieldname: id, path: file, originalname: "image.webp" });

  const saved = await saveDeckSlideOrder(directory, {
    expectedRevision: before.revision, expectedEnglishRevision: before.englishRevision,
    ids: ["a", translated, shared], editImages: true, stageDir: staging,
    files: [upload(translated), upload(shared), upload("en:" + translated)],
    englishChanges: [{ id: translated, mode: "translated" }, { id: shared, mode: "shared" }],
    beforePublish: async () => {}
  });
  assert.equal(saved.manifest.locales.en.active, true);
  assert.equal(saved.englishManifest.slides[0].src, "slides/en.jpg");
  const originalTranslation = saved.englishSlides.get(translated).slide.src;
  const originalShared = saved.englishSlides.get(shared).slide.src;
  assert.match(originalTranslation, /^organizer\/slides\//);
  assert.match(originalShared, /^shared\/slides\//);
  assert.ok(await fs.stat(path.join(english, originalTranslation)));
  assert.equal(saved.englishRevision, (await readDeckSlideOrder(directory)).englishRevision);

  const order = await saveDeckSlideOrder(directory, {
    expectedRevision: saved.revision, ids: [shared, translated, "a"], editImages: true, stageDir: staging,
    files: [upload(shared), upload(translated)], beforePublish: async () => {}
  });
  assert.deepEqual(order.englishManifest.slides.map(slide => slide.id), [shared, translated, "a"]);
  assert.notEqual(order.englishSlides.get(shared).slide.src, originalShared);
  assert.equal(order.englishSlides.get(shared).slide.src, "shared/" + order.manifest.slides[0].src);
  assert.equal(order.englishSlides.get(translated).slide.src, originalTranslation);

  const removed = await saveDeckSlideOrder(directory, {
    expectedRevision: order.revision, ids: [shared, "a"], editImages: true, beforePublish: async () => {}
  });
  assert.equal(removed.manifest.locales.en.active, true);
  assert.equal(removed.englishSlides.has(translated), false);
  await assert.rejects(fs.stat(path.join(english, originalTranslation)), { code: "ENOENT" });
});

test("English repairs reject a stale language revision and clear on a full English upload", async t => {
  const { clearEnglishSlideEdits } = require("../deck-slide-order");
  const directory = await fixture(t, [{ id: "a", src: "slides/es.jpg" }], { locales: { en: { active: true, slides: 1 } } });
  const english = path.join(directory, "locales", "en");
  await fs.mkdir(english, { recursive: true });
  await fs.writeFile(path.join(english, "manifest.json"), JSON.stringify({ slides: [{ id: "older", src: "slides/en.jpg" }] }));
  const before = await readDeckSlideOrder(directory);
  assert.equal(before.manifest.locales.en.requiresCorrection, true);
  const edit = { expectedRevision: before.revision, ids: ["a"], englishChanges: [{ id: "a", mode: "shared" }], beforePublish: async () => {} };
  await assert.rejects(saveDeckSlideOrder(directory, { ...edit, expectedEnglishRevision: "old" }), { code: "ENGLISH_SLIDES_CHANGED" });
  const saved = await saveDeckSlideOrder(directory, { ...edit, expectedEnglishRevision: before.englishRevision });
  assert.equal(saved.manifest.locales.en.active, true);
  await fs.writeFile(path.join(english, "manifest.json"), JSON.stringify({ slides: [{ id: "a", src: "slides/imported.jpg" }] }));
  await clearEnglishSlideEdits(directory);
  const after = await readDeckSlideOrder(directory);
  assert.notEqual(after.revision, saved.revision);
  assert.equal(after.englishManifest.slides[0].src, "slides/imported.jpg");
});

test("existing click-state slides use their last thumbnail without rewriting the deck or altering playback", async t => {
  const animated = {
    id: "a", src: "slides/a.jpg", thumb: "thumbs/a.jpg", animationSteps: [
      { src: "slides/a-first.jpg", thumb: "thumbs/a-first.jpg" },
      { src: "slides/a-last.jpg", thumb: "thumbs/a-last.jpg" }
    ]
  };
  const normal = { id: "b", src: "slides/b.jpg", thumb: "thumbs/b.jpg" };
  const dir = await fixture(t, [animated, normal], { locales: { en: { active: true } } });
  const file = path.join(dir, "manifest.json");
  const original = await fs.readFile(file, "utf8");
  const en = path.join(dir, "locales", "en");
  await fs.mkdir(en, { recursive: true });
  await fs.writeFile(path.join(en, "manifest.json"), JSON.stringify({ slides: [animated, normal] }));
  const before = await readDeckSlideOrder(dir);
  assert.equal(before.manifest.slides[0].thumb, "thumbs/a-last.jpg");
  assert.equal(before.manifest.slides[0].src, animated.src);
  assert.deepEqual(before.manifest.slides[0].animationSteps, animated.animationSteps);
  assert.deepEqual(before.manifest.slides[1], normal);
  assert.equal((await readEnglishSlideOrder(dir, before)).slides[0].thumb, "thumbs/a-last.jpg");
  assert.equal(await fs.readFile(file, "utf8"), original);
  await save(dir, before.revision, ["b", "a"]);
  const after = await readDeckSlideOrder(dir);
  assert.equal(after.baseRevision, before.baseRevision);
  assert.equal(after.manifest.slides[1].thumb, "thumbs/a-last.jpg");
  assert.equal(after.manifest.slides[1].src, animated.src);
});
