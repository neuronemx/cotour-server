const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const test = require("node:test");
const { fullSchedule } = require("../commercial/full-schedule");
const { BusinessBenefits } = require("../commercial/business-benefits");
const { baseCatalog, commercialFullEnabled } = require("../commercial/catalog");
const { fullRoleLinks, fullSessionId, roomState } = require("../commercial/full-room");
const { AudienceRegistrationRepository } = require("../audience-registration");
const { PresentationMetricsRepository } = require("../presentation-metrics");
const { createMysqlPool } = require("../db/mysql");

test("Full starts and ends on the contracted local calendar dates", () => {
  const zone = "America/Mexico_City";
  const days = fullSchedule({ eventDate: "2027-01-15", eventDays: 2, timeZone: zone });
  assert.equal(days.preparesAt.toISOString(), "2026-12-16T06:00:00.000Z");
  assert.equal(days.starts.toISOString(), "2027-01-15T06:00:00.000Z");
  assert.equal(days.ends.toISOString(), "2027-01-17T06:00:00.000Z");
  const daylight = fullSchedule({ eventDate: "2027-03-14", timeZone: "America/New_York" });
  assert.equal(daylight.ends - daylight.starts, 23 * 60 * 60 * 1000);
  assert.throws(() => fullSchedule({ eventDate: "2027-02-29", timeZone: zone }), { statusCode: 400 });
  assert.throws(() => fullSchedule({ eventDate: "2027-01-15", eventDays: 2, timeZone: zone }, { annual: true }), { statusCode: 400 });
});

