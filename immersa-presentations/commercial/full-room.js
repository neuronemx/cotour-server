const { createHmac, timingSafeEqual } = require("node:crypto");

const ROLE_CODES = Object.freeze({ speaker: "s", stage: "b", screen: "p", audience: "a" });
const FULL_ACCESS_TOKEN = /^a_cf([a-f0-9]{32})([sbpa])([a-f0-9]{32})$/;
const FULL_PUBLIC_ID = /^p_cf([a-f0-9]{32})([a-f0-9]{32})$/;
const FULL_SESSION_ID = /^full(?:test)?_[a-f0-9]{32}_\d+$/;
const FULL_REHEARSAL_PREFIX = "fulltest_";
const ROOM_ID = /^[a-f0-9]{32}$/;
const SECRET = /^[a-f0-9]{32}$/;

function officialSessionCondition(alias) {
  return `LEFT(${alias}.source_session_id, ${FULL_REHEARSAL_PREFIX.length}) <> '${FULL_REHEARSAL_PREFIX}'`;
}

function sign(row, purpose) {
  return createHmac("sha256", Buffer.from(row.event_room_secret, "hex")).update(purpose).digest("hex").slice(0, 32);
}

function matches(left, right) {
  return timingSafeEqual(Buffer.from(left), Buffer.from(right));
}

function fullRoomPaths(row) {
  return Object.fromEntries(Object.keys(ROLE_CODES).map((role) => [
    role, "/full/" + row.event_room_id + "/" + role + "/" + sign(row, "room/" + role)
  ]));
}

function validRoomProof(row, role, proof) {
  return Object.hasOwn(ROLE_CODES, role) && typeof proof === "string" && SECRET.test(proof)
    && matches(sign(row, "room/" + role), proof);
}

function fullSessionId(row) {
  return (row.rehearsal ? FULL_REHEARSAL_PREFIX : "full_") + row.event_room_id + "_" + row.event_room_revision;
}

function fullRoleLinks(row) {
  const catalog = typeof row.contract_snapshot === "string" ? JSON.parse(row.contract_snapshot) : row.contract_snapshot;
  const snapshot = {
    ...(row.event_plan || catalog.annual), roomId: row.event_room_id, revision: row.event_room_revision,
    endsAt: row.event_ends_at.getTime(),
    registrationDeckId: row.event_registration_deck_id || row.event_deck_ids[0],
    welcomeKey: row.event_room_id,
    roomPaths: fullRoomPaths(row),
    ...(row.rehearsal ? { rehearsal: true } : {})
  };
  return Object.fromEntries(Object.entries(ROLE_CODES).map(([role, code]) => [role, {
    role, active: true, deck_id: row.event_deck_id, session_id: fullSessionId(row), commercialFull: snapshot,
    access_token: "a_cf" + row.event_room_id + code + sign(row, "live/" + row.event_room_revision + "/" + role),
    ...(role === "audience" ? { public_id: "p_cf" + row.event_room_id + sign(row, "live/" + row.event_room_revision + "/public") } : {})
  }]));
}

function resolveFullRole(row, token) {
  const access = FULL_ACCESS_TOKEN.exec(token);
  const publicId = FULL_PUBLIC_ID.exec(token);
  const role = access ? Object.keys(ROLE_CODES).find((item) => ROLE_CODES[item] === access[2]) : "audience";
  if ((!access && !publicId) || (access || publicId)[1] !== row.event_room_id) return null;
  const links = fullRoleLinks(row);
  const link = links[role];
  return matches(access ? link.access_token : link.public_id, token) ? { accessLink: link, relatedLinks: links } : null;
}

function roomState(row, role, now = Date.now()) {
  const startsAt = row.event_starts_at.getTime();
  const endsAt = row.event_ends_at.getTime();
  const live = now >= startsAt && now < endsAt;
  const links = live && row.event_deck_id ? fullRoleLinks(row) : null;
  const control = role === "speaker" || role === "stage";
  return {
    status: links ? "live" : live ? "waiting" : now < startsAt ? "scheduled" : "ended",
    startsAt, endsAt, serverNow: now, revision: row.event_room_revision, deckListRevision: row.event_deck_list_revision ?? 0,
    ...(row.rehearsal ? { rehearsal: true } : {}),
    path: links ? (role === "audience" ? "/" + links.audience.public_id : "/" + role + "/" + links[role].access_token) : null,
    ...(control ? {
      deckIds: row.event_deck_ids, deckId: row.event_deck_id, audiencePath: fullRoomPaths(row).audience
    } : {})
  };
}

module.exports = { ROLE_CODES, ROOM_ID, FULL_ACCESS_TOKEN, FULL_PUBLIC_ID, FULL_SESSION_ID, FULL_REHEARSAL_PREFIX, fullRoomPaths, validRoomProof,
  fullSessionId, fullRoleLinks, resolveFullRole, roomState, officialSessionCondition };
