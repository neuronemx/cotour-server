const test = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { readFile } = require("node:fs/promises");
const path = require("node:path");
const { once } = require("node:events");
const express = require("express");
const sharp = require("sharp");
const { applyBusinessBrand, prepareBrand, publicBrand } = require("../commercial/white-label");
const { BusinessBenefits } = require("../commercial/business-benefits");
const { baseCatalog, commercialEnabled } = require("../commercial/catalog");
const { createCommercialRouter } = require("../commercial/http");
const { createMysqlPool } = require("../db/mysql");

async function logoFile() {
  const buffer = await sharp({ create: { width: 640, height: 120, channels: 4, background: "#067c71" } }).png().toBuffer();
  return { buffer, originalname: "logo.png", mimetype: "image/png" };
}

const input = { name: '  Mar & <Sol> "Studio" $&  ', primary: "#113355", accent: "#CCDEF0" };

test("normalizes the corporate logo and applies escaped branding in the four signed role templates", async () => {
  await assert.rejects(prepareBrand({ ...input, primary: '#113355;display:none' }), { statusCode: 400 });
  const file = await logoFile();
  await assert.rejects(prepareBrand(input, { ...file, originalname: "logo.svg" }), { statusCode: 400 });
  const brand = await prepareBrand(input, file);
  const info = await sharp(brand.logo).metadata();
  assert.equal(info.format, "webp");
  assert.equal(info.width, 384);
  for (const role of ["presenter", "screen", "stage", "audience"]) {
    const html = await readFile(path.join(__dirname, "..", "public", role, "index.html"), "utf8");
    assert.equal(applyBusinessBrand(html, null), html);
    const page = applyBusinessBrand(html, publicBrand({
      brand_name: brand.name, primary_color: brand.primary, accent_color: brand.accent, logo: brand.logo
    }));
    assert.match(page, /<title>Mar &amp; &lt;Sol&gt; &quot;Studio&quot; \$&amp; · /);
    assert.match(page, /<body data-business-brand[ >]/);
    assert.match(page, /--brand-primary:#113355;--brand-on-primary:#fff;--brand-accent:#ccdef0/);
    assert.match(page, /src="data:image\/webp;base64,/);
    assert.doesNotMatch(page, /src="\/(audience|presenter|stage)\/immersa-mark\.png"/);
    if (role === "screen") assert.match(page, /id="qr"[^\n]*business-brand-qr-logo[^\n]*Mar &amp; &lt;Sol&gt;/);
  }
});

test("commercial branding requires admin authorization and accepts an uploaded logo", async (t) => {
  const app = express().use(express.json());
  const save = [];
  app.use(createCommercialRouter({
    repository: {},
    businessBenefits: {
      async saveWhiteLabel(options) { save.push(options); },
      async whiteLabelConfig() { return { revision: save.length }; }
    },
    requirePage: (_req, _res, next) => next(),
    requireAccount: (req, res, next) => {
      if (!req.get("x-test-user")) return res.sendStatus(401);
      req.accountContext = { user: { id: req.get("x-test-user") } };
      return next();
    },
    requireAdmin: (req, res, next) => req.accountContext.user.id === "admin" ? next() : res.sendStatus(403)
  }));
  const server = app.listen(0);
  await once(server, "listening");
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const workspaceId = randomUUID();
  const url = "http://127.0.0.1:" + server.address().port + "/api/admin/commercial/business/" + workspaceId + "/white-label";
  assert.equal((await fetch(url)).status, 401);
  assert.equal((await fetch(url, { method: "PUT", headers: { "x-test-user": "member" } })).status, 403);
  const form = new FormData();
  for (const [field, value] of Object.entries({ ...input, revision: "0", mode: "save" })) form.set(field, value);
  const file = await logoFile();
  form.set("logo", new Blob([file.buffer], { type: file.mimetype }), file.originalname);
  const response = await fetch(url, { method: "PUT", body: form, headers: { "x-test-user": "admin" } });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).revision, 1);
  assert.equal(save[0].actor, "admin");
  assert.equal(save[0].workspaceId, workspaceId);
  assert.equal(save[0].revision, 0);
  assert.ok(save[0].file.buffer.equals(file.buffer));
});

