const { CAPABILITIES, canUseFeature, featureAccessForPlan } = require("../auth/plan-features");
const { PLAN_LIMITS, summarizePlanUsage } = require("../auth/plan-limits");
const { BETA_ENVIRONMENT_ID, SPONSORS } = require("../auth/commercial-capabilities");

const FLOATING_VIDEO = "floating-video";
const FX = "fx";
const PING = "cards.ping";
const BETA_MODE = "beta";
const DEMO_FEATURES = Object.freeze({
  [SPONSORS]: "Patrocinadores",
  [FLOATING_VIDEO]: "Videos Flotantes",
  [FX]: "FX",
  [CAPABILITIES.POLLS_RUN]: "Encuestas",
  [CAPABILITIES.QNA_RUN]: "Q&A",
  [CAPABILITIES.TRIVIA_RUN]: "Trivias y evaluaciones",
  [CAPABILITIES.RAFFLES_RUN]: "Sorteos",
  [CAPABILITIES.MULTILANGUAGE_MANAGE]: "Multilenguaje",
  [CAPABILITIES.GAMES_RUN]: "Juegos",
  [PING]: "Tarjetas PING",
  [CAPABILITIES.PULSE]: "PULSE"
});

const plan = (id, name, conditions = {}) => ({ id, name, active: true, conditions });
const product = (id, name, plans, capabilities, options = {}) => ({
  id, name, plans, capabilities, active: true, demo: true, ...options
});
const baseCatalog = {
  products: [
    product("individual", "Individual", [
      plan("free", "Free", { connections: 25, monthlyMXN: 0, annualMXN: 0 }),
      plan("speaker", "Speaker", { connections: 75, monthlyMXN: 999, annualMXN: 9990 }),
      plan("speaker-pro", "Speaker Pro", { connections: 150, monthlyMXN: 2499, annualMXN: 24990 })
    ], {}),
    product("business", "Business", [plan("business", "Business", { connections: 50 })], { [FLOATING_VIDEO]: true, [FX]: true },
      { benefit: { minimumLicenses: 3, whiteLabel: true, annualProduct: "full", annualPlan: "full-300" } }),
    product("full", "Full", [
      plan("full-300", "Full 300", { connections: 300, eventMXN: 18000, validityDays: 30 }),
      plan("full-500", "Full 500", { connections: 500, eventMXN: 30000, validityDays: 30 }),
      plan("custom", "Full a medida", { validityDays: 30 })
    ], { [SPONSORS]: true, [FLOATING_VIDEO]: true, [FX]: true }),
    product("events", "Eventos", [
      plan("events-5k", "Eventos 5K", { impacts: 5000, annualMXN: 70000 }),
      plan("events-20k", "Eventos 20K", { impacts: 20000, annualMXN: 240000 }),
      plan("events-50k", "Eventos 50K", { impacts: 50000, annualMXN: 500000 })
    ], { [SPONSORS]: true, [FLOATING_VIDEO]: true, [FX]: true }, { demo: false })
  ]
};
const CONDITION_FIELDS = [
  "connections", "decks", "storageMiB", "impacts", "validityDays", "monthlyMXN", "annualMXN", "eventMXN"
];
const BUSINESS_QUOTA_DEFAULTS = { decks: 25, storageMiB: 1024 };
const DEMO_BETA_CAPABILITIES = Object.fromEntries(Object.keys(DEMO_FEATURES).map((key) => [key, true]));
const PRO_CAPABILITIES = featureAccessForPlan("SPEAKER_PRO").capabilities;
const DEFAULT_PRODUCT_CAPABILITIES = Object.fromEntries(Object.keys(DEMO_FEATURES).map((key) => [key, PRO_CAPABILITIES[key] === true]));

function commercialEnabled(env = process.env) {
  return env.RAILWAY_ENVIRONMENT_ID === BETA_ENVIRONMENT_ID;
}

function catalogError(message, statusCode = 400) {
  return Object.assign(new Error(message), { statusCode });
}

function record(value) {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function identifier(value) {
  if (typeof value !== "string" || !/^[a-z][a-z0-9-]{0,39}$/.test(value)) {
    throw catalogError("Usa un identificador de hasta 40 caracteres con letras minúsculas, números y guiones.");
  }
  return value;
}

function textLabel(value) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > 80) {
    throw catalogError("El nombre debe tener entre 1 y 80 caracteres.");
  }
  return value.trim();
}

