const assert = require("node:assert/strict");
const test = require("node:test");
const { SPONSORS, createCommercialCapabilityResolver } = require("../auth/commercial-capabilities");

const betaEnvironment = "9ae7d5ba-2954-4c96-818a-ee918310e20d";
const assignments = {
  decks: { "business-deck": "business", "individual-deck": "individual", "full-deck": "full" },
  events: { standard: "events", demonstration: "business" }
};

function fixture(config, environment = betaEnvironment) {
  const messages = [];
  const resolver = createCommercialCapabilityResolver({
    env: { RAILWAY_ENVIRONMENT_ID: environment, IMMERSA_COMMERCIAL_PILOT: JSON.stringify(config) },
    logger: { info: (...args) => messages.push(args), warn: (...args) => messages.push(args) }
  });
  const sponsors = (scope) => resolver.allows(SPONSORS, scope, true);
  return { resolver, sponsors, messages };
}

test("observe compares sponsor access once per scope and preserves the legacy result", () => {
  const { resolver, sponsors, messages } = fixture({ ...assignments, mode: "observe" });
  for (const deckId of ["business-deck", "business-deck", "full-deck", "existing-deck"]) {
    assert.equal(sponsors({ deckId }), true);
  }
  assert.equal(resolver.enforcing, false);
  assert.equal(messages.length, 1);
  assert.deepEqual(messages[0][1], {
    scope: "deck:business-deck", product: "business", capability: SPONSORS,
    legacyAllowed: true, proposed: false, mode: "observe"
  });
});

test("enforce applies sponsor availability to the selected deck or event", () => {
  const { sponsors } = fixture({ ...assignments, mode: "enforce" });
  assert.equal(sponsors({ deckId: "business-deck" }), false);
  assert.equal(sponsors({ deckId: "individual-deck" }), false);
  assert.equal(sponsors({ deckId: "full-deck" }), true);
  assert.equal(sponsors({ deckId: "existing-deck" }), true);
  assert.equal(sponsors({ deckId: "business-deck", eventWorkspaceId: "standard" }), true);
  assert.equal(sponsors({ deckId: "full-deck", eventWorkspaceId: "demonstration" }), false);
  assert.equal(sponsors({ deckId: "business-deck", eventWorkspaceId: "existing-event" }), true);
});

test("a product override enables sponsors for Business in both scopes", () => {
  const { sponsors } = fixture({
    ...assignments, mode: "enforce", products: { business: { sponsors: true } }
  });
  assert.equal(sponsors({ deckId: "business-deck" }), true);
  assert.equal(sponsors({ eventWorkspaceId: "demonstration" }), true);
  assert.equal(sponsors({ deckId: "individual-deck" }), false);
});

test("only Beta accepts valid pilot assignments", () => {
  for (const [config, env, warning] of [
    [{ ...assignments, mode: "enforce" }, "production", false],
    [{ ...assignments, mode: "invalid" }, betaEnvironment, true],
    [{ ...assignments, mode: "enforce", products: { business: { sponsors: "false" } } }, betaEnvironment, true]
  ]) {
    const { resolver, sponsors, messages } = fixture(config, env);
    assert.equal(resolver.active, false);
    assert.equal(sponsors({ deckId: "business-deck" }), true);
    assert.equal(messages.length, Number(warning));
  }
});

test("the Individual rollout enforces sponsor access on Decks and keeps Events and commercial demos scoped", () => {
  const resolver = createCommercialCapabilityResolver({
    env: { RAILWAY_ENVIRONMENT_ID: "production", IMMERSA_INDIVIDUAL_CATALOG_ENABLED: "true" }
  });
  const deck = { deckId: "individual-deck" };
  assert.equal(resolver.active, true);
  assert.equal(resolver.enforcing, true);
  assert.equal(resolver.allows(SPONSORS, deck, true), false);
  assert.equal(resolver.allows(SPONSORS, { ...deck, eventWorkspaceId: "live-event" }, true), true);
  assert.equal(resolver.allows(SPONSORS, { ...deck, demo: { capabilities: { [SPONSORS]: true } } }, true), true);
  assert.equal(resolver.allows(SPONSORS, { ...deck, demo: { capabilities: { [SPONSORS]: false } } }, true), false);
  assert.equal(resolver.allows("other", deck, true), true);
});
