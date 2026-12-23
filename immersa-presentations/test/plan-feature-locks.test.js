const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const {
  CAPABILITIES,
  featureAccessForPlan,
  canUseFeature,
  requiredCapabilityForControllerEvent,
  isPaidMetricsEvent,
  changedDeckCapabilities
} = require("../auth/plan-features");
const { WorkspaceRepository, pendingDowngrade } = require("../auth/workspace-repository");
const { createBetterAuthCompatibilityBridge } = require("../auth/better-auth-bridge");
const { BETA_ENVIRONMENT_ID } = require("../auth/commercial-capabilities");
const { liveShopTester } = require("../live-shop-config");

test("FREE, SPEAKER and SPEAKER PRO expose the approved capability matrix", () => {
  const free = featureAccessForPlan("free");
  assert.equal(free.plan, "FREE");
  assert.equal(canUseFeature(free, CAPABILITIES.ACCESS_SCREEN), true);
  assert.equal(canUseFeature(free, CAPABILITIES.ACCESS_BACKSTAGE), false);
  assert.equal(canUseFeature(free, CAPABILITIES.POLLS_RUN), false);
  assert.equal(canUseFeature(free, CAPABILITIES.MULTILANGUAGE_MANAGE), false);

  const speaker = featureAccessForPlan("speaker");
  for (const capability of [
    CAPABILITIES.ACCESS_BACKSTAGE,
    CAPABILITIES.POLLS_CONFIGURE,
    CAPABILITIES.POLLS_RUN,
    CAPABILITIES.QNA_RUN,
    CAPABILITIES.METRICS_BASIC
  ]) assert.equal(canUseFeature(speaker, capability), true, capability);
  assert.equal(canUseFeature(speaker, CAPABILITIES.MULTILANGUAGE_MANAGE), true);
  for (const capability of [
    CAPABILITIES.RAFFLES_RUN,
    CAPABILITIES.TRIVIA_RUN,
    CAPABILITIES.ASSESSMENTS_RUN,
    CAPABILITIES.METRICS_EXPORT,
    CAPABILITIES.GAMES_RUN
  ]) assert.equal(canUseFeature(speaker, capability), false, capability);

  const pro = featureAccessForPlan("speaker-pro");
  for (const capability of [
    CAPABILITIES.RAFFLES_RUN,
    CAPABILITIES.TRIVIA_RUN,
    CAPABILITIES.ASSESSMENTS_RUN,
    CAPABILITIES.METRICS_EXPORT,
    CAPABILITIES.BRANDING_CUSTOM
  ]) assert.equal(canUseFeature(pro, capability), true, capability);
  assert.equal(canUseFeature(pro, CAPABILITIES.GAMES_RUN), false);
  assert.equal(canUseFeature(pro, CAPABILITIES.MULTILANGUAGE_MANAGE), true);
});

test("controller events resolve to an exact plan capability", () => {
  assert.equal(requiredCapabilityForControllerEvent("interaction:launch"), CAPABILITIES.POLLS_RUN);
  assert.equal(requiredCapabilityForControllerEvent("qna:set_open"), CAPABILITIES.QNA_RUN);
  assert.equal(requiredCapabilityForControllerEvent("raffle:create"), CAPABILITIES.RAFFLES_RUN);
  assert.equal(requiredCapabilityForControllerEvent("interaction:execution:open"), CAPABILITIES.TRIVIA_RUN);
  assert.equal(requiredCapabilityForControllerEvent("games:queue:start"), CAPABILITIES.GAMES_RUN);
  assert.equal(requiredCapabilityForControllerEvent("slide_next"), "");
});

test("presentation lifecycle is available independently of basic Metrics", () => {
  assert.equal(isPaidMetricsEvent("presentation:lifecycle:start"), false);
  assert.equal(isPaidMetricsEvent("presentation:lifecycle:finish"), false);
  assert.equal(isPaidMetricsEvent("presentation:lifecycle:request"), false);
});

