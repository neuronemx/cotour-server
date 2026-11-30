const fs = require("node:fs/promises");
const path = require("node:path");
const { createHash, randomUUID } = require("node:crypto");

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
    return { originalIds, baseRevision, manifest: original, revision: baseRevision };
  }
  const byId = slidesById(slides, originalIds);
  if (typeof saved.revision !== "string" || !isPermutation(byId, saved.ids)) {
    throw new Error("Invalid saved slide order");
  }
  return {
    originalIds, baseRevision, revision: saved.revision,
    manifest: applyOrder(original, byId, saved.ids, saved.revision, saved.updatedAt)
  };
}

async function readEnglishSlideOrder(deckDir, { manifest, originalIds }) {
  const english = await readJson(path.join(deckDir, "locales", "en", "manifest.json"));
  if (!manifest.slideRevision) return english;

  const slides = Array.isArray(english.slides) ? english.slides : [];
  // Older English uploads paired the files by position, even when the base
  // manifest did not have explicit IDs yet.
  const explicitIds = slides.map(slide => String(slide?.id || ""));
  const legacyIds = explicitIds.every(id => !id || id === "undefined");
  const ids = legacyIds ? originalIds : explicitIds;
  if (slides.length !== ids.length) {
    throw orderError(409, "ENGLISH_SLIDES_OUT_OF_SYNC", "La versión en inglés requiere corrección.");
  }
  const byId = slidesById(slides, ids);
  const orderedIds = slideIds(manifest.slides);
  if (!isPermutation(byId, orderedIds)) {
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

async function saveDeckSlideOrder(deckDir, { expectedRevision, ids, beforePublish }) {
  const current = await readDeckSlideOrder(deckDir);
  if (current.revision !== expectedRevision) {
    throw orderError(409, "SLIDE_ORDER_CHANGED", "El orden de los slides cambió. Vuelve a abrir el organizador.");
  }
  const byId = slidesById(current.manifest.slides || []);
  if (!byId.size || !isPermutation(byId, ids)) {
    throw orderError(400, "INVALID_SLIDE_ORDER", "Incluye cada slide una vez en el orden que quieres guardar.");
  }
  const revision = randomUUID();
  const updatedAt = new Date().toISOString();
  const manifest = applyOrder(current.manifest, byId, ids, revision, updatedAt);
  if (manifest.locales?.en?.active) {
    await readEnglishSlideOrder(deckDir, { manifest, originalIds: current.originalIds });
  }
  const pending = path.join(deckDir, ".slide-order-" + revision + ".tmp");
  try {
    await fs.writeFile(pending, JSON.stringify({ baseRevision: current.baseRevision, revision, ids, updatedAt }) + "\n", { flag: "wx" });
    await beforePublish();
    await fs.rename(pending, path.join(deckDir, orderFile));
  } finally {
    await fs.rm(pending, { force: true }).catch(() => {});
  }
  return { manifest, revision };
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