test("Full rehearses before and during a two-day booking without opening or changing the official room", {
  skip: !(process.env.IMMERSA_TEST_FULL_ROOM === "1" && commercialFullEnabled()),
  timeout: 25000
}, async () => {
  const pool = createMysqlPool();
  const service = new BusinessBenefits(pool, { readCatalog: async () => ({ revision: 0, catalog: baseCatalog }) });
  const registration = new AudienceRegistrationRepository(pool);
  const metrics = new PresentationMetricsRepository(pool);
  const workspaceId = randomUUID();
  const actor = "rehearsal-" + workspaceId;
  const decksRoot = path.join(process.env.IMMERSA_DATA_DIR, "decks");
  const deckIds = [actor + "-one", actor + "-two"];
  const now = Date.now();
  const tomorrow = new Date(now + 86_400_000).toISOString().slice(0, 10);
  const base = "http://127.0.0.1:" + process.env.PORT;
  const send = (path, data) => fetch(base + path, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data)
  });
  const switchDeck = (url, deckId, revision = 0) => send("/api" + url + "/deck", { deckId, revision });
  try {
    await pool.execute("INSERT INTO workspaces (id, personal_owner_user_id) VALUES (?, ?)", [workspaceId, actor]);
    for (const deckId of deckIds) {
      await fs.mkdir(path.join(decksRoot, deckId));
      await fs.writeFile(path.join(decksRoot, deckId, "manifest.json"), JSON.stringify({
        session_id: deckId, title: deckId, slides: [{ src: "slides/test.png" }]
      }));
      await pool.execute("INSERT INTO decks (deck_id, workspace_id, session_id, created_by_user_id) VALUES (?, ?, ?, ?)",
        [deckId, workspaceId, deckId, actor]);
    }
    const prepareDeck = async () => {};
    const event = await service.registerFullEvent({
      workspaceId, actor, name: "Ensayo paralelo", planId: "full-500", prepareDeck,
      schedule: { eventDate: tomorrow, eventDays: 2, timeZone: "UTC" }
    });
    assert.equal(event.endsAt - event.startsAt, 172_800_000);
    assert.equal(roomState(await service.fullRoom(event.id), "audience").status, "scheduled");
    assert.equal((await switchDeck(event.links.speaker, deckIds[0])).status, 409);
    const { preparation } = await service.prepareFullRoom({ workspaceId, id: event.id, deckIds, revision: 0, prepareDeck });
    const { rehearsalLinks } = preparation;
    assert.notEqual(rehearsalLinks.audience, event.links.audience);
    const rehearsalId = rehearsalLinks.audience.split("/")[2];
    assert.equal((await switchDeck(rehearsalLinks.audience, deckIds[0])).status, 403);
    assert.equal((await switchDeck(rehearsalLinks.speaker.replace(/[^/]+$/, event.links.speaker.split("/").at(-1)), deckIds[0])).status, 403);
    assert.equal((await switchDeck(rehearsalLinks.stage, deckIds[0])).status, 200);
    const practice = await service.fullRoom(rehearsalId);
    const practiceLinks = fullRoleLinks(practice);
    assert.match(fullSessionId(practice), /^fulltest_/);
    assert.equal((await fetch(base + "/" + practiceLinks.audience.public_id)).status, 200);
    assert.equal(roomState(await service.fullRoom(event.id), "audience").path, null);
    assert.equal(await service.activeEvent(deckIds[0], { legacyOnly: true }), null);
    assert.equal((await service.activeEvent(deckIds[0])).conditions.connections, 500);

    await registration.saveConfig(deckIds[0], { mode: "required", termsUrl: "https://example.org/terms", revision: 0 });
    const profile = { audienceId: "test-browser-2027", name: "Ensayo", email: "test@example.org",
      phone: "5566778899", company: "IMMERSA", termsAccepted: true, revision: 1 };
    const rehearsalResponse = await send("/api/audience/" + practiceLinks.audience.public_id + "/registration", profile);
    assert.equal(rehearsalResponse.status, 200);
    const rehearsalProfile = await rehearsalResponse.json();
    assert.equal(await registration.verify(deckIds[0], profile.audienceId, rehearsalProfile.token), null);
    assert.equal((await registration.verify(deckIds[0], profile.audienceId, rehearsalProfile.token, rehearsalId)).name, "Ensayo");

    // Move the isolated fixture to the first official day.
    await pool.execute("UPDATE commercial_full_events SET event_starts_at = ? WHERE event_room_id = ?", [new Date(now - 1000), event.id]);
    assert.equal((await switchDeck(event.links.speaker, deckIds[0])).status, 200);
    const official = await service.fullRoom(event.id);
    const officialLinks = fullRoleLinks(official);
    const officialResponse = await send("/api/audience/" + officialLinks.audience.public_id + "/registration", { ...profile, name: "Oficial" });
    assert.equal(officialResponse.status, 200);
    const officialProfile = await officialResponse.json();
    assert.equal((await registration.verify(deckIds[0], profile.audienceId, officialProfile.token)).name, "Oficial");
    assert.equal(await registration.verify(deckIds[0], profile.audienceId, officialProfile.token, rehearsalId), null);
    assert.equal((await switchDeck(rehearsalLinks.stage, deckIds[1], 1)).status, 200);
    assert.equal((await service.fullRoom(rehearsalId)).event_deck_id, deckIds[1]);
    assert.equal((await service.fullRoom(event.id)).event_deck_id, deckIds[0]);
    assert.equal((await fetch(base + "/" + officialLinks.audience.public_id)).status, 200);
    assert.equal((await fetch(base + "/" + practiceLinks.audience.public_id)).status, 404);
    const testMetricId = randomUUID();
    const officialMetricId = randomUUID();
    await pool.execute(
      `INSERT INTO presentation_sessions (id, deck_id, source_session_id, recording_started_at)
       VALUES (?, ?, ?, UTC_TIMESTAMP(3)), (?, ?, ?, UTC_TIMESTAMP(3))`,
      [testMetricId, deckIds[0], fullSessionId(practice), officialMetricId, deckIds[0], fullSessionId(official)]
    );
    assert.deepEqual((await metrics.listDeckSessions(deckIds[0])).map(({ id }) => id), [officialMetricId]);
    await pool.execute("UPDATE commercial_full_events SET event_ends_at = ? WHERE event_room_id = ?", [new Date(now - 1), event.id]);
    const final = await service.fullRoom(rehearsalId);
    assert.equal(roomState(final, "audience").status, "ended");
    assert.equal((await switchDeck(rehearsalLinks.speaker, deckIds[0], 2)).status, 409);

    const laterDate = new Date(now + 45 * 86_400_000).toISOString().slice(0, 10);
    const annualStartsOn = new Date(now - 86_400_000).toISOString().slice(0, 10);
    await service.register({ workspaceId, startsOn: annualStartsOn, licenseCount: 3, actor });
    const annualBooking = {
      workspaceId, startsOn: annualStartsOn, actor, prepareDeck,
      schedule: { eventDate: laterDate, timeZone: "UTC" }
    };
    await assert.rejects(service.assign({ ...annualBooking, schedule: { ...annualBooking.schedule, eventDays: 2 } }), { statusCode: 400 });
    const annual = (await service.assign(annualBooking)).event;
    assert.equal(annual.eventDays, 1);
    assert.equal((await service.listFullPreparations(workspaceId)).find(({ id }) => id === annual.id).rehearsalLinks, undefined);
    await assert.rejects(service.prepareFullRoom({
      workspaceId, id: annual.id, deckIds, revision: 0, prepareDeck
    }), { statusCode: 409 });
  } finally {
    await pool.end();
  }
});
