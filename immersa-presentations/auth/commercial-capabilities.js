const BETA_ENVIRONMENT_ID = "9ae7d5ba-2954-4c96-818a-ee918310e20d";

const SPONSORS = "sponsors";
const PRODUCT_CAPABILITIES = Object.freeze({
  individual: Object.freeze({ [SPONSORS]: false }),
  business: Object.freeze({ [SPONSORS]: false }),
  full: Object.freeze({ [SPONSORS]: true }),
  events: Object.freeze({ [SPONSORS]: true })
});

function validRecord(value) {
  return value && typeof value === "object" && !Array.isArray(value);
}

function readPilot(value) {
  const pilot = JSON.parse(value);
  if (!validRecord(pilot) || !["observe", "enforce"].includes(pilot.mode)) throw new Error("Invalid pilot mode");

  for (const assignments of [pilot.decks ?? {}, pilot.events ?? {}]) {
    if (!validRecord(assignments) || Object.entries(assignments).some(([id, product]) => (
      !/^[a-z0-9][a-z0-9-]*$/i.test(id) || typeof product !== "string" || !Object.hasOwn(PRODUCT_CAPABILITIES, product)
    ))) throw new Error("Invalid product assignments");
  }

  const overrides = pilot.products ?? {};
  if (!validRecord(overrides) || Object.entries(overrides).some(([product, capabilities]) => (
    !Object.hasOwn(PRODUCT_CAPABILITIES, product) || !validRecord(capabilities)
    || Object.entries(capabilities).some(([capability, allowed]) => (
      !Object.hasOwn(PRODUCT_CAPABILITIES[product], capability) || typeof allowed !== "boolean"
    ))
  ))) throw new Error("Invalid product capabilities");

  return { mode: pilot.mode, decks: new Map(Object.entries(pilot.decks ?? {})), events: new Map(Object.entries(pilot.events ?? {})), overrides };
}

function individualCatalogRolloutEnabled(env = process.env) {
  return env.IMMERSA_INDIVIDUAL_CATALOG_ENABLED === "true";
}

function createCommercialCapabilityResolver({ env = process.env, logger = console } = {}) {
  const individualRollout = individualCatalogRolloutEnabled(env);
  let pilot;
  if (env.RAILWAY_ENVIRONMENT_ID === BETA_ENVIRONMENT_ID && env.IMMERSA_COMMERCIAL_PILOT) {
    try {
      pilot = readPilot(env.IMMERSA_COMMERCIAL_PILOT);
    } catch {
      logger.warn("[commercial] Configuración de piloto inválida. Se conserva el acceso anterior.");
    }
  }

  const observed = new Set();
  return {
    active: Boolean(pilot) || individualRollout,
    enforcing: pilot?.mode === "enforce" || individualRollout,
    allows(capability, { deckId, eventWorkspaceId, demo } = {}, legacyAllowed = false) {
      if (demo) return demo.capabilities[capability] === true;
      const product = eventWorkspaceId ? pilot?.events.get(eventWorkspaceId) : pilot?.decks.get(deckId);
      if (!product || !Object.hasOwn(PRODUCT_CAPABILITIES[product], capability)) {
        if (individualRollout && deckId && !eventWorkspaceId && capability === SPONSORS) {
          return PRODUCT_CAPABILITIES.individual[SPONSORS];
        }
        return legacyAllowed;
      }

      const proposed = pilot.overrides[product]?.[capability] ?? PRODUCT_CAPABILITIES[product][capability];
      const scope = eventWorkspaceId ? `event:${eventWorkspaceId}` : `deck:${deckId}`;
      const key = `${scope}/${capability}`;
      if (proposed !== legacyAllowed && !observed.has(key)) {
        observed.add(key);
        logger.info("[commercial] Diferencia de acceso", { scope, product, capability, legacyAllowed, proposed, mode: pilot.mode });
      }
      return pilot.mode === "enforce" ? proposed : legacyAllowed;
    }
  };
}

module.exports = { BETA_ENVIRONMENT_ID, SPONSORS, createCommercialCapabilityResolver, individualCatalogRolloutEnabled };
