const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const vm = require("node:vm");
const { randomUUID } = require("node:crypto");
const { BusinessBenefits } = require("../commercial/business-benefits");
const { availableFullPlans, baseCatalog, commercialEnabled } = require("../commercial/catalog");
const { fullRoomPaths, fullRoleLinks, resolveFullRole, validRoomProof, roomState } = require("../commercial/full-room");
const { createMysqlPool } = require("../db/mysql");

test("Full only offers active plans with configured capacity and validity", () => {
  const catalog = structuredClone(baseCatalog);
  const full = catalog.products.find(({ id }) => id === "full");
  assert.deepEqual(availableFullPlans(catalog).map(({ id }) => id), ["full-300", "full-500"]);
  full.plans[0].active = false;
  full.plans[2].conditions.connections = 700;
  assert.deepEqual(availableFullPlans(catalog).map(({ id }) => id), ["full-500", "custom"]);
  full.active = false;
  assert.deepEqual(availableFullPlans(catalog), []);
});

test("Full keeps one signed audience room and replaces all operational links on a Deck change", () => {
  const now = Date.now();
  const row = {
    event_room_id: "a".repeat(32), event_room_secret: "b".repeat(64), event_room_revision: 0,
    event_starts_at: new Date(now - 60_000), event_ends_at: new Date(now + 60_000),
    event_deck_ids: ["opening", "closing"], event_deck_id: "opening",
    contract_snapshot: { annual: { conditions: { connections: 300 }, capabilities: { sponsors: true } } }
  };
  const next = { ...row, event_deck_id: "closing", event_room_revision: 1 };
  const old = fullRoleLinks(row);
  const links = fullRoleLinks(next);
  const paths = fullRoomPaths(row);
  assert.deepEqual(fullRoomPaths(next), paths);
  assert.equal(validRoomProof(row, "speaker", paths.audience.split("/").at(-1)), false);
  assert.notEqual(links.audience.session_id, old.audience.session_id);
  assert.equal(resolveFullRole(next, old.audience.public_id), null);
  assert.equal(resolveFullRole(next, old.speaker.access_token), null);
  assert.equal(resolveFullRole(next, links.audience.public_id).accessLink.deck_id, "closing");
  assert.equal(links.audience.commercialFull.registrationDeckId, "opening");
  assert.equal(links.audience.commercialFull.conditions.connections, 300);
  assert.equal(roomState(next, "audience", now).deckIds, undefined);
  assert.equal(roomState(next, "audience", now + 60_000).path, null);
});

test("Full keeps the previous frame visible during slow and superseded Deck loads", async () => {
  const source = await fs.readFile(path.join(__dirname, "../public/commercial/full-room.js"), "utf8");
  const origin = "https://beta.immersalive.com";
  const frames = [];
  const windowEvents = {};
  const socketEvents = {};
  function element() {
    const classes = new Set();
    return {
      dataset: {}, contentWindow: {}, hidden: false,
      classList: { add: (value) => classes.add(value), remove: (value) => classes.delete(value), contains: (value) => classes.has(value) },
      addEventListener() {}, setAttribute() {}, removeAttribute() {},
      remove() { frames.splice(frames.indexOf(this), 1); },
      querySelector: element
    };
  }
  const retry = element();
  const nodes = {
    fullControls: element(), fullDeckForm: element(), fullStatus: element(), fullSwitchRetry: retry,
    fullPresentation: { prepend: (frame) => frames.unshift(frame) }
  };
  vm.runInNewContext(source, {
    document: { getElementById: (id) => nodes[id], createElement: element, addEventListener() {} },
    location: { pathname: "/full/event/audience/proof", origin },
    io: () => ({ emit() {}, on: (event, handler) => { socketEvents[event] = handler; } }),
    window: { addEventListener: (event, handler) => { windowEvents[event] = handler; } },
    setTimeout: () => 1, clearTimeout() {}
  });
  const change = (revision, path) => socketEvents["full:state"]({
    status: path ? "live" : "ended", revision, serverNow: revision, endsAt: 10_000, path
  });
  const report = (frame, data, fromOrigin = origin) => windowEvents.message({ source: frame.contentWindow, data, origin: fromOrigin });
  change(0, "/p_open");
  const initial = frames[0];
  report(initial, "immersa:full-slide-ready");
  change(1, "/p_wait");
  const slow = frames[0];
  assert.equal(slow.classList.contains("full-frame-preparing"), true);
  assert.equal(initial.classList.contains("full-frame-preparing"), false);
  assert.equal(frames.length, 2);
  change(2, "/p_latest");
  const latest = frames[0];
  report(slow, "immersa:full-slide-ready");
  report(latest, "immersa:full-slide-ready", "https://other.example");
  assert.equal(latest.classList.contains("full-frame-preparing"), true);
  report(latest, "immersa:full-slide-error");
  assert.equal(retry.hidden, false);
  assert.equal(frames[1], initial);
  report(latest, "immersa:full-slide-ready");
  assert.deepEqual(frames, [latest]);
  assert.equal(latest.inert, false);
  assert.equal(retry.hidden, true);
  change(3, null);
  assert.equal(frames.length, 0);
});

