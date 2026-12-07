(function (root) {
  const STORAGE_KEY = "immersa:presentation-completion";
  const DESTINATIONS = { presenter: "/presentacion-completada", stage: "/operacion-finalizada", audience: "/gracias-por-participar", screen: "/presentacion-finalizada" };
  function showScreenClosure() {
    const overlay = document.createElement("section");
    overlay.setAttribute("aria-live", "polite");
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#090817;color:#fff;font:700 clamp(24px,4vw,54px) Inter,system-ui;text-align:center";
    overlay.innerHTML = '<div><div style="font-size:.32em;letter-spacing:.22em;color:#64e6da;margin-bottom:16px">IMMERSA</div><div>Presentación finalizada</div></div>';
    document.body.appendChild(overlay);
  }
  function audienceBrand() {
    const logo = root.document?.querySelector("body[data-business-brand] .brand-lockup [data-business-brand-mark]");
    if (!logo) return null;
    const theme = root.getComputedStyle(root.document.documentElement);
    return {
      name: logo.alt, logoSrc: logo.getAttribute("src"),
      primary: theme.getPropertyValue("--brand-primary").trim(),
      accent: theme.getPropertyValue("--brand-accent").trim()
    };
  }
  function create({ socket, role, context = {}, referralProof } = {}) {
    if (!socket?.on || !DESTINATIONS[role]) return null;
    let handled = false;
    socket.on("presentation:closed", (payload = {}) => {
      if (handled) return;
      handled = true;
      const proof = role === "audience" && referralProof?.();
      const brand = role === "audience" ? audienceBrand() : null;
      const destination = proof ? DESTINATIONS.audience + "#referencia=" + encodeURIComponent(proof)
        : brand ? DESTINATIONS.audience + "#marca" : DESTINATIONS[role];
      if (payload.recorded === false && !proof && !brand) {
        try { root.sessionStorage.removeItem(STORAGE_KEY); } catch (_error) {}
        if (role === "screen") showScreenClosure();
        socket.disconnect?.();
        const destination = role === "audience" ? "https://www.immersalive.com/" : role === "presenter" ? DESTINATIONS.screen : DESTINATIONS[role];
        root.setTimeout(() => root.location.replace(destination), role === "screen" ? 1400 : 250);
        return;
      }
      const record = { ...payload, role, brand, deckId: payload.deckId || context.deck || context.deckId || null, savedAt: new Date().toISOString() };
      try { root.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(record)); } catch (_error) {}
      if (role === "screen") showScreenClosure();
      socket.disconnect?.();
      root.setTimeout(() => root.location.replace(destination), role === "screen" ? 1400 : 250);
    });
    return { storageKey: STORAGE_KEY };
  }
  root.ImmersaPresentationCompletion = { create, STORAGE_KEY };
})(window);
