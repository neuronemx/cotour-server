const fs = require("node:fs/promises");
const path = require("node:path");
const { createHash, randomUUID } = require("node:crypto");
const { stageSlideImage, organizerId } = require("./deck-slide-images");

const orderFile = ".slide-order.json";

function slideIds(slides) {
  return slides.map((slide, index) => String(slide?.id || "slide-" + String(index + 1).padStart(3, "0")));
}

function orderError(statusCode, code, message) {
  return Object.assign(new Error(message), { statusCode, code });
}

async function readJson(file) {
  return JSON.parse(await fs.readFile(file, "utf8"));
}

function slidesById(slides, ids = slideIds(slides)) {
  const byId = new Map(ids.map((id, index) => [id, slides[index]]));
  if (byId.size !== slides.length) {
    throw orderError(409, "DUPLICATE_SLIDE_IDS", "Hay slides con identificadores duplicados.");
  }
  return byId;
}

function isPermutation(byId, ids) {
  return Array.isArray(ids) && ids.length === byId.size
    && new Set(ids).size === byId.size && ids.every(id => byId.has(id));
}

function applyOrder(manifest, byId, ids, revision, updatedAt) {
  return { ...manifest, slideRevision: revision, updatedAt: manifest.updatedAt > updatedAt ? manifest.updatedAt : updatedAt, slides: ids.map(id => ({ ...byId.get(id), id })) };
}

