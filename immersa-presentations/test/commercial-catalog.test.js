const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { once } = require("node:events");
const test = require("node:test");
const express = require("express");
const { createAccessLinkHandlers } = require("../access-links");
const { baseCatalog, availableDemos, commercialAccountsEnabled, commercialEnabled, commercialFullEnabled, demoFeatureAccess, demoSnapshot, planOverview, validateCatalog } = require("../commercial/catalog");
const { CommercialRepository } = require("../commercial/repository");
const { createCommercialRouter } = require("../commercial/http");

function createRepository() {
  const revisions = new Map();
  const demos = new Map();
  const repository = new CommercialRepository({
    async execute(sql, params = []) {
      if (sql.startsWith("INSERT IGNORE INTO commercial_catalog_revisions")) {
        if (!revisions.has(0)) revisions.set(0, { revision: 0, catalog: params[0], actor: "system", created_at: new Date() });
        return [{}];
      }
      if (sql.startsWith("INSERT INTO commercial_catalog_revisions")) {
        const [revision, catalog, actor, restored_from] = params;
        if (revisions.has(revision)) throw Object.assign(new Error("duplicate"), { code: "ER_DUP_ENTRY" });
        revisions.set(revision, { revision, catalog, actor, restored_from, created_at: new Date() });
        return [{}];
      }
      if (sql.startsWith("INSERT INTO commercial_demo_sessions")) {
        const [id, signing_key, product_snapshot, actor, expires_at] = params;
        demos.set(id, { id, signing_key, product_snapshot, actor, expires_at });
        return [{}];
      }
      if (sql.includes("FROM commercial_demo_sessions")) {
        const demo = demos.get(params[0]);
        return [demo?.expires_at > new Date() ? [demo] : []];
      }
      if (sql.includes("WHERE revision = ?")) return [[revisions.get(params[0])].filter(Boolean)];
      const ordered = [...revisions.values()].reverse();
      return [sql.endsWith("LIMIT 1") ? ordered.slice(0, 1) : ordered];
    }
  });
  return { repository, demos, revisions };
}

test("the account rollout enables Full in Main while keeping Beta tools in Beta", () => {
  const beta = { RAILWAY_ENVIRONMENT_ID: "9ae7d5ba-2954-4c96-818a-ee918310e20d" };
  const rehearsal = { RAILWAY_ENVIRONMENT_ID: "7c782d5a-b07f-4340-849a-063dd22d016f" };
  const production = { RAILWAY_ENVIRONMENT_ID: "04b64c27-8737-4aae-82d2-1ad5be5d7641" };
  const enabled = { IMMERSA_COMMERCIAL_ACCOUNTS_ENABLED: "true" };
  assert.equal(commercialEnabled(beta), true);
  assert.equal(commercialAccountsEnabled(beta), true);
  assert.equal(commercialFullEnabled(beta), true);
  assert.equal(commercialAccountsEnabled(rehearsal), true);
  assert.equal(commercialEnabled(rehearsal), false);
  assert.equal(commercialFullEnabled(rehearsal), false);
  assert.equal(commercialAccountsEnabled(production), false);
  assert.equal(commercialFullEnabled(production), false);
  assert.equal(commercialAccountsEnabled({ ...production, ...enabled }), true);
  assert.equal(commercialFullEnabled({ ...production, ...enabled }), true);
  assert.equal(commercialEnabled({ ...production, ...enabled }), false);
  assert.equal(commercialAccountsEnabled(enabled), false);
  assert.equal(commercialFullEnabled(enabled), false);
});

test("the commercial catalog has one mode per available product and protects Individual's approved capabilities", () => {
  assert.deepEqual(availableDemos(baseCatalog).map((item) => item.name), ["Beta", "Individual", "Business", "Full"]);
  for (const key of ["sponsors", "floating-video", "fx"]) {
    assert.equal(demoFeatureAccess(demoSnapshot(baseCatalog, "individual")).capabilities[key], false);
    assert.equal(demoFeatureAccess(demoSnapshot(baseCatalog, "full")).capabilities[key], true);
  }
  assert.equal(demoFeatureAccess(demoSnapshot(baseCatalog, "business")).capabilities.sponsors, false);
  assert.equal(demoFeatureAccess(demoSnapshot(baseCatalog, "business")).capabilities["raffles.run"], true);
  assert.equal(demoFeatureAccess(demoSnapshot(baseCatalog, "beta")).capabilities["games.run"], true);
  assert.equal(demoFeatureAccess(demoSnapshot(baseCatalog, "beta")).capabilities["metrics.basic"], false);
});

