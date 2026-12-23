(() => {
  const [, , id, role, proof] = location.pathname.split("/");
  const socket = io();
  const controls = document.getElementById("fullControls");
  const deck = document.getElementById("fullDeck");
  const form = document.getElementById("fullDeckForm");
  const homeLink = document.getElementById("fullHomeLink");
  const deckAction = document.getElementById("fullDeckAction");
  const audienceLink = document.getElementById("fullAudienceLink");
  const status = document.getElementById("fullStatus");
  const presentation = document.getElementById("fullPresentation");
  const retry = document.getElementById("fullSwitchRetry");
  const rehearsal = document.getElementById("fullRehearsal");
  let visibleFrame = null;
  let pendingFrame = null;
  let pendingTimeout;
  let state;
  let timer;
  let busy = false;
  const subscribe = () => socket.emit("full:watch", { id, role, proof });

  function cancelPending() {
    clearTimeout(pendingTimeout);
    pendingFrame?.remove();
    pendingFrame = null;
    retry.hidden = true;
  }

  function showFrame(frame) {
    visibleFrame?.remove();
    frame.classList.remove("full-frame-preparing");
    frame.removeAttribute("aria-hidden");
    frame.inert = false;
    visibleFrame = frame;
  }

  function openFrame(path, waitForFirstSlide = false) {
    cancelPending();
    if (!path) {
      visibleFrame?.remove();
      visibleFrame = null;
      return;
    }
    const frame = document.createElement("iframe");
    frame.title = role === "audience" ? "Presentación de IMMERSA Full" : "Controles de IMMERSA Full";
    frame.allow = "autoplay; fullscreen; camera; microphone";
    frame.allowFullscreen = true;
    frame.src = path;
    if (visibleFrame?.dataset.slideReady === "true" || waitForFirstSlide) {
      if (visibleFrame) {
        visibleFrame.inert = true;
        visibleFrame.contentDocument?.querySelectorAll("audio, video").forEach((media) => media.pause());
      }
      frame.classList.add("full-frame-preparing");
      frame.setAttribute("aria-hidden", "true");
      frame.inert = true;
      pendingFrame = frame;
      pendingTimeout = setTimeout(() => { retry.hidden = false; }, 15000);
    } else {
      showFrame(frame);
    }
    presentation.prepend(frame);
  }

  window.addEventListener("message", (event) => {
    if (event.origin !== location.origin) return;
    if (event.source === visibleFrame?.contentWindow && event.data === "immersa:full-slide-ready") {
      visibleFrame.dataset.slideReady = "true";
    }
    if (!pendingFrame || event.source !== pendingFrame.contentWindow) return;
    if (event.data === "immersa:full-slide-error") {
      retry.hidden = false;
    } else if (event.data === "immersa:full-slide-ready" || (role === "audience" && event.data === "immersa:full-welcome-open")) {
      clearTimeout(pendingTimeout);
      if (event.data === "immersa:full-slide-ready") pendingFrame.dataset.slideReady = "true";
      showFrame(pendingFrame);
      pendingFrame = null;
      retry.hidden = true;
      if (state?.status === "live") status.hidden = true;
    }
  });
  retry.querySelector("button").addEventListener("click", () => openFrame(state?.path, Boolean(state?.path && !visibleFrame)));
  function notifyFullscreen() {
    visibleFrame?.contentWindow.postMessage("immersa:full-fullscreen-change", location.origin);
  }
  document.addEventListener("fullscreenchange", notifyFullscreen);
  document.addEventListener("webkitfullscreenchange", notifyFullscreen);

  function apply(next) {
    const listRevision = next.deckListRevision ?? 0;
    const previousListRevision = state?.deckListRevision ?? 0;
    if (state && (next.revision < state.revision || listRevision < previousListRevision
      || (next.revision === state.revision && listRevision === previousListRevision && next.serverNow < state.serverNow))) return;
    clearTimeout(timer);
    const boundary = next.status === "scheduled" ? next.startsAt : next.endsAt;
    if (next.status !== "ended") {
      timer = setTimeout(subscribe, Math.min(Math.max(250, boundary - next.serverNow + 250), 2_147_483_647));
    }
    const control = Array.isArray(next.deckIds);
    controls.hidden = !control || next.status === "ended" || (!!next.path && next.deckIds.length < 2);
    if (control) {
      audienceLink.href = next.audiencePath;
      form.hidden = next.status === "scheduled" || !next.deckIds.length || (next.path && next.deckIds.length < 2);
      const options = next.deckIds.map(({ id, title }) => new Option(title, id));
      if (!next.deckId && options.length) {
        const placeholder = new Option("Seleccionar Deck", "");
        placeholder.disabled = true;
        options.unshift(placeholder);
      }
      deck.replaceChildren(...options);
      deck.value = next.deckId || "";
      if (deckAction) deckAction.textContent = next.deckId ? "Cambiar Deck" : "Activar Deck";
      if (homeLink) homeLink.hidden = !!next.path && next.deckIds.length > 1;
    }
    if (state?.path !== next.path) {
      const waitForFirstSlide = state?.status === "waiting" || (!visibleFrame && !!pendingFrame);
      openFrame(next.path, waitForFirstSlide);
    }
    state = next;
    if (rehearsal) rehearsal.hidden = !next.rehearsal || next.status !== "live";
    if (next.status === "scheduled") {
      status.textContent = role === "audience" || role === "screen"
        ? "La presentación está por comenzar."
        : (next.rehearsal ? "El ensayo está disponible a partir del " : "El evento empieza el ")
          + new Date(next.startsAt).toLocaleDateString("es-MX") + ".";
    } else if (next.status === "ended") {
      status.textContent = next.rehearsal ? "El ensayo terminó." : "El evento terminó.";
    } else if ((next.status === "waiting" || pendingFrame) && !visibleFrame) {
      status.textContent = control
        ? (next.deckIds.length ? "Activa un Deck para comenzar." : "Agrega los Decks del evento desde Home.")
        : "La presentación está por comenzar.";
    } else {
      status.textContent = "";
    }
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
    if (busy || !deck.value || deck.value === state?.deckId) return;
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
