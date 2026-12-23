window.ImmersaAudienceTutorial = function createAudienceTutorial({ socket, audienceId, pulse, settings }) {
  const dialog = document.getElementById("audienceTutorial");
  const launcher = document.getElementById("audienceTutorialOpen");
  if (!launcher || typeof dialog?.showModal !== "function") return;

  const channel = "immersa:audience-tutorial:v1";
  const seenKey = channel + ":" + audienceId;
  const pendingKey = seenKey + ":pending";
  const liveControls = [
    "#connectionNotice:not(.hidden)", "#liveMessage:not(.hidden)", "#qnaOpen:not(.hidden)",
    "#qnaComposer:not(.hidden)", ".interaction-card:not(.interaction-hidden)", ".raffle-public-audience",
    "#knowledgeActivityAudience:not([hidden])", ".breakout-ui-host:not([hidden])",
    ".pong-ui-host:not([hidden])", ".selfie-audience:not([hidden])",
    "[data-shop-coupon]:not([hidden])", "#liveShopDrawer:not([hidden])", ".referral-slot:not([hidden]):has(.referral-card)"
  ].join(", ");
  let joined = false;
  let pending = false;
  try { pending = sessionStorage.getItem(pendingKey) === "1"; } catch (_) {}
  let seen = false;
  let current = null;

  function hasSeen() {
    if (seen) return true;
    try { if (localStorage.getItem(seenKey)) return true; } catch (_) {}
    try { return Boolean(sessionStorage.getItem(seenKey)); } catch (_) { return false; }
  }

  function markSeen() {
    seen = true;
    try { localStorage.setItem(seenKey, "1"); } catch (_) {
      try { sessionStorage.setItem(seenKey, "1"); } catch (_) {}
    }
  }

  function setPending(value) {
    pending = value;
    try {
      if (value) sessionStorage.setItem(pendingKey, "1");
      else sessionStorage.removeItem(pendingKey);
    } catch (_) {}
  }

  function translate() {
    const label = settings().locale === "en" ? "Audience tutorial" : "Tutorial de Público";
    launcher.title = label;
    launcher.setAttribute("aria-label", label);
    dialog.setAttribute("aria-label", label);
  }

  function canOpen() {
    return joined && socket.connected && !document.getElementById("audienceWelcome")?.open
      && !document.querySelector(liveControls);
  }

  function send(frame, type, config) {
    // The sandbox has an opaque origin. Both sides also check the window that sent the message.
    frame.contentWindow?.postMessage({ channel, type, config }, "*");
  }

  function close() {
    if (!current) return;
    const { frame, timeout } = current;
    current = null;
    clearTimeout(timeout);
    frame.remove();
    if (dialog.open) {
      dialog.close();
      pulse?.setTutorial(false);
    }
    dialog.setAttribute("inert", "");
  }

  function reveal(request) {
    if (current !== request || dialog.open) return;
    if (!canOpen() || document.hidden || (request.automatic && hasSeen())) {
      close();
      return;
    }
    try {
      dialog.removeAttribute("inert");
      dialog.showModal();
    } catch (_) {
      setPending(false);
      close();
      return;
    }
    clearTimeout(request.timeout);
    markSeen();
    setPending(false);
    pulse?.setTutorial(true);
    send(request.frame, "start");
  }

  function open(automatic) {
    if (current || document.hidden || !canOpen()) return;
    const frame = document.createElement("iframe");
    frame.title = dialog.getAttribute("aria-label");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.referrerPolicy = "no-referrer";
    frame.src = "/audience/tutorial-v1.html?v=2";
    function fail() {
      if (current?.frame !== frame) return;
      setPending(false);
      close();
    }
    frame.addEventListener("error", fail, { once: true });
    current = { frame, automatic, timeout: setTimeout(fail, 4500) };
    dialog.appendChild(frame);
  }

  function refresh() {
    launcher.hidden = !joined;
    const available = canOpen();
    launcher.disabled = !available;
    if (!available) {
      close();
      return;
    }
    if (pending && hasSeen()) setPending(false);
    if (pending && settings().name) open(true);
  }

  launcher.addEventListener("click", () => open(false));
  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    close();
  });
  window.addEventListener("immersa:locale-change", translate);
  window.addEventListener("storage", event => { if (event.key === seenKey) refresh(); });
  window.addEventListener("pagehide", close);
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("message", async event => {
    const request = current;
    const message = event.data;
    if (!request || event.source !== request.frame.contentWindow || event.origin !== "null"
      || message?.channel !== channel) return;

    if (message.type === "ready") {
      await Promise.race([
        window.ImmersaAudienceProfileReady,
        new Promise(resolve => setTimeout(resolve, 900))
      ].filter(Boolean));
      if (current !== request) return;
      const style = getComputedStyle(document.documentElement);
      const profile = document.getElementById("speakerProfileLauncher");
      send(request.frame, "configure", {
        ...settings(),
        role: document.querySelector("#speakerProfileTab span")?.textContent,
        profile: Boolean(profile && !profile.hidden),
        reactions: Boolean(document.querySelector(".reaction-bar button[data-emoji]:not([disabled])")),
        language: !document.getElementById("audienceLocaleToggle")?.hidden,
        qr: !document.getElementById("audienceQrToggle")?.hidden,
        fonts: document.querySelector('link[href*="family=Poppins"]')?.href,
        logo: document.querySelector(".brand-mark")?.src,
        primary: style.getPropertyValue("--brand-primary").trim(),
        accent: style.getPropertyValue("--brand-accent").trim(),
        ink: style.getPropertyValue("--brand-on-primary").trim()
      });
    } else if (message.type === "configured") {
      if (request.automatic && navigator.locks) {
        navigator.locks.request(seenKey, () => reveal(request)).catch(() => reveal(request));
      } else reveal(request);
    } else if (message.type === "skip" || (dialog.open && message.type === "done")) {
      setPending(false);
      close();
    } else if (dialog.open && message.type === "engagement") {
      pulse?.tutorialAction();
    }
  });

  socket.on("audience:tutorial-ready", () => {
    joined = true;
    translate();
    refresh();
  });
  for (const event of ["disconnect", "presentation:closed"]) {
    socket.on(event, () => {
      joined = false;
      refresh();
    });
  }
  const priorityEvents = /^(interaction:|qna:|raffle:|breakout:|pong:|selfie:|live-shop:|referrals:|overlay_update$|clear_overlays$)/;
  socket.onAny(event => { if (joined && priorityEvents.test(event)) queueMicrotask(refresh); });
  const observer = new MutationObserver(() => { if (joined) refresh(); });
  document.querySelectorAll("#qnaOpen, #qnaComposer, #connectionNotice, #liveMessage, #knowledgeActivityAudience, [data-shop-coupon], #liveShopDrawer, .referral-slot")
    .forEach(node => observer.observe(node, {
      attributes: true, attributeFilter: ["class", "hidden"], childList: node.classList.contains("referral-slot")
    }));

  return {
    registered() {
      setPending(!hasSeen());
      refresh();
    }
  };
};
