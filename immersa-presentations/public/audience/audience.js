const params = new URLSearchParams(location.search);
const publicOpenContext = window.IMMERSA_PUBLIC_OPEN || window.IMMERSA_ROLE_OPEN || {};
const eventLiveReturnKey = "immersa:event-live-return";
const sessionId = params.get("session") || publicOpenContext.session || "demo01";
const deckId = params.get("deck") || publicOpenContext.deck || "demo";
const socket = io();
window.ImmersaCrowdLab?.audience(socket);
const audiencePulse = window.ImmersaPulseAudience?.(socket);
window.ImmersaLiveShopAudience?.({ socket, deckId, sessionId });
const referralInvitation = window.ImmersaReferrals?.audience(socket);
window.ImmersaPresentationCompletion?.create({
  socket, role: "audience", context: publicOpenContext, referralProof: () => referralInvitation?.proof
});
let knowledgeActivityAudience = null;
let manifest = null;
let baseManifest = null;
let englishManifest = null;
let currentLocale = 'es';
let latestPresentationState = null;
const localePreferenceKey = 'immersa:locale:' + (publicOpenContext.commercialFull?.welcomeKey || sessionId);
const tr = (key) => window.ImmersaI18n?.t(key) || key;
let currentSlideIndex = 0;
let currentStepIndex = 0;
let drawingOverlay = null;
let activeInteraction = null;
let interactionResponse = null;
let selectedInteractionOption = "";
let interactionCard = null;
let qnaState = { questionsOpen: false, hasSubmitted: false, roundNumber: null };
let qnaSubmitting = false;
let qnaConfirmationTimer = null;
let qnaCooldownTimer = null;
let qnaCooldownUntil = 0;
let audienceAccessMessage = "";
const viewer = document.getElementById("viewer");
function createRaffleViewportRuntime({ viewer, window, document }) {
  let baseline = window.visualViewport?.height || window.innerHeight;
  let editing = false;
  let closing = false;
  let keyboardSeen = false;
  let restoreTimer = null;
  const isName = (target) => Boolean(target?.matches?.('[data-raffle-name]'));
  const geometry = () => ({ height: window.visualViewport?.height || window.innerHeight, top: Math.max(0, window.visualViewport?.offsetTop || 0) });
  function publish({ height, top }) {
    if (!viewer || !Number.isFinite(height) || height <= 0) return;
    viewer.style.setProperty('--raffle-visible-height', height + 'px');
    viewer.style.setProperty('--raffle-visible-top', top + 'px');
  }
  function cancelRestore() {
    if (restoreTimer !== null) window.clearTimeout(restoreTimer);
    restoreTimer = null;
  }
  function sync() {
    const current = geometry();
    if (!Number.isFinite(current.height) || current.height <= 0) return;
    if (editing && current.height < baseline - 150) keyboardSeen = true;
    // Enter/OK can hide the keyboard before or after the input loses focus.
    if (editing && keyboardSeen && current.height >= baseline - 80) closing = true;
    if (closing) {
      cancelRestore();
      if (current.height >= baseline - 80) {
        restoreTimer = window.setTimeout(() => {
          restoreTimer = null;
          const settled = geometry();
          if (!closing || settled.height < baseline - 80) return;
          // Restore geometry and layout together; never render the shrunken split.
          publish(settled);
          editing = closing = keyboardSeen = false;
          baseline = settled.height;
          viewer?.classList.remove('is-raffle-name-editing');
        }, 120);
      }
      return;
    }
    if (!editing && isName(document.activeElement) && current.height < baseline - 150) {
      editing = keyboardSeen = true;
      viewer?.classList.add('is-raffle-name-editing');
    }
    if (!editing) baseline = current.height;
    publish(current);
  }
  document.addEventListener('focusin', (event) => {
    if (!isName(event.target)) return;
    cancelRestore();
    editing = true;
    closing = false;
    keyboardSeen = false;
    baseline = Math.max(baseline, geometry().height);
    viewer?.classList.add('is-raffle-name-editing');
    sync();
  }, true);
  document.addEventListener('focusout', (event) => {
    if (!editing || !isName(event.target)) return;
    closing = true;
    sync();
  }, true);
  window.visualViewport?.addEventListener('resize', sync);
  window.visualViewport?.addEventListener('scroll', sync);
  window.addEventListener('resize', sync);
  sync();
  return { sync };
}
const raffleViewportRuntime = createRaffleViewportRuntime({ viewer, window, document });

