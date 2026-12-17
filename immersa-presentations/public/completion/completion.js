(function () {
  const key = window.ImmersaPresentationCompletion?.STORAGE_KEY || "immersa:presentation-completion";
  let record = {};
  try { record = JSON.parse(sessionStorage.getItem(key) || "{}"); } catch (_error) {}
  const eventReturnKey = "immersa:event-live-return";
  let eventReturn = null;
  try {
    eventReturn = JSON.parse(sessionStorage.getItem(eventReturnKey) || localStorage.getItem("immersa:event-completion") || "null");
  } catch (_error) {}
  const summary = record.summary || {};
  const number = (value) => Math.max(0, Number(value) || 0);
  const duration = number(summary.durationSeconds);
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;
  const values = { duration: minutes ? `${minutes} min${seconds ? ` ${seconds} s` : ""}` : `${seconds} s`, attendance: number(summary.attendance), activity: number(summary.activityCount) };
  document.querySelectorAll("[data-value]").forEach((node) => { if (values[node.dataset.value] !== undefined) node.textContent = values[node.dataset.value]; });
  const brand = record.role === "audience" ? record.brand : null;
  const branded = document.body.hasAttribute("data-audience-completion") && brand
    && (location.hash === "#marca" || location.hash.startsWith("#referencia="))
    && Date.now() - record.savedAt < 3_600_000
    && typeof brand.name === "string"
    && /^data:image\/webp;base64,[a-z0-9+/]+=*$/i.test(brand.logoSrc)
    && /^#[a-f0-9]{6}$/i.test(brand.primary) && /^#[a-f0-9]{6}$/i.test(brand.accent);
  if (branded) {
    document.body.dataset.businessBrand = "";
    document.body.classList.add("business-completion");
    document.body.style.setProperty("--brand-primary", brand.primary);
    document.body.style.setProperty("--brand-accent", brand.accent);
    const logo = document.querySelector(".completion .brand-logo");
    logo.src = brand.logoSrc;
    logo.alt = brand.name;
    document.title = "Gracias por participar · " + brand.name;
    document.querySelector(".completion .eyebrow").textContent = brand.name;
    document.querySelector(".completion h1").textContent = "Gracias por participar";
    document.querySelector(".completion .lead").textContent = "La presentación ha terminado.";
    document.querySelector(".completion .actions").hidden = true;
    document.querySelector(".completion .hint").hidden = true;
  }
  if (eventReturn?.returnPath && !branded) {
    try { sessionStorage.removeItem(eventReturnKey); localStorage.removeItem("immersa:event-completion"); } catch (_error) {}
    const eyebrow = document.querySelector(".eyebrow");
    const heading = document.querySelector("h1");
    const lead = document.querySelector(".lead");
    const button = document.querySelector(".actions .button");
    const hint = document.querySelector(".hint");
    const publicId = String(eventReturn.returnPath).replace(/^\//, "");
    const setEventCopy = (eventName) => {
      const title = String(eventName || "este evento").trim() || "este evento";
      const participantName = String(localStorage.getItem(`immersa-event-participant-name:${publicId}`) || "").trim();
      if (eyebrow) eyebrow.textContent = participantName ? `Gracias ${participantName} !` : "Gracias por participar";
      if (heading) heading.innerHTML = "Tu participación es <span>muy valiosa</span>";
      if (lead) lead.textContent = `La presentación terminó pero ${title} tiene mucho más para ti.`;
      if (button) { button.textContent = "Regresar al Programa"; button.href = eventReturn.returnPath; }
      if (hint) hint.textContent = "";
    };
    setEventCopy("este evento");
    if (publicId) {
      fetch(`/api/event/public/${encodeURIComponent(publicId)}`, { cache: "no-store" })
        .then((response) => response.ok ? response.json() : null)
        .then((event) => setEventCopy(event?.title || "este evento"))
        .catch(() => {});
    }
  }
  const metrics = document.querySelector("[data-metrics-link]");
  if (metrics) {
    const query = new URLSearchParams({ tab: "metrics" });
    if (record.deckId) query.set("deck", record.deckId);
    if (record.presentationSessionId) query.set("session", record.presentationSessionId);
    metrics.href = `/home?${query}`;
  }
})();