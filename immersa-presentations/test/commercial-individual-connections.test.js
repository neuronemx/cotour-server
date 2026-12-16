const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const test = require("node:test");
const { WorkspaceRepository } = require("../auth/workspace-repository");
const { CAPABILITIES } = require("../auth/plan-features");
const { PLAN_LIMITS } = require("../auth/plan-limits");
const { baseCatalog, commercialEnabled, FLOATING_VIDEO, FX } = require("../commercial/catalog");
const { DeckPermissions } = require("../commercial/deck-permissions");
const { createMysqlPool } = require("../db/mysql");

test("Beta applies catalog connections, PULSE and Deck-scoped FX to Individual accounts", {
  skip: !(process.env.IMMERSA_TEST_INDIVIDUAL_CONNECTIONS === "1" && commercialEnabled()),
  timeout: 20_000
}, async () => {
  const pool = createMysqlPool();
  const repository = new WorkspaceRepository(pool);
  const permissions = new DeckPermissions(pool);
  const legacyRepository = new WorkspaceRepository(pool, { env: {} });
  const catalog = structuredClone(baseCatalog);
  const individual = catalog.products.find(({ id }) => id === "individual");
  const free = individual.plans.find(({ id }) => id === "free");
  const speaker = individual.plans.find(({ id }) => id === "speaker");
  speaker.capabilities[FLOATING_VIDEO] = true;
  speaker.capabilities[CAPABILITIES.PULSE] = true;
  free.conditions.connections = 2;
  repository.commercialCatalog.readCatalog = async () => ({ revision: 0, catalog });
  const user = { id: "individual-qa-" + randomUUID() };
  const legacyUser = { id: user.id + "-legacy" };
  const deckId = user.id;
  const deckDir = path.join(process.env.IMMERSA_DATA_DIR || path.join(__dirname, "..", "data"), "decks", deckId);
  const origin = "http://127.0.0.1:" + process.env.PORT;
  const io = require(path.join(path.dirname(require.resolve("socket.io")), "../client-dist/socket.io.js"));
  const sockets = [];

  async function join(event, role = "audience", targetDeck = deckId) {
    const socket = io(origin, { transports: ["websocket"], reconnection: false });
    sockets.push(socket);
    let timer;
    try {
      return await new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error("No se recibió " + event)), 4000);
        socket.once("connect_error", reject);
        socket.once(event, resolve);
        socket.once("connect", () => socket.emit("join_presentation", {
          role, deck: targetDeck, session: targetDeck, audienceId: randomUUID()
        }));
      });
    } finally {
      clearTimeout(timer);
    }
  }

  try {
    const legacy = await legacyRepository.ensurePersonalWorkspace(legacyUser);
    const [workspace, retry] = await Promise.all([
      repository.ensurePersonalWorkspace(user), repository.ensurePersonalWorkspace(user)
    ]);
    assert.deepEqual(workspace, retry);
    const account = { userId: user.id, workspaceId: workspace.id };
    assert.equal((await repository.getPlanUsage(account)).limits.audience, 2);
    free.conditions.connections = 3;
    free.capabilities[FX] = true;
    free.capabilities[CAPABILITIES.PULSE] = true;
    assert.deepEqual(await repository.ensurePersonalWorkspace(user), workspace);
    assert.equal((await repository.getPlanUsage(account)).limits.audience, 2);

    await fs.mkdir(deckDir);
    await fs.writeFile(path.join(deckDir, "manifest.json"), JSON.stringify({
      session_id: deckId, title: "Individual QA", slides: [{ src: "slides/test.png" }]
    }));
    assert.equal((await repository.reserveDeck({
      ...account, deckId, sessionId: deckId, sourceSizeBytes: 1024
    })).limits.audience, 2);
    assert.equal((await join("audience_count")), 1);
    assert.equal((await join("audience_count")), 2);
    assert.equal((await join("plan:audience_limit")).limit, 2);
    const freeMedia = (await join("plan:features", "presenter")).capabilities;
    assert.equal(freeMedia[FLOATING_VIDEO], false);
    assert.equal(freeMedia[FX], false);
    assert.equal(freeMedia[CAPABILITIES.PULSE], false);
    await join("pulse:unavailable", "presenter");
    const secondDeckId = deckId + "-second";
    await repository.reserveDeck({ ...account, deckId: secondDeckId, sessionId: secondDeckId, sourceSizeBytes: 1024 });
    const expiresAt = new Date(Date.now() + 60_000);
    const grant = { workspaceId: workspace.id, deckId, capability: FX, expiresAt: expiresAt.toISOString(), actor: user.id };
    await assert.rejects(permissions.grant({ ...grant, workspaceId: legacy.id }), { statusCode: 404 });
    await permissions.grant(grant);
    await permissions.grant(grant);
    const grants = await permissions.list(workspace.id);
    assert.equal(grants.length, 1);
    const [permission] = grants;
    assert.equal(permission.revokedAt, null);
    assert.equal(await permissions.activeUntil(secondDeckId, FX), 0);
    assert.equal(await permissions.activeUntil(deckId, FLOATING_VIDEO), 0);
    const withGrant = await join("plan:features", "presenter");
    assert.equal(withGrant.temporaryFxUntil, expiresAt.getTime());
    assert.equal(withGrant.capabilities[FLOATING_VIDEO], false);
    assert.equal((await join("plan:features", "presenter", secondDeckId)).temporaryFxUntil, 0);
    await assert.rejects(permissions.revoke({ workspaceId: legacy.id, id: permission.id, actor: user.id }), { statusCode: 404 });
    const revoke = { workspaceId: workspace.id, id: permission.id, actor: user.id };
    assert.equal(await permissions.revoke(revoke), deckId);
    assert.equal(await permissions.revoke(revoke), null);
    assert.equal((await join("plan:features", "presenter")).temporaryFxUntil, 0);
    assert.ok((await permissions.list(workspace.id))[0].revokedAt);
    await permissions.grant(grant);
    await pool.execute(
      "UPDATE commercial_deck_permissions SET expires_at = UTC_TIMESTAMP(3) WHERE workspace_id = ? AND deck_id = ? AND revoked_at IS NULL",
      [workspace.id, deckId]
    );
    assert.equal((await join("plan:features", "presenter")).temporaryFxUntil, 0);
    for (const socket of sockets.splice(0)) socket.disconnect();

    for (const [plan, limit] of [["SPEAKER", 75], ["SPEAKER_PRO", 150]]) {
      const current = await repository.changePlan({ workspaceId: workspace.id, plan, changedByUserId: user.id });
      assert.equal(current.limits.audience, limit);
      const deckPlan = await repository.getDeckPlanState(deckId);
      const pulseEnabled = plan === "SPEAKER";
      assert.equal(deckPlan.individualAudienceLimit, limit);
      assert.deepEqual(deckPlan.individualMedia, { [FLOATING_VIDEO]: pulseEnabled, [FX]: false });
      assert.equal(deckPlan.individualPulse, pulseEnabled);
      const media = (await join("plan:features", "screen")).capabilities;
      assert.equal(media[FLOATING_VIDEO], pulseEnabled);
      assert.equal(media[FX], false);
      assert.equal(media[CAPABILITIES.PULSE], pulseEnabled);
      assert.equal(media[CAPABILITIES.METRICS_BASIC], true);
      await join(pulseEnabled ? "pulse:available" : "pulse:unavailable");
      const legacyPlan = await repository.changePlan({ workspaceId: legacy.id, plan, changedByUserId: user.id });
      assert.equal(legacyPlan.limits.audience, PLAN_LIMITS[plan].audience);
      assert.deepEqual(await repository.ensurePersonalWorkspace(legacyUser), { id: legacy.id, plan });
    }
  } finally {
    for (const socket of sockets) socket.disconnect();
    try {
      await pool.execute("DELETE FROM workspaces WHERE personal_owner_user_id IN (?, ?)", [user.id, legacyUser.id]);
      await fs.rm(deckDir, { recursive: true, force: true });
    } finally {
      await pool.end();
    }
  }
});