test("a new product appears dynamically and Individual inherits its configured Speaker Pro exception", () => {
  const draft = structuredClone(baseCatalog);
  draft.products[0].plans.find((item) => item.id === "speaker-pro").capabilities.sponsors = true;
  draft.products.push({ ...draft.products[2], id: "educacion", name: "Educación" });
  const catalog = validateCatalog(draft);
  assert.equal(availableDemos(catalog).at(-1).name, "Educación");
  assert.equal(demoSnapshot(catalog, "individual").capabilities.sponsors, true);
  draft.products[2].plans.find((item) => item.id === "full-300").id = "modified";
  assert.throws(() => validateCatalog(draft), /beneficio/);
});

test("product demos use the first active plan's exceptions and inherit any remaining capabilities", () => {
  const draft = structuredClone(baseCatalog);
  const full = draft.products.find(({ id }) => id === "full");
  const [full300, full500, custom] = full.plans;
  full300.capabilities.sponsors = false;
  full500.capabilities.fx = false;
  assert.equal(demoSnapshot(validateCatalog(draft), "full").capabilities.sponsors, false);
  full300.active = false;
  const demo = demoSnapshot(validateCatalog(draft), "full");
  assert.equal(demo.capabilities.sponsors, true);
  assert.equal(demo.capabilities.fx, false);
  full500.active = false;
  custom.active = false;
  assert.equal(demoSnapshot(validateCatalog(draft), "full").capabilities.fx, true);
});

test("Business gets 25 Decks and 1 GB by default, while Commercial can set each quota", async () => {
  const { repository, revisions } = createRepository();
  const plan = (catalog) => catalog.products.find(({ id }) => id === "business").plans[0];
  assert.deepEqual(plan(baseCatalog).conditions, { connections: 50, decks: 25, storageMiB: 1024 });

  const previous = structuredClone(baseCatalog);
  plan(previous).conditions = { connections: 50, decks: 40 };
  revisions.set(1, { revision: 1, catalog: JSON.stringify(previous) });
  const { catalog } = await repository.readCatalog();
  assert.deepEqual(plan(catalog).conditions, { connections: 50, decks: 40, storageMiB: 1024 });
  assert.deepEqual(plan((await repository.readCatalog(1)).catalog).conditions, { connections: 50, decks: 40 });

  plan(catalog).conditions.storageMiB = 2048;
  await repository.save({ expectedRevision: 1, input: catalog, actor: "admin" });
  assert.deepEqual(plan((await repository.readCatalog()).catalog).conditions, { connections: 50, decks: 40, storageMiB: 2048 });
});

test("the account plans overview uses current offers and each assigned Business license's own limits", () => {
  const standard = planOverview(baseCatalog);
  assert.deepEqual(Object.values(standard.individual), [
    { decks: 2, audience: 25, storageBytes: 50 * 1024 ** 2 },
    { decks: 5, audience: 75, storageBytes: 200 * 1024 ** 2 },
    { decks: 15, audience: 150, storageBytes: 500 * 1024 ** 2 }
  ]);
  assert.deepEqual(standard.business, { active: false, limits: { decks: 25, audience: 50, storageBytes: 1024 ** 3 } });
  const catalog = structuredClone(baseCatalog);
  const products = Object.fromEntries(catalog.products.map((product) => [product.id, product]));
  products.individual.plans.find(({ id }) => id === "speaker").conditions.connections = 90;
  products.business.plans[0].active = false;
  assert.equal(planOverview(catalog).individual.SPEAKER.audience, 90);
  assert.equal(planOverview(catalog).business, null);
  assert.equal(planOverview(null).business, null);
  const assigned = { connections: 60, decks: 30, storageMiB: 2048 };
  assert.equal(planOverview(catalog, assigned, "SPEAKER_PRO").currentPlan, "BUSINESS");
  assert.deepEqual(planOverview(catalog, assigned, "SPEAKER_PRO").business, {
    active: true, limits: { decks: 30, audience: 60, storageBytes: 2 * 1024 ** 3 }
  });
});