function validatedCapabilities(value) {
  if (!record(value) || Object.entries(value).some(([key, enabled]) => !Object.hasOwn(DEMO_FEATURES, key) || typeof enabled !== "boolean")) {
    throw catalogError("La configuración de capacidades no es válida.");
  }
  return { ...value };
}

function validatedConditions(value) {
  if (!record(value)) throw catalogError("Las condiciones del plan no son válidas.");
  return Object.fromEntries(Object.entries(value).map(([key, amount]) => {
    if (!CONDITION_FIELDS.includes(key) || !Number.isSafeInteger(amount) || amount < 0 || amount > 1000000000) {
      throw catalogError("Revisa los importes y límites del plan.");
    }
    return [key, amount];
  }));
}

function applyBusinessQuotaDefaults(catalog) {
  const business = catalog.products.find(({ id }) => id === "business");
  const standardPlan = business?.plans.find(({ id }) => id === "business");
  if (standardPlan) standardPlan.conditions = { ...BUSINESS_QUOTA_DEFAULTS, ...standardPlan.conditions };
  return catalog;
}

function validateCatalog(input) {
  if (!Array.isArray(input?.products) || !input.products.length || input.products.length > 50) {
    throw catalogError("El catálogo debe contener entre 1 y 50 productos.");
  }
  const products = input.products.map((entry) => {
    if (!record(entry) || typeof entry.active !== "boolean" || typeof entry.demo !== "boolean" || !Array.isArray(entry.plans) || entry.plans.length > 50) {
      throw catalogError("La configuración del producto no es válida.");
    }
    const id = identifier(entry.id);
    if (id === BETA_MODE) throw catalogError("Beta está reservado para el modo experimental.");
    const plans = entry.plans.map((item) => {
      if (!record(item) || typeof item.active !== "boolean") throw catalogError("La configuración del plan no es válida.");
      return {
        id: identifier(item.id), name: textLabel(item.name), active: item.active,
        conditions: validatedConditions(item.conditions ?? {}),
        capabilities: validatedCapabilities(item.capabilities ?? {})
      };
    });
    if (new Set(plans.map((item) => item.id)).size !== plans.length) throw catalogError("Los identificadores de plan deben ser únicos por producto.");
    const benefit = entry.benefit ?? null;
    if (benefit && (!record(benefit) || !Number.isSafeInteger(benefit.minimumLicenses) || benefit.minimumLicenses < 1
      || typeof benefit.whiteLabel !== "boolean")) throw catalogError("El beneficio comercial no es válido.");
    return {
      id, name: textLabel(entry.name), active: entry.active, demo: entry.demo && id !== "events",
      capabilities: { ...DEFAULT_PRODUCT_CAPABILITIES, ...validatedCapabilities(entry.capabilities ?? {}) }, plans,
      benefit: benefit ? {
        minimumLicenses: benefit.minimumLicenses, whiteLabel: benefit.whiteLabel,
        annualProduct: identifier(benefit.annualProduct), annualPlan: identifier(benefit.annualPlan)
      } : null
    };
  });
  if (new Set(products.map((entry) => entry.id)).size !== products.length) throw catalogError("Los identificadores de producto deben ser únicos.");
  for (const product of products) {
    const b = product.benefit;
    if (b && !products.find((item) => item.id === b.annualProduct)?.plans.some((item) => item.id === b.annualPlan)) {
      throw catalogError("El plan anual del beneficio debe existir en el catálogo.");
    }
  }
  return applyBusinessQuotaDefaults({ products });
}

function availableFullPlans({ products }) {
  const full = products.find((item) => item.id === "full" && item.active);
  return (full?.plans || []).filter(({ active, conditions }) => active && conditions.connections > 0 && conditions.validityDays > 0);
}

function availableDemos({ products }) {
  return [{ id: BETA_MODE, name: "Beta" }, ...products
    .filter((entry) => entry.active && entry.demo && entry.id !== "events")
    .map(({ id, name }) => ({ id, name }))];
}

