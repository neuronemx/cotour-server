const test = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { BusinessBenefits } = require("../commercial/business-benefits");
const { baseCatalog, commercialEnabled } = require("../commercial/catalog");
const { createMysqlPool } = require("../db/mysql");
const { businessAudienceInOtherRooms, canRegisterAudience, unregisterAudience } = require("../audience-registry");

test("50 simultaneous places are shared only by Decks on the same Business license", () => {
  const room = (licenseId, count) => ({
    commercialBusinessAccess: { commercialBusiness: { licenseId } },
    audience: new Map(Array.from({ length: count }, (_, index) => [String(index), { socketId: "socket-" + index }]))
  });
  const opening = room("license-a", 35);
  const closing = room("license-a", 15);
  const independent = room("license-b", 50);
  const sessions = [opening, closing, independent];
  const remainingInClosing = () => 50 - businessAudienceInOtherRooms(sessions, closing, "license-a");
  assert.equal(remainingInClosing(), 15);
  assert.equal(canRegisterAudience(closing, "new-attendee", remainingInClosing()), false);
  assert.equal(canRegisterAudience(closing, "0", remainingInClosing()), true);
  unregisterAudience(opening, "0", "socket-0");
  assert.equal(canRegisterAudience(closing, "new-attendee", remainingInClosing()), true);
  assert.equal(businessAudienceInOtherRooms(sessions, independent, "license-b"), 0);
});

test("Beta spends only one seat under concurrent assignment and removes scope on release", {
  skip: !(process.env.IMMERSA_TEST_BUSINESS_SEATS === "1" && commercialEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog: baseCatalog }) });
  const [company, first, second] = Array.from({ length: 3 }, () => randomUUID());
  const workspaces = [company, first, second];
  const actor = "seat-qa-" + company;
  const decks = [actor + "-one", actor + "-two", actor + "-personal"];
  const startsOn = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  try {
    for (const id of workspaces) {
      await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [id, actor + "-" + id]);
    }
    for (const [index, deckId] of decks.entries()) {
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
        [deckId, index === 1 ? second : first, deckId, actor]);
    }
    await benefits.register({ workspaceId: company, startsOn, licenseCount: 1, actor });
    const assign = (assigneeWorkspaceId, deckIds) => benefits.assignSeat({ workspaceId: company, startsOn, assigneeWorkspaceId, deckIds, actor });
    await assert.rejects(assign(first, [decks[1]]), { statusCode: 404 });
    const assignments = await Promise.allSettled([assign(first, [decks[0]]), assign(second, [decks[1]])]);
    assert.equal(assignments.filter((entry) => entry.status === "fulfilled").length, 1);
    assert.equal(assignments.find((entry) => entry.status === "rejected").reason.statusCode, 409);
    const { seat } = assignments.find((entry) => entry.status === "fulfilled").value;
    const authorized = seat.deckIds[0];
    const active = await benefits.activeSeat(authorized);
    assert.equal(active.seatId, seat.id);
    assert.equal(active.conditions.connections, 50);
    assert.equal(active.capabilities.fx, true);
    assert.equal(active.capabilities.sponsors, false);
    assert.equal(await benefits.activeSeat(decks[2]), null);
    assert.deepEqual((await assign(seat.assigneeWorkspaceId, seat.deckIds)).changedDecks, []);
    assert.equal((await benefits.listSeats(company)).length, 1);
    assert.deepEqual((await benefits.releaseSeat({ workspaceId: company, id: seat.id, actor })).changedDecks, [authorized]);
    assert.equal(await benefits.activeSeat(authorized), null);
    const reallocated = await assign(first, [decks[0], decks[2]]);
    assert.equal((await benefits.activeSeat(decks[2])).seatId, reallocated.seat.id);
  } finally {
    try {
      await pool.execute("DELETE FROM commercial_business_seats WHERE contract_workspace_id = ?", [company]);
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id = ?", [company]);
      await pool.execute("DELETE FROM workspaces WHERE id IN (?, ?, ?) AND personal_owner_user_id LIKE ?", [...workspaces, actor + "-%"]);
    } finally {
      await pool.end();
    }
  }
});
