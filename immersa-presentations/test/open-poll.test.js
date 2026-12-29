const assert = require("node:assert/strict");
const test = require("node:test");
const { InteractionStore, createInteractionSocketHandlers } = require("../interaction-store");
const { PresentationMetricsRepository } = require("../presentation-metrics");

test("open polls keep answers private until an operator projects a specific revision", async () => {
  const store = new InteractionStore();
  const messages = [];
  const snapshots = [];
  const runtime = createInteractionSocketHandlers({
    io: { to: (room) => ({ emit: (event, payload) => messages.push({ room, event, payload }) }) },
    store,
    loadInteractionsForDeck: async () => [{ id: "open", type: "poll", responseFormat: "text", prompt: "¿Qué sigue?" }],
    getRoleRoomKey: (room, role) => room + ":" + role,
    onPollChanged: (_context, snapshot) => snapshots.push(snapshot)
  });
  function makeSocket(role, audienceId) {
    const actions = new Map();
    const socket = { on: (event, fn) => actions.set(event, fn), emit: (event, payload) => messages.push({ room: role, event, payload }) };
    const context = { roomKey: "room", sessionId: "session", deckId: "deck", role, audienceId };
    runtime.attach(socket, () => context);
    return { actions, socket, context };
  }
  const speaker = makeSocket("presenter"), audience = makeSocket("audience", "registered");
  const screen = makeSocket("screen"), secondAudience = makeSocket("audience", "other");
  await speaker.actions.get("interaction:launch")({ interactionId: "open" });
  const launchedAt = store.getState("session").active.launchedAt;
  const round = { interactionId: "open", launchedAt };
  const screenEvents = () => messages.filter(({ room, event }) => room === "room:screen" && event === "interaction:show_results");
  assert.deepEqual(screenEvents()[0].payload, {
    interactionId: "open", responseFormat: "text", prompt: "¿Qué sigue?", en: { prompt: "" }, selectedText: ""
  });
  const submit = audience.actions.get("interaction:submit_text");
  await submit({ ...round, text: "   " }, result => assert.equal(result.ok, false));
  await submit({ ...round, text: "a".repeat(241) }, result => assert.equal(result.ok, false));
  await submit({ ...round, audienceId: "other", text: "Una respuesta" }, result => assert.equal(result.ok, true));
  assert.equal(store.getAudienceResponse("session", "other"), null);
  const revision = store.getAudienceResponse("session", "registered").revision;
  assert.equal(screenEvents().length, 1);
  audience.actions.get("interaction:project_text")({ ...round, revision });
  speaker.actions.get("interaction:reveal_results")();
  assert.equal(screenEvents().length, 1);
  speaker.actions.get("interaction:project_text")({ ...round, revision });
  assert.equal(screenEvents().at(-1).payload.selectedText, "Una respuesta");
  assert.equal("answers" in screenEvents().at(-1).payload, false);
  await submit({ ...round, text: "Edición privada" }, result => assert.equal(result.ok, true));
  assert.equal(store.getResults("session").totalResponses, 1);
  assert.equal(screenEvents().at(-1).payload.selectedText, "Una respuesta");
  assert.equal(screenEvents().length, 2);
  await runtime.sendCurrentState(screen.socket, screen.context);
  await runtime.sendCurrentState(secondAudience.socket, secondAudience.context);
  assert.equal(messages.filter(message => message.room === "screen" && message.event === "interaction:show_results").at(-1).payload.selectedText, "Una respuesta");
  assert.equal(messages.filter(message => message.room === "audience" && message.event === "interaction:state").at(-1).payload.response, null);
  speaker.actions.get("interaction:project_text")({ ...round, revision: null });
  assert.equal(screenEvents().at(-1).payload.selectedText, "");
  await speaker.actions.get("interaction:close")(round);
  assert.equal(snapshots.at(-1).responses[0].text, "Edición privada");
  await submit({ ...round, text: "Tarde" }, result => assert.equal(result.ok, false));
});

test("Data reads the latest text and excludes previous versions from the count", async () => {
  const row = { id: "execution", presentation_session_id: "live", interaction_id: "open", prompt: "¿Qué sigue?" };
  const returns = [
    [{ id: "live" }], [],
    [
      { ...row, option_id: "__immersa_open_text__", label: "Pregunta abierta", response_count: 0 },
      { ...row, option_id: "__immersa_text_old", label: "Versión anterior", response_count: 0 },
      { ...row, option_id: "__immersa_text_new", label: "Respuesta final", response_count: 1 }
    ],
    [], []
  ];
  const repository = new PresentationMetricsRepository({ execute: async () => [returns.shift()] });
  const [session] = await repository.listDeckSessions("deck");
  assert.equal(session.polls[0].responseFormat, "text");
  assert.equal(session.polls[0].totalResponses, 1);
  assert.deepEqual(session.polls[0].answers, ["Respuesta final"]);
  assert.deepEqual(session.polls[0].options, []);
});