test("Beta stores company branding revisions and grants the asset to accounts with qualifying Business seats", {
  skip: !(process.env.IMMERSA_TEST_WHITE_LABEL === "1" && commercialEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog: baseCatalog }) });
  const [company, buyer, owner, basicOwner] = Array.from({ length: 4 }, () => randomUUID());
  const actor = "white-label-qa-" + company;
  const decks = [actor + "-brand", actor + "-basic", actor + "-personal", actor + "-new"];
  const startsOn = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const save = (revision, options) => benefits.saveWhiteLabel({ workspaceId: company, revision, input, actor, ...options });
  const branding = async (deck) => benefits.whiteLabelForDeckAccess((await benefits.activeSeat(deck))?.whiteLabelWorkspaceId);
  try {
    for (const id of [company, buyer, owner, basicOwner]) {
      await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [id, actor + "-" + id]);
    }
    for (const [index, deckId] of decks.slice(0, 3).entries()) {
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
        [deckId, [owner, basicOwner, buyer][index], deckId, actor]);
    }
    await benefits.register({ workspaceId: company, startsOn, licenseCount: 3, actor });
    await benefits.register({ workspaceId: buyer, startsOn, licenseCount: 2, actor });
    await assert.rejects(benefits.whiteLabelConfig(buyer), { statusCode: 403 });
    await assert.rejects(save(0, { workspaceId: buyer, mode: "save" }), { statusCode: 403 });
    const { seat } = await benefits.assignSeat({ workspaceId: company, startsOn, assigneeWorkspaceId: owner, actor });
    await benefits.assignSeat({ workspaceId: buyer, startsOn, assigneeWorkspaceId: basicOwner, actor });
    assert.equal(await branding(decks[0]), null);
    await save(0, { mode: "save", file: await logoFile() });
    const configured = await benefits.whiteLabelConfig(company);
    assert.equal(configured.revision, 1);
    assert.equal(configured.brand.name, input.name.trim());
    assert.deepEqual(await branding(decks[0]), configured.brand);
    await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
      [decks[3], owner, decks[3], actor]);
    assert.deepEqual(await branding(decks[3]), configured.brand);
    assert.equal(await branding(decks[1]), null);
    assert.equal(await branding(decks[2]), null);
    await assert.rejects(save(0, { mode: "disable" }), { statusCode: 409 });
    await save(1, { mode: "save", input: { ...input, primary: "#eeeeee" } });
    assert.equal((await branding(decks[0])).logoSrc, configured.brand.logoSrc);
    await save(2, { mode: "disable" });
    assert.equal(await branding(decks[0]), null);
    await save(3, { mode: "restore", restoreRevision: 1 });
    assert.deepEqual(await branding(decks[0]), configured.brand);
    assert.equal((await benefits.whiteLabelConfig(company)).revisions.length, 4);
    await benefits.releaseSeat({ workspaceId: company, id: seat.id, actor });
    assert.equal(await branding(decks[0]), null);
    assert.equal(await branding(decks[3]), null);
  } finally {
    try {
      await pool.execute("DELETE FROM commercial_white_label_revisions WHERE workspace_id IN (?, ?)", [company, buyer]);
      await pool.execute("DELETE FROM commercial_business_seats WHERE contract_workspace_id IN (?, ?)", [company, buyer]);
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id IN (?, ?)", [company, buyer]);
      await pool.execute("DELETE FROM workspaces WHERE id IN (?, ?, ?, ?) AND personal_owner_user_id LIKE ?", [company, buyer, owner, basicOwner, actor + "-%"]);
    } finally {
      await pool.end();
    }
  }
});