const viewport = document.getElementById("slideViewport");
const slide = document.getElementById("slide");
let wasFollowingZoom = false;
const slideViewport = window.ImmersaSlideViewport?.create({
  socket, image: slide, getSlideIndex: () => currentSlideIndex,
  onRemote: payload => { if (latestPresentationState) latestPresentationState.slideViewport = payload; },
  onChange: ({ scale }) => {
    const following = scale > 1;
    if (following && !wasFollowingZoom) resetZoom();
    wasFollowingZoom = following;
    drawingOverlay?.refresh();
  }
});
const resetZoom = attachImageZoom(viewport, slide, {
  onChange: () => drawingOverlay?.refresh(),
  isBlocked: () => Boolean(slideViewport?.view.scale > 1)
});
window.ImmersaSelfieAudience?.create({
  socket, viewport, download: document.getElementById("cardDownload"), attachImageZoom
});
const brandMark = viewer.querySelector(".brand-mark");
if (brandMark) {
  const retryBrandMark = () => {
    brandMark.removeEventListener("error", retryBrandMark);
    const url = new URL(brandMark.src);
    url.searchParams.set("retry", "1");
    brandMark.src = url.href;
  };
  if (brandMark.complete && !brandMark.naturalWidth) retryBrandMark();
  else brandMark.addEventListener("error", retryBrandMark);
}
const snapshot = document.getElementById("snapshot");
const fullscreen = document.getElementById("fullscreen");
const audienceLocaleToggle = document.getElementById("audienceLocaleToggle");
const audienceLocaleFlag = document.getElementById("audienceLocaleFlag");
const audienceQrToggle = document.getElementById("audienceQrToggle");
const audienceQrPanel = document.getElementById("audienceQrPanel");
const audienceQrPattern = document.getElementById("audienceQrPattern");
const connectionNotice = document.getElementById("connectionNotice");
const liveMessage = document.getElementById("liveMessage");
const qnaOpen = document.getElementById("qnaOpen");
const qnaComposer = document.getElementById("qnaComposer");
const qnaForm = document.getElementById("qnaForm");
const qnaClose = document.getElementById("qnaClose");
const qnaQuestion = document.getElementById("qnaQuestion");
const qnaName = document.getElementById("qnaName");
const qnaAllowName = document.getElementById("qnaAllowName");
const qnaFormStatus = document.getElementById("qnaFormStatus");
const qnaSubmit = document.getElementById("qnaSubmit");
const qnaConfirmation = document.getElementById("qnaConfirmation");
const audienceId = getAudienceId();
const audienceTutorial = window.ImmersaAudienceTutorial?.({
  socket, audienceId, pulse: audiencePulse,
  settings: () => ({
    name: window.ImmersaAudienceWelcome?.name || "",
    locale: currentLocale,
    slides: Boolean(manifest?.slides?.length),
    fullscreen: audienceTutorialFullscreenAvailable(),
    canSave: !snapshot.disabled && "download" in HTMLAnchorElement.prototype
  })
});
let audienceReady = !window.ImmersaAudienceWelcome?.required || Boolean(eventLiveReturn()) &&
  (!publicOpenContext.welcome?.registration || publicOpenContext.welcome.registration.mode === "name");
