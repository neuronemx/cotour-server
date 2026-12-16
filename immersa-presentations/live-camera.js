const { createHmac, randomUUID } = require("node:crypto");
const { createLiveProjection } = require("./live-projection");
const { isSystemDemoDeckId } = require("./system-demo-deck");

const ROLES = ["speaker", "screen", "stage"];
const DEMO_ROLES = ["speaker", "screen"];
const DEMO_NAMESPACE = "/live-camera-demo";
const WORK_DECK_ENVIRONMENTS = new Map([
  ["9ae7d5ba-2954-4c96-818a-ee918310e20d", ["beta", "immersa-presentations", "https://beta.immersalive.com"]],
  ["7c782d5a-b07f-4340-849a-063dd22d016f", ["ensayo-beta-unificada", "immersa-ensayo", "https://immersa-ensayo-ensayo-beta-unificada.up.railway.app"]]
]);
const LEASE_MS = 3500;
const START_TIMEOUT_MS = 15000;
const ACCESS_TOKEN = /^a_[a-z0-9]{10}$/;

function readLiveCameraConfig(json, turnSecret, demo, workDecks = false) {
  if (!json) return null;
  try {
    const pilot = JSON.parse(json);
    const origin = new URL(pilot.origin);
    const local = origin.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname);
    const stunUrls = pilot.stunUrls ?? [];
    const turnUrls = pilot.turnUrls ?? [];
    const hasDeckId = typeof pilot.deckId === "string" && Boolean(pilot.deckId.trim());
    const hasDeckTitle = typeof pilot.deckTitle === "string" && Boolean(pilot.deckTitle.trim());
    if ((!local && origin.protocol !== "https:") || origin.origin !== pilot.origin
      || (!workDecks && (demo ? hasDeckId === hasDeckTitle : !hasDeckId))
      || !Array.isArray(stunUrls) || !stunUrls.every(url => typeof url === "string" && /^stuns?:\S+$/.test(url))
      || !Array.isArray(turnUrls) || !turnUrls.every(url => typeof url === "string" && /^turns?:\S+$/.test(url))
      || ((turnUrls.length || pilot.forceRelay) && (!turnUrls.length || !turnSecret))) return null;
    if (!demo && (
      ![pilot.eventWorkspaceId, pilot.activityId, pilot.sessionId].every(value => typeof value === "string" && value.trim())
      || !ROLES.every(role => ACCESS_TOKEN.test(pilot.links?.[role] || ""))
      || new Set(ROLES.map(role => pilot.links[role])).size !== ROLES.length
    )) return null;
    return { ...pilot, stunUrls, turnUrls, turnSecret, demo, workDecks };
  } catch {
    return null;
  }
}

function readLiveCameraPilot(env = process.env) {
  return readLiveCameraConfig(env.IMMERSA_LIVE_CAMERA_PILOT, env.IMMERSA_LIVE_CAMERA_TURN_SECRET, false);
}

function readLiveCameraDemo(env = process.env) {
  return readLiveCameraConfig(env.IMMERSA_LIVE_CAMERA_DEMO, env.IMMERSA_LIVE_CAMERA_TURN_SECRET, true);
}

function readLiveCameraWorkDecks(env = process.env) {
  const scope = WORK_DECK_ENVIRONMENTS.get(env.RAILWAY_ENVIRONMENT_ID);
  if (!scope || env.IMMERSA_LIVE_CAMERA_ENABLED === "false") return null;
  const [environment, service, origin] = scope;
  if (env.RAILWAY_ENVIRONMENT_NAME !== environment || env.RAILWAY_SERVICE_NAME !== service) return null;
  const stunUrls = ["stun:stun.l.google.com:19302"];
  const turnUrls = env.IMMERSA_LIVE_CAMERA_SETUP_TURN_URLS?.trim().split(/\s*,\s*/).filter(Boolean) || [];
  return readLiveCameraConfig(JSON.stringify({ origin, stunUrls, turnUrls }), env.IMMERSA_LIVE_CAMERA_TURN_SECRET, true, true)
    || readLiveCameraConfig(JSON.stringify({ origin, stunUrls }), undefined, true, true);
}

function matchesLiveCameraLink(pilot, accessLink, deck, isEventLink) {
  if (!pilot || !accessLink || !deck?.deckId) return false;
  if (pilot.workDecks ? isSystemDemoDeckId(deck.deckId) : deck.deckId !== pilot.deckId) return false;
  if (pilot.demo) {
    return DEMO_ROLES.includes(accessLink.role)
      && Boolean(accessLink.session_id) && accessLink.session_id === deck.session_id
      && !isEventLink(accessLink.access_token);
  }
  return ROLES.includes(accessLink.role)
    && accessLink.access_token === pilot.links[accessLink.role]
    && accessLink.session_id === pilot.sessionId;
}

