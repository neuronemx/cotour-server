const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const vm = require("node:vm");
const { randomUUID } = require("node:crypto");
const { BusinessBenefits } = require("../commercial/business-benefits");
const { availableFullPlans, baseCatalog, commercialFullEnabled } = require("../commercial/catalog");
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

test("a reserved Full room has fixed links while waiting for a Deck", () => {
  const now = Date.now();
  const room = {
    event_room_id: "1".repeat(32), event_room_secret: "2".repeat(64), event_room_revision: 0,
    event_starts_at: new Date(now), event_ends_at: new Date(now + 60_000),
    event_deck_ids: [], event_deck_id: null, event_plan: { conditions: { connections: 500 } }
  };
  assert.equal(roomState(room, "audience", now - 1).status, "scheduled");
  assert.equal(roomState(room, "audience", now).status, "waiting");
  assert.equal(roomState(room, "audience", now).path, null);
  assert.equal(roomState(room, "screen", now).path, null);
  assert.deepEqual(roomState(room, "speaker", now).deckIds, []);
  const opened = { ...room, event_deck_ids: ["next", "intro"], event_deck_id: "intro", event_registration_deck_id: "intro", event_room_revision: 1 };
  assert.equal(roomState(opened, "audience", now).status, "live");
  assert.deepEqual(fullRoomPaths(opened), fullRoomPaths(room));
  assert.equal(fullRoleLinks(opened).audience.commercialFull.registrationDeckId, "intro");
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
  const change = (revision, path, status = path ? "live" : "ended") => socketEvents["full:state"]({
    status, revision, serverNow: revision, endsAt: 10_000, path
  });
  const report = (frame, data, fromOrigin = origin) => windowEvents.message({ source: frame.contentWindow, data, origin: fromOrigin });
  change(0, null, "waiting");
  change(0, "/p_open");
  const initial = frames[0];
  assert.equal(initial.inert, true);
  report(initial, "immersa:full-welcome-open", "https://other.example");
  assert.equal(initial.inert, true);
  report(initial, "immersa:full-welcome-open");
  assert.equal(initial.inert, false);
  assert.equal(initial.classList.contains("full-frame-preparing"), false);
  assert.equal(initial.dataset.slideReady, undefined);
  assert.equal(nodes.fullStatus.hidden, true);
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

for (const source of ["annual", "standalone"]) test("the same audience watcher switches decks for " + source + " Full", {
  skip: !(process.env.IMMERSA_TEST_FULL_ROOM === "1" && commercialFullEnabled()),
  timeout: 25_000
}, async () => {
  const pool = createMysqlPool();
  const catalog = structuredClone(baseCatalog);
  const benefits = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog }) });
  const workspaceId = randomUUID();
  const actor = "full-qa-" + workspaceId;
  const deckIds = ["opening", "closing"].map((suffix) => actor + "-" + suffix);
  const otherWorkspace = randomUUID();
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
    await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?), (?, ?)",
      [workspaceId, actor, otherWorkspace, actor + "-other"]);
    for (const deckId of deckIds) {
      const dir = path.join(decksRoot, deckId);
      await fs.mkdir(dir);
      await fs.writeFile(path.join(dir, "manifest.json"), JSON.stringify({
        session_id: deckId, title: deckId, slides: [{ src: "slides/test.png" }]
      }));
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)", [deckId, workspaceId, deckId, actor]);
    }
    const booking = {
      workspaceId, deckIds: [], actor, prepareDeck: async () => {},
      startsAt: new Date(now - 1000).toISOString(), endsAt: new Date(now + 300_000).toISOString()
    };
    let event;
    let connections;
    if (source === "annual") {
      await benefits.register({ workspaceId, startsOn, licenseCount: 3, actor });
      ({ event } = await benefits.assign({ ...booking, startsOn }));
      connections = 300;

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

      connections = 500;
    }
    assert.equal(await benefits.activeEvent(deckIds[1]), null);
    assert.equal((await benefits.listFullPreparations(workspaceId)).length, 1);
    assert.deepEqual(await benefits.listFullPreparations(otherWorkspace), []);
    const schedule = (reservation, start, end) => ({
      workspaceId, id: reservation.id, expectedStartsAt: reservation.startsAt.toISOString(),
      expectedEndsAt: reservation.endsAt.toISOString(), startsAt: new Date(start).toISOString(),
      ...(end === undefined ? {} : { endsAt: new Date(end).toISOString() })
    });
    await assert.rejects(benefits.rescheduleFullRoom(schedule(event, now + 600_000, now + 900_000)), { statusCode: 409 });
    assert.equal((await fetch(root + event.links.audience)).status, 200);
    const [, , id, role, proof] = event.links.audience.split("/");
    watcher = io(root, { transports: ["websocket"], reconnection: false });
    const firstState = nextState();
    watcher.on("connect", () => watcher.emit("full:watch", { id, role, proof }));
    const waiting = await firstState;
    assert.equal(waiting.status, "waiting");
    assert.equal(waiting.path, null);
    const connectionId = watcher.id;
    const prepare = { workspaceId, id, deckIds, revision: 0, prepareDeck: booking.prepareDeck };
    await assert.rejects(benefits.prepareFullRoom({ ...prepare, workspaceId: otherWorkspace }), { statusCode: 404 });
    await assert.rejects(benefits.prepareFullRoom({ ...prepare, deckIds: [actor + "-missing"] }), { statusCode: 404 });
    const { preparation } = await benefits.prepareFullRoom(prepare);
    assert.equal(preparation.deckId, null);
    assert.deepEqual(preparation.links, event.links);
    await assert.rejects(benefits.prepareFullRoom(prepare), { statusCode: 409 });
    assert.equal((await benefits.activeEvent(deckIds[1])).conditions.connections, connections);
    assert.equal(await benefits.activeEvent(deckIds[1], { legacyOnly: true }), null);
    if (source === "annual") {
      await assert.rejects(benefits.registerFullEvent({ ...booking, deckIds, name: "Evento", planId: "full-500" }), { statusCode: 409 });
    } else {
      await assert.rejects(benefits.registerFullEvent({ ...booking, deckIds, name: "Otra sala", planId: "full-500" }), { statusCode: 409 });
      await benefits.register({ workspaceId, startsOn, licenseCount: 3, actor });
      await assert.rejects(benefits.assign({ ...booking, deckIds, startsOn }), { statusCode: 409 });
    }
    const switchDeck = (url, nextDeckId, revision) => fetch(root + "/api" + url + "/deck", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deckId: nextDeckId, revision })
    });
    assert.equal((await switchDeck(event.links.audience, deckIds[0], 0)).status, 403);
    const opened = nextState();
    assert.equal((await switchDeck(event.links.speaker, deckIds[0], 0)).status, 200);
    const first = await opened;
    assert.equal(first.status, "live");
    assert.equal(first.revision, 1);
    await assert.rejects(benefits.prepareFullRoom({ ...prepare, deckIds: [deckIds[1]], revision: 1 }), { statusCode: 409 });
    const opening = await fetch(root + first.path);
    assert.equal(opening.status, 200);
    assert.match(await opening.text(), new RegExp('"deck":"' + deckIds[0] + '"'));
    const changed = nextState();
    assert.equal((await switchDeck(event.links.stage, deckIds[1], 1)).status, 200);
    const second = await changed;
    assert.equal(watcher.id, connectionId);
    assert.equal(second.revision, 2);
    const closing = await fetch(root + second.path);
    assert.equal(closing.status, 200);
    assert.equal(closing.headers.get("link"), "</decks/" + deckIds[1] + "/slides/test.png>; rel=preload; as=image");
    assert.match(await closing.text(), new RegExp('"deck":"' + deckIds[1] + '"'));
    assert.equal((await fetch(root + first.path)).status, 404);
    if (source === "standalone") {
      const future = await benefits.registerFullEvent({
        ...booking, name: "Full reservado para después", planId: "full-500",
        startsAt: new Date(now + 600_000).toISOString(), endsAt: new Date(now + 900_000).toISOString()
      });
      const scheduled = await benefits.prepareFullRoom({
        workspaceId, id: future.id, deckIds, initialDeckId: deckIds[1], revision: 0, prepareDeck: booking.prepareDeck
      });
      assert.equal(scheduled.preparation.started, false);
      assert.equal(scheduled.preparation.deckId, deckIds[1]);
      assert.equal(scheduled.preparation.deckIds[0], deckIds[1]);
      assert.deepEqual(scheduled.preparation.links, future.links);
      assert.equal(roomState(scheduled.current, "audience").path, null);
      assert.equal(roomState(scheduled.current, "audience", now + 600_000).status, "live");

      const annualStart = now + 1_200_000;
      const annualEnd = now + 1_500_000;
      const { event: annual } = await benefits.assign({
        ...booking, startsOn, startsAt: new Date(annualStart).toISOString(), endsAt: new Date(annualEnd).toISOString()
      });
      const annualEdit = schedule(annual, now + 600_000, now + 900_000);
      const contractEnd = new Date(startsOn + "T00:00:00.000Z");
      contractEnd.setUTCFullYear(contractEnd.getUTCFullYear() + 1);
      await assert.rejects(benefits.rescheduleFullRoom(schedule(annual, +contractEnd, +contractEnd + 60_000)), { statusCode: 400 });

      const emptyAnnual = await benefits.rescheduleFullRoom(annualEdit);
      assert.deepEqual(emptyAnnual.event_deck_ids, []);
      assert.deepEqual(fullRoomPaths(emptyAnnual), annual.links);
      const moveAnnualBack = schedule({ ...annual, startsAt: emptyAnnual.event_starts_at, endsAt: emptyAnnual.event_ends_at }, annualStart, annualEnd);
      await benefits.rescheduleFullRoom(moveAnnualBack);
      await benefits.prepareFullRoom({
        ...prepare, id: annual.id, initialDeckId: deckIds[0]
      });
      await assert.rejects(benefits.rescheduleFullRoom(annualEdit), { statusCode: 409, message: /Deck ya está reservado/ });
      await assert.rejects(benefits.rescheduleFullRoom(schedule(future, annualStart, annualEnd)), { statusCode: 409 });

      const move = schedule(future, now + 1_800_000, now + 2_100_000);
      const url = root + "/api/admin/commercial/full/" + workspaceId + "/" + future.id + "/schedule";
      assert.equal((await fetch(url, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(move)
      })).status, 401);
      await assert.rejects(benefits.rescheduleFullRoom({ ...move, workspaceId: otherWorkspace }), { statusCode: 404 });
      await assert.rejects(benefits.rescheduleFullRoom({ ...move, startsAt: booking.startsAt }), { statusCode: 400 });
      await assert.rejects(benefits.rescheduleFullRoom({
        ...move, endsAt: new Date(now + 32 * 86_400_000).toISOString()
      }), { statusCode: 400 });
      await benefits.rescheduleFullRoom(move);
      await assert.rejects(benefits.rescheduleFullRoom(move), { statusCode: 409, message: /El horario cambió/ });
      await benefits.rescheduleFullRoom(annualEdit);

      const rooms = await benefits.listFullPreparations(workspaceId);
      const moved = rooms.find((room) => room.id === future.id);
      assert.equal(moved.startsAt.toISOString(), move.startsAt);
      assert.equal(moved.endsAt.toISOString(), move.endsAt);
      assert.deepEqual(moved.links, future.links);
      assert.deepEqual(moved.deckIds, [deckIds[1], deckIds[0]]);
      assert.equal(moved.deckId, deckIds[1]);
      assert.equal(moved.revision, scheduled.preparation.revision);
      const movedAnnual = rooms.find((room) => room.id === annual.id);
      assert.equal(movedAnnual.startsAt.toISOString(), annualEdit.startsAt);
      assert.deepEqual(movedAnnual.links, annual.links);
      assert.equal(movedAnnual.deckId, deckIds[0]);
      const movedRoom = await benefits.fullRoom(future.id);
      assert.equal(roomState(movedRoom, "audience", now + 600_000).status, "scheduled");
      assert.equal(roomState(movedRoom, "audience", now + 1_800_000).status, "live");
      assert.equal((await fetch(root + moved.links.audience)).status, 200);
      const sameStart = await benefits.rescheduleFullRoom(schedule({
        id: moved.id, startsAt: moved.startsAt, endsAt: moved.endsAt
      }, moved.startsAt));
      assert.equal(sameStart.event_ends_at.getTime(), moved.endsAt.getTime());

      const dayMs = 86_400_000;
      const startDay = new Date(now + dayMs);
      startDay.setUTCHours(6, 0, 0, 0);
      const dateOnly = {
        workspaceId, actor, prepareDeck: booking.prepareDeck, name: "Full con fecha", planId: "full-500",
        startsAt: startDay.toISOString()
      };
      const full = await benefits.registerFullEvent(dateOnly);
      assert.equal(full.startsAt.getTime(), startDay.getTime());
      assert.equal(full.endsAt - full.startsAt, 30 * dayMs);
      catalog.products.find(({ id }) => id === "full").plans.find(({ id }) => id === "full-500").conditions.validityDays = 20;
      assert.deepEqual(await benefits.registerFullEvent(dateOnly), full);
      const newDate = new Date(startDay.getTime() + dayMs);
      const dateChange = await benefits.rescheduleFullRoom(schedule(full, newDate));
      assert.equal(dateChange.event_starts_at.getTime(), newDate.getTime());
      assert.equal(dateChange.event_ends_at - dateChange.event_starts_at, 30 * dayMs);
      assert.deepEqual(fullRoomPaths(dateChange), full.links);
      const shorter = await benefits.registerFullEvent({ ...dateOnly, name: "Full con nueva vigencia" });
      assert.equal(shorter.endsAt - shorter.startsAt, 20 * dayMs);
      await assert.rejects(benefits.registerFullEvent({
        ...dateOnly, name: "Full vencido", startsAt: new Date(now - 31 * dayMs).toISOString()
      }), { statusCode: 400 });
    }

    const otherTerm = await benefits.register({ workspaceId: otherWorkspace, startsOn, licenseCount: 3, actor });
    const benefitEnd = new Date(otherTerm.endsOn);
    const dayMs = 86_400_000;
    const benefitStart = new Date(source === "annual" ? now + dayMs : benefitEnd.getTime() - 5 * dayMs);
    const onlyStart = { workspaceId: otherWorkspace, startsOn, actor, prepareDeck: booking.prepareDeck, startsAt: benefitStart.toISOString() };
    const assigned = await benefits.assign(onlyStart);
    assert.equal(assigned.event.endsAt.getTime(), Math.min(benefitStart.getTime() + 30 * dayMs, benefitEnd.getTime()));
    assert.deepEqual(await benefits.assign(onlyStart), assigned);
    const newBenefitStart = new Date(benefitEnd.getTime() - (source === "annual" ? 5 : 40) * dayMs);
    const movedBenefit = await benefits.rescheduleFullRoom({
      ...schedule(assigned.event, newBenefitStart), workspaceId: otherWorkspace
    });
    assert.equal(movedBenefit.event_starts_at.getTime(), newBenefitStart.getTime());
    assert.equal(movedBenefit.event_ends_at.getTime(), Math.min(newBenefitStart.getTime() + 30 * dayMs, benefitEnd.getTime()));
    assert.deepEqual(fullRoomPaths(movedBenefit), assigned.event.links);
  } finally {
    watcher?.disconnect();
    try {
      await pool.execute("DELETE FROM commercial_full_events WHERE workspace_id = ?", [workspaceId]);
      await pool.execute("DELETE FROM commercial_business_terms WHERE workspace_id IN (?, ?)", [workspaceId, otherWorkspace]);
      await pool.execute("DELETE FROM workspaces WHERE id IN (?, ?) AND personal_owner_user_id IN (?, ?)",
        [workspaceId, otherWorkspace, actor, actor + "-other"]);
    } finally {
      await Promise.all(deckIds.map((id) => fs.rm(path.join(decksRoot, id), { force: true, recursive: true })));
      await pool.end();
    }
  }
});