test("catalog edits and rollbacks are versioned, and a demo keeps its snapshot and role-scoped links", async () => {
  const { repository, demos } = createRepository();
  const first = await repository.createDemo({ product: "business", actor: "admin" });
  const draft = structuredClone(baseCatalog);
  draft.products[1].plans[0].capabilities.sponsors = true;
  const updates = await Promise.allSettled([
    repository.save({ expectedRevision: 0, input: draft, actor: "admin" }),
    repository.save({ expectedRevision: 0, input: draft, actor: "other" })
  ]);
  assert.equal(updates.filter((update) => update.status === "fulfilled").length, 1);
  assert.equal(updates.find((update) => update.status === "rejected").reason.statusCode, 409);

  const fresh = await repository.createDemo({ product: "business", actor: "admin" });
  const token = (links, role) => links[role].split("/").at(-1);
  const earlier = await repository.resolveDemo(token(first.links, "speaker"));
  assert.equal(earlier.accessLink.commercialDemo.capabilities.sponsors, false);
  for (const role of ["speaker", "stage", "screen", "audience"]) {
    const { accessLink } = await repository.resolveDemo(token(fresh.links, role));
    assert.equal(accessLink.role, role);
    assert.equal(accessLink.commercialDemo.capabilities.sponsors, true);
    assert.notEqual(accessLink.session_id, earlier.accessLink.session_id);
  }
  const original = token(first.links, "speaker");
  assert.equal(await repository.resolveDemo(original.slice(0, -1) + (original.endsWith("0") ? "1" : "0")), null);
  const id = earlier.accessLink.session_id.slice("commercial_".length);
  demos.get(id).expires_at = new Date(0);
  assert.equal(await repository.resolveDemo(original), null);

  const restore = await repository.save({ expectedRevision: 1, input: baseCatalog, actor: "admin", restoredFrom: 0 });
  assert.equal(restore.revision, 2);
  assert.equal((await repository.revisions())[0].restored_from, 0);
});

test("HTTP demos reuse the published Deck without registering a real link or opening another role's controls", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "commercial-beta-test-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const { repository } = createRepository();
  const draft = structuredClone(baseCatalog);
  draft.products.find(({ id }) => id === "full").plans[0].capabilities.sponsors = false;
  await repository.save({ expectedRevision: 0, input: draft, actor: "admin" });
  const publicDir = path.join(root, "public");
  const dataDecksDir = path.join(root, "decks");
  const deck = path.join(dataDecksDir, "immersa-demo");
  await fs.mkdir(deck, { recursive: true });
  await fs.writeFile(path.join(deck, "manifest.json"), JSON.stringify({ deckId: "immersa-demo", session_id: "legacy_demo", slides: [] }));
  for (const role of ["presenter", "stage", "screen", "audience"]) {
    const dir = path.join(publicDir, role);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, "index.html"), "<html><head></head><body>Role fixture</body></html>");
  }

  const glue = createAccessLinkHandlers({
    dataDir: root, dataDecksDir, staticDecksDir: dataDecksDir, publicDir, audienceWelcome: true,
    resolveCommercialDemo: (token) => repository.resolveDemo(token),
    resolveDeckFeatureAccess: (_deck, link) => demoFeatureAccess(link.commercialDemo),
    startScreenExecution: () => assert.fail("Demo attempted to start a production execution")
  });
  const auth = (req, res, next) => {
    if (req.get("x-test-user") !== "admin") return res.sendStatus(403);
    req.accountContext = { user: { id: "admin" } };
    return next();
  };
  const app = express().use(express.json());
  app.use(createCommercialRouter({ repository, requireAccount: auth, requirePage: auth, requireAdmin: auth, demoDeckAvailable: async () => true }));
  app.get("/speaker/:access_token", glue.openRole("speaker", "presenter"));
  app.get("/stage/:access_token", glue.openRole("stage", "stage"));
  app.get("/screen/:access_token", glue.openRole("screen", "screen"));
  app.get("/:public_id", glue.openPublicAudience);
  const server = app.listen(0);
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const origin = "http://127.0.0.1:" + server.address().port;
  assert.equal((await fetch(origin + "/api/admin/commercial")).status, 403);
  const response = await fetch(origin + "/api/admin/commercial/demo", {
    method: "POST", headers: { "Content-Type": "application/json", "x-test-user": "admin" }, body: '{"product":"full"}'
  });
  assert.equal(response.status, 201);
  const { links } = await response.json();
  const sessions = new Set();
  for (const [role, href] of Object.entries(links)) {
    const page = await fetch(origin + href);
    assert.equal(page.status, 200);
    const html = await page.text();
    assert.match(html, /"commercialDemo":\{"product":"full","name":"Full"\}/);
    if (role !== "audience") {
      assert.match(html, /"sponsors":false/);
      assert.match(html, /"floating-video":true/);
    }
    assert.doesNotMatch(html, /"welcome":/);
    sessions.add(html.match(/"session":"(commercial_[a-f0-9]+)"/)?.[1]);
  }
  assert.equal(sessions.size, 1);
  assert.ok([...sessions][0]);
  assert.equal((await fetch(origin + links.screen.replace("/screen/", "/speaker/"))).status, 403);
  await assert.rejects(fs.access(path.join(root, "access-links.json")), { code: "ENOENT" });
});
