const BYTES_PER_MEGABYTE = 1024 * 1024;

const PLAN_LIMITS = Object.freeze({
  FREE: Object.freeze({
    decks: 2,
    audience: 25,
    storageBytes: 50 * BYTES_PER_MEGABYTE
  }),
  SPEAKER: Object.freeze({
    decks: 5,
    audience: 100,
    storageBytes: 200 * BYTES_PER_MEGABYTE
  }),
  SPEAKER_PRO: Object.freeze({
    decks: 15,
    audience: 500,
    storageBytes: 500 * BYTES_PER_MEGABYTE
  })
});

class PlanLimitError extends Error {
  constructor(code, message, details = null) {
    super(message);
    this.name = "PlanLimitError";
    this.code = code;
    this.statusCode = 409;
    this.publicMessage = message;
    this.details = details;
  }
}

function normalizePlan(plan) {
  return String(plan || "").trim().toUpperCase().replace(/[\s-]+/g, "_");
}

function getPlanLimits(plan) {
  const normalizedPlan = normalizePlan(plan);
  const limits = PLAN_LIMITS[normalizedPlan];
  if (!limits) throw new Error(`Unsupported Immersa plan: ${normalizedPlan || "missing"}`);
  return { plan: normalizedPlan, ...limits };
}

function nonNegativeInteger(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? Math.floor(number) : 0;
}

function summarizePlanUsage(plan, usage = {}, business = null) {
  const limits = getPlanLimits(plan);
  if (business) {
    limits.decks = Math.max(limits.decks, business.decks || 0);
    limits.storageBytes = Math.max(limits.storageBytes, (business.storageMiB || 0) * BYTES_PER_MEGABYTE);
    limits.audience = business.connections;
  }
  const decks = nonNegativeInteger(usage.decks);
  const storageBytes = nonNegativeInteger(usage.storageBytes);
  const remainingDecks = Math.max(0, limits.decks - decks);
  const remainingStorageBytes = Math.max(0, limits.storageBytes - storageBytes);
  return {
    plan: limits.plan,
    usage: { decks, storageBytes },
    limits: { decks: limits.decks, audience: limits.audience, storageBytes: limits.storageBytes },
    remaining: { decks: remainingDecks, storageBytes: remainingStorageBytes },
    canCreateDeck: remainingDecks > 0 && remainingStorageBytes > 0,
    ...(business ? { commercialBusiness: business } : {})
  };
}

function assertCanReserveDeck(summary, sourceSizeBytes) {
  const bytes = nonNegativeInteger(sourceSizeBytes);
  if (summary.remaining.decks < 1) {
    throw new PlanLimitError(
      "DECK_LIMIT_REACHED",
      `Tu plan ${summary.commercialBusiness?.plan || summary.plan} incluye hasta ${summary.limits.decks} presentaciones. Elimina una para subir otra.`,
      summary
    );
  }
  if (bytes > summary.remaining.storageBytes) {
    throw new PlanLimitError(
      "STORAGE_LIMIT_REACHED",
      `El archivo supera el almacenamiento disponible de tu plan ${summary.commercialBusiness?.plan || summary.plan}.`,
      summary
    );
  }
  return bytes;
}

function assertCanReplaceDeck(summary, currentSourceSizeBytes, nextSourceSizeBytes) {
  const currentBytes = nonNegativeInteger(currentSourceSizeBytes);
  const nextBytes = nonNegativeInteger(nextSourceSizeBytes);
  const availableBytes = summary.remaining.storageBytes + currentBytes;
  if (nextBytes > availableBytes) {
    throw new PlanLimitError(
      "STORAGE_LIMIT_REACHED",
      `El archivo supera el almacenamiento disponible de tu plan ${summary.commercialBusiness?.plan || summary.plan}.`,
      summary
    );
  }
  return nextBytes;
}

module.exports = {
  BYTES_PER_MEGABYTE,
  PLAN_LIMITS,
  PlanLimitError,
  getPlanLimits,
  summarizePlanUsage,
  assertCanReserveDeck,
  assertCanReplaceDeck
};
