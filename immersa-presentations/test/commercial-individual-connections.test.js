const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const { once } = require("node:events");
const test = require("node:test");
const vm = require("node:vm");
const express = require("express");
const { WorkspaceRepository } = require("../auth/workspace-repository");
const { CAPABILITIES } = require("../auth/plan-features");
const { PLAN_LIMITS } = require("../auth/plan-limits");
const { baseCatalog, commercialEnabled, FLOATING_VIDEO, FX } = require("../commercial/catalog");
const { createCommercialRouter } = require("../commercial/http");
const { TemporaryPermissions } = require("../commercial/temporary-permissions");
const { createMysqlPool } = require("../db/mysql");

test("Main resolves audiovisual access for older Individual Decks and Deck Demo without downgrading paid product access", async () => {
  const source = await fs.readFile(path.join(__dirname, "../server.js"), "utf8");
  const stageAccess = source.slice(source.indexOf("async function getStageFeatureAccess("), source.indexOf("const nonRecordingLifecycleRuntime"));
  const blocked = { [FLOATING_VIDEO]: false, [FX]: false };
  const enabled = { [FLOATING_VIDEO]: true, [FX]: true };
  const legacy = { plan: "FREE", capabilities: {}, features: {} };
  const context = {
    CAPABILITIES, FX, PULSE: CAPABILITIES.PULSE, pulseBetaEnabled: false,
    individualMediaDefaults: blocked,
    TEMPORARY_PERMISSION_FEATURES: blocked,
    getDeckFeatureAccess: async () => legacy,
    eventHubRepository: null,
    temporaryPermissions: null
  };
  vm.runInNewContext(stageAccess, context);
  const resolve = async () => JSON.parse(JSON.stringify(await context.getStageFeatureAccess("qa-deck")));
  assert.deepEqual((await resolve()).capabilities, blocked);
  context.getDeckFeatureAccess = async () => ({ ...legacy, plan: "SPEAKER_PRO" });
  assert.deepEqual((await resolve()).features, blocked);

  const expiresAt = Date.now() + 60_000;
  context.temporaryPermissions = { activeForDeck: async () => ({ [FX]: expiresAt }) };
  assert.deepEqual((await resolve()).temporaryMediaUntil, { [FLOATING_VIDEO]: 0, [FX]: expiresAt });

  for (const product of ["commercialBusiness", "commercialEvent"]) {
    const access = { ...legacy, [product]: {}, capabilities: enabled };
    context.getDeckFeatureAccess = async () => access;
    assert.deepEqual(await resolve(), access);
  }
  context.getDeckFeatureAccess = async () => legacy;
  context.eventHubRepository = { getStageControlForDeck: async () => ({ stageId: "qa-stage" }) };
  const stage = await resolve();
  assert.deepEqual(stage.eventHubStage, { stageId: "qa-stage" });
  for (const feature of Object.keys(blocked)) assert.equal(stage.capabilities[feature], undefined);
});

test("Comercial grants audiovisual permissions to the selected account without a Deck", async (t) => {
  const app = express().use(express.json());
  const grants = [];
  const changes = [];
  app.use(createCommercialRouter({
    repository: {}, businessBenefits: {},
    temporaryPermissions: {
      async grant(options) { grants.push(options); },
      async list() { return []; }
    },
    requirePage: (_req, _res, next) => next(),
    requireAccount: (req, res, next) => {
      if (!req.get("x-test-user")) return res.sendStatus(401);
      req.accountContext = { user: { id: req.get("x-test-user") } };
      return next();
    },
    requireAdmin: (req, res, next) => req.accountContext.user.id === "admin" ? next() : res.sendStatus(403),
    onTemporaryPermissionChange: (change) => changes.push(change)
  }));
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const workspaceId = randomUUID();
  const url = "http://127.0.0.1:" + server.address().port + "/api/admin/commercial/business/" + workspaceId + "/temporary-permissions";
  const expiresAt = new Date(Date.now() + 60_000).toISOString();
  const send = (user, data) => fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json", ...(user ? { "x-test-user": user } : {}) },
    body: JSON.stringify(data)
  });
  assert.equal((await send(null, { capability: FX, expiresAt })).status, 401);
  assert.equal((await send("member", { capability: FX, expiresAt })).status, 403);
  assert.equal((await send("admin", { capability: FX, expiresAt, deckId: "old-form-deck" })).status, 400);
  assert.equal((await send("admin", { capability: FX, expiresAt })).status, 201);
  assert.equal((await send("admin", { capability: FLOATING_VIDEO, expiresAt })).status, 201);
  assert.deepEqual(grants, [FX, FLOATING_VIDEO].map(capability => ({ workspaceId, capability, expiresAt, actor: "admin" })));
  assert.deepEqual(changes, [FX, FLOATING_VIDEO].map(capability => ({ workspaceId, deckId: null, capability })));
});

