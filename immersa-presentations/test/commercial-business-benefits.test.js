const test = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { BusinessBenefits, annualPeriod } = require("../commercial/business-benefits");
const { baseCatalog, commercialEnabled, productFeatureAccess } = require("../commercial/catalog");
const { createMysqlPool } = require("../db/mysql");

test("annual benefit dates reject nonexistent dates and close at the next anniversary", () => {
  assert.throws(() => annualPeriod("2026-02-29"), { statusCode: 400 });
  assert.equal(annualPeriod("2026-12-06").ends.toISOString(), "2027-12-06T00:00:00.000Z");
  assert.equal(annualPeriod("2024-02-29").ends.toISOString(), "2025-02-28T00:00:00.000Z");
});

test("a real event retains metrics and honors catalog overrides in frontend and backend flags", () => {
  const access = productFeatureAccess({ capabilities: { sponsors: false, "floating-video": true, "polls.run": false } });
  assert.equal(access.features.metrics, true);
  assert.equal(access.features["polls.configure"], false);
  assert.equal(access.capabilities["polls.run"], false);
  assert.equal(access.capabilities.sponsors, false);
  assert.equal(access.features["floating-video"], true);
  assert.equal(productFeatureAccess({ capabilities: {
    "polls.run": false, "qna.run": false, "trivia.run": false, "raffles.run": false, "cards.ping": true
  } }).features.interactions, true);
});

test("Beta MySQL issues a single annual event even when assignments race", {
  skip: !(process.env.IMMERSA_TEST_BUSINESS_BENEFITS === "1" && commercialEnabled())
}, async () => {
  const pool = createMysqlPool();
  let revision = 0;
  const catalog = structuredClone(baseCatalog);
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision, catalog }) });
  const qualifying = randomUUID();
  const nonQualifying = randomUUID();
  const actor = "business-qa-" + qualifying;
  const deckIds = ["alpha", "beta", "other"].map((id) => actor + "-" + id);
  const now = Date.now();
  const startsOn = new Date(now - 86_400_000).toISOString().slice(0, 10);
  const dates = { startsAt: new Date(now - 1_000).toISOString(), endsAt: new Date(now + 300_000).toISOString() };
  const register = (workspaceId, licenseCount) => benefits.register({ workspaceId, startsOn, licenseCount, actor });
  const assign = (workspaceId, deckId) => benefits.assign({
    workspaceId, deckId, startsOn, actor, ...dates,
    prepareDeck: async () => {}
  });
  try {
    for (const workspace of [qualifying, nonQualifying]) {
      await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [workspace, "qa-" + workspace]);
    }
    for (const [index, deckId] of deckIds.entries()) {
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
        [deckId, index === 2 ? nonQualifying : qualifying, deckId, actor]);
    }
    const twoLicenses = await register(nonQualifying, 2);
    assert.equal(twoLicenses.annualPlan, null);
    assert.equal(twoLicenses.whiteLabel, false);
    await assert.rejects(assign(nonQualifying, deckIds[2]), { statusCode: 409 });
    const threeLicenses = await register(qualifying, 3);
    assert.equal(threeLicenses.connectionsPerLicense, 50);
    assert.equal(threeLicenses.whiteLabel, true);
    assert.deepEqual(threeLicenses.annualPlan, { name: "Full 300", connections: 300 });
    revision++;
    catalog.products.find((entry) => entry.id === "full").plans[0].conditions.connections = 500;
    await assert.rejects(assign(qualifying, deckIds[2]), { statusCode: 404 });
    const attempts = await Promise.allSettled(deckIds.slice(0, 2).map((id) => assign(qualifying, id)));
    assert.equal(attempts.filter((result) => result.status === "fulfilled").length, 1);
    assert.equal(attempts.find((result) => result.status === "rejected").reason.statusCode, 409);
    const { event } = attempts.find((result) => result.status === "fulfilled").value;
    assert.equal((await benefits.activeEvent(event.deckId)).conditions.connections, 300);
    assert.equal(await benefits.activeEvent(deckIds.find((id) => id !== event.deckId)), null);
    assert.deepEqual((await assign(qualifying, event.deckId)).event, event);
    assert.equal((await benefits.list(qualifying)).length, 1);
  } finally {
    try {
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id IN (?, ?)", [qualifying, nonQualifying]);
      await pool.execute("DELETE FROM workspaces WHERE id IN (?, ?) AND personal_owner_user_id IN (?, ?)",
        [qualifying, nonQualifying, "qa-" + qualifying, "qa-" + nonQualifying]);
    } finally {
      await pool.end();
    }
  }
});