let audienceQrReady = false;
let eventLiveReturnChecking = false;
function eventLiveReturn() {
  try {
    const value = JSON.parse(sessionStorage.getItem(eventLiveReturnKey) || "null");
    if (!value || !/^[a-z0-9-]+$/i.test(String(value.liveSessionId || "")) || !/^[a-z0-9-]+$/i.test(String(value.participantId || "")) || !/^\/p_[a-z0-9_]+$/.test(String(value.returnPath || ""))) return null;
    return value;
  } catch (_error) { return null; }
}
async function returnToEventProgramIfClosed() {
  if (eventLiveReturnChecking) return;
  const state = eventLiveReturn();
  if (!state) return;
  eventLiveReturnChecking = true;
  try {
    const response = await fetch(`/api/event/live-sessions/${encodeURIComponent(state.liveSessionId)}/status`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ participantId: state.participantId }) });
    const result = await response.json();
    if (!response.ok || result.live) return;
    sessionStorage.removeItem(eventLiveReturnKey);
    socket.disconnect?.();
    window.location.replace(state.returnPath);
  } catch (_error) {}
  finally { eventLiveReturnChecking = false; }
}
function audiencePublicUrl() {
  return new URL(publicOpenContext.public_url || window.location.href, window.location.href).href;
}
function ensureAudienceQr() {
  if (audienceQrReady || !audienceQrPattern) return;
  const url = audiencePublicUrl();
  if (!url) return;
  audienceQrPattern.innerHTML = "";
  if (window.QRCode) {
    new window.QRCode(audienceQrPattern, {
      text: url,
      width: 220,
      height: 220,
      colorDark: "#111111",
      colorLight: "#ffffff",
      correctLevel: window.QRCode.CorrectLevel.M
    });
  } else {
    audienceQrPattern.textContent = url;
    audienceQrPattern.classList.add("is-fallback");
  }
  audienceQrReady = true;
}
function setAudienceQrVisible(visible) {
  if (visible) ensureAudienceQr();
  audienceQrPanel?.classList.toggle("hidden", !visible);
  audienceQrToggle?.classList.toggle("is-active", visible);
  audienceQrToggle?.setAttribute("aria-pressed", String(visible));
  if (audienceQrToggle) {
    audienceQrToggle.title = tr(visible ? 'audience.qr.hide' : 'audience.qr.show');
    audienceQrToggle.setAttribute("aria-label", audienceQrToggle.title);
  }
}
function setKnowledgeSnapshotAllowed(allowed) {
  if (!snapshot) return;
  snapshot.disabled = !allowed;
  snapshot.hidden = !allowed;
  snapshot.setAttribute("aria-hidden", allowed ? "false" : "true");
}
knowledgeActivityAudience = window.ImmersaKnowledgeActivities?.createAudience({
  socket,
  root: document.getElementById("knowledgeActivityAudience"),
  getLocale: () => currentLocale,
  getAudienceName: () => window.ImmersaAudienceWelcome?.name || "",
  onSnapshotAvailabilityChange: setKnowledgeSnapshotAllowed
});
function getAudienceId() {
  const key = "immersa:audience_id";
  const value = "aud_" + (crypto.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36));
  for (const storage of ["localStorage", "sessionStorage"]) {
    try {
      const existing = window[storage].getItem(key);
      if (/^[a-z0-9_-]{8,191}$/i.test(existing || "")) return existing;
      window[storage].setItem(key, value);
      return value;
    } catch (_error) {}
  }
  return value;
}
async function loadDeck() {
  const res = await fetch("/decks/" + deckId + "/manifest.json");
  baseManifest = await res.json();
  manifest = baseManifest;
  if (baseManifest.locales?.en?.active) {
    const en = await fetch("/decks/" + deckId + "/locales/en/manifest.json", { cache: 'no-store' }).catch(() => null);
    if (en?.ok) {
      const candidate = await en.json();
      if (candidate.slides?.length === baseManifest.slides?.length) {
        englishManifest = candidate;
        audienceLocaleToggle.hidden = false;
        try { if (localStorage.getItem(localePreferenceKey) === 'en') currentLocale = 'en'; } catch (_error) {}
        manifest = currentLocale === 'en' ? { ...baseManifest, slides: englishManifest.slides } : baseManifest;
        renderAudienceLocaleToggle();
      }
    }
  }
  window.ImmersaI18n?.setLocale(currentLocale);
}
function slideUrl(index, step = 0) { const item = window.ImmersaSlideSteps.asset(manifest.slides[index], step); return "/decks/" + deckId + "/" + (currentLocale === 'en' ? 'locales/en/' : '') + item.src; }
function renderAudienceLocaleToggle() {
  if (!audienceLocaleToggle || !audienceLocaleFlag) return;
  const destination = currentLocale === 'en' ? 'es' : 'en';
  const destinationLabel = destination === 'en' ? 'inglés' : 'Español';
  audienceLocaleFlag.src = destination === 'en' ? '/shared/flags/usa.png' : '/shared/flags/mex.png';
  audienceLocaleToggle.setAttribute('aria-label', 'Cambiar a ' + destinationLabel);
  audienceLocaleToggle.title = 'Cambiar a ' + destinationLabel;
}
function setAudienceLocale(locale) {
  currentLocale = locale === 'en' && englishManifest ? 'en' : 'es';
  manifest = currentLocale === 'en' ? { ...baseManifest, slides: englishManifest.slides } : baseManifest;
  try { localStorage.setItem(localePreferenceKey, currentLocale); } catch (_error) {}
  renderAudienceLocaleToggle();
  window.ImmersaI18n?.setLocale(currentLocale);
  updateFullscreenButton();
  setAudienceQrVisible(!audienceQrPanel?.classList.contains('hidden'));
  setConnectionNotice(!connectionNotice?.classList.contains('hidden'));
  renderQnaState(qnaState);
  if (latestPresentationState) render(latestPresentationState);
  else slide.src = slideUrl(currentSlideIndex);
  renderInteractionCard();
  knowledgeActivityAudience?.render?.();
  if (socket.connected) socket.emit('presentation:set_audience_locale', { locale: currentLocale });
}
audienceLocaleToggle?.addEventListener('click', () => setAudienceLocale(currentLocale === 'en' ? 'es' : 'en'));
function applySlideOrientation(item, src) { const portrait = item?.orientation === "portrait"; viewport.classList.toggle("portrait-slide", portrait); if (portrait) viewport.style.setProperty("--slide-bg", "url('" + src.replace(/'/g, "%27") + "')"); else viewport.style.removeProperty("--slide-bg"); }
function clamp(value, min, max) { return Math.max(min, Math.min(value, max)); }
function liveMessageUrl(text) {
  const match = String(text || "").match(/(?:https?:\/\/|www\.)[^\s<>"']+/i);
  if (!match) return "";
  let candidate = match[0].replace(/[),.;!?]+$/, "");
  if (/^www\./i.test(candidate)) candidate = "https://" + candidate;
  try {
    const parsed = new URL(candidate);
    return /^https?:$/.test(parsed.protocol) ? parsed.href : "";
  } catch (_error) {
    return "";
  }
}
function applyLiveMessage(overlays = {}) {
  if (!liveMessage) return;
  const text = String(overlays.messageText || "");
  const visible = Boolean(overlays.messageVisible && text);
  const url = visible ? liveMessageUrl(text) : "";
  liveMessage.replaceChildren();
  liveMessage.classList.toggle("has-link", Boolean(url));
  if (visible) {
    const copy = document.createElement("span");
    copy.className = "live-message-copy";
    copy.textContent = text;
    liveMessage.appendChild(copy);
    if (url) {
      const go = document.createElement("button");
      go.type = "button";
      go.className = "live-message-go";
      go.textContent = "Ir";
      go.setAttribute("aria-label", "Abrir enlace en una pestaña nueva");
      go.addEventListener("click", () => { audiencePulse?.action("link", true); window.open(url, "_blank", "noopener,noreferrer"); });
      liveMessage.appendChild(go);
    }
  }
  liveMessage.classList.toggle("hidden", !visible);
}
function render(state) { const index = state.liveSlideIndex ?? state.slideIndex; const nextIndex = Math.max(0, Math.min(index, manifest.slides.length - 1)); const previousIndex = currentSlideIndex; const changed = nextIndex !== previousIndex; if (changed) resetZoom(); currentSlideIndex = nextIndex; currentStepIndex = state.liveStepIndex || 0; slideViewport?.sync(state.slideViewport); const item = manifest.slides[currentSlideIndex]; const src = slideUrl(currentSlideIndex, currentStepIndex); if (changed && window.ImmersaSlideTransitions?.swap) window.ImmersaSlideTransitions.swap(slide, src, manifest.slideTransition, nextIndex - previousIndex); else slide.src = src; window.ImmersaSlideTransitions?.preload([currentSlideIndex - 1, currentSlideIndex + 1].filter((slideIndex) => manifest.slides[slideIndex]).map(i => slideUrl(i))); applySlideOrientation(item, src); window.ImmersaDemoPlanBadge?.update(viewport, item, manifest); applyLiveMessage(state.overlays || {}); drawingOverlay?.refresh(); }
function popReaction(emoji) { const node = document.createElement("span"); node.className = "reaction"; node.textContent = emoji; node.style.left = Math.round(15 + Math.random() * 70) + "vw"; document.getElementById("reactions").appendChild(node); setTimeout(() => node.remove(), 2700); }
function takeSnapshot() {
  const slideIndex = currentSlideIndex;
  if (!manifest?.slides?.[slideIndex] || snapshot?.disabled) return;
  const url = slideUrl(slideIndex, currentStepIndex);
  if ("download" in HTMLAnchorElement.prototype) {
    const link = document.createElement("a");
    link.href = url;
    link.download = "immersa-slide-" + (slideIndex + 1) + ".jpg";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  } else {
    window.open(url, "_blank", "noopener");
  }
  if (socket.connected) socket.emit("slide:download", { slideIndex });
  audiencePulse?.action("download", true);
}
function distance(a, b) { return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); }
function center(a, b) { return { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }; }
function attachImageZoom(surface, image, { onChange, doubleTapScale = 1, isBlocked = () => false } = {}) {
  const pointers = new Map();
  let zoom = 1;
  let panX = 0;
  let panY = 0;
  let gesture;
  let tapStart = null;
  let lastTap = null;

  function setTransform(scale, x = 0, y = 0) {
    zoom = scale;
    panX = scale > 1 ? x : 0;
    panY = scale > 1 ? y : 0;
    image.style.setProperty("--zoom", zoom);
    image.style.setProperty("--pan-x", panX + "px");
    image.style.setProperty("--pan-y", panY + "px");
    onChange?.();
  }

  function beginGesture() {
    const [first, second = first] = pointers.values();
    gesture = first && { zoom, panX, panY, center: center(first, second), distance: distance(first, second) };
  }

  surface.addEventListener("pointerdown", event => {
    if (event.button !== 0 || image.hidden || isBlocked()) return;
    event.stopPropagation();
    surface.setPointerCapture(event.pointerId);
    tapStart = pointers.size ? null : event;
    pointers.set(event.pointerId, event);
    beginGesture();
  });
  surface.addEventListener("pointermove", event => {
    if (!pointers.has(event.pointerId)) return;
    if (tapStart && distance(tapStart, event) > 8) tapStart = null;
    pointers.set(event.pointerId, event);
    const [first, second = first] = pointers.values();
    const midpoint = center(first, second);
    const scale = gesture.distance > 0
      ? clamp(gesture.zoom * distance(first, second) / gesture.distance, 1, 3)
      : gesture.zoom;
    if (scale === 1 && zoom === 1) return;
    setTransform(scale, gesture.panX + midpoint.x - gesture.center.x, gesture.panY + midpoint.y - gesture.center.y);
  });
  function endGesture(event) {
    if (!pointers.delete(event.pointerId)) return;
    const tap = event.type === "pointerup" && tapStart && distance(tapStart, event) <= 8;
    tapStart = null;
    beginGesture();
    if (tap && lastTap && event.timeStamp - lastTap.timeStamp < 280 && distance(lastTap, event) <= 32) {
      setTransform(zoom > 1 ? 1 : doubleTapScale);
      lastTap = null;
    } else {
      lastTap = tap ? event : null;
    }
  }
  surface.addEventListener("pointerup", endGesture);
  surface.addEventListener("pointercancel", endGesture);
  surface.addEventListener("lostpointercapture", endGesture);

  return () => {
    for (const id of pointers.keys()) {
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
    }
    pointers.clear();
    beginGesture();
    tapStart = lastTap = null;
    setTransform(1);
  };
}
const fullAudienceViewport = window.ImmersaFullViewport;
const audienceFullscreenDocument = fullAudienceViewport?.ownerDocument || document;
function audienceTutorialFullscreenAvailable() {
  const target = fullAudienceViewport || document.documentElement;
  const source = audienceFullscreenDocument;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent)
    || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return !ios && !fullscreen.hidden && Boolean(
    source.fullscreenEnabled && target.requestFullscreen
    || source.webkitFullscreenEnabled && target.webkitRequestFullscreen
  );
}
function fullscreenElement() { return audienceFullscreenDocument.fullscreenElement || audienceFullscreenDocument.webkitFullscreenElement || null; }
async function toggleFullscreen() {
  try {
    const active = fullscreenElement();
    if (active) {
      const exit = audienceFullscreenDocument.exitFullscreen || audienceFullscreenDocument.webkitExitFullscreen;
      if (exit) await Promise.resolve(exit.call(audienceFullscreenDocument));
      return;
    }
    const target = fullAudienceViewport || document.documentElement;
    const request = target?.requestFullscreen || target?.webkitRequestFullscreen;
    if (request) await Promise.resolve(request.call(target));
  } catch (_error) {}
}
function updateFullscreenButton() {
  const active = Boolean(fullscreenElement());
  fullscreen.classList.toggle("is-active", active);
  fullscreen.setAttribute("aria-pressed", String(active));
  fullscreen.setAttribute("aria-label", tr(active ? 'audience.fullscreen.exit' : 'audience.fullscreen'));
  fullscreen.title = tr(active ? 'audience.fullscreen.exit' : 'audience.fullscreen');
}
function setConnectionNotice(visible) {
  if (!connectionNotice) return;
  connectionNotice.textContent = audienceAccessMessage || tr('audience.connection.paused');
  connectionNotice.classList.toggle("hidden", !visible);
}
function closeQnaComposer() { qnaComposer?.classList.add("hidden"); qnaComposer?.setAttribute("aria-hidden", "true"); qnaFormStatus.textContent = ""; }
function openQnaComposer() {
  if (!qnaState.questionsOpen || qnaState.hasSubmitted) return;
  const registeredName = window.ImmersaAudienceWelcome?.name;
  if (qnaName && !qnaName.value && registeredName) {
    qnaName.value = registeredName;
    if (qnaAllowName) qnaAllowName.checked = false;
  }
  qnaComposer?.classList.remove("hidden");
  qnaComposer?.setAttribute("aria-hidden", "false");
  qnaFormStatus.textContent = "";
  window.setTimeout(() => qnaQuestion?.focus(), 20);
}
function scheduleQnaCooldown(remainingMs) {
  window.clearTimeout(qnaCooldownTimer);
  const delay = Math.max(0, Number(remainingMs) || 0);
  qnaCooldownUntil = delay ? Date.now() + delay : 0;
  if (!delay) return;
  qnaCooldownTimer = window.setTimeout(() => {
    qnaCooldownTimer = null;
    qnaCooldownUntil = 0;
    renderQnaState({ ...qnaState, hasSubmitted: false, cooldownRemainingMs: 0 });
  }, delay + 25);
}
function renderQnaState(state = {}) {
  const cooldownRemainingMs = Math.max(0, Number(state.cooldownRemainingMs) || 0);
  if (cooldownRemainingMs > 0) scheduleQnaCooldown(cooldownRemainingMs);
  else if (state.hasSubmitted && qnaCooldownUntil <= Date.now()) scheduleQnaCooldown(10_000);
  qnaState = {
    questionsOpen: Boolean(state.questionsOpen),
    hasSubmitted: Boolean(state.hasSubmitted) && qnaCooldownUntil > Date.now(),
    roundNumber: Number.isFinite(Number(state.roundNumber)) ? Number(state.roundNumber) : null,
    cooldownRemainingMs: Math.max(0, qnaCooldownUntil - Date.now())
  };
  const visible = qnaState.questionsOpen && !qnaState.hasSubmitted;
  qnaOpen?.classList.toggle("hidden", !visible);
  if (qnaOpen) {
    qnaOpen.disabled = qnaState.hasSubmitted;
    qnaOpen.classList.toggle("is-submitted", qnaState.hasSubmitted);
    qnaOpen.setAttribute("aria-label", tr(qnaState.hasSubmitted ? 'audience.qna.sent' : 'audience.qna.open'));
    qnaOpen.title = tr(qnaState.hasSubmitted ? 'audience.qna.sent' : 'audience.qna.open');
  }
  if (!visible || qnaState.hasSubmitted) closeQnaComposer();
}
function showQnaConfirmation(message) {
  if (!qnaConfirmation) return;
  window.clearTimeout(qnaConfirmationTimer);
  qnaConfirmation.textContent = message;
  qnaConfirmation.classList.remove("hidden");
  qnaConfirmationTimer = window.setTimeout(() => qnaConfirmation.classList.add("hidden"), 4200);
}
function qnaRejectedMessage(reason) {
  if (reason === "QNA_CLOSED") return tr('audience.qna.closed');
  if (reason === "QNA_COOLDOWN") return tr('audience.qna.cooldown');
  if (reason === "QNA_INVALID_INPUT") return tr('audience.qna.empty');
  return tr('audience.qna.unavailable');
}
function submitQna(event) {
  event.preventDefault();
  if (qnaSubmitting || qnaState.hasSubmitted || !qnaState.questionsOpen) return;
  const question = String(qnaQuestion?.value || "").trim();
  if (!question) { qnaFormStatus.textContent = tr('audience.qna.empty'); qnaQuestion?.focus(); return; }
  const name = String(qnaName?.value || "").trim();
  qnaSubmitting = true;
  qnaSubmit.disabled = true;
  qnaFormStatus.textContent = tr('audience.qna.sending');
  socket.emit("qna:submit", {
    question,
    name,
    allowNameOnScreen: Boolean(name && qnaAllowName?.checked)
  });
}
socket.on("deck:commercial_access_changed", () => window.location.reload());
socket.on("deck:slide_order_changed", () => window.location.reload());
function getPresentationJoinPayload() {
  if (!manifest || !audienceReady) return {};
  return { session: sessionId, deck: deckId, role: "audience", audienceId, pulseVisible: audiencePulse?.visibility(), liveShopToken: publicOpenContext.welcome?.path?.slice(1) || location.pathname.split("/").pop(), audienceName: window.ImmersaAudienceWelcome?.name || "", registrationToken: window.ImmersaAudienceWelcome?.token || "", locale: currentLocale, slideRevision: baseManifest?.slideRevision };
}
function joinAudience() {
  const payload = getPresentationJoinPayload();
  if (payload.role && socket.connected) socket.emit("join_presentation", payload);
}
function initDrawingOverlay() { if (drawingOverlay || !window.ImmersaDrawingOverlay) return; drawingOverlay = window.ImmersaDrawingOverlay.create({ root: viewport, slide, getSlideIndex: () => currentSlideIndex, getClipRect: () => slideViewport?.clipRect(), zIndex: 2 }); }
function ensureInteractionCard() { if (interactionCard) return interactionCard; interactionCard = document.createElement("section"); interactionCard.className = "interaction-card interaction-hidden"; interactionCard.setAttribute("aria-label", "Interacción activa"); viewer.appendChild(interactionCard); return interactionCard; }
function pollForAudience(interaction) {
  return window.ImmersaPollLocale?.resolve(interaction, currentLocale) || interaction;
}
function renderInteractionCard() { const card = ensureInteractionCard(); if (!activeInteraction) { card.classList.add("interaction-hidden"); card.innerHTML = ""; return; } if (activeInteraction.responseFormat === "text") {
  const active = activeInteraction;
  card.classList.remove("interaction-hidden");
  window.ImmersaOpenPoll.renderAudience(card, active, interactionResponse, socket, currentLocale, response => {
    if (active.id !== activeInteraction?.id || active.launchedAt !== activeInteraction.launchedAt) return;
    interactionResponse = response;
    renderInteractionCard();
  });
  return;
} const answered = Boolean(interactionResponse); const displayInteraction = pollForAudience(activeInteraction); const options = displayInteraction.options || []; card.classList.remove("interaction-hidden"); card.innerHTML = '<h2>' + (currentLocale === 'en' && displayInteraction !== activeInteraction ? tr('audience.poll.title') : (activeInteraction.title || tr('audience.poll.title'))) + '</h2><p>' + (displayInteraction.prompt || tr('audience.poll.default')) + '</p><div class="interaction-options">' + options.map((option) => '<button class="interaction-option ' + (selectedInteractionOption === option.id || interactionResponse?.optionId === option.id ? 'is-selected' : '') + '" type="button" data-option-id="' + option.id + '" ' + (answered ? 'disabled' : '') + '>' + option.label + '</button>').join("") + '</div><div class="interaction-card-actions"><button class="primary" type="button" data-submit ' + (!selectedInteractionOption || answered ? 'disabled' : '') + '>' + tr(answered ? 'audience.poll.sent' : 'audience.poll.submit') + '</button></div>' + (answered ? '<div class="interaction-accepted">' + tr('audience.poll.registered') + '</div>' : ''); card.querySelectorAll("[data-option-id]").forEach((button) => button.addEventListener("click", () => { selectedInteractionOption = button.dataset.optionId; renderInteractionCard(); })); card.querySelector("[data-submit]")?.addEventListener("click", () => { if (!activeInteraction || !selectedInteractionOption || answered) return; socket.emit("interaction:submit_response", { interactionId: activeInteraction.id, audienceId, optionId: selectedInteractionOption }); }); }
window.addEventListener('immersa:locale-change', renderInteractionCard);
document.querySelectorAll("[data-emoji]").forEach((button) => button.addEventListener("click", () => socket.emit("reaction", { emoji: button.dataset.emoji })));
snapshot.addEventListener("click", takeSnapshot);
fullscreen.addEventListener("click", toggleFullscreen);
audienceQrToggle?.addEventListener("click", () => {
  const opening = audienceQrPanel?.classList.contains("hidden");
  if (opening) audiencePulse?.action("share");
  setAudienceQrVisible(opening);
});
qnaOpen?.addEventListener("click", openQnaComposer);
qnaClose?.addEventListener("click", closeQnaComposer);
qnaComposer?.addEventListener("click", (event) => { if (event.target === qnaComposer) closeQnaComposer(); });
qnaForm?.addEventListener("submit", submitQna);
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!audienceQrPanel?.classList.contains("hidden")) setAudienceQrVisible(false);
  else if (!qnaComposer?.classList.contains("hidden")) closeQnaComposer();
});
document.addEventListener("fullscreenchange", updateFullscreenButton);
document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
if (fullAudienceViewport) {
  window.addEventListener("message", (event) => {
    if (event.origin === location.origin && event.source === window.parent
      && event.data === "immersa:full-fullscreen-change") updateFullscreenButton();
  });
  updateFullscreenButton();
}
socket.on("audience:registration_required", payload => {
  window.ImmersaAudienceWelcome?.clear();
  connectionNotice.textContent = payload.message;
  connectionNotice.classList.remove("hidden");
  if (window.IMMERSA_PUBLIC_OPEN?.welcome) location.reload();
});
socket.on("audience:registration_unavailable", payload => {
  connectionNotice.textContent = payload.message;
  connectionNotice.classList.remove("hidden");
});
socket.on("connect", () => {
  audienceAccessMessage = "";
  setConnectionNotice(false);
  if (!window.ImmersaPresentationConnectionClient?.isActive()) joinAudience();
});
socket.on("plan:audience_limit", (payload = {}) => {
  audienceAccessMessage = tr('audience.connection.limit');
  setConnectionNotice(true);
});
let replacingFullDeck = false;
socket.on("full:deck-replaced", () => {
  replacingFullDeck = true;
  setConnectionNotice(false);
});
socket.on("disconnect", () => { if (!replacingFullDeck) setConnectionNotice(true); });
socket.io?.on?.("reconnect_error", () => setConnectionNotice(true));
socket.io?.on?.("reconnect_failed", () => setConnectionNotice(true));
returnToEventProgramIfClosed();
window.setInterval(returnToEventProgramIfClosed, 3000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) returnToEventProgramIfClosed(); });
socket.on("presentation_state", (state) => { latestPresentationState = state; returnToEventProgramIfClosed(); if (manifest) render(state); });
socket.on("overlay_update", applyLiveMessage);
socket.on("clear_overlays", () => applyLiveMessage({ messageVisible: false, messageText: "" }));
socket.on("reaction", ({ emoji, target }) => { if (target === "audience") popReaction(emoji); });
socket.on("drawing_stroke", (stroke) => drawingOverlay?.addStroke(stroke));
socket.on("interaction:state", (state) => { activeInteraction = state?.active || null; interactionResponse = state?.response || null; if (!activeInteraction) selectedInteractionOption = ""; else if (interactionResponse) selectedInteractionOption = interactionResponse.optionId; renderInteractionCard(); });
socket.on("interaction:active", (interaction) => { activeInteraction = interaction || null; interactionResponse = null; selectedInteractionOption = ""; renderInteractionCard(); });
socket.on("interaction:response_accepted", ({ optionId, submittedAt }) => { interactionResponse = { optionId, submittedAt }; selectedInteractionOption = optionId; renderInteractionCard(); });
socket.on("interaction:response_rejected", ({ reason }) => { if (reason === "duplicate_response") interactionResponse = { optionId: selectedInteractionOption, submittedAt: "" }; renderInteractionCard(); });
socket.on("interaction:closed", () => { activeInteraction = null; interactionResponse = null; selectedInteractionOption = ""; renderInteractionCard(); });
socket.on("qna:state", renderQnaState);
socket.on("qna:submitted", ({ message }) => {
  qnaSubmitting = false;
  qnaSubmit.disabled = false;
  qnaState.hasSubmitted = true;
  renderQnaState(qnaState);
  qnaForm?.reset();
  showQnaConfirmation(currentLocale === 'en' ? tr('audience.qna.confirmed') : (message || tr('audience.qna.confirmed')));
});
socket.on("qna:rejected", ({ event, reason }) => {
  if (event !== "qna:submit" && event !== "qna:state") return;
  qnaSubmitting = false;
  qnaSubmit.disabled = false;
  const message = qnaRejectedMessage(reason);
  qnaFormStatus.textContent = message;
  if (reason === "QNA_COOLDOWN") {
    qnaState.hasSubmitted = true;
    scheduleQnaCooldown(qnaCooldownUntil > Date.now() ? qnaCooldownUntil - Date.now() : 10_000);
    renderQnaState(qnaState);
  }
  if (reason === "QNA_CLOSED") renderQnaState({ ...qnaState, questionsOpen: false });
});
resetZoom();
loadDeck().then(() => { initDrawingOverlay(); joinAudience(); });
if (!audienceReady) {
  window.ImmersaAudienceWelcome.start().then(registered => {
    audienceReady = true;
    if (registered) audienceTutorial?.registered();
    joinAudience();
  });
}