test("Deck writes are checked per interaction family", () => {
  const current = {
    interactions: [{ id: "poll-1", prompt: "Actual" }],
    contests: [{ id: "contest-1" }],
    assessments: []
  };
  assert.deepEqual(changedDeckCapabilities({
    interactions: current.interactions,
    videos: [{ id: "video-1", slide_id: "slide-001" }],
    hidden_slide_ids: ["slide-002"]
  }, current), []);
  assert.deepEqual(changedDeckCapabilities({ interactions: [] }, current), [CAPABILITIES.POLLS_CONFIGURE]);
  assert.deepEqual(changedDeckCapabilities({ contests: [] }, current), [CAPABILITIES.TRIVIA_RUN]);
  assert.deepEqual(changedDeckCapabilities({ prompter: { 'slide-001': { es: 'Hola', en: 'Hello' } } }, { prompter: { 'slide-001': 'Hola' } }), [CAPABILITIES.MULTILANGUAGE_MANAGE]);
  assert.deepEqual(changedDeckCapabilities({ prompter: { 'slide-001': 'Hola' } }, { prompter: { 'slide-001': 'Hola' } }), []);
});

test("workspace plan is resolved from the Deck owner rather than the access link", async () => {
  const calls = [];
  const repository = new WorkspaceRepository({
    async execute(sql, params) {
      calls.push({ sql, params });
      return [[{ plan: "SPEAKER" }]];
    }
  });
  assert.equal(await repository.getDeckPlan("deck-a"), "SPEAKER");
  assert.match(calls[0].sql, /FROM decks d[\s\S]+INNER JOIN workspaces w/);
  assert.deepEqual(calls[0].params, ["deck-a"]);
});

test("Beta demo unlocks features only for the verified test account and its own decks, with the original plan and quotas", async () => {
  const env = {
    RAILWAY_ENVIRONMENT_ID: BETA_ENVIRONMENT_ID,
    IMMERSA_BETA_DEMO_EMAIL: "tester@example.com",
    IMMERSA_LIVE_SHOP_BETA_ENABLED: "true"
  };
  const ownUser = { id: "tester", email: "Tester@Example.com", emailVerified: true };
  const otherUser = { id: "other", email: "other@example.com", emailVerified: true };
  const planUsage = { plan: "FREE", limits: { decks: 2, audience: 25 } };
  const pool = {
    async execute(sql, [deckId]) {
      assert.match(sql, /LEFT JOIN `user` u ON u.id = w.personal_owner_user_id/);
      const user = deckId.startsWith("own-") ? ownUser : otherUser;
      return [[{ plan: "FREE", owner_id: user.id, owner_email: user.email, owner_email_verified: Number(user.emailVerified) }]];
    }
  };
  const bridgeFor = (environment) => {
    const workspaces = new WorkspaceRepository(pool, { env: environment });
    workspaces.getPlanUsage = async () => planUsage;
    return createBetterAuthCompatibilityBridge({
      enabled: true, env: environment, databaseFactory: () => pool,
      loadRuntime: () => ({ createBetterAuthRuntime: () => ({ workspaces }) }),
      emailSenderFactory: () => null
    });
  };
  const beta = bridgeFor(env);
  for (const deck of ["own-current", "own-future"]) {
    const access = await beta.getDeckFeatureAccess(deck);
    assert.equal(access.plan, "FREE");
    assert.equal(access.betaDemo, true);
    for (const feature of ["polls.configure", "cards.ping", "sponsors", "floating-video", "fx", "games.run", "metrics.basic", CAPABILITIES.PULSE]) {
      assert.equal(access.capabilities[feature], true, feature);
    }
  }
  assert.equal((await beta.getDeckFeatureAccess("other-deck")).capabilities["polls.configure"], false);
  const account = { user: ownUser, workspace: { id: "test" } };
  const usage = await beta.getPlanUsage({ accountContext: account });
  assert.deepEqual(usage.limits, planUsage.limits);
  assert.equal(usage.plan, "FREE");
  assert.equal(usage.capabilities["cards.ping"], true);
  const unverified = { ...ownUser, emailVerified: false };
  assert.equal((await beta.getPlanUsage({ accountContext: { ...account, user: unverified } })).betaDemo, undefined);
  const main = bridgeFor({ ...env, RAILWAY_ENVIRONMENT_ID: "production" });
  assert.equal((await main.getDeckFeatureAccess("own-current")).betaDemo, undefined);
  const pulseOff = bridgeFor({ ...env, IMMERSA_PULSE_ENABLED: "false" });
  assert.equal((await pulseOff.getDeckFeatureAccess("own-current")).capabilities[CAPABILITIES.PULSE], false);
  assert.equal(liveShopTester(ownUser, env), true);
  assert.equal(liveShopTester(unverified, env), false);
  assert.equal(liveShopTester(otherUser, env), false);
});

