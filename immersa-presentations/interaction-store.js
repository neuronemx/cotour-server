const { randomUUID } = require("node:crypto");
const { TimeSyncStore, createTimeSyncSocketHandlers } = require("./time-sync-store");
const { BreakoutStore } = require("./breakout-store");
const { createBreakoutSocketHandlers } = require("./breakout-sockets");
const { PongStore } = require("./pong-store");
const { createPongSocketHandlers } = require("./pong-sockets");
const { createMediaSocketHandlers } = require("./media-sockets");

class InteractionStore {
  constructor() {
    this.sessions = new Map();
  }

  getSession(sessionId) {
    const key = String(sessionId || "");
    if (!this.sessions.has(key)) {
      this.sessions.set(key, {
        active: null,
        responses: new Map(),
        resultsVisible: false,
        metricsSnapshots: new Map()
      });
    }
    return this.sessions.get(key);
  }

  hasActive(sessionId) {
    return Boolean(this.getSession(sessionId).active);
  }

  reset(sessionId) {
    this.sessions.delete(String(sessionId || ""));
    return this.getState(sessionId);
  }

  normalizeInteraction(interaction) {
    if (!interaction || !interaction.id || !interaction.type) return null;
    const options = Array.isArray(interaction.options)
      ? interaction.options
          .filter((option) => option && option.id && option.label)
          .map((option) => ({ id: String(option.id), label: String(option.label) }))
      : [];
    const open = interaction.type === "poll" && interaction.responseFormat === "text";
    if (!open && !options.length) return null;
    const en = interaction.en && typeof interaction.en === "object" ? interaction.en : {};
    const enOptions = en.options && typeof en.options === "object" ? en.options : {};
    return {
      id: String(interaction.id),
      type: String(interaction.type),
      title: String(interaction.title || interaction.prompt || "Interacción"),
      prompt: String(interaction.prompt || interaction.title || "Elige una opción"),
      options: open ? [] : options,
      ...(open ? { responseFormat: "text" } : {}),
      en: { prompt: String(en.prompt || "").trim(), options: Object.fromEntries(options.map((option) => [option.id, String(enOptions[option.id] || "").trim()]).filter(([, label]) => label)) },
      allowMultiple: Boolean(interaction.allowMultiple),
      source: interaction.source ? String(interaction.source) : "deck"
    };
  }

  launch({ sessionId, interaction }) {
    const normalized = this.normalizeInteraction(interaction);
    if (!normalized) return null;
    const session = this.getSession(sessionId);
    if (session.active?.responseFormat === "text") this.rememberMetricsSnapshot(sessionId, new Date().toISOString());
    session.active = {
      ...normalized,
      launchedAt: new Date().toISOString(),
      closedAt: null
    };
    session.responses = new Map();
    session.resultsVisible = normalized.responseFormat !== "text";
    session.projectedAnswer = null;
    return session.active;
  }

  close(sessionId) {
    const session = this.getSession(sessionId);
    if (session.active) {
      session.active = { ...session.active, closedAt: new Date().toISOString() };
      this.rememberMetricsSnapshot(sessionId, session.active.closedAt);
    }
    session.resultsVisible = false;
    session.projectedAnswer = null;
    const closed = session.active;
    session.active = null;
    session.responses = new Map();
    return closed;
  }

  revealResults(sessionId) {
    const session = this.getSession(sessionId);
    if (!session.active || session.active.responseFormat === "text") return null;
    session.resultsVisible = true;
    return this.getResults(sessionId);
  }

  hideResults(sessionId) {
    const session = this.getSession(sessionId);
    if (!session.active || session.active.responseFormat === "text") return null;
    session.resultsVisible = false;
    return this.getResults(sessionId);
  }

  responseKey(sessionId, interactionId, audienceId) {
    return [sessionId, interactionId, audienceId].map((value) => String(value || "")).join("::");
  }

  submitResponse({ sessionId, interactionId, audienceId, optionId }) {
    const session = this.getSession(sessionId);
    const active = session.active;
    if (!active || active.id !== interactionId || active.responseFormat === "text") return { ok: false, reason: "interaction_not_active" };
    if (!audienceId) return { ok: false, reason: "missing_audience_id" };
    const option = active.options.find((item) => item.id === optionId);
    if (!option) return { ok: false, reason: "invalid_option" };

    const key = this.responseKey(sessionId, interactionId, audienceId);
    if (session.responses.has(key)) return { ok: false, reason: "duplicate_response" };

    const response = {
      sessionId,
      interactionId,
      audienceId,
      optionId,
      submittedAt: new Date().toISOString()
    };
    session.responses.set(key, response);
    return { ok: true, response };
  }