test("Beta applies catalog connections, PULSE and account-wide temporary audiovisual permissions to Individual accounts", {
  skip: !(process.env.IMMERSA_TEST_INDIVIDUAL_CONNECTIONS === "1" && commercialEnabled()),
  timeout: 20_000
}, async () => {
  const pool = createMysqlPool();
  const repository = new WorkspaceRepository(pool);
  const permissions = new TemporaryPermissions(pool);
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
  const otherUser = { id: user.id + "-other" };
  const deckId = user.id;
  const deckDir = path.join(process.env.IMMERSA_DATA_DIR || path.join(__dirname, "..", "data"), "decks", deckId);
  const origin = "http://127.0.0.1:" + process.env.PORT;
  const io = require(path.join(path.dirname(require.resolve("socket.io")), "../client-dist/socket.io.js"));
  const sockets = [];
  const speakerToken = "a_" + randomUUID().replaceAll("-", "").slice(0, 10);
  const linksPath = path.join(path.dirname(deckDir), "..", "access-links.json");

  async function join(event, role = "audience", targetDeck = deckId, { token, returnSocket } = {}) {
    const socket = io(origin, { transports: ["websocket"], reconnection: false });
    sockets.push(socket);
    let timer;
    try {
      const initial = await new Promise((resolve, reject) => {
        timer = setTimeout(() => reject(new Error("No se recibió " + event)), 4000);
        socket.once("connect_error", reject);
        socket.once(event, resolve);
        socket.once("connect", () => socket.emit("join_presentation", {
          role, deck: targetDeck, session: targetDeck, audienceId: randomUUID(), liveShopToken: token
        }));
      });
      return returnSocket ? socket : initial;
    } finally {
      clearTimeout(timer);
    }
  }

  const readJson = (file, fallback) => fs.readFile(file, "utf8")
    .then(JSON.parse).catch(error => { if (error.code !== "ENOENT") throw error; return fallback; });
  const video = { id: "local:temporary-video", type: "video", name: "Video QA", duration: 5 };

  async function playsOnScreen(speaker, screen, expected) {
    const received = new Promise(resolve => {
      const listener = ({ video: current }) => {
        if (current?.resource?.id === video.id && current.status === "playing") finish(true);
      };
      const timeout = setTimeout(() => finish(false), expected ? 2000 : 350);
      function finish(result) {
        clearTimeout(timeout);
        screen.off("audiovisual:state", listener);
        resolve(result);
      }
      screen.on("audiovisual:state", listener);
    });
    speaker.emit("audiovisual:control", { action: "select", type: "video", resourceId: video.id });
    assert.equal(await received, expected);
  }

  try {
    const legacy = await legacyRepository.ensurePersonalWorkspace(legacyUser);
    const [workspace, retry, otherWorkspace] = await Promise.all([
      repository.ensurePersonalWorkspace(user), repository.ensurePersonalWorkspace(user), repository.ensurePersonalWorkspace(otherUser)
    ]);
    assert.deepEqual(workspace, retry);
    const account = { userId: user.id, workspaceId: workspace.id };
    assert.equal((await repository.getPlanUsage(account)).limits.audience, 2);
    free.conditions.connections = 3;
    free.capabilities[FX] = true;
    free.capabilities[CAPABILITIES.PULSE] = true;
    assert.deepEqual(await repository.ensurePersonalWorkspace(user), workspace);
    assert.equal((await repository.getPlanUsage(account)).limits.audience, 2);
    assert.deepEqual(await repository.listWorkspaceDeckIds(workspace.id), []);
    const expiresAt = new Date(Date.now() + 60_000);
    const grant = { workspaceId: workspace.id, capability: FX, expiresAt: expiresAt.toISOString(), actor: user.id };
    await assert.rejects(permissions.grant({ ...grant, workspaceId: randomUUID() }), { statusCode: 404 });
    await Promise.all([permissions.grant(grant), permissions.grant(grant)]);
    const grants = await permissions.list(workspace.id);
    assert.equal(grants.length, 1);
    const [permission] = grants;
    assert.equal(permission.revokedAt, null);
    assert.equal(permission.deckId, null);
    const videoGrant = { ...grant, capability: FLOATING_VIDEO };
    await permissions.grant(videoGrant);
    const videoPermission = (await permissions.list(workspace.id)).find(entry => entry.capability === FLOATING_VIDEO);

    await fs.mkdir(deckDir);
    await fs.writeFile(linksPath, JSON.stringify([
      ...await readJson(linksPath, []),
      { access_token: speakerToken, role: "speaker", session_id: deckId, active: true }
    ]));
    await fs.writeFile(path.join(deckDir, "manifest.json"), JSON.stringify({
      session_id: deckId, title: "Individual QA", slides: [{ src: "slides/test.png" }]
    }));
    assert.equal((await repository.reserveDeck({
      ...account, deckId, sessionId: deckId, sourceSizeBytes: 1024
    })).limits.audience, 2);
    assert.equal((await join("audience_count")), 1);
    assert.equal((await join("audience_count")), 2);
    assert.equal((await join("plan:audience_limit")).limit, 2);
    const withGrant = await join("plan:features", "presenter");
    const freeMedia = withGrant.capabilities;
    assert.equal(withGrant.temporaryFxUntil, expiresAt.getTime());
    assert.deepEqual(withGrant.temporaryMediaUntil, { [FX]: expiresAt.getTime(), [FLOATING_VIDEO]: expiresAt.getTime() });
    assert.equal(freeMedia[FLOATING_VIDEO], false);
    assert.equal(freeMedia[FX], false);
    assert.equal(freeMedia[CAPABILITIES.PULSE], false);
    await join("pulse:unavailable", "presenter");
    const secondDeckId = deckId + "-second";
    await repository.reserveDeck({ ...account, deckId: secondDeckId, sessionId: secondDeckId, sourceSizeBytes: 1024 });
    assert.deepEqual((await join("plan:features", "presenter", secondDeckId)).temporaryMediaUntil, withGrant.temporaryMediaUntil);
    const otherDeckId = otherUser.id;
    await repository.reserveDeck({
      workspaceId: otherWorkspace.id, userId: otherUser.id, deckId: otherDeckId, sessionId: otherDeckId, sourceSizeBytes: 1024
    });
    assert.deepEqual((await join("plan:features", "presenter", otherDeckId)).temporaryMediaUntil, { [FX]: 0, [FLOATING_VIDEO]: 0 });
    const speakerPage = await fetch(origin + "/speaker/" + speakerToken);
    assert.equal(speakerPage.status, 200);
    assert.match(await speakerPage.text(), new RegExp('"floating-video":' + expiresAt.getTime()));
    const controller = await join("audiovisual:state", "presenter", deckId, { token: speakerToken, returnSocket: true });
    const screen = await join("audiovisual:state", "screen", deckId, { returnSocket: true });
    const library = once(controller, "local-library:updated");
    screen.emit("local-library:publish", { resources: [video] });
    await library;
    await playsOnScreen(controller, screen, true);
    assert.deepEqual(await permissions.revoke({
      workspaceId: workspace.id, id: videoPermission.id, actor: user.id
    }), { workspaceId: workspace.id, deckId: null, capability: FLOATING_VIDEO });
    await playsOnScreen(controller, screen, false);
    assert.equal(await permissions.activeUntil(deckId, FLOATING_VIDEO), 0);
    assert.equal(await permissions.activeUntil(deckId, FX), expiresAt.getTime());
    const oldId = randomUUID();
    const oldExpiresAt = new Date(expiresAt.getTime() - 30_000);
    await pool.execute(
      `INSERT INTO commercial_deck_permissions (id, workspace_id, deck_id, capability, expires_at, granted_by_user_id)
       VALUES (?, ?, ?, ?, ?, ?)`, [oldId, workspace.id, deckId, FX, oldExpiresAt, user.id]
    );
    await assert.rejects(permissions.revoke({ workspaceId: otherWorkspace.id, id: permission.id, actor: user.id }), { statusCode: 404 });
    const revoke = { workspaceId: workspace.id, id: permission.id, actor: user.id };
    assert.deepEqual(await permissions.revoke(revoke), { workspaceId: workspace.id, deckId: null, capability: FX });
    assert.equal(await permissions.revoke(revoke), null);
    assert.equal((await join("plan:features", "presenter", secondDeckId)).temporaryFxUntil, 0);
    assert.equal((await join("plan:features", "presenter")).temporaryFxUntil, oldExpiresAt.getTime());
    assert.deepEqual(await permissions.revoke({ ...revoke, id: oldId }), { workspaceId: workspace.id, deckId, capability: FX });
    assert.equal((await join("plan:features", "presenter")).temporaryFxUntil, 0);
    assert.ok((await permissions.list(workspace.id)).every((entry) => entry.revokedAt));
    await permissions.grant(grant);
    await permissions.grant(videoGrant);
    await pool.execute(
      "UPDATE commercial_account_permissions SET expires_at = UTC_TIMESTAMP(3) WHERE workspace_id = ? AND revoked_at IS NULL",
      [workspace.id]
    );
    assert.deepEqual((await join("plan:features", "presenter")).temporaryMediaUntil, { [FX]: 0, [FLOATING_VIDEO]: 0 });
    await playsOnScreen(controller, screen, false);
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
      await pool.execute("DELETE FROM workspaces WHERE personal_owner_user_id IN (?, ?, ?)", [user.id, legacyUser.id, otherUser.id]);
      await fs.rm(deckDir, { recursive: true, force: true });
      const links = await readJson(linksPath, []);
      if (links.some(link => link.access_token === speakerToken)) {
        await fs.writeFile(linksPath, JSON.stringify(links.filter(link => link.access_token !== speakerToken)));
      }
    } finally {
      await pool.end();
    }
  }
});