test("manual plan changes reject invalid plans before opening a transaction", async () => {
  let connectionRequested = false;
  const repository = new WorkspaceRepository({
    async getConnection() {
      connectionRequested = true;
      throw new Error("must not connect");
    }
  });
  await assert.rejects(
    repository.changePlan({ workspaceId: "workspace-a", plan: "ENTERPRISE", changedByUserId: "admin-a" }),
    (error) => error.code === "INVALID_PLAN" && error.statusCode === 400
  );
  assert.equal(connectionRequested, false);
});

test("pending downgrade reports the exact cleanup without changing the active plan", () => {
  const pending = pendingDowngrade({
    pending_plan: "FREE",
    pending_plan_requested_at: "2026-08-13",
    pending_plan_deadline_at: new Date(Date.now() + 60_000)
  }, {
    decks: 5,
    storageBytes: 70 * 1024 * 1024
  });
  assert.equal(pending.targetPlan, "FREE");
  assert.equal(pending.excess.decks, 3);
  assert.equal(pending.excess.storageBytes, 20 * 1024 * 1024);
  assert.equal(pending.ready, false);
  assert.equal(pending.adjustmentRequired, false);
  const expired = pendingDowngrade({ pending_plan: "FREE", pending_plan_deadline_at: new Date(Date.now() - 60_000) }, {});
  assert.equal(expired.adjustmentRequired, true);
  assert.equal(expired.state, "adjustment_required");
});

test("an over-limit downgrade is persisted and finishes after the user removes the excess", async () => {
  const calls = [];
  const connection = {
    async beginTransaction() { calls.push("begin"); },
    async commit() { calls.push("commit"); },
    async rollback() { calls.push("rollback"); },
    release() { calls.push("release"); },
    async execute(sql, params) {
      calls.push({ sql, params });
      if (/FROM workspaces WHERE id/.test(sql)) return [[{ id: "workspace-a", plan: "SPEAKER" }]];
      if (/COUNT\(\*\) AS deck_count/.test(sql)) return [[{ deck_count: 5, storage_bytes: 70 * 1024 * 1024 }]];
      return [{ affectedRows: 1 }];
    }
  };
  const repository = new WorkspaceRepository({ async getConnection() { return connection; } });
  const result = await repository.changePlan({
    workspaceId: "workspace-a",
    plan: "FREE",
    changedByUserId: "admin-a",
    note: "Solicitud"
  });
  assert.equal(result.plan, "SPEAKER");
  assert.equal(result.pendingDowngrade.targetPlan, "FREE");
  assert.equal(result.pendingDowngrade.excess.decks, 3);
  assert.ok(calls.some((call) => /SET pending_plan = \?/.test(call.sql || "")));
  assert.equal(calls.some((call) => /INSERT INTO workspace_plan_changes/.test(call.sql || "")), false);

  calls.length = 0;
  connection.execute = async (sql, params) => {
    calls.push({ sql, params });
    if (/SELECT w\.id, w\.plan, w\.pending_plan[\s\S]*FROM decks d/.test(sql)) return [[{
      id: "workspace-a",
      plan: "SPEAKER",
      pending_plan: "FREE",
      pending_plan_requested_by_user_id: "admin-a",
      pending_plan_note: "Solicitud"
    }]];
    if (/COUNT\(\*\) AS deck_count/.test(sql)) return [[{ deck_count: 2, storage_bytes: 30 * 1024 * 1024 }]];
    return [{ affectedRows: 1 }];
  };
  assert.equal(await repository.unregisterDeck("user-a", "deck-3"), true);
  assert.ok(calls.some((call) => /SET plan = \?, pending_plan = NULL/.test(call.sql || "")));
  assert.ok(calls.some((call) => /'pending_cleanup'/.test(call.sql || "")));
});

