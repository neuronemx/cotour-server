const test = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { once } = require("node:events");
const express = require("express");
const { BusinessBenefits } = require("../commercial/business-benefits");
const { baseCatalog, commercialEnabled, PING } = require("../commercial/catalog");
const { createMysqlPool } = require("../db/mysql");
const { WorkspaceRepository } = require("../auth/workspace-repository");
const { BYTES_PER_MEGABYTE } = require("../auth/plan-limits");
const { createCommercialRouter } = require("../commercial/http");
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

test("Commercial assigns a license from the account form and rejects the obsolete Deck form", async (t) => {
  const app = express().use(express.json());
  const changes = [];
  const assignments = [];
  const actor = "admin";
  const company = randomUUID();
  const body = { assigneeWorkspaceId: randomUUID(), startsOn: "2026-12-16" };
  app.use(createCommercialRouter({
    repository: {},
    businessBenefits: {
      async assignSeat(assignment) {
        assignments.push(assignment);
        return { seat: { id: "qa-seat" }, changedDecks: ["existing-deck"] };
      }
    },
    requirePage: (_req, _res, next) => next(),
    requireAccount: (req, _res, next) => { req.accountContext = { user: { id: actor } }; next(); },
    requireAdmin: (_req, _res, next) => next(),
    onBusinessSeatChange: (ids) => changes.push(ids)
  }));
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const update = (values) => fetch("http://127.0.0.1:" + server.address().port + "/api/admin/commercial/business/" + company + "/seat", {
    method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values)
  });
  assert.equal((await update({ ...body, deckIds: ["existing-deck"] })).status, 400);
  assert.equal((await update(body)).status, 200);
  assert.deepEqual(assignments, [{ ...body, workspaceId: company, actor }]);
  assert.deepEqual(changes, [["existing-deck"]]);
});

test("Beta assigns one Business seat to a whole account, including newly uploaded Decks", {
  skip: !(process.env.IMMERSA_TEST_BUSINESS_SEATS === "1" && commercialEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const catalog = structuredClone(baseCatalog);
  const business = catalog.products.find((product) => product.id === "business");
  const plan = business.plans[0];
  delete plan.conditions.decks;
  delete plan.conditions.storageMiB;
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog }) });
  const [company, otherCompany, first, second] = Array.from({ length: 4 }, () => randomUUID());
  const workspaces = [company, otherCompany, first, second];
  const actor = "seat-qa-" + company;
  const decks = [actor + "-one", actor + "-two", actor + "-personal"];
  const startsOn = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  try {
    for (const id of workspaces) {
      await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [id, actor + "-" + id]);
    }
    const addDeck = (deckId, owner) => pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
      [deckId, owner, deckId, actor]);
    await benefits.register({ workspaceId: company, startsOn, licenseCount: 1, actor });
    await benefits.register({ workspaceId: otherCompany, startsOn, licenseCount: 1, actor });
    const assign = (assigneeWorkspaceId, buyer = company) => benefits.assignSeat({
      workspaceId: buyer, startsOn, assigneeWorkspaceId, actor
    });
    await assert.rejects(assign(randomUUID()), { statusCode: 404 });
    const assignments = await Promise.allSettled([assign(first), assign(second)]);
    assert.equal(assignments.filter((entry) => entry.status === "fulfilled").length, 1);
    assert.equal(assignments.find((entry) => entry.status === "rejected").reason.statusCode, 409);
    const { seat, changedDecks } = assignments.find((entry) => entry.status === "fulfilled").value;
    assert.deepEqual(changedDecks, []);
    const owner = seat.assigneeWorkspaceId;
    const unlicensed = owner === first ? second : first;
    assert.deepEqual(await benefits.activeSeatForWorkspace(owner), { plan: "Business", connections: 50 });
    assert.equal(await benefits.activeSeatForWorkspace(company), null);
    assert.equal(await benefits.activeSeatForWorkspace(unlicensed), null);
    await addDeck(decks[0], owner);
    await addDeck(decks[1], owner);
    await addDeck(decks[2], unlicensed);
    const active = await benefits.activeSeat(decks[0]);
    assert.equal(active.seatId, seat.id);
    assert.equal(active.conditions.connections, 50);
    assert.equal(active.capabilities.fx, true);
    assert.equal(active.capabilities.sponsors, false);
    assert.equal(active.capabilities[PING], false);
    business.capabilities[PING] = true;
    plan.conditions.connections = 75;
    const updated = await benefits.activeSeat(decks[0]);
    assert.equal(updated.capabilities[PING], true);
    assert.equal(updated.conditions.connections, 50);
    assert.equal((await benefits.activeSeatForWorkspace(owner)).connections, 50);
    plan.capabilities[PING] = false;
    assert.equal((await benefits.activeSeat(decks[0])).capabilities[PING], false);
    assert.equal((await benefits.activeSeat(decks[1])).seatId, seat.id);
    assert.equal(await benefits.activeSeat(decks[2]), null);
    assert.equal((await assign(owner)).seat.id, seat.id);
    assert.equal((await benefits.listSeats(company)).length, 1);
    await assert.rejects(assign(owner, otherCompany), { statusCode: 409 });
    assert.deepEqual((await benefits.releaseSeat({ workspaceId: company, id: seat.id, actor })).changedDecks, decks.slice(0, 2));
    assert.equal(await benefits.activeSeat(decks[0]), null);
    assert.equal(await benefits.activeSeat(decks[1]), null);
    assert.equal(await benefits.activeSeatForWorkspace(owner), null);

    const overlapping = await Promise.allSettled([assign(unlicensed), assign(unlicensed, otherCompany)]);
    assert.equal(overlapping.filter((result) => result.status === "fulfilled").length, 1);
    assert.equal(overlapping.find((result) => result.status === "rejected").reason.statusCode, 409);
    const { seat: reallocated } = overlapping.find((result) => result.status === "fulfilled").value;
    assert.equal((await benefits.activeSeat(decks[2])).seatId, reallocated.id);
  } finally {
    try {
      await pool.execute("DELETE FROM commercial_business_seats WHERE contract_workspace_id IN (?, ?)", [company, otherCompany]);
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id IN (?, ?)", [company, otherCompany]);
      await pool.execute("DELETE FROM workspaces WHERE id IN (?, ?, ?, ?) AND personal_owner_user_id LIKE ?", [...workspaces, actor + "-%"]);
    } finally {
      await pool.end();
    }
  }
});