function liveCameraPageAssets(pilot, { req, accessLink, deck }, isEventLink = () => false) {
  if (!matchesLiveCameraLink(pilot, accessLink, deck, isEventLink)) return null;
  if (req.query.session && req.query.session !== accessLink.session_id) return null;
  if (req.query.deck && req.query.deck !== deck.deckId) return null;
  if (req.query.eventActivityId && (pilot.demo || req.query.eventActivityId !== pilot.activityId)) return null;
  const namespace = pilot.demo ? ` data-live-camera-namespace="${DEMO_NAMESPACE}"` : "";
  return `<link rel="stylesheet" href="/live-camera/pilot.css?v=7"><script src="/live-camera/pilot.js?v=11"${namespace} defer></script>`;
}

function rtcConfiguration(pilot) {
  const iceServers = [];
  if (pilot.stunUrls.length) iceServers.push({ urls: pilot.stunUrls });
  if (pilot.turnUrls.length) {
    const username = Math.floor(Date.now() / 1000 + 600) + ":" + randomUUID();
    const credential = createHmac("sha1", pilot.turnSecret).update(username).digest("base64");
    iceServers.push({ urls: pilot.turnUrls, username, credential });
  }
  return { iceServers, iceTransportPolicy: pilot.forceRelay ? "relay" : "all" };
}

function signalBody(role, message) {
  const description = message.description;
  if (description?.type === (role === "speaker" ? "offer" : "answer")
    && typeof description.sdp === "string" && description.sdp.length <= 24000
    && !/^m=(?!video\s)/m.test(description.sdp)
    && (description.sdp.match(/^m=video\s/gm) || []).length === 1) {
    return { description: { type: description.type, sdp: description.sdp } };
  }
  const candidate = message.candidate;
  if (typeof candidate?.candidate === "string" && candidate.candidate.length <= 2048
    && (candidate.sdpMid == null || (typeof candidate.sdpMid === "string" && candidate.sdpMid.length <= 64))
    && (candidate.sdpMLineIndex == null || candidate.sdpMLineIndex === 0)) {
    return { candidate: { candidate: candidate.candidate, sdpMid: candidate.sdpMid, sdpMLineIndex: candidate.sdpMLineIndex } };
  }
  return null;
}

function attachLiveCamera(io, { pilot, accessLinks, eventHub, canProject = () => true, isEventLink = () => false, getRtcConfiguration = rtcConfiguration, projection = createLiveProjection(), onLive }) {
  if (!pilot || (!pilot.demo && !eventHub)) return;
  const roles = pilot.demo ? DEMO_ROLES : ROLES;
  const channel = io.of(pilot.demo ? DEMO_NAMESPACE : "/live-camera");
  async function resolveAuthorizedLink(socket, role) {
    const token = socket.handshake.auth?.accessToken;
    if (pilot.demo ? !ACCESS_TOKEN.test(token || "") : token !== pilot.links[role]) return null;
    const resolved = await accessLinks.resolveRoleLink(token, role);
    return matchesLiveCameraLink(pilot, resolved?.accessLink, resolved?.deck, isEventLink)
      ? resolved : null;
  }

  channel.use(async (socket, next) => {
    const role = socket.handshake.auth?.role;
    const denied = new Error("LIVE no disponible");
    try {
      if (!roles.includes(role) || socket.handshake.headers.origin !== pilot.origin) return next(denied);
      const resolved = await resolveAuthorizedLink(socket, role);
      if (!resolved) return next(denied);
      if (role === "stage") {
        const control = await eventHub.getStageControlForDeck(pilot.deckId, pilot.activityId);
        if (control?.eventWorkspaceId !== pilot.eventWorkspaceId) return next(denied);
        await eventHub.authorizeStageOperation({ eventStageId: control.stageId, accessSecret: pilot.links.stage });
      }
      socket.data.liveCameraRole = role;
      socket.data.liveCameraDeckId = resolved.deck.deckId;
      socket.data.liveCameraSessionId = resolved.accessLink.session_id;
      return next();
    } catch {
      return next(denied);
    }
  });

  const rooms = new Map();
  const fixedRoom = pilot.workDecks ? null : createLiveCameraRoom({
    pilot, eventHub, canProject, getRtcConfiguration, projection,
    authorizedLink: async (socket, role) => (await resolveAuthorizedLink(socket, role))?.accessLink,
    onLive,
    publish: status => channel.emit("live:status", status)
  });

  channel.on("connection", socket => {
    if (fixedRoom) return fixedRoom(socket);
    const deckId = socket.data.liveCameraDeckId;
    const sessionId = socket.data.liveCameraSessionId;
    const key = JSON.stringify([deckId, sessionId]);
    let connect = rooms.get(key);
    if (!connect) {
      connect = createLiveCameraRoom({
        pilot: { ...pilot, deckId }, eventHub, getRtcConfiguration, projection,
        canProject: id => canProject(id, deckId),
        authorizedLink: async (peer, role) => {
          const resolved = await resolveAuthorizedLink(peer, role);
          if (resolved?.deck.deckId === deckId && resolved.accessLink.session_id === sessionId) return resolved.accessLink;
          return null;
        },
        onLive,
        publish: status => channel.to(key).emit("live:status", status),
        onEmpty: () => rooms.delete(key)
      });
      rooms.set(key, connect);
    }
    socket.join(key);
    connect(socket);
  });
}