  submitText({ sessionId, interactionId, launchedAt, audienceId, text }) {
    const session = this.getSession(sessionId);
    const active = session.active;
    if (active?.responseFormat !== "text" || active.id !== interactionId || active.launchedAt !== launchedAt) {
      return { ok: false, reason: "interaction_not_active" };
    }
    const value = typeof text === "string" ? text.trim() : "";
    if (!value || value.length > 240 || !audienceId) return { ok: false, reason: "invalid_text" };
    const key = this.responseKey(sessionId, interactionId, audienceId);
    const previous = session.responses.get(key);
    if (previous?.text === value) return { ok: true, response: previous };
    const submittedAt = new Date(Math.max(Date.now(), previous ? Date.parse(previous.submittedAt) + 1 : 0)).toISOString();
    const response = { audienceId, id: previous?.id || randomUUID(), revision: randomUUID(), text: value, submittedAt };
    session.responses.set(key, response);
    return { ok: true, response };
  }

  projectText(sessionId, { interactionId, launchedAt, revision }) {
    const session = this.getSession(sessionId);
    const active = session.active;
    if (active?.responseFormat !== "text" || active.id !== interactionId || active.launchedAt !== launchedAt) return false;
    if (revision === null) {
      session.projectedAnswer = null;
      return true;
    }
    const response = Array.from(session.responses.values()).find((item) => item.revision === revision);
    if (!response) return false;
    session.projectedAnswer = { revision, text: response.text };
    return true;
  }

  getScreenQuestion(sessionId) {
    const session = this.getSession(sessionId);
    const active = session.active;
    if (active?.responseFormat !== "text") return null;
    return {
      interactionId: active.id, responseFormat: "text", prompt: active.prompt, en: { prompt: active.en.prompt },
      selectedText: session.projectedAnswer?.text || ""
    };
  }

  getAudienceResponse(sessionId, audienceId) {
    const session = this.getSession(sessionId);
    if (!session.active || !audienceId) return null;
    return session.responses.get(this.responseKey(sessionId, session.active.id, audienceId)) || null;
  }

  getResults(sessionId) {
    const session = this.getSession(sessionId);
    const active = session.active;
    if (!active) return null;
    const totalResponses = session.responses.size;
    if (active.responseFormat === "text") return {
      interactionId: active.id, launchedAt: active.launchedAt, responseFormat: "text", totalResponses,
      answers: Array.from(session.responses.values(), ({ id, revision, text }) => ({ id, revision, text })),
      projectedRevision: session.projectedAnswer?.revision || null
    };
    const counts = new Map(active.options.map((option) => [option.id, 0]));
    for (const response of session.responses.values()) counts.set(response.optionId, (counts.get(response.optionId) || 0) + 1);
    return {
      interactionId: active.id,
      type: active.type,
      title: active.title,
      prompt: active.prompt,
      en: active.en,
      totalResponses,
      options: active.options.map((option) => {
        const count = counts.get(option.id) || 0;
        return { id: option.id, label: option.label, count, percentage: totalResponses ? Math.round((count / totalResponses) * 100) : 0 };
      })
    };
  }

  getMetricsSnapshot(sessionId, response = null) {
    const session = this.getSession(sessionId);
    if (!session.active) return null;
    return {
      active: {
        id: session.active.id,
        type: session.active.type,
        ...(session.active.responseFormat === "text" ? { responseFormat: "text" } : {}),
        title: session.active.title,
        prompt: session.active.prompt,
        options: session.active.options.map((option) => ({ ...option })),
        launchedAt: session.active.launchedAt
      },
      responses: response ? [{ ...response }] : Array.from(session.responses.values(), (item) => ({ ...item }))
    };
  }

  rememberMetricsSnapshot(sessionId, closedAt = null) {
    const session = this.getSession(sessionId);
    const snapshot = this.getMetricsSnapshot(sessionId);
    if (!snapshot?.active?.launchedAt) return null;
    const remembered = { snapshot, closedAt: closedAt || null };
    session.metricsSnapshots.set(String(snapshot.active.launchedAt), remembered);
    return remembered;
  }