test("Business uses the same account quotas for Home, creation and replacement", {
  skip: !(process.env.IMMERSA_TEST_BUSINESS_SEATS === "1" && commercialEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const repository = new WorkspaceRepository(pool);
  const catalog = structuredClone(baseCatalog);
  const plan = catalog.products.find(({ id }) => id === "business").plans[0];
  delete plan.conditions.decks;
  delete plan.conditions.storageMiB;
  repository.commercialCatalog.readCatalog = async () => ({ revision: 0, catalog });
  const benefits = repository.businessBenefits;
  const userId = "quota-qa-" + randomUUID();
  const startsOn = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const workspaceIds = [];
  try {
    const company = await repository.ensurePersonalWorkspace({ id: userId + "-company" });
    workspaceIds.push(company.id);
    const account = await repository.ensurePersonalWorkspace({ id: userId });
    workspaceIds.push(account.id);
    const payload = { userId, workspaceId: account.id };
    const create = (number, mib) => repository.reserveDeck({
      ...payload, sessionId: userId + "-" + number, deckId: userId + "-" + number,
      sourceSizeBytes: mib * BYTES_PER_MEGABYTE
    });
    const businessContract = { workspaceId: company.id, startsOn, actor: userId };
    await benefits.register({ ...businessContract, licenseCount: 1 });
    assert.equal((await repository.getPlanUsage(payload)).limits.decks, 2);
    await assert.rejects(create(1, 80), { code: "STORAGE_LIMIT_REACHED" });

    const { seat } = await benefits.assignSeat({ ...businessContract, assigneeWorkspaceId: account.id });
    Object.assign(plan.conditions, { decks: 3, storageMiB: 200 });
    const expected = { decks: 3, audience: 50, storageBytes: 200 * BYTES_PER_MEGABYTE };
    const assigned = await repository.getPlanUsage(payload);
    assert.equal(assigned.plan, "FREE");
    assert.equal(assigned.commercialBusiness.plan, "Business");
    assert.deepEqual(assigned.limits, expected);
    assert.deepEqual(assigned.remaining, { decks: 3, storageBytes: expected.storageBytes });

    assert.deepEqual((await create(1, 80)).limits, expected);
    await create(2, 70);
    await create(3, 40);
    await assert.rejects(create(4, 1), { code: "DECK_LIMIT_REACHED", message: /Business/ });
    const replace = (mib) => repository.replaceDeckSource({
      ...payload, deckId: userId + "-3", sourceSizeBytes: mib * BYTES_PER_MEGABYTE
    });
    await assert.rejects(replace(60), { code: "STORAGE_LIMIT_REACHED", message: /Business/ });
    assert.deepEqual((await replace(50)).plan.remaining, { decks: 0, storageBytes: 0 });
    await benefits.releaseSeat({ ...businessContract, id: seat.id });
    const released = await repository.getPlanUsage(payload);
    assert.equal(released.commercialBusiness, undefined);
    assert.equal(released.limits.decks, 2);
    assert.equal(released.usage.decks, 3);
    assert.equal(released.usage.storageBytes, expected.storageBytes);

    const nextStartsOn = new Date(Date.now() - 7 * 86_400_000).toISOString().slice(0, 10);
    await pool.execute("DELETE FROM commercial_business_seats WHERE contract_workspace_id = ?", [company.id]);
    await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id = ?", [company.id]);
    const newContract = { ...businessContract, startsOn: nextStartsOn };
    await benefits.register({ ...newContract, licenseCount: 1 });
    await benefits.assignSeat({ ...newContract, assigneeWorkspaceId: account.id });
    Object.assign(plan.conditions, { decks: 4, storageMiB: 250 });
    assert.deepEqual((await repository.getPlanUsage(payload)).limits, expected);
  } finally {
    try {
      for (const id of workspaceIds) {
        await pool.execute("DELETE FROM commercial_business_seats WHERE contract_workspace_id = ?", [id]);
        await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id = ?", [id]);
        await pool.execute("DELETE FROM workspaces WHERE id = ?", [id]);
      }
    } finally {
      await pool.end();
    }
  }
});

test("Overlapping historical Business seats keep the original scope until one is released", {
  skip: !(process.env.IMMERSA_TEST_BUSINESS_SEATS === "1" && commercialEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog: baseCatalog }) });
  const [buyer, otherBuyer, assignee, seat, otherSeat] = Array.from({ length: 5 }, randomUUID);
  const actor = "legacy-qa-" + buyer;
  const decks = ["first", "second", "new"].map((suffix) => actor + "-" + suffix);
  const startsOn = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  try {
    for (const id of [buyer, otherBuyer, assignee]) {
      await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [id, actor + "-" + id]);
    }
    for (const id of decks) {
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
        [id, assignee, id, actor]);
    }
    for (const [workspaceId, id, deckId] of [[buyer, seat, decks[0]], [otherBuyer, otherSeat, decks[1]]]) {
      await benefits.register({ workspaceId, startsOn, licenseCount: 1, actor });
      await pool.execute(`INSERT INTO commercial_business_seats
        (id, contract_workspace_id, contract_starts_at, assignee_workspace_id, deck_ids, assigned_by_user_id)
        VALUES (?, ?, ?, ?, JSON_ARRAY(?), ?)`,
        [id, workspaceId, new Date(startsOn + "T00:00:00.000Z"), assignee, deckId, actor]);
    }
    assert.equal((await benefits.activeSeat(decks[0])).seatId, seat);
    assert.equal((await benefits.activeSeat(decks[1])).seatId, otherSeat);
    assert.equal(await benefits.activeSeat(decks[2]), null);
    assert.deepEqual((await benefits.releaseSeat({ workspaceId: otherBuyer, id: otherSeat, actor })).changedDecks, [...decks].sort());
    for (const deckId of decks) assert.equal((await benefits.activeSeat(deckId)).seatId, seat);
  } finally {
    try {
      await pool.execute("DELETE FROM commercial_business_seats WHERE contract_workspace_id IN (?, ?)", [buyer, otherBuyer]);
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id IN (?, ?)", [buyer, otherBuyer]);
      await pool.execute("DELETE FROM workspaces WHERE id IN (?, ?, ?) AND personal_owner_user_id LIKE ?", [buyer, otherBuyer, assignee, actor + "-%"]);
    } finally {
      await pool.end();
    }
  }
});