async function readDeckSlideOrder(deckDir, original) {
  original ??= await readJson(path.join(deckDir, "manifest.json"));
  const slides = Array.isArray(original.slides) ? original.slides : [];
  const originalIds = slideIds(slides);
  const baseRevision = createHash("sha256").update(JSON.stringify(slides)).digest("hex");
  const saved = await readJson(path.join(deckDir, orderFile)).catch(error => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (saved?.baseRevision !== baseRevision) {
    return { originalIds, baseRevision, manifest: original, revision: baseRevision, retiredIds: [], hasImageEdits: false };
  }
  const byId = saved.slides ? slidesById(saved.slides) : slidesById(slides, originalIds);
  if (typeof saved.revision !== "string" || !isPermutation(byId, saved.ids)) {
    throw new Error("Invalid saved slide order");
  }
  const state = {
    originalIds, baseRevision, revision: saved.revision, retiredIds: saved.retiredIds || [], hasImageEdits: Boolean(saved.slides),
    manifest: applyOrder(saved.ratio ? { ...original, ratio: saved.ratio } : original, byId, saved.ids, saved.revision, saved.updatedAt)
  };
  return resolveOrganizedEnglish(deckDir, state);
}

async function resolveOrganizedEnglish(deckDir, state) {
  const { manifest } = state;
  const existing = manifest.locales?.en;
  if (!existing) return state;
  const english = await readEnglishSlideOrder(deckDir, state).catch(error => {
    if (error.code !== "ENGLISH_SLIDES_OUT_OF_SYNC" && error.code !== "ENOENT") throw error;
    return null;
  });
  state.manifest = { ...manifest, locales: { ...manifest.locales, en: {
    ...existing,
    slides: english?.slides.length ?? existing.slides,
    active: Boolean(english && existing.active),
    requiresCorrection: !english
  } } };
  return state;
}

async function readEnglishSlideOrder(deckDir, { manifest, originalIds }) {
  const english = await readJson(path.join(deckDir, "locales", "en", "manifest.json"));
  if (!manifest.slideRevision) return english;

  const slides = Array.isArray(english.slides) ? english.slides : [];
  // Older English uploads paired the files by position, even when the base
  // manifest did not have explicit IDs yet.
  const explicitIds = slides.map(slide => String(slide?.id || ""));
  const legacyIds = explicitIds.some(id => !id || id === "undefined");
  if (legacyIds && slides.length !== originalIds.length) {
    throw orderError(409, "ENGLISH_SLIDES_OUT_OF_SYNC", "La versión en inglés requiere corrección.");
  }
  const ids = explicitIds.map((id, index) => !id || id === "undefined" ? originalIds[index] : id);
  const byId = slidesById(slides, ids);
  const orderedIds = slideIds(manifest.slides);
  if (!orderedIds.every(id => byId.has(id))) {
    throw orderError(409, "ENGLISH_SLIDES_OUT_OF_SYNC", "La versión en inglés requiere corrección.");
  }
  return applyOrder(english, byId, orderedIds, manifest.slideRevision, manifest.updatedAt);
}

async function acquireDeckReplacementLock(tmpDir, deckId) {
  const directory = path.join(tmpDir, deckId + "-replacement.lock");
  try {
    await fs.mkdir(directory);
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    throw Object.assign(orderError(409, "REPLACEMENT_IN_PROGRESS", "Ya hay una edición en curso para esta presentación."), {
      publicMessage: "Ya hay una edición en curso para esta presentación."
    });
  }
  return () => fs.rmdir(directory);
}

function imageDraft(byId, ids, files, confirmedVideoDeletes, retiredIds) {
  const uploads = new Map();
  const confirmationIds = confirmedVideoDeletes || [];
  if (!Array.isArray(ids) || !ids.length || ids.length !== new Set(ids).size || !Array.isArray(confirmationIds)
    || !ids.every(id => typeof id === "string")) {
    throw orderError(400, "INVALID_SLIDE_ORDER", "El Deck debe conservar al menos un slide y cada slide debe aparecer una sola vez.");
  }
  const allowed = new Set(ids);
  const retired = new Set(retiredIds);
  for (const file of files) {
    const id = file.fieldname;
    if (!allowed.has(id) || retired.has(id) || uploads.has(id) || (!byId.has(id) && !organizerId.test(id))) {
      throw orderError(400, "INVALID_SLIDE_UPLOAD", "Cada imagen debe corresponder a un solo slide del borrador.");
    }
    uploads.set(id, file);
  }
  if (ids.some(id => !byId.has(id) && !uploads.has(id))) {
    throw orderError(400, "INVALID_SLIDE_ORDER", "Hay slides nuevos sin imagen.");
  }
  return { uploads, removed: [...byId.keys()].filter(id => !allowed.has(id)), confirmed: new Set(confirmationIds) };
}

function isEmbeddedVideo(slide) {
  return slide?.type === "video" || /\.(?:mp4|m4v|mov|webm)(?:$|[?#])/i.test(slide?.src || "");
}

function slideImageAssets(slides) {
  return new Set(slides.flatMap(slide => [
    slide.src, slide.thumb, slide.poster, slide.image, slide.imageUrl, slide.thumbnail, slide.thumbnailUrl, slide.url, slide.path
  ]).map(asset => typeof asset === "string" ? asset.split(/[?#]/, 1)[0] : "").filter(asset =>
    /^(?:slides|thumbs)\/[a-z0-9][a-z0-9_.-]*\.(?:jpe?g|png|webp)$/i.test(asset)
  ));
}

async function publishSlideRevision(deckDir, current, next, { files, stageDir, beforePublish, accountForStorage, rollbackStorage, measureStorage }) {
  const pending = path.join(deckDir, ".slide-order-" + next.revision + ".tmp");
  const publishedImages = [];
  const text = JSON.stringify(next) + "\n";
  const assetsToKeep = slideImageAssets(next.slides || current.manifest.slides || []);
  const assetsToRemove = [...slideImageAssets(current.manifest.slides || [])].filter(asset => !assetsToKeep.has(asset));
  let previousStorage;
  let accounted = false;
  let committed = false;
  try {
    if (accountForStorage && (files.length || assetsToRemove.length)) {
      previousStorage = await measureStorage(deckDir);
      const previousOrder = await fs.stat(path.join(deckDir, orderFile)).catch(error => {
        if (error.code !== "ENOENT") throw error;
        return { size: 0 };
      });
      const assetStats = await Promise.all(assetsToRemove.map(asset =>
        fs.stat(path.join(deckDir, asset)).catch(error => {
          if (error.code !== "ENOENT") throw error;
          return { size: 0 };
        })
      ));
      const size = previousStorage - previousOrder.size + Buffer.byteLength(text)
        + files.reduce((sum, item) => sum + item.bytes, 0)
        - assetStats.reduce((sum, item) => sum + item.size, 0);
      await accountForStorage(size);
      accounted = true;
    }
    for (const { src, thumb } of files) {
      for (const asset of [src, thumb]) {
        const destination = path.join(deckDir, asset);
        await fs.mkdir(path.dirname(destination), { recursive: true });
        await fs.rename(path.join(stageDir, asset), destination);
        publishedImages.push(destination);
      }
    }
    await fs.writeFile(pending, text, { flag: "wx" });
    await beforePublish();
    await fs.rename(pending, path.join(deckDir, orderFile));
    committed = true;
  } finally {
    if (!committed) {
      await Promise.all([pending, ...publishedImages].map(file => fs.rm(file, { force: true }).catch(console.error)));
      if (accounted) await rollbackStorage(previousStorage).catch(console.error);
    }
  }
  await Promise.all(assetsToRemove.map(asset => fs.rm(path.join(deckDir, asset), { force: true }).catch(console.error)));
}

async function saveDeckSlideOrder(deckDir, options) {
  const { expectedRevision, ids, beforePublish, files = [], confirmedVideoDeletes, stageDir } = options;
  const current = await readDeckSlideOrder(deckDir);
  if (current.revision !== expectedRevision) {
    throw orderError(409, "SLIDE_ORDER_CHANGED", "El orden de los slides cambió. Vuelve a abrir el organizador.");
  }
  const byId = slidesById(current.manifest.slides || []);
  // The order-only request remains compatible with existing clients.
  if (!options.editImages && (!byId.size || !isPermutation(byId, ids))) {
    throw orderError(400, "INVALID_SLIDE_ORDER", "Incluye cada slide una vez en el orden que quieres guardar.");
  }
  const { uploads, removed, confirmed } = imageDraft(byId, ids, files, confirmedVideoDeletes, current.retiredIds);
  const edits = uploads.size > 0 || removed.length > 0;
  if (removed.length) {
    const config = await readJson(path.join(deckDir, "interactions.json")).catch(error => {
      if (error.code !== "ENOENT") throw error;
      return {};
    });
    const linked = new Set((Array.isArray(config?.videos) ? config.videos : []).map(video => String(video?.slide_id || "")));
    if (removed.some(id => (linked.has(id) || isEmbeddedVideo(byId.get(id))) && !confirmed.has(id))) {
      throw orderError(409, "SLIDE_VIDEO_DELETE_CONFIRMATION", "Un slide eliminado tiene un video vinculado. Vuelve a abrir el organizador y confirma su eliminación.");
    }
    const hiddenIds = Array.isArray(config?.hidden_slide_ids) ? config.hidden_slide_ids : [];
    const hiddenIndexes = Array.isArray(config?.hidden_slide_indexes) ? config.hidden_slide_indexes : [];
    const hidden = new Set(hiddenIds.length ? hiddenIds : hiddenIndexes.map(index => current.originalIds[index]));
    if (ids.every(id => hidden.has(id))) {
      throw orderError(409, "NO_VISIBLE_SLIDES", "El Deck debe conservar al menos un slide visible.");
    }
  }
  const processed = [];
  for (const [id, file] of uploads) {
    const image = await stageSlideImage(file, stageDir);
    processed.push(image);
    const { title, bytes, ...assets } = image;
    const old = byId.get(id);
    const slide = { ...(old || { title }), ...assets, id };
    // An embedded video keeps its media source. Its poster and thumbnail are the image of the slide.
    if (isEmbeddedVideo(old)) {
      slide.src = old.src;
      slide.poster = image.src;
    } else {
      delete slide.poster;
      delete slide.image;
      delete slide.imageUrl;
      delete slide.thumbnail;
      delete slide.thumbnailUrl;
      delete slide.url;
      delete slide.path;
    }
    byId.set(id, slide);
  }
  const revision = randomUUID();
  const updatedAt = new Date().toISOString();
  const manifest = applyOrder(current.manifest, byId, ids, revision, updatedAt);
  if (manifest.slides.some(slide => slide.orientation === "portrait")) manifest.ratio = "mixed";
  const retiredIds = [...new Set([...current.retiredIds, ...removed])];
  const state = { manifest, revision, originalIds: current.originalIds, retiredIds };
  const next = { baseRevision: current.baseRevision, revision, ids, updatedAt, retiredIds };
  if (edits || current.hasImageEdits) {
    next.slides = manifest.slides;
    next.ratio = manifest.ratio;
  }
  await resolveOrganizedEnglish(deckDir, state);
  await publishSlideRevision(deckDir, current, next, { ...options, files: processed, beforePublish });
  return state;
}

function createDeckSlideOrderGate() {
  const joins = new Map();
  const writes = new Map();

  async function beginJoin(deckId) {
    while (writes.has(deckId)) await writes.get(deckId);
    joins.set(deckId, (joins.get(deckId) || 0) + 1);
    return () => {
      const remaining = joins.get(deckId) - 1;
      if (remaining) joins.set(deckId, remaining);
      else joins.delete(deckId);
    };
  }

  async function publish(deckId, save) {
    if (writes.has(deckId)) {
      throw orderError(409, "REPLACEMENT_IN_PROGRESS", "Ya hay una edición en curso para esta presentación.");
    }
    let release;
    writes.set(deckId, new Promise(resolve => { release = resolve; }));
    try {
      return await save(() => joins.has(deckId));
    } finally {
      writes.delete(deckId);
      release();
    }
  }

  return { beginJoin, publish };
}

module.exports = {
  slideIds, readDeckSlideOrder, readEnglishSlideOrder, acquireDeckReplacementLock,
  saveDeckSlideOrder, createDeckSlideOrderGate
};
