(() => {
  const [, , id, role, proof] = location.pathname.split("/");
  const socket = io();
  const controls = document.getElementById("fullControls");
  const deck = document.getElementById("fullDeck");
  const form = document.getElementById("fullDeckForm");
  const audienceLink = document.getElementById("fullAudienceLink");
  const status = document.getElementById("fullStatus");
  const presentation = document.getElementById("fullPresentation");
  let state;
  let timer;
  let busy = false;
  const subscribe = () => socket.emit("full:watch", { id, role, proof });

  function apply(next) {
    if (state && (next.revision < state.revision
      || (next.revision === state.revision && next.serverNow < state.serverNow))) return;
    clearTimeout(timer);
    const boundary = next.status === "scheduled" ? next.startsAt : next.endsAt;
    if (next.status !== "ended") {
      timer = setTimeout(subscribe, Math.min(Math.max(250, boundary - next.serverNow + 250), 2_147_483_647));
    }
    controls.hidden = !(next.path && next.deckIds?.length > 1);
    if (!controls.hidden) {
      audienceLink.href = next.audiencePath;
      deck.replaceChildren(...next.deckIds.map(({ id, title }) => new Option(title, id)));
      deck.value = next.deckId;
    }
    if (!next.path) presentation.replaceChildren();
    else if (state?.path !== next.path) {
      const frame = document.createElement("iframe");
      frame.title = role === "audience" ? "Presentación de IMMERSA Full" : "Controles de IMMERSA Full";
      frame.allow = "autoplay; fullscreen; camera; microphone";
      frame.allowFullscreen = true;
      frame.src = next.path;
      presentation.replaceChildren(frame);
    }
    state = next;
    status.textContent = next.status === "scheduled" ? "El evento empieza el " + new Date(next.startsAt).toLocaleString("es-MX") + "."
      : next.status === "ended" ? "El evento terminó." : "";
    status.hidden = !status.textContent;
  }

  socket.on("connect", subscribe);
  socket.on("full:state", apply);
  socket.on("full:unavailable", () => {
    status.hidden = false;
    status.textContent = "El enlace del evento no está disponible.";
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy || deck.value === state?.deckId) return;
    const button = form.querySelector("button");
    busy = button.disabled = true;
    try {
      const response = await fetch("/api" + location.pathname + "/deck", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deckId: deck.value, revision: state?.revision })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error);
      apply(result);
    } catch (error) {
      status.hidden = false;
      status.textContent = error.message || "No se pudo cambiar el Deck.";
    } finally {
      busy = button.disabled = false;
    }
  });
})();