function createLiveCameraRoom({ pilot, eventHub, canProject, getRtcConfiguration, projection, authorizedLink, publish, onEmpty, onLive }) {
  let peers = 0;
  let screen = null;
  let active = null;
  let pending = null;

  function status() {
    return { phase: active?.phase || "idle", id: active?.id || null, screenReady: Boolean(screen) };
  }

  function publishStatus(reason) {
    publish({ ...status(), reason });
  }

  function stop(attempt, reason) {
    if (active !== attempt) return;
    active = null;
    projection.release(attempt.sessionId, pilot.deckId, attempt.id);
    clearTimeout(attempt.startTimeout);
    clearInterval(attempt.leaseTimer);
    publishStatus(reason);
  }

  async function currentEvent() {
    if (pilot.demo) return null;
    const control = await eventHub.getStageControlForDeck(pilot.deckId, pilot.activityId);
    if (!control?.liveSessionId || control.eventWorkspaceId !== pilot.eventWorkspaceId || control.activityId !== pilot.activityId) return null;
    const live = await eventHub.getLiveSession(control.liveSessionId);
    return live.status === "LIVE" && live.event_workspace_id === pilot.eventWorkspaceId
      && live.event_activity_id === pilot.activityId && live.event_stage_id === control.stageId
      && live.deck_id === pilot.deckId ? live : null;
  }

  async function renew(attempt) {
    if (active !== attempt) return;
    if (Date.now() >= attempt.expiresAt) return stop(attempt, "signal");
    if (attempt.checking) return;
    attempt.checking = true;
    try {
      const [live, speakerLink, screenLink] = await Promise.all([
        currentEvent(), authorizedLink(attempt.speaker, "speaker"), authorizedLink(attempt.screen, "screen")
      ]);
      if (active !== attempt) return;
      if (speakerLink?.session_id !== attempt.sessionId) return stop(attempt, "speaker-access");
      if (screenLink?.session_id !== attempt.sessionId) return stop(attempt, "screen-access");
      if (!pilot.demo && live?.id !== attempt.eventLiveSessionId) return stop(attempt, "event");
      if (!canProject(attempt.sessionId)) return stop(attempt, "production");
      attempt.expiresAt = Date.now() + LEASE_MS;
      for (const peer of [attempt.speaker, attempt.screen]) peer.emit("live:lease", { id: attempt.id, duration: LEASE_MS });
    } catch {
      stop(attempt, "service");
    } finally {
      attempt.checking = false;
    }
  }

  return socket => {
    const role = socket.data.liveCameraRole;
    if (role === "screen") {
      if (screen) return socket.disconnect();
      screen = socket;
    }
    peers++;
    publishStatus();

    socket.on("live:start", async ack => {
      if (typeof ack !== "function" || role !== "speaker") return;
      if (active || pending || !screen) return ack({ ok: false, reason: "busy" });
      const reservation = {};
      pending = reservation;
      const expires = setTimeout(() => {
        if (pending !== reservation) return;
        pending = null;
        ack({ ok: false, reason: "timeout" });
      }, 5000);
      const receiver = screen;
      try {
        const [live, speakerLink, screenLink] = await Promise.all([
          currentEvent(), authorizedLink(socket, role), authorizedLink(receiver, "screen")
        ]);
        if (pending !== reservation) return;
        if (!speakerLink) return ack({ ok: false, reason: "speaker-access" });
        if (!screenLink || speakerLink.session_id !== screenLink.session_id) return ack({ ok: false, reason: "screen-access" });
        if (!pilot.demo && !live) return ack({ ok: false, reason: "event" });
        if (!socket.connected || receiver !== screen || !receiver.connected) return ack({ ok: false, reason: "busy" });
        if (!canProject(speakerLink.session_id)) return ack({ ok: false, reason: "production" });
        const rtc = await getRtcConfiguration(pilot);
        // Credential generation can outlive the reservation or the original screen connection.
        if (pending !== reservation) return;
        if (!socket.connected || receiver !== screen || !receiver.connected) return ack({ ok: false, reason: "busy" });
        if (!canProject(speakerLink.session_id)) return ack({ ok: false, reason: "production" });
        const attempt = {
          id: randomUUID(), eventLiveSessionId: live?.id, sessionId: speakerLink.session_id,
          phase: "starting", expiresAt: Date.now() + LEASE_MS,
          speaker: socket, screen: receiver, signalCounts: { speaker: 0, screen: 0 }
        };
        if (!projection.acquire(attempt.sessionId, pilot.deckId, attempt.id)) return ack({ ok: false, reason: "busy" });
        active = attempt;
        attempt.startTimeout = setTimeout(() => stop(attempt, attempt.screenConnected ? "video" : "network"), START_TIMEOUT_MS);
        attempt.leaseTimer = setInterval(() => void renew(attempt), 1000);
        for (const peer of [receiver, socket]) {
          peer.emit("live:prepare", { id: attempt.id, rtc, duration: LEASE_MS });
        }
        publishStatus();
        return ack({ ok: true });
      } catch {
        if (pending === reservation) ack({ ok: false, reason: "service" });
      } finally {
        clearTimeout(expires);
        if (pending === reservation) pending = null;
      }
    });

    socket.on("live:signal", message => {
      const attempt = active;
      if (!attempt || attempt.phase !== "starting" || message?.id !== attempt.id
        || !["speaker", "screen"].includes(role) || attempt[role] !== socket
        || ++attempt.signalCounts[role] > 80) return;
      const body = signalBody(role, message);
      if (body) (role === "speaker" ? attempt.screen : attempt.speaker).emit("live:signal", { id: attempt.id, ...body });
    });

    socket.on("live:connected", id => {
      const attempt = active;
      if (attempt?.id === id && attempt.screen === socket && attempt.phase === "starting") attempt.screenConnected = true;
    });

    socket.on("live:ready", id => {
      const attempt = active;
      if (!attempt || attempt.id !== id || attempt.screen !== socket || attempt.phase !== "starting") return;
      if (!canProject(attempt.sessionId)) return stop(attempt, "production");
      attempt.phase = "live";
      projection.markOnAir(attempt.sessionId, pilot.deckId, attempt.id, "live-speaker");
      onLive?.(attempt.sessionId, pilot.deckId);
      clearTimeout(attempt.startTimeout);
      publishStatus();
    });

    socket.on("live:camera-switch", message => {
      const attempt = active;
      if (!attempt || attempt.phase !== "live" || attempt.speaker !== socket
        || message?.id !== attempt.id || typeof message.switching !== "boolean") return;
      attempt.screen.emit("live:camera-switch", { id: attempt.id, switching: message.switching });
    });

    socket.on("live:stop", async message => {
      const attempt = active;
      if (!attempt || message?.id !== attempt.id) return;
      if (attempt.speaker === socket || attempt.screen === socket) {
        const allowedReasons = ["signal", "production", "camera"];
        if (attempt.phase === "starting") allowedReasons.push("network", "video");
        const reason = allowedReasons.includes(message.reason) ? message.reason : "stopped";
        return stop(attempt, reason);
      }
      if (role !== "stage") return;
      try {
        const live = await currentEvent();
        if (live?.id !== attempt.eventLiveSessionId) return stop(attempt, "event");
        if (!await authorizedLink(socket, role)) return;
        await eventHub.authorizeStageOperation({ eventStageId: live.event_stage_id, accessSecret: pilot.links.stage });
        stop(attempt, "stage");
      } catch {
        // The existing Event Stage grant is required to cut a camera.
      }
    });

    socket.on("disconnect", () => {
      const wasScreen = screen === socket;
      if (wasScreen) screen = null;
      if (active && (active.screen === socket || active.speaker === socket)) stop(active, "signal");
      else if (wasScreen) publishStatus();
      if (--peers === 0) onEmpty?.();
    });
  };
}

module.exports = { readLiveCameraPilot, readLiveCameraDemo, readLiveCameraWorkDecks, liveCameraPageAssets, attachLiveCamera };