for (const source of ["annual", "standalone"]) test("Beta switches the same audience watcher for " + source + " Full", {
  skip: !(process.env.IMMERSA_TEST_FULL_ROOM === "1" && commercialEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog: baseCatalog }) });
  const workspaceId = randomUUID();
  const actor = "full-qa-" + workspaceId;
  const deckIds = ["opening", "closing"].map((suffix) => actor + "-" + suffix);
  const decksRoot = path.join(process.env.IMMERSA_DATA_DIR || path.join(__dirname, "..", "data"), "decks");
  const root = "http://127.0.0.1:" + process.env.PORT;
  const clientPath = path.join(path.dirname(require.resolve("socket.io")), "../client-dist/socket.io.js");
  const io = require(clientPath);
  const now = Date.now();
  const startsOn = new Date(now - 86_400_000).toISOString().slice(0, 10);
  let watcher;
  const nextState = () => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("No Full room state received")), 4_000);
    watcher.once("full:state", (entry) => { clearTimeout(timer); resolve(entry); });
  });
  try {
    await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [workspaceId, actor]);
    for (const deckId of deckIds) {
      const dir = path.join(decksRoot, deckId);
      await fs.mkdir(dir);
      await fs.writeFile(path.join(dir, "manifest.json"), JSON.stringify({
        session_id: deckId, title: deckId, slides: [{ src: "slides/test.png" }]
      }));
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)", [deckId, workspaceId, deckId, actor]);
    }
    const booking = {
      workspaceId, deckIds, actor, prepareDeck: async () => {},
      startsAt: new Date(now - 1000).toISOString(), endsAt: new Date(now + 300_000).toISOString()
    };
    let event;
    let connections;
    if (source === "annual") {
      await benefits.register({ workspaceId, startsOn, licenseCount: 3, actor });
      ({ event } = await benefits.assign({ ...booking, startsOn }));
      connections = 300;
      await assert.rejects(benefits.registerFullEvent({ ...booking, name: "Evento", planId: "full-500" }), { statusCode: 409 });
    } else {
      const standalone = { ...booking, name: "Evento puntual de prueba", planId: "full-500" };
      await assert.rejects(benefits.registerFullEvent({ ...standalone, planId: "custom" }), { statusCode: 409 });
      await assert.rejects(benefits.registerFullEvent({
        ...standalone, endsAt: new Date(now + 31 * 86_400_000).toISOString()
      }), { statusCode: 400 });
      event = await benefits.registerFullEvent(standalone);
      assert.equal(event.connections, 500);
      assert.deepEqual(await benefits.list(workspaceId), []);
      assert.equal((await benefits.registerFullEvent(standalone)).id, event.id);
      assert.equal((await benefits.listFullEvents(workspaceId)).length, 1);
      await assert.rejects(benefits.registerFullEvent({ ...standalone, name: "Otra sala" }), { statusCode: 409 });
      await benefits.register({ workspaceId, startsOn, licenseCount: 3, actor });
      await assert.rejects(benefits.assign({ ...booking, startsOn }), { statusCode: 409 });
      connections = 500;
    }
    assert.equal((await benefits.activeEvent(deckIds[1])).conditions.connections, connections);
    assert.equal(await benefits.activeEvent(deckIds[1], { legacyOnly: true }), null);
    assert.equal((await fetch(root + event.links.audience)).status, 200);
    const [, , id, role, proof] = event.links.audience.split("/");
    watcher = io(root, { transports: ["websocket"], reconnection: false });
    const firstState = nextState();
    watcher.on("connect", () => watcher.emit("full:watch", { id, role, proof }));
    const first = await firstState;
    const connectionId = watcher.id;
    const opening = await fetch(root + first.path);
    assert.equal(opening.status, 200);
    assert.match(await opening.text(), new RegExp('"deck":"' + deckIds[0] + '"'));
    const switchDeck = (url) => fetch(root + "/api" + url + "/deck", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deckId: deckIds[1], revision: 0 })
    });
    assert.equal((await switchDeck(event.links.audience)).status, 403);
    const changed = nextState();
    assert.equal((await switchDeck(event.links.speaker)).status, 200);
    const second = await changed;
    assert.equal(watcher.id, connectionId);
    assert.equal(second.revision, 1);
    const closing = await fetch(root + second.path);
    assert.equal(closing.status, 200);
    assert.equal(closing.headers.get("link"), "</decks/" + deckIds[1] + "/slides/test.png>; rel=preload; as=image");
    assert.match(await closing.text(), new RegExp('"deck":"' + deckIds[1] + '"'));
    assert.equal((await fetch(root + first.path)).status, 404);
  } finally {
    watcher?.disconnect();
    try {
      await pool.execute("DELETE FROM commercial_full_events WHERE workspace_id = ?", [workspaceId]);
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id = ?", [workspaceId]);
      await pool.execute("DELETE FROM workspaces WHERE id = ? AND personal_owner_user_id = ?", [workspaceId, actor]);
    } finally {
      await Promise.all(deckIds.map((id) => fs.rm(path.join(decksRoot, id), { force: true, recursive: true })));
      await pool.end();
    }
  }
});
