window.ImmersaPulseAudience = function setupPulseAudience(socket) {
  let enabled = false;
  let visible;
  let timer;
  let serverOffset;
  const pending = new Map();

  function visibility() {
    return document.visibilityState === "visible";
  }

  function report(nextVisible = visibility()) {
    clearTimeout(timer);
    timer = undefined;
    if (!enabled || !socket.connected) return;
    const now = performance.now();
    const actions = [...pending].map(([kind, at]) => ({
      kind, age: Math.max(0, now - at),
      ...Number.isFinite(serverOffset) && { at: Math.round(at + serverOffset) }
    })).filter(action => action.age < 15000);
    pending.clear();
    if (!actions.length && visible === nextVisible) return;
    visible = nextVisible;
    socket.emit("pulse:report", { visible, actions });
  }

  function action(kind, immediate = false) {
    if (!enabled || !socket.connected) return;
    if (!pending.has(kind)) pending.set(kind, performance.now());
    if (immediate) return report();
    if (!timer) timer = setTimeout(report, 800 + Math.random() * 1600);
  }

  socket.on("presentation_state", state => {
    if (Number.isFinite(state?.pulseAt)) serverOffset = state.pulseAt - performance.now();
  });
  socket.on("presentation:closed", () => report());
  socket.on("pulse:available", () => {
    enabled = true;
    report();
  });
  socket.on("disconnect", () => {
    enabled = false;
    visible = undefined;
    serverOffset = undefined;
    clearTimeout(timer);
    timer = undefined;
    pending.clear();
  });
  document.addEventListener("visibilitychange", () => report());
  window.addEventListener("pagehide", () => report(false));
  window.addEventListener("pageshow", () => report());
  document.addEventListener("click", event => {
    if (!enabled || !event.isTrusted) return;
    const element = event.target.closest?.("button, a");
    if (element?.matches("#speakerProfileTab") && element.getAttribute("aria-expanded") === "true") action("profile");
    if (element?.matches("#speakerProfileLinks a")) action("link");
    if (element?.matches("#cardDownload") && !element.hidden) action("resource", true);
  });
  document.addEventListener("immersa:pulse-action", event => action(event.detail?.kind, event.detail?.immediate));
  return { action, visibility };
};