function demoSnapshot(catalog, id) {
  const choice = availableDemos(catalog).find((entry) => entry.id === id);
  if (!choice) throw catalogError("El producto no está disponible para demostración.", 404);
  if (id === BETA_MODE) return { ...choice, capabilities: DEMO_BETA_CAPABILITIES };

  const entry = catalog.products.find((item) => item.id === id);
  const plan = id === "individual"
    ? entry.plans.find((item) => item.id === "speaker-pro")
    : entry.plans.find((item) => item.active);
  return {
    ...choice,
    capabilities: { ...entry.capabilities, ...plan?.capabilities }
  };
}

function productFeatureAccess(snapshot) {
  const { capabilities } = featureAccessForPlan("SPEAKER_PRO");
  Object.assign(capabilities, { [SPONSORS]: false, [FLOATING_VIDEO]: false, [FX]: false }, snapshot.capabilities);
  capabilities[CAPABILITIES.POLLS_CONFIGURE] = capabilities[CAPABILITIES.POLLS_RUN];
  capabilities[CAPABILITIES.ASSESSMENTS_RUN] = capabilities[CAPABILITIES.TRIVIA_RUN];
  return {
    plan: "SPEAKER_PRO",
    capabilities,
    features: {
      ...capabilities,
      interactions: [CAPABILITIES.POLLS_RUN, CAPABILITIES.QNA_RUN, CAPABILITIES.TRIVIA_RUN, CAPABILITIES.RAFFLES_RUN, PING]
        .some((key) => capabilities[key]),
      metrics: capabilities[CAPABILITIES.METRICS_BASIC]
    }
  };
}

function demoFeatureAccess(snapshot) {
  const capabilities = { ...snapshot.capabilities, [CAPABILITIES.METRICS_BASIC]: false, [CAPABILITIES.METRICS_EXPORT]: false };
  return {
    ...productFeatureAccess({ ...snapshot, capabilities }),
    commercialDemo: { product: snapshot.id, name: snapshot.name }
  };
}

function betaAccountFeatureAccess(access, env = process.env) {
  const demo = featureAccessForPlan("DEMO");
  const capabilities = {
    ...demo.capabilities,
    ...DEMO_BETA_CAPABILITIES,
    [CAPABILITIES.PULSE]: env.IMMERSA_PULSE_ENABLED !== "false"
  };
  return {
    ...access,
    betaDemo: true,
    capabilities: { ...access.capabilities, ...capabilities },
    features: { ...access.features, ...demo.features, ...capabilities }
  };
}

function canUsePing(access) {
  if (access?.adjustmentRequired) return false;
  if (access?.commercialBusiness || access?.commercialEvent || access?.commercialDemo) {
    return access.capabilities?.[PING] === true;
  }
  return canUseFeature(access, CAPABILITIES.POLLS_RUN);
}

function planOverview(catalog, assignedBusiness, accountPlan = "FREE") {
  const individualProduct = catalog?.products.find(({ id, active }) => id === "individual" && active);
  const individual = Object.fromEntries(Object.entries(PLAN_LIMITS).map(([id, limits]) => {
    const planId = id.toLowerCase().replaceAll("_", "-");
    const plan = individualProduct?.plans.find((item) => item.id === planId && item.active);
    return [id, { ...limits, audience: plan?.conditions.connections || limits.audience }];
  }));
  const businessProduct = catalog?.products.find(({ id, active }) => id === "business" && active);
  const businessPlan = businessProduct?.plans.find(({ id, active }) => id === "business" && active);
  const conditions = businessPlan?.conditions;
  const business = assignedBusiness || (conditions?.connections && {
    decks: conditions.decks, storageMiB: conditions.storageMiB, connections: conditions.connections
  });
  return {
    currentPlan: assignedBusiness ? "BUSINESS" : accountPlan,
    individual,
    business: business ? {
      active: Boolean(assignedBusiness),
      limits: summarizePlanUsage(assignedBusiness ? accountPlan : "FREE", {}, business).limits
    } : null
  };
}

module.exports = {
  baseCatalog: validateCatalog(baseCatalog), applyBusinessQuotaDefaults, availableDemos, availableFullPlans, catalogError, commercialEnabled,
  CONDITION_FIELDS, DEMO_FEATURES, FLOATING_VIDEO, FX, PING, betaAccountFeatureAccess, canUsePing, demoFeatureAccess, demoSnapshot, planOverview, productFeatureAccess, validateCatalog
};