  getMetricsSnapshots(sessionId) {
    const session = this.getSession(sessionId);
    this.rememberMetricsSnapshot(sessionId, session.active?.closedAt || null);
    return Array.from(session.metricsSnapshots.values()).map((item) => ({
      snapshot: item.snapshot,
      closedAt: item.closedAt
    }));
  }

  getState(sessionId, audienceId = "") {
    const session = this.getSession(sessionId);
    const active = session.active;
    if (!active) return { active: null, response: null, resultsVisible: false };
    const response = this.getAudienceResponse(sessionId, audienceId);
    return {
      active: {
        id: active.id,
        type: active.type,
        ...(active.responseFormat === "text" ? { responseFormat: "text" } : {}),
        title: active.title,
        prompt: active.prompt,
        options: active.options,
        en: active.en,
        launchedAt: active.launchedAt,
        source: active.source
      },
      response: response ? {
        ...(active.responseFormat === "text" ? { text: response.text } : { optionId: response.optionId }),
        submittedAt: response.submittedAt
      } : null,
      resultsVisible: session.resultsVisible
    };
  }
}

function createInteractionSocketHandlers({
  io,
  store,
  loadInteractionsForDeck,
  getRoleRoomKey,
  coordinator = null,
  timeSyncStore = new TimeSyncStore(),
  breakoutStore = new BreakoutStore(),
  pongStore = new PongStore(),
  onGameFinished = null,
  onPollChanged = null,
  onMediaPlayback,
  capturePulseAction,
  pulseMarker,
  onPublicResultsChanged = null
}) {
  const timeSyncSockets = createTimeSyncSocketHandlers({ io, store: timeSyncStore, getRoleRoomKey });
  const breakoutSockets = createBreakoutSocketHandlers({ io, store: breakoutStore, coordinator, onFinished: onGameFinished, capturePulseAction });
  const pongSockets = createPongSocketHandlers({
    io,
    store: pongStore,
    coordinator,
    onFinished: onGameFinished,
    capturePulseAction,
    queueAvailable: true
  });
  if (coordinator?.registerGame) coordinator.registerGame("breakout", breakoutSockets);
  else if (coordinator) coordinator.breakoutStore = breakoutStore;
  if (coordinator?.registerGame) coordinator.registerGame("pong", pongSockets);
  const mediaSockets = createMediaSocketHandlers({ io, getRoleRoomKey, onPlayback: onMediaPlayback });

  function canControlInteractions(context) {
    return context?.role === "presenter" || context?.role === "stage";
  }

  async function persistPoll(context, closedAt = null, response = null) {
    if (typeof onPollChanged !== "function") return;
    const snapshot = store.getMetricsSnapshot(context.sessionId, response);
    if (!snapshot) return;
    if (!response) store.rememberMetricsSnapshot(context.sessionId, closedAt);
    try {
      await onPollChanged(context, snapshot, closedAt);
    } catch (error) {
      console.error("Unable to persist poll metrics", error);
    }
  }

  function emitResults(roomKey, sessionId) {
    const results = store.getResults(sessionId);
    if (!results) return;
    io.to(getRoleRoomKey(roomKey, "presenter")).emit("interaction:results_updated", results);
    io.to(getRoleRoomKey(roomKey, "stage")).emit("interaction:results_updated", results);
    const screen = store.getScreenQuestion(sessionId);
    if (screen || store.getSession(sessionId).resultsVisible) {
      io.to(getRoleRoomKey(roomKey, "screen")).emit("interaction:show_results", screen || results);
    }
    onPublicResultsChanged?.(roomKey, sessionId);
  }

  function emitStateToRoom(roomKey, sessionId) {
    io.to(roomKey).emit("interaction:state", store.getState(sessionId));
    onPublicResultsChanged?.(roomKey, sessionId);
  }

  function emitStateToControlRoles(roomKey, sessionId) {
    const state = store.getState(sessionId);
    io.to(getRoleRoomKey(roomKey, "presenter")).emit("interaction:state", state);
    io.to(getRoleRoomKey(roomKey, "stage")).emit("interaction:state", state);
    onPublicResultsChanged?.(roomKey, sessionId);
  }

  async function sendCurrentState(socket, context) {
    if (!context?.sessionId) return;
    const audienceId = context.role === "audience" ? context.audienceId : undefined;
    socket.emit("interaction:state", store.getState(context.sessionId, audienceId));
    const results = store.getResults(context.sessionId);
    if (results && (context.role === "presenter" || context.role === "stage")) socket.emit("interaction:results_updated", results);
    if (context.role === "screen") {
      const screen = store.getScreenQuestion(context.sessionId);
      if (screen || (results && store.getSession(context.sessionId).resultsVisible)) socket.emit("interaction:show_results", screen || results);
    }
    timeSyncSockets.sendCurrentState(socket, context);
    breakoutSockets.sendCurrentState(socket, context);
    pongSockets.sendCurrentState(socket, context);
    mediaSockets.sendCurrentState(socket, context);
  }

  function resetSession(context) {
    if (!context?.roomKey || !context?.sessionId) return;
    timeSyncSockets.resetSession(context);
    breakoutSockets.resetSession?.(context);
    pongSockets.resetSession?.(context);
    const previous = store.getSession(context.sessionId).active;
    store.reset(context.sessionId);
    onPublicResultsChanged?.(context.roomKey, context.sessionId);
    io.to(context.roomKey).emit("interaction:closed", { interactionId: previous?.id || "" });
    io.to(context.roomKey).emit("interaction:state", store.getState(context.sessionId));
    io.to(getRoleRoomKey(context.roomKey, "screen")).emit("interaction:hide_results", {
      interactionId: previous?.id || ""
    });
    coordinator?.notifyActivityChange?.(context.sessionId);
  }

  async function launchInteraction(context, interactionId) {
    const execute = async () => {
      if (coordinator?.hasAnyActive?.(context.sessionId, "interaction")) {
        return { ok: false, reason: "active_interaction_exists" };
      }
      const loaded = await loadInteractionsForDeck(context.deckId);
      const interactions = Array.isArray(loaded) ? loaded : [];
      const interaction = interactions.find((item) => String(item.id) === String(interactionId));
      if (!interaction) return { ok: false, reason: "interaction_not_found" };
      const active = store.launch({ sessionId: context.sessionId, interaction });
      if (!active) return { ok: false, reason: "invalid_interaction" };
      return { ok: true, active };
    };
    return coordinator ? coordinator.withSessionLock(context.sessionId, execute) : execute();
  }

  function attach(socket, getContext) {
    timeSyncSockets.attach(socket, getContext);
    breakoutSockets.attach(socket, getContext);
    pongSockets.attach(socket, getContext);
    mediaSockets.attach(socket, getContext);

    socket.on("interaction:launch", async ({ interactionId } = {}) => {
      const context = getContext();
      if (!context?.roomKey || !context?.sessionId || !context?.deckId || !canControlInteractions(context)) return;
      const result = await launchInteraction(context, interactionId);
      if (!result.ok) {
        socket.emit("interaction:launch_rejected", { interactionId: interactionId || "", reason: result.reason });
        return;
      }
      pulseMarker?.(context, "poll", result.active.title || result.active.prompt);
      io.to(context.roomKey).emit("interaction:active", store.getState(context.sessionId).active);
      emitStateToRoom(context.roomKey, context.sessionId);
      emitResults(context.roomKey, context.sessionId);
      await persistPoll(context);
    });

    socket.on("interaction:submit_response", async ({ interactionId, audienceId, optionId } = {}) => {
      const context = getContext();
      if (!context?.roomKey || !context?.sessionId || context.role !== "audience") return;
      const result = store.submitResponse({
        sessionId: context.sessionId,
        interactionId: String(interactionId || ""),
        audienceId: String(audienceId || ""),
        optionId: String(optionId || "")
      });
      if (!result.ok) {
        socket.emit("interaction:response_rejected", { interactionId, reason: result.reason });
        return;
      }
      if (String(audienceId) === context.audienceId) capturePulseAction?.(context, socket)?.("poll");
      socket.emit("interaction:response_accepted", { interactionId, optionId, submittedAt: result.response.submittedAt });
      socket.emit("interaction:state", store.getState(context.sessionId, audienceId));
      emitResults(context.roomKey, context.sessionId);
      await persistPoll(context);
    });

    socket.on("interaction:submit_text", async (payload, acknowledge) => {
      const reply = typeof acknowledge === "function" ? acknowledge : () => {};
      const context = getContext();
      if (!context?.roomKey || !context.sessionId || context.role !== "audience" || !context.audienceId) return reply({ ok: false });
      const { interactionId, launchedAt, text } = payload || {};
      const first = !store.getAudienceResponse(context.sessionId, context.audienceId);
      const result = store.submitText({ sessionId: context.sessionId, interactionId, launchedAt, text, audienceId: context.audienceId });
      if (!result.ok) return reply(result);
      if (first) capturePulseAction?.(context, socket)?.("poll");
      const { id, revision, text: answer, submittedAt } = result.response;
      const update = { interactionId, launchedAt, answer: { id, revision, text: answer }, totalResponses: store.getSession(context.sessionId).responses.size };
      io.to(getRoleRoomKey(context.roomKey, "presenter")).emit("interaction:text_response", update);
      io.to(getRoleRoomKey(context.roomKey, "stage")).emit("interaction:text_response", update);
      reply({ ok: true, response: { text: answer, submittedAt } });
      await persistPoll(context, null, result.response);
    });

    socket.on("interaction:project_text", (payload) => {
      const context = getContext();
      if (!context?.roomKey || !context.sessionId || !canControlInteractions(context)) return;
      if (store.projectText(context.sessionId, payload || {})) emitResults(context.roomKey, context.sessionId);
    });

    socket.on("interaction:close", async (payload) => {
      const context = getContext();
      if (!context?.roomKey || !context?.sessionId || !canControlInteractions(context)) return;
      if (payload?.launchedAt && store.getSession(context.sessionId).active?.launchedAt !== payload.launchedAt) return;
      const closed = store.close(context.sessionId);
      onPublicResultsChanged?.(context.roomKey, context.sessionId);
      const remembered = store.getMetricsSnapshots(context.sessionId).find((item) => (
        item.snapshot?.active?.launchedAt === closed?.launchedAt
      ));
      coordinator?.notifyActivityChange?.(context.sessionId);
      io.to(context.roomKey).emit("interaction:closed", { interactionId: closed?.id || "" });
      io.to(context.roomKey).emit("interaction:state", store.getState(context.sessionId));
      io.to(getRoleRoomKey(context.roomKey, "screen")).emit("interaction:hide_results", { interactionId: closed?.id || "" });
      if (remembered && typeof onPollChanged === "function") {
        try {
          await onPollChanged(context, remembered.snapshot, remembered.closedAt);
        } catch (error) {
          console.error("Unable to persist closed poll metrics", error);
        }
      }
    });

    socket.on("interaction:reveal_results", () => {
      const context = getContext();
      if (!context?.roomKey || !context?.sessionId || !canControlInteractions(context)) return;
      const results = store.revealResults(context.sessionId);
      if (!results) return;
      io.to(getRoleRoomKey(context.roomKey, "screen")).emit("interaction:show_results", results);
      emitStateToControlRoles(context.roomKey, context.sessionId);
    });

    socket.on("interaction:hide_results", () => {
      const context = getContext();
      if (!context?.roomKey || !context?.sessionId || !canControlInteractions(context)) return;
      const results = store.hideResults(context.sessionId);
      io.to(getRoleRoomKey(context.roomKey, "screen")).emit("interaction:hide_results", { interactionId: results?.interactionId || "" });
      emitStateToControlRoles(context.roomKey, context.sessionId);
    });
  }

  return {
    attach,
    sendCurrentState,
    timeSyncStore,
    timeSyncSockets,
    breakoutStore,
    breakoutSockets,
    pongStore,
    pongSockets,
    mediaSockets,
    resetSession,
    async persistMetricsForPresentation(context, presentationSessionId) {
      if (!presentationSessionId || typeof onPollChanged !== "function") return 0;
      let persisted = 0;
      for (const item of store.getMetricsSnapshots(context.sessionId)) {
        try {
          const result = await onPollChanged(context, item.snapshot, item.closedAt, presentationSessionId);
          if (result !== false) persisted += 1;
        } catch (error) {
          console.error("Unable to flush poll metrics", error);
        }
      }
      return persisted;
    }
  };
}

module.exports = { InteractionStore, createInteractionSocketHandlers };
