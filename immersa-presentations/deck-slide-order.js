const fs = require("node:fs/promises");
const path = require("node:path");
const { createHash, randomUUID } = require("node:crypto");
const { stageSlideImage, organizerId } = require("./deck-slide-images");

const orderFile = ".slide-order.json";
const englishDir = "locales/en";
const englishImages = "organizer";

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

function slideBaseRevision(slides) {
  return createHash("sha256").update(JSON.stringify(slides)).digest("hex");
}

async function readDeckSlideOrder(deckDir, original) {
  original ??= await readJson(path.join(deckDir, "manifest.json"));
  const slides = Array.isArray(original.slides) ? original.slides : [];
  const originalIds = slideIds(slides);
  const baseRevision = slideBaseRevision(slides);
  const saved = await readJson(path.join(deckDir, orderFile)).catch(error => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  const englishSetting = original.locales?.en;
  if (saved?.baseRevision !== baseRevision) {
    return resolveOrganizedEnglish(deckDir, {
      originalIds, baseRevision, manifest: original, revision: baseRevision, retiredIds: [], hasImageEdits: false, englishSetting, englishEdits: []
    });
  }
  const byId = saved.slides ? slidesById(saved.slides) : slidesById(slides, originalIds);
  if (typeof saved.revision !== "string" || !isPermutation(byId, saved.ids)) {
    throw new Error("Invalid saved slide order");
  }
  const state = {
    originalIds, baseRevision, revision: saved.revision, retiredIds: saved.retiredIds || [], hasImageEdits: Boolean(saved.slides),
    englishSetting, englishEdits: saved.englishEdits || [],
    manifest: applyOrder(saved.ratio ? { ...original, ratio: saved.ratio } : original, byId, saved.ids, saved.revision, saved.updatedAt)
  };
  return resolveOrganizedEnglish(deckDir, state);
}

function localSlideImage(asset) {
  return typeof asset === "string" && /^(?:slides|thumbs)\/[a-z0-9][a-z0-9_.-]*\.(?:jpe?g|png|webp|svg)(?:\?[^#]*)?$/i.test(asset) ? asset : "";
}

function sharedEnglishSlide(slide) {
  const src = localSlideImage(slide.poster) || localSlideImage(slide.src) || localSlideImage(slide.thumb);
  if (!src) return null;
  const thumb = localSlideImage(slide.thumb) || src;
  return { id: slide.id, title: slide.title, orientation: slide.orientation, src: "shared/" + src, thumb: "shared/" + thumb, ...(Array.isArray(slide.animationSteps) ? { animationSteps: slide.animationSteps.map(step => ({ src: "shared/" + localSlideImage(step.src), thumb: "shared/" + (localSlideImage(step.thumb) || localSlideImage(step.src)) })) } : {}) };
}

// Existing animated decks may have the first frame as their saved thumbnail.
// Derive the complete preview on read without rewriting the manifest or its revision.
function completeSlideThumbnail(slide) {
  const last = Array.isArray(slide?.animationSteps) ? slide.animationSteps.at(-1) : null;
  const thumb = last && (localSlideImage(last.thumb) || localSlideImage(last.src));
  return thumb && thumb !== slide.thumb ? { ...slide, thumb } : slide;
}

function completeManifestThumbnails(manifest) {
  if (!Array.isArray(manifest.slides)) return manifest;
  const slides = manifest.slides.map(completeSlideThumbnail);
  return slides.some((slide, index) => slide !== manifest.slides[index]) ? { ...manifest, slides } : manifest;
}

async function resolveOrganizedEnglish(deckDir, state) {
  state.manifest = completeManifestThumbnails(state.manifest);
  const { manifest, originalIds, englishSetting, englishEdits } = state;
  state.englishRevision = createHash("sha256").update(JSON.stringify([state.revision, englishSetting])).digest("hex");
  state.englishSlides = new Map();
  state.englishManifest = null;
  if (!englishSetting && !englishEdits.length) return state;

  const english = await readJson(path.join(deckDir, englishDir, "manifest.json")).catch(error => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  const slides = Array.isArray(english?.slides) ? english.slides : [];
  // Legacy English uploads without IDs correspond to the original Spanish order.
  const hasLegacyIds = slides.some(slide => !slide.id || slide.id === "undefined");
  const legacyAligned = !hasLegacyIds || slides.length === originalIds.length;
  const imported = legacyAligned
    ? slidesById(slides, slides.map((slide, index) => !slide.id || slide.id === "undefined" ? originalIds[index] : String(slide.id)))
    : new Map();
  const overrides = new Map(englishEdits.map(edit => [edit.id, edit]));
  const spanishSlides = manifest.slides || [];
  const ids = slideIds(spanishSlides);
  spanishSlides.forEach((slide, index) => {
    const id = ids[index];
    const edit = overrides.get(id);
    const shared = edit?.mode === "shared";
    const translated = shared ? sharedEnglishSlide({ ...slide, id }) : edit?.slide || imported.get(id);
    if (translated) state.englishSlides.set(id, { mode: shared ? "shared" : "translated", slide: { ...completeSlideThumbnail(translated), id } });
  });
  const complete = ids.length > 0 && state.englishSlides.size === ids.length;
  state.englishManifest = complete ? {
    ...english, deckId: manifest.deckId, ratio: english?.ratio || manifest.ratio, slideRevision: manifest.slideRevision,
    slides: [...state.englishSlides.values()].map(entry => entry.slide)
  } : null;
  state.manifest = { ...manifest, locales: { ...manifest.locales, en: {
    ...englishSetting, slides: state.englishSlides.size,
    active: Boolean(complete && englishSetting?.active),
    requiresCorrection: !complete
  } } };
  return state;
}

async function readEnglishSlideOrder(deckDir, state) {
  if (state.englishManifest) return state.englishManifest;
  if (!state.manifest.locales?.en) return completeManifestThumbnails(await readJson(path.join(deckDir, englishDir, "manifest.json")));
  throw orderError(409, "ENGLISH_SLIDES_OUT_OF_SYNC", "La versión en inglés requiere corrección.");
}

function englishSlidePreview(state, id) {
  const entry = state.englishSlides.get(id);
  if (!entry) return null;
  const { thumb, src } = entry.slide;
  if (entry.mode === "shared") return localSlideImage((thumb || src).slice("shared/".length)).split("?")[0] || null;
  const translated = thumb || src || "";
  const asset = translated.startsWith(englishImages + "/")
    ? localSlideImage(translated.slice(englishImages.length + 1)) && translated
    : localSlideImage(translated);
  return asset ? path.join(englishDir, asset.split("?")[0]) : null;
}

async function retainEnglishSlideEdits(deckDir, manifest, englishEdits) {
  if (!englishEdits.length) return;
  const order = {
    baseRevision: slideBaseRevision(manifest.slides), revision: randomUUID(),
    updatedAt: new Date().toISOString(), ids: slideIds(manifest.slides), englishEdits
  };
  await fs.writeFile(path.join(deckDir, orderFile), JSON.stringify(order) + "\n");
}

// Full English uploads replace all per-slide overrides. Deleting English also
// clears them so an English version built entirely in the organizer disappears.
async function clearEnglishSlideEdits(deckDir) {
  const filename = path.join(deckDir, orderFile);
  const saved = await readJson(filename).catch(error => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (saved?.englishEdits) {
    delete saved.englishEdits;
    saved.revision = randomUUID();
    await fs.writeFile(filename, JSON.stringify(saved) + "\n");
  }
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
    slide.src, slide.thumb, slide.poster, slide.image, slide.imageUrl, slide.thumbnail, slide.thumbnailUrl, slide.url, slide.path, ...(slide.animationSteps || []).flatMap(step => [step.src, step.thumb])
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
  const nextEnglishAssets = new Set((next.englishEdits || []).flatMap(edit => edit.slide ? [edit.slide.src, edit.slide.thumb] : []));
  for (const { slide } of current.englishEdits) {
    if (!slide) continue;
    for (const asset of [slide.src, slide.thumb]) {
      if (asset?.startsWith(englishImages + "/") && !nextEnglishAssets.has(asset)) assetsToRemove.push(path.join(englishDir, asset));
    }
  }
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

async function applyEnglishEdits(current, manifest, options, files, processed) {
  const changes = options.englishChanges ?? [];
  const ids = new Set(slideIds(manifest.slides));
  const edits = new Map(current.englishEdits.filter(edit => ids.has(edit.id)).map(edit => [edit.id, edit]));
  if (!Array.isArray(changes)) throw orderError(400, "INVALID_ENGLISH_SLIDES", "La edición de slides en inglés no es válida.");
  if (!changes.length && !files.length) return [...edits.values()];
  if (options.expectedEnglishRevision !== current.englishRevision) {
    throw orderError(409, "ENGLISH_SLIDES_CHANGED", "La versión en inglés cambió. Vuelve a abrir el organizador.");
  }

  const byId = slidesById(manifest.slides);
  const uploads = new Map(files.map(file => [file.fieldname.slice(3), file]));
  if (uploads.size !== files.length) throw orderError(400, "INVALID_ENGLISH_SLIDES", "Sube solo una imagen en inglés por slide.");
  const reviewed = new Set();
  for (const edit of changes) {
    if (!ids.has(edit?.id) || reviewed.has(edit.id) || !["shared", "translated"].includes(edit.mode)
      || (edit.mode === "translated") !== uploads.has(edit.id)) {
      throw orderError(400, "INVALID_ENGLISH_SLIDES", "Cada edición en inglés debe corresponder a un slide del Deck.");
    }
    reviewed.add(edit.id);
    if (edit.mode === "shared") {
      if (!sharedEnglishSlide(byId.get(edit.id))) throw orderError(422, "INVALID_SHARED_SLIDE", "Este slide no tiene una imagen en español para compartir.");
      edits.set(edit.id, { id: edit.id, mode: "shared" });
      continue;
    }
    const file = uploads.get(edit.id);
    uploads.delete(edit.id);
    const prefix = path.join(englishDir, englishImages);
    const image = await stageSlideImage(file, path.join(options.stageDir, prefix));
    processed.push({ ...image, src: path.join(prefix, image.src), thumb: path.join(prefix, image.thumb) });
    edits.set(edit.id, { id: edit.id, mode: "translated", slide: {
      id: edit.id, title: image.title, orientation: image.orientation,
      src: englishImages + "/" + image.src, thumb: englishImages + "/" + image.thumb
    } });
  }
  if (uploads.size) {
    throw orderError(400, "INVALID_ENGLISH_SLIDES", "Hay imágenes en inglés sin un slide asignado.");
  }
  return [...edits.values()];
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
  const spanishFiles = files.filter(file => !file.fieldname.startsWith("en:"));
  const englishFiles = files.filter(file => file.fieldname.startsWith("en:"));
  const { uploads, removed, confirmed } = imageDraft(byId, ids, spanishFiles, confirmedVideoDeletes, current.retiredIds);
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
    delete slide.animationSteps;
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
  const englishEdits = await applyEnglishEdits(current, manifest, options, englishFiles, processed);
  const state = { manifest, revision, originalIds: current.originalIds, retiredIds, englishSetting: current.englishSetting, englishEdits };
  const next = { baseRevision: current.baseRevision, revision, ids, updatedAt, retiredIds };
  if (edits || current.hasImageEdits) {
    next.slides = manifest.slides;
    next.ratio = manifest.ratio;
  }
  if (englishEdits.length) next.englishEdits = englishEdits;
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
  saveDeckSlideOrder, createDeckSlideOrderGate, retainEnglishSlideEdits, clearEnglishSlideEdits, localSlideImage, englishSlidePreview
};