test("Speaker and Backstage render plan-aware interaction categories", () => {
  const presenterHtml = read("public/presenter/index.html");
  const presenter = read("public/presenter/presenter.js");
  const stageHtml = read("public/stage/index.html");
  const stage = read("public/stage/stage.js");
  const shell = read("public/shared/interactions-shell.js");
  assert.match(presenterHtml, /id="interactionToggle"/);
  assert.match(presenter, /planAllows/);
  assert.match(presenter, /polls\.run/);
  assert.match(stageHtml, /<strong>Backstage<\/strong>/);
  assert.match(stage, /planAllows/);
  assert.match(stage, /metrics\.basic/);
  assert.match(shell, /polls: "SPEAKER"/);
  assert.match(shell, /raffles: "SPEAKER PRO"/);
});

test("server enforces capabilities independently of the client", () => {
  const server = read("server.js");
  assert.match(server, /socket\.use\(\(\[eventName\], next\) =>/);
  assert.match(server, /requiredCapabilityForControllerEvent\(eventName\)/);
  assert.match(server, /socket\.emit\("plan:feature_locked"/);
  assert.match(server, /requireDeckFeature\(CAPABILITIES\.METRICS_BASIC\)/);
  assert.match(server, /requireDeckFeature\(CAPABILITIES\.METRICS_EXPORT\)/);
  assert.match(server, /changedDeckCapabilities\(req\.body, current\)/);
  assert.match(server, /requireRequestedRoleFeature/);
  assert.match(server, /ACCOUNT_ADJUSTMENT_REQUIRED/);
  assert.match(server, /currentFeatureAccess\.adjustmentRequired/);
});

test("Speaker Pro activity history cannot be read with basic Speaker Metrics", () => {
  const server = read("server.js");
  assert.match(
    server,
    /app\.get\("\/api\/decks\/:deckId\/knowledge-activities\/history", \.\.\.requireDeckAccount, requireDeckFeature\(CAPABILITIES\.METRICS_EXPORT\)/
  );
  assert.doesNotMatch(
    server,
    /app\.get\("\/api\/decks\/:deckId\/knowledge-activities\/history", \.\.\.requireDeckAccount, requireDeckFeature\(CAPABILITIES\.METRICS_BASIC\)/
  );
});

test("Home keeps the plan sections visible and filters Asistente on FREE", () => {
  const home = read("public/home/index.html");
  const source = read("public/home/home.js");
  assert.match(home, /id="deckTabParticipation"/);
  assert.match(home, /id="deckTabMetrics"/);
  assert.match(source, /deckTabParticipation\.dataset\.planEnabled = String\(participationEnabled\)/);
  assert.match(source, /enabled = participationEnabled \|\| demoMasterEnabled/);
  assert.match(source, /access\.backstage/);
  assert.match(source, /Asistente/);
});

test("Participation and Tarjetas open only for entitled Decks on a Free account", async () => {
  const html = read("public/home/index.html");
  assert.match(html, /id="deckTabSelfie"[^>]*\bdisabled aria-disabled="true"/);
  const source = read("public/home/home.js");
  const scopedControls = source.slice(source.indexOf("function capabilityEnabled("), source.indexOf("function currentPlanBlockMessage("));
  const tab = { disabled: true, dataset: {}, setAttribute() {} };
  const pingTab = { disabled: true, setAttribute() {} };
  const pending = new Map();
  const context = {
    planUsage: featureAccessForPlan("FREE"), detailDeck: null,
    detailParticipationRequest: 0, detailParticipationAccess: null,
    deckTabParticipation: tab, deckTabSelfie: pingTab, deckTabMetrics: null,
    fetch: (url) => new Promise((resolve) => pending.set(url, resolve))
  };
  vm.runInNewContext(scopedControls, context);
  const open = (deckId) => {
    context.detailDeck = { deckId };
    return context.refreshDetailParticipationAccess(context.detailDeck);
  };
  const resolveAccess = (deckId, capabilities) => pending.get("/api/decks/" + deckId + "/participation-access")({
    ok: true, json: async () => ({ capabilities })
  });
  const full = open("full-deck");
  assert.equal(pingTab.disabled, true);
  resolveAccess("full-deck", { "polls.configure": true, "trivia.run": true, "assessments.run": true, "cards.ping": true });
  await full;
  assert.equal(tab.disabled, false);
  assert.equal(pingTab.disabled, false);
  const grant = open("full-deck");
  const free = open("free-deck");
  assert.equal(pingTab.disabled, true);
  resolveAccess("free-deck", context.planUsage.capabilities);
  await free;
  resolveAccess("full-deck", { "polls.configure": true, "cards.ping": true });
  await grant;
  assert.equal(tab.disabled, true);
  assert.equal(pingTab.disabled, true);

  const editor = read("public/home/interactions-editor.js");
  assert.match(editor, /window\.loadDeckParticipationAccess\(deck\)/);
  const server = read("server.js");
  assert.match(server, /app\.get\("\/api\/decks\/:deckId\/participation-access", \.\.\.requireDeckAccount/);
});

test("Participation locks Speaker Pro editors before their forms can open", () => {
  const editor = read("public/home/interactions-editor.js");
  assert.match(editor, /canConfigure\("assessments\.run"\)/);
  assert.match(editor, /canConfigure\("trivia\.run"\)/);
  assert.match(editor, /moduleCardMarkup\("assessments", "Evaluaciones"[\s\S]+enabled: assessmentsEnabled/);
  assert.match(editor, /moduleCardMarkup\("contests", "Trivias"[\s\S]+enabled: contestsEnabled/);
  assert.match(editor, /interaction-form-status/);
  assert.doesNotMatch(editor, /moduleCardMarkup\("contests", "Concursos"/);
});

test("Home explains how to resolve limits exceeded after a downgrade", () => {
  const home = read("public/home/home.js");
  const repository = read("auth/workspace-repository.js");
  const admin = read("public/admin/accounts.js");
  const migration = read("db/migrations/013_pending_plan_downgrades.sql");
  const graceMigration = read("db/migrations/014_plan_downgrade_grace_period.sql");
  assert.match(home, /Solicitaste cambiar a/);
  assert.match(home, /pendingDowngrade/);
  assert.match(home, /excessDecks = Math\.max\(0, usedDecks - deckLimit\)/);
  assert.match(home, /Actualmente tienes/);
  assert.match(home, /elimina " \+ excessDecks \+ " Deck/);
  assert.match(home, /para ajustar tu cuenta/);
  assert.match(repository, /pending_plan_requested_at/);
  assert.match(repository, /source, changed_by_user_id, note/);
  assert.match(repository, /'pending_cleanup'/);
  assert.match(admin, /Downgrade solicitado/);
  assert.match(migration, /ADD COLUMN pending_plan/);
  assert.match(graceMigration, /pending_plan_deadline_at/);
  assert.match(graceMigration, /plan_downgrade_notifications/);
  assert.match(home, /Ajuste requerido/);
});
