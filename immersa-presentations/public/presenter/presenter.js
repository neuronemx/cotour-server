const params = new URLSearchParams(location.search);
const roleOpenContext = window.IMMERSA_ROLE_OPEN || {};
const sessionId = params.get("session") || roleOpenContext.session || roleOpenContext.session_id || "demo01";
const deckId = params.get("deck") || roleOpenContext.deck || roleOpenContext.deckId || "demo";
let requestedLocale = params.get("locale") === "en" ? "en" : "es";
const isPublishedDemo = roleOpenContext.demo_role === "published" || deckId === "immersa-demo";
const deckHomeLink = document.getElementById("deckHomeLink");
if (deckHomeLink) deckHomeLink.href = "/home?deck=" + encodeURIComponent(deckId);
const interactionsFeatureEnabled = roleOpenContext.features?.interactions !== false;
const planCapabilities = roleOpenContext.capabilities || roleOpenContext.features || {};
let audiovisualFeatureAccess = roleOpenContext;
const temporaryMediaUntil = {};
const temporaryMediaFeatures = ["floating-video", "fx"];
let temporaryMediaTimer;
const planAllows = (capability) => planCapabilities[capability] === true;
const usesCommercialCapabilities = Boolean(roleOpenContext.commercialDemo || roleOpenContext.commercialEvent || roleOpenContext.commercialBusiness);
const socket = io();
const crowdLabUi = window.ImmersaCrowdLab?.presenter(socket, () => {
  if (interactionShell || crowdLabUi.isActive()) syncInteractionShellState();
});
let crowdLabRenderer = null;
const speakerPulse = document.getElementById("speakerPulse");
function updateSpeakerPulse(value) {
  if (!speakerPulse) return;
  const measured = Number.isFinite(value);
  speakerPulse.style.setProperty("--pulse-inset", (measured ? 100 - value : 100) + "%");
  speakerPulse.setAttribute("aria-valuenow", measured ? String(value) : "0");
  if (measured) speakerPulse.removeAttribute("aria-valuetext");
  else speakerPulse.setAttribute("aria-valuetext", "Sin público");
  speakerPulse.classList.toggle("is-hot", measured && value >= 93);
}
socket.on("pulse:state", ({ value }) => {
  if (!speakerPulse) return;
  speakerPulse.hidden = false;
  updateSpeakerPulse(value);
});
socket.on("pulse:unavailable", () => {
  if (speakerPulse) speakerPulse.hidden = true;
  updateSpeakerPulse(null);
});
socket.on("disconnect", () => updateSpeakerPulse(null));
const closeLiveShopPanel = window.ImmersaLiveShopSpeaker?.(socket);
window.ImmersaReferrals?.speaker(socket);
window.ImmersaPresentationCompletion?.create({ socket, role: "presenter", context: roleOpenContext });
const overlaySocket = io();
const raffleController = window.ImmersaRaffleControls?.createController ? window.ImmersaRaffleControls.createController(socket, { installLegacyIntegration: false, onStateChange: (_state, eventName) => { if (eventName === "raffle:closed") returnInteractionsHome(); else syncInteractionShellState(); } }) : null;
let manifest = null;
let baseManifest = null;
let englishManifest = null;
let operationalLocale = requestedLocale;
let interactions = [];
let videoSlideIds = new Set();
let selectedInteractionId = "";
let activeInteraction = null;
let selfieActive = false;
let selfieRenderer = null;
let interactionResults = null;
let interactionResultsVisible = false;
let currentState = null;
let currentSlideIndex = 0;
let drawingOverlay = null;
let drawingMode = false;
let audiovisualResources = [];
let localAudiovisualResources = [];
let audiovisualState = { audio: { resource: null, status: "stopped", loop: false, volume: 1, position: 0 }, video: { resource: null, status: "stopped", loop: false, volume: 1, position: 0 } };
let audioReactState = { available: false, enabled: false, reaction: 0 };
let audiovisualTab = "video";
let audiovisualPanel = null;
let audiovisualMasterVolume = 1;
let audiovisualLayer = null;
let audiovisualMedia = null;
let prompterScripts = {}, prompterOverlay = null, prompterPointerId = null, prompterLastY = 0;
const slide = document.getElementById("slide");
const presenterShell = document.querySelector(".presenter-shell");
const streamArea = document.querySelector(".stream-area");
const current = document.getElementById("current");
const total = document.getElementById("total");
const audience = document.getElementById("audience");
const prevSlide = document.getElementById("prev");
const nextSlide = document.getElementById("next");
const playPause = document.getElementById("playPause");
const audienceQr = document.getElementById("audienceQr");
const presenterQr = document.getElementById("presenterQr");
const presenterQrPattern = document.getElementById("presenterQrPattern");
const presenterQrUrl = document.getElementById("presenterQrUrl");
let renderedPresenterQrUrl = "";
const drawToggle = document.getElementById("drawToggle");
const speakerMinimalToggle = document.getElementById("speakerMinimalToggle");
const speakerToolsToggle = document.getElementById("speakerToolsToggle");
const speakerToolsPanel = document.getElementById("speakerToolsPanel");
const zoomButton = document.getElementById("speakerZoom");
const slideViewport = window.ImmersaSlideViewport?.create({
  socket, image: slide, getSlideIndex: () => currentSlideIndex,
  onRemote: payload => { if (currentState) currentState.slideViewport = payload; },
  onChange: ({ scale }) => {
    const active = scale > 1;
    streamArea.classList.toggle("is-live-zoom", active);
    if (active) hidePrompter();
    if (zoomButton) {
      const label = active ? "Volver a 1×" : "Acercar";
      zoomButton.setAttribute("aria-pressed", String(active));
      zoomButton.setAttribute("aria-label", label);
      zoomButton.title = active ? label : "Acercar. Arrastra la diapositiva para mover el encuadre.";
    }
    drawingOverlay?.refresh();
  }
});
const canShareSlideViewport = () => socket.connected && Boolean(currentState && manifest?.slides?.[currentSlideIndex])
  && Boolean(roleOpenContext.access_token) && !currentState.transmissionPaused && currentState.liveSlideIndex === currentSlideIndex;
const slideViewportControls = zoomButton && slideViewport && window.ImmersaSlideViewport.attachControls({
  surface: streamArea, image: slide, button: zoomButton, viewport: slideViewport,
  canShare: canShareSlideViewport, isDrawing: () => drawingMode,
  publish: (view) => {
    if (!canShareSlideViewport()) return;
    const payload = { ...view, slideIndex: currentSlideIndex };
    currentState.slideViewport = payload;
    socket.emit("slide:viewport", payload);
  },
  beforeZoom: () => {
    if (!drawingMode) return;
    drawingMode = false;
    updateDrawingMode();
  }
});
const liveTextToggle = document.getElementById("liveTextToggle");
const interactionToggle = document.getElementById("interactionToggle");
const audiovisualToggle = document.getElementById("audiovisualToggle");
const timeToggle = document.getElementById("timeToggle");
const speakerTimer = document.getElementById("speakerTimer");
const speakerTimerValue = document.getElementById("speakerTimerValue");
const speakerTimerActions = document.getElementById("speakerTimerActions");
const speakerTimerResume = document.getElementById("speakerTimerResume");
const speakerTimerFinish = document.getElementById("speakerTimerFinish");
let immersaTimeState = null;
let immersaTimePanel = null;
let immersaTimeTick = null;
const speakerTimerState = { running: false, elapsedMs: 0, startedAt: 0 };
let presentationLifecycleEnabled = planAllows("presentation.lifecycle");
let presentationLifecycleState = { available: presentationLifecycleEnabled, mode: "test", startedAt: null };
let presentationLifecyclePending = false;
const fullscreenToggle = document.getElementById("fullscreenToggle");
const thumbsToggle = document.getElementById("thumbsToggle");
const thumbs = document.getElementById("thumbs");
let trackedActiveThumb = null;
let thumbScrollFrame = null;
function followActiveThumb(state) {
  const index = Number(state?.presenterSlideIndex ?? state?.slideIndex);
  const activeThumb = Number.isInteger(index) ? thumbs?.children?.[index] : null;
  if (!activeThumb || activeThumb === trackedActiveThumb) return;
  trackedActiveThumb = activeThumb;
  if (thumbScrollFrame) cancelAnimationFrame(thumbScrollFrame);
  thumbScrollFrame = requestAnimationFrame(() => {
    thumbScrollFrame = null;
    const centeredLeft = activeThumb.offsetLeft - ((thumbs.clientWidth - activeThumb.offsetWidth) / 2);
    thumbs.scrollTo({ left: Math.max(0, centeredLeft), behavior: "smooth" });
  });
}
const deckNotice = document.getElementById("deckNotice");
let qnaAvailable = planAllows("qna.run");
let qnaQuestionsOpen = false;
const qnaControls = window.ImmersaQnaControls?.create({
  socket,
  role: "presenter",
  modalMount: presenterShell,
  launcher: false,
  onAvailabilityChange: ({ available, state }) => {
    qnaAvailable = Boolean(available);
    qnaQuestionsOpen = Boolean(state?.questionsOpen);
    interactionShell?.setCategoryVisible?.("qna", qnaAvailable);
    syncInteractionShellState();
    syncInteractionToggleVisualState();
  }
});
const liveTextControl = window.ImmersaLiveTextControl?.create({
  socket,
  button: liveTextToggle,
  modal: document.getElementById("presenterTextModal"),
  form: document.getElementById("presenterMessageForm"),
  input: document.getElementById("presenterMessageInput"),
  cancelButton: document.getElementById("presenterCancelMessage"),
  labelMode: "icon",
  inactiveLabel: "Texto en vivo",
  activeLabel: "Apagar texto"
});
const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" class="pause-icon"><path d="M9 6V18"></path><path d="M15 6V18"></path></svg>';
const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" class="play-icon"><path d="M9 6L18 12L9 18Z"></path></svg>';
const compactLandscapeQuery = window.matchMedia ? window.matchMedia("(orientation: landscape) and (max-height: 520px)") : null;
const interactionLaunchRocketMarkup = '<svg class="interaction-launch-rocket" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800"><g><path d="M 463.19 589.25 C410.78,641.72 392.94,659.00 391.19,659.00 C388.96,659.00 388.88,658.76 389.48,653.75 C389.82,650.86 390.27,646.92 390.47,645.00 C390.68,643.08 391.27,639.70 391.79,637.50 C392.31,635.30 393.30,630.12 393.97,626.00 C394.65,621.88 396.28,612.42 397.60,605.00 C400.28,589.87 401.54,582.67 402.98,574.25 C403.52,571.09 404.62,564.90 405.42,560.50 C406.22,556.10 407.39,549.12 408.01,545.00 C408.64,540.88 409.55,535.70 410.04,533.50 C410.53,531.30 411.60,525.67 412.41,521.00 L 412.70 519.37 C414.69,508.01 415.10,505.62 414.32,505.12 C414.11,504.99 413.82,504.99 413.45,505.00 C413.38,505.00 413.31,505.00 413.25,505.00 C412.23,505.00 410.97,505.41 410.45,505.90 C409.93,506.40 401.73,510.03 392.23,513.96 C376.14,520.63 374.73,521.03 371.67,519.93 C368.43,518.76 368.31,518.82 362.57,524.84 C359.37,528.20 356.02,531.18 355.12,531.47 C354.23,531.76 352.73,533.35 351.80,535.00 C349.81,538.50 348.02,538.78 345.50,536.00 C342.99,533.23 340.97,533.49 337.64,537.02 C335.97,538.79 334.96,540.23 333.63,540.65 C330.32,541.69 325.01,536.40 302.57,514.01 C300.50,511.95 298.29,509.74 295.92,507.37 C276.71,488.24 261.00,472.10 261.00,471.50 C261.00,470.90 262.80,468.65 265.00,466.50 C269.48,462.12 269.92,460.14 267.00,457.50 C265.90,456.50 265.00,455.34 265.00,454.90 C265.00,454.47 269.27,449.97 274.50,444.90 C283.36,436.29 285.44,433.01 283.00,431.50 C281.79,430.75 281.68,426.77 282.83,425.45 C283.29,424.93 285.60,419.55 287.97,413.50 C290.34,407.45 293.56,399.83 295.14,396.57 C299.49,387.56 299.32,387.26 291.00,389.06 C288.52,389.60 283.80,390.46 280.50,390.98 C273.36,392.10 266.66,393.26 254.50,395.47 C249.55,396.37 243.01,397.48 239.96,397.95 C234.58,398.76 215.64,402.09 205.50,404.00 C202.75,404.52 196.45,405.65 191.50,406.53 C186.55,407.40 180.25,408.53 177.50,409.03 C174.75,409.54 166.88,410.89 160.00,412.04 C153.12,413.19 146.26,414.36 144.75,414.64 C142.82,415.01 142.00,414.74 142.00,413.76 C142.00,412.99 173.94,380.47 212.98,341.48 C279.48,275.08 284.27,270.52 288.73,269.35 C291.35,268.65 294.73,268.07 296.24,268.04 C297.74,268.02 300.89,267.57 303.24,267.04 C310.50,265.41 323.13,263.13 331.50,261.95 C335.90,261.33 344.84,259.73 351.37,258.41 C357.90,257.08 364.55,256.00 366.14,256.00 C368.47,256.00 369.68,255.07 372.27,251.33 C379.39,241.03 394.85,219.79 400.63,212.37 C424.34,181.93 453.29,153.43 479.46,134.77 C483.88,131.62 487.95,128.69 488.50,128.26 C498.10,120.78 529.40,104.08 546.00,97.56 C551.22,95.51 556.85,93.25 558.50,92.54 C560.15,91.82 563.53,90.68 566.00,90.00 C568.47,89.32 571.62,88.38 573.00,87.91 C574.38,87.44 580.45,85.90 586.50,84.48 C592.55,83.07 598.40,81.70 599.50,81.43 C619.96,76.44 675.63,75.94 701.00,80.53 C705.67,81.37 711.64,82.33 714.26,82.66 L 719.02 83.26 L 720.60 88.70 C721.47,91.69 722.32,96.69 722.49,99.82 C722.90,107.36 724.78,126.67 725.51,130.75 C725.83,132.54 726.52,134.00 727.05,134.00 C728.67,134.00 728.24,157.70 726.56,160.29 C725.60,161.77 724.78,167.93 724.07,179.00 C722.78,199.14 719.08,217.70 712.23,238.50 C705.43,259.10 696.38,279.81 688.63,292.44 C686.91,295.25 684.97,298.44 684.32,299.52 C677.84,310.38 672.31,318.68 668.99,322.51 C666.80,325.05 665.00,327.54 665.00,328.05 C665.00,328.56 662.86,331.42 660.25,334.40 C657.64,337.37 653.92,341.96 652.00,344.59 C646.29,352.40 627.37,371.58 614.50,382.62 C607.90,388.28 600.46,394.71 597.96,396.90 C595.46,399.10 592.20,401.35 590.71,401.92 C589.22,402.49 588.00,403.37 588.00,403.89 C588.00,405.45 553.01,431.00 550.86,431.00 C549.47,431.00 546.05,439.01 546.02,442.31 C546.01,443.85 545.58,447.00 545.08,449.31 C544.57,451.61 543.41,458.00 542.51,463.50 C541.61,469.00 540.49,475.30 540.03,477.50 C539.56,479.70 538.71,484.42 538.14,488.00 C537.57,491.58 536.43,498.33 535.61,503.00 C534.80,507.67 533.85,513.30 533.50,515.50 C532.91,519.20 527.58,524.79 463.19,589.25 ZM 590.18 257.88 C598.54,259.27 602.94,259.11 611.00,257.13 C628.72,252.78 641.82,242.36 648.89,227.00 C658.96,205.12 654.15,179.71 636.84,163.41 C632.09,158.93 622.81,153.00 620.54,153.00 C619.76,153.00 618.87,152.60 618.57,152.11 C617.12,149.77 595.90,148.30 588.00,149.99 C572.13,153.39 557.29,165.21 550.20,180.10 C544.78,191.49 543.43,199.42 545.00,210.52 C545.70,215.40 547.25,221.12 548.61,223.80 C549.92,226.38 550.99,228.84 551.00,229.25 C551.01,231.10 558.48,240.12 563.95,244.88 C570.83,250.86 582.37,256.58 590.18,257.88 ZM 187.01 575.51 C144.66,617.86 109.45,652.61 108.76,652.74 C107.11,653.06 99.00,645.35 99.00,643.46 C99.00,642.66 99.41,642.00 99.91,642.00 C100.41,642.00 135.23,607.58 177.28,565.50 C219.33,523.42 254.38,489.00 255.17,489.00 C256.75,489.00 264.00,496.02 264.00,497.56 C264.00,498.09 229.35,533.17 187.01,575.51 ZM 170.50 641.52 C127.87,684.13 92.66,718.99 92.25,718.97 C91.21,718.94 83.00,711.10 83.00,710.14 C83.00,708.80 237.89,554.49 238.98,554.75 C240.11,555.03 248.00,562.70 248.00,563.52 C248.00,563.80 213.12,598.90 170.50,641.52 ZM 229.06 637.07 C186.75,679.38 151.52,714.00 150.77,714.00 C149.22,714.00 142.00,706.94 142.00,705.42 C142.00,704.27 295.32,550.73 297.04,550.15 C298.47,549.68 306.00,556.92 306.00,558.77 C306.00,559.53 271.38,594.76 229.06,637.07 Z" fill="currentColor"/><path d="M 704.83 81.20 C703.52,80.97 702.22,80.75 701.00,80.53 C678.71,76.50 632.99,76.39 608.36,79.81 C617.30,78.25 627.87,76.63 633.50,76.02 C644.95,74.79 672.00,74.77 672.00,76.00 C672.00,76.55 674.34,77.00 677.19,77.00 C681.32,77.00 693.99,78.95 704.83,81.20 ZM 727.96 138.87 C727.81,135.99 727.52,134.00 727.05,134.00 C726.52,134.00 725.83,132.54 725.51,130.75 C724.78,126.67 722.90,107.36 722.49,99.82 C722.34,97.02 721.64,92.71 720.87,89.70 C721.72,92.50 722.68,95.05 723.10,95.58 C723.58,96.18 724.22,101.35 724.54,107.08 C725.26,120.29 725.86,124.21 727.05,123.47 C727.53,123.18 727.85,128.87 727.96,138.87 ZM 720.25 208.45 C722.18,198.71 723.42,189.05 724.07,179.00 C724.78,167.93 725.60,161.77 726.56,160.29 C727.32,159.12 727.83,153.61 728.00,147.94 C727.99,167.34 727.75,170.88 726.50,171.36 C725.45,171.77 725.00,173.41 725.00,176.90 C725.00,183.38 723.08,195.52 720.25,208.45 ZM 598.66 81.63 C596.58,82.12 591.61,83.29 586.50,84.48 C580.45,85.90 574.38,87.44 573.00,87.91 C571.62,88.38 568.47,89.32 566.00,90.00 C568.47,89.32 571.62,88.38 573.00,87.90 C575.65,86.98 589.14,83.66 597.50,81.87 C597.87,81.79 598.26,81.71 598.66,81.63 Z" fill="currentColor"/><path d="M 704.83 81.20 C693.99,78.95 681.32,77.00 677.19,77.00 C674.34,77.00 672.00,76.55 672.00,76.00 C672.00,75.46 666.75,75.16 659.90,75.10 C673.62,75.00 687.00,75.30 687.00,76.00 C687.00,76.55 688.33,77.00 689.95,77.00 C695.27,77.00 715.00,81.04 715.00,82.14 C715.00,82.44 715.37,82.72 715.93,82.87 L 714.26 82.66 C712.32,82.42 708.55,81.83 704.83,81.20 ZM 720.25 208.45 C723.08,195.52 725.00,183.38 725.00,176.90 C725.00,173.41 725.45,171.77 726.50,171.36 C727.75,170.88 727.99,167.34 728.00,147.94 L 728.00 148.65 C728.00,176.63 727.74,183.40 726.62,184.52 C725.86,185.28 724.94,188.06 724.58,190.70 C723.18,200.77 720.63,213.00 719.92,213.00 C719.51,213.00 718.85,214.91 718.46,217.25 C718.14,219.16 716.73,224.09 714.88,230.03 C717.06,222.67 718.84,215.54 720.25,208.45 ZM 727.96 138.87 C727.85,128.87 727.53,123.18 727.05,123.47 C725.86,124.21 725.26,120.29 724.54,107.08 C724.37,103.94 724.09,100.97 723.81,98.83 C724.19,100.63 724.63,103.05 725.00,105.50 C725.66,109.90 726.60,113.65 727.10,113.83 C727.52,113.99 727.86,124.32 727.97,139.01 ZM 700.87 268.27 C704.01,261.07 707.09,253.27 709.88,245.35 C707.81,251.45 705.83,256.96 704.54,260.00 C703.51,262.45 702.24,265.30 700.87,268.27 ZM 721.58 91.90 C721.34,91.21 721.10,90.46 720.87,89.70 C720.79,89.36 720.70,89.04 720.61,88.74 C720.92,89.81 721.26,90.90 721.58,91.90 ZM 717.55 83.07 L 716.98 83.00 C717.18,83.00 717.37,83.02 717.55,83.07 Z" fill="currentColor"/></g></svg>';
let interactionPanel = null;
let interactionShellMount = null;
let interactionShell = null;
let pollsRenderer = null;
let raffleRenderer = null;
let assessmentRenderer = null;
let contestRenderer = null;
let raffleHostRegistration = null;
let interactionPanelOpen = false;
let knowledgeActivitiesAvailable = false;
const knowledgeActivityController = window.ImmersaKnowledgeActivities?.createController({
  socket,
  deckId,
  role: "presenter",
  onAvailabilityChange: (available) => {
    knowledgeActivitiesAvailable = Boolean(available);
    interactionShell?.setCategoryVisible?.("assessments", knowledgeActivitiesAvailable);
    interactionShell?.setCategoryVisible?.("contests", knowledgeActivitiesAvailable);
  },
  onStateChange: () => syncInteractionShellState()
});
function renderDeckNotice() {
  const pending = manifest && (manifest.status === "uploaded" || manifest.conversion?.status === "pending");
  deckNotice.hidden = !pending;
}
function legacyRoleUrl(role) { return location.origin + "/" + role + "?session=" + encodeURIComponent(sessionId) + "&deck=" + encodeURIComponent(deckId); }
function roleUrl(role) {
  if (role === "audience") return roleOpenContext.public_url || "";
  if (role === "screen" && roleOpenContext.screen_url) return roleOpenContext.screen_url;
  if (role === "stage" && roleOpenContext.stage_url) return roleOpenContext.stage_url;
  return legacyRoleUrl(role);
}
function audienceQrVisible(state) { return Boolean(state?.overlays?.showAudienceQr ?? state?.overlays?.qrVisible); }
function updateAudienceQrButton(state) { const active = audienceQrVisible(state); audienceQr.classList.toggle("is-active", active); audienceQr.classList.toggle("active", active); audienceQr.setAttribute("aria-pressed", String(active)); audienceQr.title = active ? "Ocultar QR de público" : "Mostrar QR de público"; }
function renderPresenterQr(state = currentState) { if (!presenterQr || !presenterQrPattern || !presenterQrUrl) return; const url = audienceQrVisible(state) ? (state?.overlays?.audienceUrl || roleUrl("audience")) : ""; presenterQr.hidden = !url; presenterQrUrl.textContent = url; if (!url || renderedPresenterQrUrl === url) return; renderedPresenterQrUrl = url; presenterQrPattern.innerHTML = ""; presenterQrPattern.classList.remove("qr-fallback"); if (window.QRCode) { new window.QRCode(presenterQrPattern, { text: url, width: 188, height: 188, colorDark: "#111111", colorLight: "#ffffff", correctLevel: window.QRCode.CorrectLevel.M }); return; } presenterQrPattern.textContent = url; presenterQrPattern.classList.add("qr-fallback"); }
function publishAudienceQr(visible) {
  const audienceUrl = roleUrl("audience");
  if (visible && !audienceUrl) return;
  currentState = { ...(currentState || {}), overlays: { ...(currentState?.overlays || {}), showAudienceQr: visible, qrVisible: visible, audienceUrl } };
  updateAudienceQrButton(currentState);
  renderPresenterQr(currentState);
  socket.emit("overlay_update", { overlays: { showAudienceQr: visible, qrVisible: visible, audienceUrl } });
}
function updateReactionToggle() {}
function getFullscreenElement() { return document.fullscreenElement || document.webkitFullscreenElement || null; }
function isFullscreen() { return Boolean(getFullscreenElement()); }
function updateFullscreenButton() {
  if (!fullscreenToggle) return;
  const active = isFullscreen();
  fullscreenToggle.classList.toggle("is-active", active);
  fullscreenToggle.setAttribute("aria-pressed", String(active));
  fullscreenToggle.title = active ? "Salir de pantalla completa" : "Pantalla completa";
  fullscreenToggle.setAttribute("aria-label", fullscreenToggle.title);
}
function isCompactLandscape() { return Boolean(compactLandscapeQuery?.matches); }
function setThumbsPanelOpen(open) {
  if (!presenterShell || !thumbsToggle) return;
  const active = Boolean(open && isCompactLandscape());
  presenterShell.classList.toggle("thumbs-panel-open", active);
  thumbsToggle.classList.toggle("is-active", active);
  thumbsToggle.setAttribute("aria-expanded", String(active));
  thumbsToggle.title = active ? "Ocultar miniaturas" : "Mostrar miniaturas";
  thumbsToggle.setAttribute("aria-label", thumbsToggle.title);
}
function closeThumbsPanel() { setThumbsPanelOpen(false); }
function setSpeakerToolsOpen(open) {
  const label = open ? "Ocultar herramientas" : "Mostrar herramientas";
  speakerToolsToggle.setAttribute("aria-expanded", String(open));
  speakerToolsToggle.setAttribute("aria-label", label);
  speakerToolsToggle.title = label;
  speakerToolsPanel.inert = !open && !presenterShell.classList.contains("is-speaker-minimal");
}
function setSpeakerMinimal(enabled) {
  presenterShell.classList.toggle("is-speaker-minimal", enabled);
  const label = enabled ? "Vista completa" : "Modo mínimo";
  speakerMinimalToggle.setAttribute("aria-pressed", String(enabled));
  speakerMinimalToggle.setAttribute("aria-label", label);
  speakerMinimalToggle.title = label;
  setSpeakerToolsOpen(false);
  if (!enabled) return;
  closeLiveShopPanel?.();
  closeThumbsPanel();
  hidePrompter();
  closeImmersaTimePanel();
  audiovisualPanel?.classList.remove("is-open");
  syncAudiovisualToggle();
}
function toggleThumbsPanel() {
  const open = !presenterShell.classList.contains("thumbs-panel-open");
  if (open) {
    setSpeakerToolsOpen(false);
    speakerToolsToggle.focus({ preventScroll: true });
  }
  setThumbsPanelOpen(open);
}
function syncThumbsPanelMode() { if (!isCompactLandscape()) closeThumbsPanel(); }
async function toggleFullscreen() {
  if (!fullscreenToggle) return;
  try {
    if (isFullscreen()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      return;
    }
    const target = presenterShell || document.documentElement;
    if (target.requestFullscreen) await target.requestFullscreen();
    else if (target.webkitRequestFullscreen) await target.webkitRequestFullscreen();
  } catch (_error) {
    // Fullscreen is a progressive enhancement; keep Presenter usable if denied.
  } finally {
    updateFullscreenButton();
  }
}
document.getElementById("screenUrl").value = roleUrl("screen");
document.getElementById("stageUrl").value = roleUrl("stage");
document.getElementById("audienceUrl").value = roleUrl("audience");
async function loadDeck() {
  const res = await fetch('/decks/' + deckId + '/manifest.json');
  baseManifest = await res.json();
  manifest = baseManifest;
  if (baseManifest.locales?.en?.active && planAllows('multilanguage.manage')) {
    const response = await fetch('/decks/' + deckId + '/locales/en/manifest.json', { cache: 'no-store' }).catch(() => null);
    if (response?.ok) {
      const candidate = await response.json();
      if (candidate.slides?.length === baseManifest.slides?.length) englishManifest = candidate;
    }
  }
  if (requestedLocale === 'en' && !englishManifest) requestedLocale = 'es';
  operationalLocale = requestedLocale;
  manifest = operationalLocale === 'en' ? { ...baseManifest, slides: englishManifest.slides } : baseManifest;
  window.ImmersaI18n?.setLocale(operationalLocale);
  renderDeckNotice(); total.textContent = manifest.slides.length;
  await loadInteractions(); renderThumbs();
}
function normalizeInteractionList(data) { const list = Array.isArray(data) ? data : Array.isArray(data?.interactions) ? data.interactions : []; return list.filter((item) => item && item.id && item.type && (item.responseFormat === "text" || (Array.isArray(item.options) && item.options.length))); }
function clearSelectedInteraction() { selectedInteractionId = ""; }
async function loadInteractions() { try { const res = await fetch("/decks/" + deckId + "/interactions.json", { cache: "no-store" }); if (!res.ok) throw new Error("No interactions"); const data = await res.json(); interactions = normalizeInteractionList(data); videoSlideIds = new Set((Array.isArray(data?.videos) ? data.videos : []).map((video) => String(video?.slide_id || "")).filter(Boolean)); prompterScripts=data?.prompter||{}; } catch (_error) { interactions = []; videoSlideIds = new Set(); prompterScripts={}; } clearSelectedInteraction(); renderInteractionPanel(); void loadAudiovisualResources(); }
async function loadAudiovisualResources() { try { const response = await fetch("/api/decks/" + encodeURIComponent(deckId) + "/audiovisual-library", { cache: "no-store" }); if (!response.ok) throw new Error("Unable to load deck library"); const catalog = await response.json(); audiovisualResources = Array.isArray(catalog.resources) ? catalog.resources : []; } catch (_error) { audiovisualResources = []; } renderAudiovisualPanel(); }
function avEscape(value) { const node = document.createElement("span"); node.textContent = String(value || ""); return node.innerHTML; }
function ensureAudiovisualUi() {
  if (audiovisualPanel) return;
  audiovisualPanel = document.createElement("section");
  audiovisualPanel.className = "audiovisual-panel";
  audiovisualPanel.setAttribute("aria-label", "Librería Immersa");
  audiovisualPanel.innerHTML = `
    <div class="audiovisual-panel-sticky">
      <div class="audiovisual-panel-head">
        <h2>Audiovisual</h2>
        <label class="av-global-volume">
          <input data-av-global-volume type="range" min="0" max="100" step="1" value="100" aria-label="Volumen global Audiovisual">
          <output data-av-global-volume-value>100%</output>
        </label>
        <button class="av-global-stop" data-av-stop-all type="button" title="Detener todo con fade out" aria-label="Detener todo Audiovisual"></button>
        <button data-av-close aria-label="Cerrar Audiovisual"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 6l8 8M14 6l-8 8"/></svg></button>
      </div>
      <nav class="audiovisual-tabs" aria-label="Audiovisual"></nav>
    </div>
    <div class="audiovisual-panel-content"></div>`;
  presenterShell.appendChild(audiovisualPanel);
  const volume = audiovisualPanel.querySelector("[data-av-global-volume]");
  const sendVolume = () => {
    audiovisualMasterVolume = Number(volume.value) / 100;
    audiovisualPanel.querySelector("[data-av-global-volume-value]").textContent = volume.value + "%";
    socket.emit("audiovisual:control", { action: "volume", volume: audiovisualMasterVolume });
  };
  volume.addEventListener("input", sendVolume);
  volume.addEventListener("change", sendVolume);
  volume.addEventListener("blur", syncAudiovisualGlobalControls);
  audiovisualPanel.querySelector("[data-av-stop-all]").addEventListener("click", () => socket.emit("audiovisual:control", { action: "stop-all" }));
  audiovisualPanel.querySelector("[data-av-close]").addEventListener("click", () => { audiovisualPanel.classList.remove("is-open"); syncAudiovisualToggle(); });
  syncAudiovisualGlobalControls();
}
function syncAudiovisualGlobalControls() {
  const volume = audiovisualPanel?.querySelector("[data-av-global-volume]");
  if (!volume) return;
  if (document.activeElement !== volume) volume.value = String(Math.round(audiovisualMasterVolume * 100));
  audiovisualPanel.querySelector("[data-av-global-volume-value]").textContent = volume.value + "%";
  audiovisualPanel.querySelector("[data-av-stop-all]").disabled = !["audio", "video"].some((type) => {
    const state = audiovisualChannel(type);
    return state.resource && state.status !== "stopped";
  });
}

const avStopIcon = '<img class="av-control-icon" src="/presenter/player-stop.svg" alt="">';
const avLoopIcon = '<img class="av-control-icon" src="/presenter/player-loop.svg" alt="">';
const localPlaylistCover = { video: "data:image/jpeg;base64,/9j/4QAYRXhpZgAASUkqAAgAAAAAAAAAAAAAAP/sABFEdWNreQABAAQAAAA8AAD/7gAOQWRvYmUAZMAAAAAB/9sAhAAGBAQEBQQGBQUGCQYFBgkLCAYGCAsMCgoLCgoMEAwMDAwMDBAMDg8QDw4MExMUFBMTHBsbGxwfHx8fHx8fHx8fAQcHBw0MDRgQEBgaFREVGh8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx//wAARCAMABUADAREAAhEBAxEB/8QA2QABAQACAwEBAAAAAAAAAAAAAAEGBwIEBQMIAQEBAAIDAQEAAAAAAAAAAAAAAQUGAwQHAggQAQACAQIBBAkMDggFAwMFAAABAgMRBAUhMRIGQVFhcZHRIhMHgbEyQlKSkxRUFRYIocFicrIjU3OzNHQ1VRfhosLSM0MkNvCCw2RWJUUmY0R1g+OkZUYRAQACAAMEAwkNBwIFAwQDAAABAhEDBCExEgVBUQZhcZHBIjJSE1OBodFCcpKi0jMUFRYH8LFigsIjF+FD8bIkNFTiczVjo7Pj00Rk/9oADAMBAAIRAxEAPwD9TqoAAABygAACgIAAAAAACiAKAAAAAAAAAAACoICgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIKAKACACiIKKAAAAAAAAAIAAKAgKCAAoAAAgKCAAAAAAAKCAACggAAAKAAiggAoAECKAAAAAAAAAAAAAgogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCgKCAoiCgCgAAAAAAAAAACACgAAiCrAgKACAAAAAAKCAoIAAAAAAKCAoCKCACgCAKAAAAAAAAAAAAgoAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCigAAAAAAAAAACAaAACooIKIAACggAAAAKAoiAAAAAAgqgCAqAoAKIAAAAAAAAAAAAAAqIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooAAAAAAAAAAAAAAAgAoIAgoCwIAAAAAAAoIAAKCAAIKoAiCgALAigAAAAAAAAAAICgACogACCqIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiqAAAAAAAAAAAAAAAAAgqAAoAAgAAAAAACggAAAAAAoIAgq6AaCKAAAAAAAAAAAAAACogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCigAAgKAAAAAAAAAAAAAICCiioAgAAAAAAAAAAAKCAAqAogBAKAAAAAAAAAAAAAgKACCiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIqgAACCiIKKAAAAAAAAAAAAIAKCAAAAAoAIAoIAAKgKCAAoAigAAAAAAAAAAAAqCKACCiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoACAoIoAAAAAAAAAAAAAAmgAAAAAAAAAAAAAAIKAAAoigAAAAAAAAAAAAqIiqAqAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooAAAAAAAAAAAAAAAAAgAAAAAAAAAAoAICoosIKIAAAAAAAAAAqCKAAKiAAoIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooICgCoIoAAAAAAAAAAAAAgAoIAAAAAAAAAACqIAAAAAAAAAAIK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AAAAAAAAAAAAAAAAAAAAAAAAiqAqAIgooAAAAAAAAAgAIKoiCqACiIKgKACAA5CAAAAAAAAAACAoAICiogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCqAIgooAICgAAAAAAAACAAACgAIAACiAIqryIAIACwIoAAAAAAAAAAAACAoqAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiqAAAAAAAAAAAAAAAAgAqKKgiggAoAAgKAgKAByCAqiAAAAAAAAAAAAAAAKiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIqgACAoAAAAAAAAAAAAgoACAKACACgCAAAoACAAAuohqBqCgAAAAAAAAAAIKIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooAAAAAAAAAAAAAAAAgAqAAAAAoAKIgAAoIgqggAAKABAigAAAAAAAAAIAKIgoACiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIqgAAAAAAAAAAAAAIAACCigAAAgKKiAqiIACCqAICgIAAAosIigAAAAAAAAAAAICggAAogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCqIgoAoAAAAAAAAAAAAAAgAIKAAKCAoAIKAICqIgAAoAIgoAAAAosIKIAAAAAAAAAAAAAIAKIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooAAAAAAAAAAAAAAAAAAAgApyCAqKKggKAACAogAAAAACCqIgoAAoqCAuohqCgAAAAAAAAAAqIgooIKIgqiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIqgAACAoAAAAAAAAAAAAAAAgAqKCCgAAiioICgCAIKAogKCIKoIoICggAAAAuoAigAAAAAAAAAIACggAogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCigAAAAAAAAAAAAAAACSAKCAIKAAKCACgACAoIACggAAKCAqAoAIAACggAKABAigAAAAAAAAAICgACoiKqoAgAKgKIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiqAICgAAAAAAAAAAAAACSKgKAICoAACggAKIgoCgCAAAAAAAoAICgIACgAAgKIQCgAAAAAAAAAAAAIKCAKCCiIKAogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCgAACgAAAAAAAAAAAAACACgAAICgAACAoICoACiAr/2Q==", audio: "data:image/jpeg;base64,/9j/4QAYRXhpZgAASUkqAAgAAAAAAAAAAAAAAP/sABFEdWNreQABAAQAAAA8AAD/7gAOQWRvYmUAZMAAAAAB/9sAhAAGBAQEBQQGBQUGCQYFBgkLCAYGCAsMCgoLCgoMEAwMDAwMDBAMDg8QDw4MExMUFBMTHBsbGxwfHx8fHx8fHx8fAQcHBw0MDRgQEBgaFREVGh8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx//wAARCAMABUADAREAAhEBAxEB/8QAzgABAQACAwEBAAAAAAAAAAAAAAEGBwIFCAQDAQEBAAIDAQEAAAAAAAAAAAAAAQUGBAcIAwIQAQABAwIBBQYPDgUEAgMBAAABAgMEEQUGITFBEgdRYXGR0ROBobEiMlJyktIUVBVVFgjBQmKissIjM1NzkzQ1F+GCQ7N0Y8MkNoOjRGQlRREBAAECAgMIDwYGAQQCAwEAAAECAxEEEgUGITFBUWFxkTKBobHB0SJSkqLC0hNTFgdCcoIzFBXwYrIjQxfh8SQ0VOJj8nOTRP/aAAwDAQACEQMRAD8A9TqoAAABygAACgIAAAAAACiAKAAAAAAAAAAACoICgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIKAKACACiIKKAAAAAAAAAIAAKAgKCAAoAAAgKCAAAAAAAKCAACggAAAKAAiggAoAECKAAAAAAAAAAAAAgogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCgKCAoiCgCgAAAAAAAAAACACgAAiCrAgKACAAAAAAKCAoIAAAAAAKCAoCKCACgCAKAAAAAAAAAAAAgoAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCigAAAAAAAAAACAaAACooIKIAACggAAAAKAoiAAAAAAgqgCAqAoAKIAAAAAAAAAAAAAAqIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooAAAAAAAAAAAAAAAgAoIAgoCwIAAAAAAAoIAAKCAAIKoAiCgALAigAAAAAAAAAAICgACogACCqIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiqAAAAAAAAAAAAAAAAAgqAAoAAgAAAAAACggAAAAAAoIAgq6AaCKAAAAAAAAAAAAAACogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACCigAAgKAAAAAAAAAAAAAICCiioAgAAAAAAAAAAAKCAAqAogBAKAAAAAAAAAAAAAgKACCiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIqgAACCiIKKAAAAAAAAAAAAIAKCAAAAAoAIAoIAAKgKCAAoAigAAAAAAAAAAAAqCKACCiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoACAoIoAAAAAAAAAAAAAAmgAAAAAAAAAAAAAAIKAAAoigAAAAAAAAAAAAqIiqAqAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooAAAAAAAAAAAAAAAAAgAAAAAAAAAAoAICoosIKIAAAAAAAAAAqCKAAKiAAoIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgooICgCoIoAAAAAAAAAAAAAgAoIAAAAAAAAAACqIAAAAAAAAAAIKIgooIKIAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFUAAQFAAAAAAAAAAAAEFAAQBQAQAUAQAAFAAQAAF1ENQNQUAAAAAAAAAABBRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEFFAAAAAAAAAAAAAAAAEAFQAAAAFABREAAFBEFUEAABQAIEUAAAAAAAAABABREFAAUQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFUAAAAAAAAAAAAABAAAQUUAAAEBRUQFURAAQVQBAUBAAAFFhEUAAAAAAAAAAABAUEAAFEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQVREFAFAAAAAAAAAAAAAAEABBQABQQFABBQBAVREAAFABEFAAAAFFhBRAAAAAAAAAAAAABABRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEFFAAAAAAAAAAAAAAAAAAAEAFOQQFRRUEBQAAQFEAAAAAAQVREFAAFFQQF1ENQUAAAAAAAAAAFREFFBBREFUQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABFUAAAQFAAAAAAAAAAAAAAAEAFRQQUAAEUVBAUAQBBQFEBQRBVBFBAUEAAAAF1AEUAAAAAAAAABAAUEAFEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUUAAAAAAAAAAAAAAAASQBQQBBQABQQAUAAQFBAAUEAABQQFQFABAAAUEABQAIEUAAAAAAAAABAUAAVERVVAEABUBRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEVQBAUAAAAAAAAAAAAAASRUBQBAVAAAUEABREFAUAQAAAAAAFABAUBAAUAAEBRCAUAAAAAAAAAAAABBQQBQQURBQFEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUAAAUAAAAAAAAAAAAAAQAUAABAUAAAQFBAVAAUQFf//Z" };
let audiovisualRevealResourceId = null;
let audiovisualRevealUntil = 0;
let audiovisualRevealTimer = null;
let audiovisualPendingTimer = null;
const audiovisualDurationCache = new Map();
let audiovisualDurationTick = null;
function formatAudiovisualDuration(seconds) {
  const value = Math.max(0, Math.round(Number(seconds) || 0));
  return Math.floor(value / 60) + ":" + String(value % 60).padStart(2, "0");
}
function durationForAudiovisualResource(resource) {
  const declared = Number(resource?.duration || 0);
  return declared > 0 ? declared : Number(audiovisualDurationCache.get(String(resource?.id || "")) || 0);
}
function currentAudiovisualPosition(state) {
  if (!state) return 0;
  const position = Math.max(0, Number(state.position || 0));
  return state.status === "playing" && state.startedAt
    ? position + Math.max(0, (Date.now() - Number(state.startedAt)) / 1000)
    : position;
}
function resourcesForAudiovisualPlaylist(playlistId, type) {
  return localAudiovisualResources
    .filter((item) => String(item?.playlist?.id || "") === String(playlistId || "") && item.type === type)
    .sort((a, b) => Number(a?.playlist?.order || 0) - Number(b?.playlist?.order || 0));
}
function audiovisualDurationValue(resourceId, playlistId, type) {
  const state = audiovisualChannel(type);
  const isPlaylist = Boolean(playlistId);
  const active = isPlaylist
    ? String(state.resource?.playlist?.id || "") === String(playlistId) && state.status === "playing"
    : String(state.resource?.id || "") === String(resourceId) && state.status === "playing";
  if (isPlaylist) {
    const items = resourcesForAudiovisualPlaylist(playlistId, type);
    if (!items.length || items.some((item) => !durationForAudiovisualResource(item))) return null;
    const total = items.reduce((sum, item) => sum + durationForAudiovisualResource(item), 0);
    if (!active) return total;
    const currentIndex = items.findIndex((item) => String(item.id) === String(state.resource?.id || ""));
    if (currentIndex < 0) return total;
    const tail = items.slice(currentIndex + 1).reduce((sum, item) => sum + durationForAudiovisualResource(item), 0);
    return Math.max(0, durationForAudiovisualResource(items[currentIndex]) - currentAudiovisualPosition(state) + tail);
  }
  const resource = [...audiovisualResources, ...localAudiovisualResources].find((item) => String(item.id) === String(resourceId));
  const total = durationForAudiovisualResource(resource);
  if (!total) return null;
  return active ? Math.max(0, total - currentAudiovisualPosition(state)) : total;
}
function updateAudiovisualDurationLabels() {
  audiovisualPanel?.querySelectorAll("[data-av-duration]").forEach((node) => {
    const value = audiovisualDurationValue(node.dataset.avResourceId, node.dataset.avPlaylist || "", node.dataset.avType || "");
    node.textContent = value == null ? "" : formatAudiovisualDuration(value);
  });
}
function syncAudiovisualDurationTick() {
  const needsTick = activeAudiovisualChannels().length > 0;
  if (!needsTick && audiovisualDurationTick) { clearInterval(audiovisualDurationTick); audiovisualDurationTick = null; }
  if (needsTick && !audiovisualDurationTick) audiovisualDurationTick = setInterval(updateAudiovisualDurationLabels, 500);
  updateAudiovisualDurationLabels();
}
function warmAudiovisualDurations(resources) {
  resources.forEach((resource) => {
    const id = String(resource?.id || "");
    if (!id || durationForAudiovisualResource(resource) || !resource.media_url) return;
    const media = document.createElement(resource.type === "video" ? "video" : "audio");
    media.preload = "metadata";
    media.src = resource.media_url;
    const cleanup = () => { media.removeAttribute("src"); media.load?.(); };
    media.addEventListener("loadedmetadata", () => {
      if (Number.isFinite(media.duration) && media.duration > 0) {
        audiovisualDurationCache.set(id, media.duration);
        updateAudiovisualDurationLabels();
      }
      cleanup();
    }, { once:true });
    media.addEventListener("error", cleanup, { once:true });
  });
}
function audiovisualChannel(type) {
  return audiovisualState[type] || { resource: null, status: "stopped", loop: false, volume: 1, position: 0 };
}
function activeAudiovisualChannels() {
  return ["audio", "video"].filter((type) => audiovisualChannel(type).resource && audiovisualChannel(type).status === "playing");
}
function hasRunningAudiovisual() {
  return ["audio", "video"].some((type) => audiovisualChannel(type).resource && ["playing", "fading"].includes(audiovisualChannel(type).status));
}
function syncAudiovisualToggle() {
  const open = Boolean(audiovisualPanel?.classList.contains("is-open"));
  audiovisualToggle?.classList.toggle("is-active", open || hasRunningAudiovisual());
  audiovisualToggle?.setAttribute("aria-expanded", String(open));
}
function audiovisualCardKey(resource) {
  return String(resource?.id || "");
}
function syncAudiovisualActiveCard() {
  let matched = false;
  ["audio", "video"].forEach((type) => {
    const state = audiovisualChannel(type);
    const resourceId = String(state.resource?.id || "");
    const playlistId = String(state.resource?.playlist?.id || "");
    const card = playlistId
      ? audiovisualPanel?.querySelector('.audiovisual-resource.is-active[data-av-playlist="' + playlistId + '"]')
      : audiovisualPanel?.querySelector('.audiovisual-resource.is-active[data-av-resource="' + resourceId + '"]');
    if (!card) return;
    matched = true;
    card.querySelector("[data-av-loop]")?.classList.toggle("is-active", Boolean(state.loop));

  });
  return matched;
}
function buildLocalPlaylistCards(resources) {
  const playlists = new Map();
  resources.filter((item) => item.playlist?.id).forEach((item) => {
    const id = String(item.playlist.id);
    if (!playlists.has(id)) playlists.set(id, { id, type: item.type, name: item.playlist.name, items: [] });
    playlists.get(id).items.push(item);
  });
  return [...playlists.values()]
    .sort((a, b) => (a.type === b.type ? String(a.name || "").localeCompare(String(b.name || ""), "es", { numeric: true }) : a.type === "video" ? -1 : 1))
    .map((playlist) => {
      const first = [...playlist.items].sort((a, b) => Number(a.playlist?.order || 0) - Number(b.playlist?.order || 0))[0];
      return { ...first, id: first.id, name: playlist.name + " · " + playlist.items.length + " pistas", thumbnail_url: localPlaylistCover[playlist.type] || first.thumbnail_url, playlistCard: true, playlistId: playlist.id };
    });
}
function audiovisualCards(resources, emptyMessage, options = {}) {
  if (!resources.length) return emptyMessage ? '<p class="audiovisual-empty">' + emptyMessage + '</p>' : "";
  const orderedResources = [...resources].sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "es", { numeric: true }));
  return orderedResources.map((item) => {
    const state = audiovisualChannel(item.type);
    const isPlaylist = Boolean(item.playlistCard);
    const active = !options.suppressActive && (isPlaylist
      ? String(state.resource?.playlist?.id || "") === String(item.playlistId || "") && state.status === "playing"
      : String(state.resource?.id || "") === String(item.id) && state.status === "playing");
    const mediaIcon = item.thumbnail_url ? '<img src="' + item.thumbnail_url + '" alt="">' : '<span class="av-icon">' + (item.type === "video" ? "▶" : "♫") + '</span>';

    const loopControl = item.category === "fx" ? "" : '<button data-av-loop class="' + (state.loop ? 'is-active' : '') + '" title="Loop">' + avLoopIcon + '</button>';
    const controls = '<span class="audiovisual-inline-controls" data-av-type="' + item.type + '"><button data-av-stop title="Detener">' + avStopIcon + '</button>' + loopControl + '</span>';
    const cueLabel = item.category === "fx" ? '<small class="audiovisual-fx-cue">Avance ' + avEscape(item.fx?.timecode) + ' · ' + avEscape(item.fx?.fps) + ' fps</small>' : "";
    const revealing = active && audiovisualRevealResourceId === String(item.id) && Date.now() < audiovisualRevealUntil;
    const playlistAttribute = isPlaylist ? ' data-av-playlist="' + avEscape(item.playlistId) + '"' : "";
    return '<div class="audiovisual-resource is-' + avEscape(item.type || "audio") + ' ' + (active ? 'is-active' + (revealing ? ' is-revealing' : '') : '') + '" data-av-resource="' + item.id + '"' + playlistAttribute + ' data-av-type="' + item.type + '" role="button" tabindex="0">' + mediaIcon + '<span class="audiovisual-resource-label"><strong>' + avEscape(item.name) + '</strong>' + cueLabel + '<small data-av-duration data-av-resource-id="' + avEscape(item.id) + '"' + playlistAttribute + ' data-av-type="' + avEscape(item.type || "") + '"></small></span>' + controls + '</div>';
  }).join('');
}
function audiovisualTabIcon(type) {
  if (type === "fx") return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 10-13h-7z"/></svg>';
  if (type === "react") return '<img src="/presenter/audio-react.svg" alt="">';
  if (type === "video") return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5v15L19 12z"/></svg>';
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11.1a4.2 4.2 0 1 1-2-3.55V5.2l10-2.1v9.5a4.2 4.2 0 1 1-2-3.55V5.4z"/></svg>';
}
const audioReactNames = ["Líneas", "Barras", "Onda circular", "Nube", "Malla", "Arena", "Partículas", "Caleidoscopio", "Blobs", "Logo", "Caja 3D", "Esfera 3D"];
const audioReactThumbnails = audioReactNames.map((_, index) => "/presenter/audio-react/react" + String(index + 1).padStart(2, "0") + (index >= 10 ? ".svg?rev=2" : ".jpg"));
function refreshTemporaryMedia() {
  clearTimeout(temporaryMediaTimer);
  const now = Date.now();
  const nextExpiry = Math.min(...Object.values(temporaryMediaUntil).filter(expiresAt => expiresAt > now));
  if (Number.isFinite(nextExpiry)) {
    temporaryMediaTimer = setTimeout(refreshTemporaryMedia, Math.min(nextExpiry - now, 2147483647));
  }
  if (audiovisualPanel?.classList.contains("is-open")) renderAudiovisualPanel(true);
}

function syncTemporaryMedia(access) {
  audiovisualFeatureAccess = access;
  for (const capability of temporaryMediaFeatures) {
    const expiresAt = access?.temporaryMediaUntil?.[capability] ?? (capability === "fx" ? access?.temporaryFxUntil : 0);
    temporaryMediaUntil[capability] = Number(expiresAt) || 0;
  }
  refreshTemporaryMedia();
}

function allowsAudiovisual(capability) {
  const access = audiovisualFeatureAccess;
  const capabilities = access?.capabilities || access?.features;
  const legacyAvailable = Boolean(access?.plan) && !(access.commercialDemo || access.commercialEvent || access.commercialBusiness);
  return (capabilities?.[capability] ?? legacyAvailable) || temporaryMediaUntil[capability] > Date.now();
}

function renderAudiovisualPanel(force = false) {
  if (!force && audiovisualRevealResourceId) return;
  ensureAudiovisualUi();
  if (audiovisualTab === "react") audiovisualTab = "audio";
  const floatingVideoAllowed = allowsAudiovisual("floating-video");
  const fxAllowed = allowsAudiovisual("fx");
  if (audiovisualTab === "fx" && !fxAllowed) audiovisualTab = "video";
  const isFxTab = audiovisualTab === "fx";
  const type = audiovisualTab === "audio" ? "audio" : "video";
  const state = audiovisualChannel(type);
  const resourceTab = (item) => {
    const category = item?.category || item?.type;
    return category === "floating-video" && floatingVideoAllowed ? "video" : category;
  };
  const matchesTab = (item) => resourceTab(item) === audiovisualTab;
  const running = state.resource && matchesTab(state.resource) && ["playing", "fading"].includes(state.status) ? [state.resource] : [];
  const localItems = localAudiovisualResources.filter(matchesTab);
  const playlists = isFxTab ? [] : buildLocalPlaylistCards(localItems);
  const localSingles = localItems.filter((item) => !item.playlist?.id);
  const remote = audiovisualResources.filter(matchesTab);
  const tabTypes = ["video", ...(fxAllowed ? ["fx"] : []), "audio", ...(audioReactState.available ? ["react"] : [])];
  const labels = { video: "Video", fx: "FX", audio: "Audio", react: "React" };
  const tabs = tabTypes.map((tab) => {
    const isReact = tab === "react";
    const channel = audiovisualChannel(tab === "audio" ? "audio" : "video");
    const live = !isReact && ["playing", "fading"].includes(channel.status) && resourceTab(channel.resource) === tab;
    const selected = audiovisualTab === tab && (!isReact || audioReactState.enabled);
    return '<button class="audiovisual-tab ' + (selected ? 'is-selected' : '') + (live ? ' is-playing' : '') + (isReact && audioReactState.enabled ? ' is-reacting' : '') + '" data-av-tab="' + tab + '" title="' + labels[tab] + '">' + audiovisualTabIcon(tab) + '<span>' + labels[tab] + '</span>' + (isReact ? '<b class="audio-react-tab-status">' + (audioReactState.enabled ? "On" : "Off") + '</b>' : "") + '</button>';
  }).join("");
  let body = "";
  if (audiovisualTab === "react") {
    const selected = Math.max(0, Math.min(11, Number(audioReactState.reaction) || 0));
    body = '<section class="audio-react-control"><div class="audio-react-picker"><p>Elige una reacción</p><div class="audio-react-grid" role="listbox" aria-label="Reacciones">' + audioReactNames.map((name, index) => '<button class="audio-react-choice ' + (index === selected ? "is-selected" : "") + '" data-react-choice="' + index + '" role="option" aria-selected="' + String(index === selected) + '"><img src="' + audioReactThumbnails[index] + '" alt=""><span><b>' + (index + 1) + '</b>' + name + '</span></button>').join("") + '</div></div></section>';
  } else {
    const runningBlock = running.length ? '<section class="audiovisual-group audiovisual-running"><h3>Medio corriendo</h3><div class="audiovisual-resource-list">' + audiovisualCards(running, "", { suppressActive: false }) + '</div></section>' : "";
    const playlistsBlock = playlists.length ? '<section class="audiovisual-group"><h3>Playlists</h3><div class="audiovisual-resource-list">' + audiovisualCards(playlists, "", { suppressActive: true }) + '</div></section>' : "";
    const localBlock = localSingles.length ? '<section class="audiovisual-group"><h3>Medios Local</h3><div class="audiovisual-resource-list">' + audiovisualCards(localSingles, "", { suppressActive: true }) + '</div></section>' : "";
    const remoteBlock = remote.length ? '<section class="audiovisual-group"><h3>Medios Immersa</h3><div class="audiovisual-resource-list">' + audiovisualCards(remote, "", { suppressActive: true }) + '</div></section>' : '<p class="audiovisual-empty">No hay medios ' + (type === "audio" ? "de audio" : "de video") + ' seleccionados en Librería.</p>';
    let availability = remoteBlock;
    if (isFxTab) {
      availability = localSingles.length ? "" : '<p class="audiovisual-empty">Vincula en Pantalla tu Librería local con la carpeta FX. Cada WebM necesita un TXT del mismo nombre con segundos:cuadros y FPS.</p>';
    }
    body = runningBlock + playlistsBlock + localBlock + availability;
  }
  audiovisualPanel.querySelector(".audiovisual-tabs").innerHTML = tabs;
  audiovisualPanel.querySelector(".audiovisual-panel-content").innerHTML = body;
  syncAudiovisualGlobalControls();
  warmAudiovisualDurations([...audiovisualResources, ...localAudiovisualResources]);
  syncAudiovisualDurationTick();
  audiovisualPanel.querySelectorAll("[data-av-tab]").forEach((button) => button.addEventListener("click", () => {
    const tab = button.dataset.avTab;
    if (tab === "react") {
      const nextEnabled = audiovisualTab !== "react" ? true : !audioReactState.enabled;
      audiovisualTab = "react";
      socket.emit("audio-react:control", { enabled: nextEnabled, reaction: audioReactState.reaction });
    } else { audiovisualTab = tab; renderAudiovisualPanel(true); }
  }));
  audiovisualPanel.querySelectorAll("[data-react-choice]").forEach((button) => button.addEventListener("click", () => socket.emit("audio-react:control", { enabled: true, reaction: Number(button.dataset.reactChoice) })));
  audiovisualPanel.querySelectorAll("[data-av-resource]").forEach((button) => button.addEventListener("click", (event) => {
    const selectedId = String(button.dataset.avResource);
    const playlistId = String(button.dataset.avPlaylist || "");
    const resourceType = button.dataset.avType;
    const current = audiovisualChannel(resourceType);
    if (event.target.closest(".audiovisual-inline-controls")) return;
    const isCurrentPlayback = button.classList.contains("is-active") && current.status === "playing" && String(current.resource?.id || "") === selectedId;
    if (isCurrentPlayback) return;
    audiovisualPanel.scrollTop = 0;
    audiovisualPanel.scrollTo?.({ top: 0, behavior: "smooth" });
    button.classList.remove("is-active", "is-revealing", "is-closing");
    clearTimeout(audiovisualRevealTimer);
    audiovisualPanel.querySelectorAll('.audiovisual-resource.is-active[data-av-type="' + resourceType + '"]').forEach((card) => { card.classList.remove("is-active", "is-revealing"); card.classList.add("is-closing"); });
    clearTimeout(audiovisualPendingTimer);
    audiovisualRevealResourceId = selectedId; audiovisualRevealUntil = Date.now() + 500;
    button.classList.add("is-active", "is-revealing");
    audiovisualRevealTimer = setTimeout(() => { if (audiovisualRevealResourceId === selectedId) button.classList.remove("is-revealing"); }, 500);
    audiovisualPendingTimer = setTimeout(() => { if (audiovisualRevealResourceId !== selectedId) return; audiovisualRevealResourceId = null; audiovisualRevealUntil = 0; renderAudiovisualPanel(true); }, 2500);
    socket.emit("audiovisual:control", playlistId ? { action: "select-playlist", resourceId: selectedId, playlistId, type: resourceType, loop: false } : { action: "select", resourceId: selectedId, type: resourceType, loop: false });
  }));
  audiovisualPanel.querySelectorAll("[data-av-stop]").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation(); const card = event.currentTarget.closest(".audiovisual-resource"); const resourceType = card?.dataset.avType || "audio";
    if (card) { card.classList.add("is-closing"); card.classList.remove("is-active"); }
    socket.emit("audiovisual:control", { action: resourceType === "audio" ? "fade-stop" : "stop", resourceId: card?.dataset.avResource, type: resourceType });
  }));
  audiovisualPanel.querySelectorAll("[data-av-loop]").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation(); const card = event.currentTarget.closest(".audiovisual-resource"); const resourceType = card?.dataset.avType || "audio";
    socket.emit("audiovisual:control", { action: "loop", resourceId: card?.dataset.avResource, type: resourceType, loop: !audiovisualChannel(resourceType).loop });
  }));

}
let audiovisualFadeCloseTimer = null;
function applyAudiovisualState(next = {}) {
  if (next.audio || next.video) {
    audiovisualState = { audio: { ...audiovisualChannel("audio"), ...(next.audio || {}) }, video: { ...audiovisualChannel("video"), ...(next.video || {}) } };
  } else if (next.resource?.type === "audio" || next.resource?.type === "video") {
    audiovisualState = { ...audiovisualState, [next.resource.type]: { ...audiovisualChannel(next.resource.type), ...next } };
  }
  const masterVolume = Number(next.audio?.volume ?? next.video?.volume ?? audiovisualMasterVolume);
  if (Number.isFinite(masterVolume)) audiovisualMasterVolume = Math.max(0, Math.min(1, masterVolume));
  syncAudiovisualGlobalControls();
  syncAudiovisualToggle();
  syncAudiovisualDurationTick();
  if (audiovisualRevealResourceId) {
    const selectedArrived = ["audio", "video"].some((type) => audiovisualRevealResourceId === String(audiovisualChannel(type).resource?.id || "") && audiovisualChannel(type).status === "playing");
    if (selectedArrived) {
      clearTimeout(audiovisualPendingTimer);
      audiovisualRevealResourceId = null;
      audiovisualRevealUntil = 0;
      // Rebuild after the server confirms playback so "Medio corriendo" is always first.
      renderAudiovisualPanel(true);
      audiovisualPanel.scrollTop = 0;
    }
    return;
  }
  const fadingAudio = audiovisualChannel("audio");
  if (fadingAudio.status === "fading") {
    clearTimeout(audiovisualFadeCloseTimer);
    const fadingPlaylistId = String(fadingAudio.resource?.playlist?.id || "");
    const card = fadingPlaylistId
      ? audiovisualPanel?.querySelector('.audiovisual-resource.is-active[data-av-playlist="' + fadingPlaylistId + '"]')
      : audiovisualPanel?.querySelector('.audiovisual-resource.is-active[data-av-resource="' + String(fadingAudio.resource?.id || "") + '"]');
    if (card) {
      card.classList.add("is-closing");
      card.classList.remove("is-active");
      audiovisualFadeCloseTimer = setTimeout(() => renderAudiovisualPanel(true), 1000);
    }
    return;
  }
  clearTimeout(audiovisualFadeCloseTimer);
  const expected = activeAudiovisualChannels();
  const expectedIds = expected.map((type) => audiovisualCardKey(audiovisualChannel(type).resource));
  const visibleIds = Array.from(audiovisualPanel?.querySelectorAll(".audiovisual-resource.is-active[data-av-resource]") || []).map((card) => card.dataset.avPlaylist ? "playlist:" + String(card.dataset.avPlaylist) : String(card.dataset.avResource));
  const cardsMatchChannels = expectedIds.length === visibleIds.length && expectedIds.every((id) => visibleIds.includes(id));
  const hasClosingCards = Boolean(audiovisualPanel?.querySelector(".audiovisual-resource.is-closing"));
  if (cardsMatchChannels && !hasClosingCards) { syncAudiovisualActiveCard(); return; }
  renderAudiovisualPanel(true);
}
function toggleAudiovisualPanel() {
  ensureAudiovisualUi();
  const open = !audiovisualPanel?.classList.contains("is-open");
  audiovisualPanel?.classList.toggle("is-open", open);
  syncAudiovisualToggle();
  if (open) {
    closeImmersaTimePanel();
    if (interactionPanelOpen) setInteractionPanelOpen(false);
  }
}

function defaultImmersaTimeState() {
  return window.ImmersaTime?.normalize({
    serverNow: Date.now(),
    speaker: { running: false, elapsedMs: 0 },
    screen: { mode: null, visible: false, running: false, elapsedMs: 0, remainingMs: 0, durationMs: 0 }
  }) || null;
}
function currentImmersaTimeState() {
  return immersaTimeState || defaultImmersaTimeState();
}
function speakerTimeValue() {
  const value = window.ImmersaTime?.duration(speakerElapsedMs()) ?? "00:00:00";
  return value.replace(/^0(?=\d:)/, "");
}
function speakerElapsedMs() {
  const active = speakerTimerState.running ? Math.max(0, Date.now() - speakerTimerState.startedAt) : 0;
  return Math.max(0, speakerTimerState.elapsedMs + active);
}
function screenTimeValue() {
  const state = currentImmersaTimeState();
  const timer = state?.screen || {};
  if (!state || !window.ImmersaTime || !timer.visible) return "";
  if (timer.mode === "stopwatch") return window.ImmersaTime.duration(window.ImmersaTime.elapsed(timer, state));
  if (timer.mode === "countdown") return window.ImmersaTime.duration(window.ImmersaTime.remaining(timer, state));
  if (timer.mode === "clock") return window.ImmersaTime.clock(state);
  return "";
}
function screenTimeIsRunning() {
  const state = currentImmersaTimeState();
  const timer = state?.screen || {};
  if (timer.mode === "clock" && timer.visible) return true;
  if (timer.mode === "countdown") return Boolean(timer.running && window.ImmersaTime?.remaining(timer, state) > 0);
  return Boolean(timer.running);
}
function clearImmersaTimeTick() {
  if (immersaTimeTick) clearTimeout(immersaTimeTick);
  immersaTimeTick = null;
}
function presentationIsLive() {
  return presentationLifecycleEnabled && presentationLifecycleState.mode === "live";
}
function speakerTimerCanReset() {
  return Boolean(!speakerTimerState.running && speakerElapsedMs() > 0);
}
function updateImmersaTimeReadouts() {
  const live = presentationIsLive();
  const value = presentationLifecycleEnabled ? (live ? speakerTimeValue() : "Iniciar") : speakerTimeValue();
  if (speakerTimerValue) speakerTimerValue.textContent = value;
  const paused = presentationLifecycleEnabled ? (live && !speakerTimerState.running) : speakerTimerCanReset();
  if (speakerTimerActions) speakerTimerActions.hidden = !paused;
  if (speakerTimer) {
    speakerTimer.classList.toggle("is-running", speakerTimerState.running);
    speakerTimer.classList.toggle("is-pending", presentationLifecyclePending);
    speakerTimer.disabled = presentationLifecycleEnabled && (presentationLifecyclePending || presentationLifecycleState.available === false);
    const label = presentationLifecycleEnabled
      ? (!live ? "Iniciar sesión" : (speakerTimerState.running ? "Pausar Timer Speaker" : "Reanudar Timer Speaker"))
      : (speakerTimerState.running ? "Detener Timer Speaker" : (speakerTimerCanReset() ? "Reanudar Timer Speaker" : "Iniciar Timer Speaker"));
    speakerTimer.setAttribute("aria-label", label);
    speakerTimer.title = label;
  }
  if (speakerTimerResume) speakerTimerResume.disabled = presentationLifecyclePending;
  if (speakerTimerFinish) {
    speakerTimerFinish.disabled = presentationLifecyclePending;
    speakerTimerFinish.textContent = presentationLifecycleEnabled ? "Finalizar" : "Restablecer";
    speakerTimerFinish.classList.toggle("speaker-timer-finish", presentationLifecycleEnabled);
  }
  document.querySelectorAll("[data-time-screen-value]").forEach((node) => { node.textContent = screenTimeValue(); });
}
function syncImmersaTimeUi() {
  const state = currentImmersaTimeState();
  const panelOpen = Boolean(immersaTimePanel?.classList.contains("is-open"));
  const screen = state?.screen || {};
  timeToggle?.classList.toggle("is-active", panelOpen || Boolean(screen.visible));
  timeToggle?.setAttribute("aria-expanded", String(panelOpen));
  updateImmersaTimeReadouts();
  clearImmersaTimeTick();
  if (speakerTimerState.running || screenTimeIsRunning()) immersaTimeTick = setTimeout(syncImmersaTimeUi, 200);
}
function ensureImmersaTimePanel() {
  if (immersaTimePanel) return immersaTimePanel;
  immersaTimePanel = document.createElement("section");
  immersaTimePanel.className = "time-panel";
  immersaTimePanel.setAttribute("aria-label", "IMMERSA TIME");
  document.body.appendChild(immersaTimePanel);
  return immersaTimePanel;
}
function screenTimeControls(timer) {
  if (!timer?.visible) return "";
  const close = '<button class="time-close" data-time-screen-action="hide" type="button" aria-label="Cerrar tiempo en Pantalla">×</button>';
  if (timer.mode === "clock") return '<div class="time-screen-actions time-screen-actions-clock">' + close + '</div>';
  if (screenTimeIsRunning()) {
    return '<div class="time-screen-actions"><button class="time-primary" data-time-screen-action="stop" type="button">Detener</button>' + close + '</div>';
  }
  return '<div class="time-screen-actions"><button class="time-primary" data-time-screen-action="resume" type="button">Reanudar</button><button class="time-secondary" data-time-screen-action="reset" type="button">Restablecer</button>' + close + '</div>';
}
function renderImmersaTimePanel() {
  const panel = ensureImmersaTimePanel();
  const state = currentImmersaTimeState();
  const screen = state?.screen || {};
  const mode = screen.visible ? String(screen.mode || "") : "";
  const screenTitle = mode === "stopwatch" ? "Cronómetro" : mode === "countdown" ? "Temporizador" : "Hora actual";
  const modeSummary = screen.visible
    ? '<div class="time-screen-live"><div class="time-screen-preview"><span>' + screenTitle + '</span><strong data-time-screen-value>' + screenTimeValue() + '</strong></div>' + screenTimeControls(screen) + '</div>'
    : "";
  panel.innerHTML =
    '<header class="time-panel-head"><h2>Tiempo</h2><button data-time-close type="button" aria-label="Cerrar Tiempo">×</button></header>' +
    '<div class="time-launch-grid">' +
      '<button class="time-launch-card ' + (mode === "stopwatch" ? "is-active" : "") + '" data-time-start="stopwatch" type="button"><b>Cronómetro</b><span>00:00:00</span></button>' +
      '<button class="time-launch-card ' + (mode === "clock" ? "is-active" : "") + '" data-time-start="clock" type="button"><b>Hora actual</b><span>12 horas</span></button>' +
    '</div>' +
    '<div class="time-countdown-form ' + (mode === "countdown" ? "is-active" : "") + '"><div class="time-countdown-copy"><b>Temporizador</b><span>Cuenta regresiva</span></div><div class="time-countdown-inputs"><label><input data-time-hours type="number" min="0" max="99" value="0" aria-label="Horas"><em>H</em></label><label><input data-time-minutes type="number" min="0" max="59" value="15" aria-label="Minutos"><em>M</em></label><label><input data-time-seconds type="number" min="0" max="59" value="0" aria-label="Segundos"><em>S</em></label></div><div class="time-countdown-actions"><div class="time-shortcuts" aria-label="Temporizadores rápidos"><button data-time-shortcut="5" type="button">5 min</button><button data-time-shortcut="10" type="button">10 min</button><button data-time-shortcut="30" type="button">30 min</button></div><button data-time-start-countdown type="button">Iniciar</button></div></div>' +
    modeSummary;
  panel.querySelector("[data-time-close]")?.addEventListener("click", closeImmersaTimePanel);
  panel.querySelectorAll("[data-time-start]").forEach((button) => button.addEventListener("click", () => socket.emit("time:control", { target: "screen", action: "start", mode: button.dataset.timeStart })));
  panel.querySelector("[data-time-start-countdown]")?.addEventListener("click", () => {
    const hours = panel.querySelector("[data-time-hours]")?.value;
    const minutes = panel.querySelector("[data-time-minutes]")?.value;
    const seconds = panel.querySelector("[data-time-seconds]")?.value;
    socket.emit("time:control", { target: "screen", action: "start", mode: "countdown", hours, minutes, seconds });
  });
  panel.querySelectorAll("[data-time-shortcut]").forEach((button) => button.addEventListener("click", () => {
    const minutes = Number(button.dataset.timeShortcut) || 0;
    const hoursInput = panel.querySelector("[data-time-hours]");
    const minutesInput = panel.querySelector("[data-time-minutes]");
    const secondsInput = panel.querySelector("[data-time-seconds]");
    if (hoursInput) hoursInput.value = "0";
    if (minutesInput) minutesInput.value = String(minutes);
    if (secondsInput) secondsInput.value = "0";
    socket.emit("time:control", { target: "screen", action: "start", mode: "countdown", hours: 0, minutes, seconds: 0 });
  }));
  panel.querySelectorAll("[data-time-screen-action]").forEach((button) => button.addEventListener("click", () => socket.emit("time:control", { target: "screen", action: button.dataset.timeScreenAction })));
}
function toggleSpeakerTimer() {
  if (presentationLifecyclePending) return;
  if (presentationLifecycleEnabled && !presentationIsLive()) {
    presentationLifecyclePending = true;
    syncImmersaTimeUi();
    socket.emit("presentation:lifecycle:start");
    return;
  }
  if (speakerTimerState.running) {
    speakerTimerState.elapsedMs = speakerElapsedMs();
    speakerTimerState.running = false;
    speakerTimerState.startedAt = 0;
  } else {
    speakerTimerState.running = true;
    speakerTimerState.startedAt = Date.now();
  }
  syncImmersaTimeUi();
}
function resumeSpeakerTimer() {
  if ((presentationLifecycleEnabled && !presentationIsLive()) || presentationLifecyclePending) return;
  if (!speakerTimerState.running) {
    speakerTimerState.running = true;
    speakerTimerState.startedAt = Date.now();
  }
  syncImmersaTimeUi();
}
function finishPresentationFromSpeaker() {
  if (!presentationLifecycleEnabled) {
    speakerTimerState.running = false;
    speakerTimerState.elapsedMs = 0;
    speakerTimerState.startedAt = 0;
    syncImmersaTimeUi();
    return;
  }
  if (!presentationIsLive() || presentationLifecyclePending) return;
  if (!window.confirm("¿Finalizar la sesión? Todas las pantallas pasarán a la salida.")) return;
  presentationLifecyclePending = true;
  syncImmersaTimeUi();
  socket.emit("presentation:lifecycle:finish");
}
function applyPresentationLifecycle(next = {}) {
  const wasLive = presentationIsLive();
  presentationLifecycleState = {
    available: next.available !== false,
    mode: next.mode === "live" ? "live" : "test",
    startedAt: next.startedAt || null
  };
  presentationLifecyclePending = false;
  if (!presentationLifecycleEnabled) {
    syncImmersaTimeUi();
    return;
  }
  if (presentationIsLive() && !wasLive) {
    const lifecycleStart = Date.parse(presentationLifecycleState.startedAt || "");
    speakerTimerState.running = true;
    speakerTimerState.elapsedMs = 0;
    speakerTimerState.startedAt = Number.isFinite(lifecycleStart) ? lifecycleStart : Date.now();
  } else if (!presentationIsLive()) {
    speakerTimerState.running = false;
    speakerTimerState.elapsedMs = 0;
    speakerTimerState.startedAt = 0;
  }
  syncImmersaTimeUi();
}
function rejectPresentationLifecycle(payload = {}) {
  presentationLifecyclePending = false;
  syncImmersaTimeUi();
  alert(payload.message || "No se pudo cambiar el estado de la presentación");
}
function applyPresentationLifecycleFeature(access = {}) {
  const capabilities = access.capabilities || access.features || {};
  presentationLifecycleEnabled = capabilities["presentation.lifecycle"] === true;
  presentationLifecycleState.available = presentationLifecycleEnabled;
  presentationLifecyclePending = false;
  syncImmersaTimeUi();
}
function openImmersaTimePanel() {
  ensureImmersaTimePanel();
  renderImmersaTimePanel();
  streamArea.classList.add("is-time-open");
  immersaTimePanel.classList.add("is-open");
  audiovisualPanel?.classList.remove("is-open");
  if (interactionPanelOpen) setInteractionPanelOpen(false);
  syncAudiovisualToggle();
  syncImmersaTimeUi();
}
function closeImmersaTimePanel() {
  streamArea.classList.remove("is-time-open");
  immersaTimePanel?.classList.remove("is-open");
  syncImmersaTimeUi();
}
function toggleImmersaTimePanel() {
  if (immersaTimePanel?.classList.contains("is-open")) closeImmersaTimePanel();
  else openImmersaTimePanel();
}
function applyImmersaTime(next = {}) {
  if (!window.ImmersaTime) return;
  immersaTimeState = window.ImmersaTime.normalize(next);
  if (immersaTimePanel?.classList.contains("is-open")) renderImmersaTimePanel();
  syncImmersaTimeUi();
}

function selectedInteraction() { return selectedInteractionId ? interactions.find((item) => String(item.id) === String(selectedInteractionId)) || null : null; }
function assetSrc(item, kind = "src") { return "/decks/" + deckId + "/" + (operationalLocale === 'en' ? 'locales/en/' : '') + (kind === "thumb" && item.thumb ? item.thumb : item.src); }
function slideSrc(index, step = 0) { return assetSrc(window.ImmersaSlideSteps.asset(manifest.slides[index], step)); }
function slideIdentity(item, index) { return String(item?.id || "slide-" + String(index + 1).padStart(3, "0")); }
function prompterText(index = currentSlideIndex) {
  const value = prompterScripts[slideIdentity(manifest?.slides?.[index], index)];
  if (!value) return "";
  if (operationalLocale === "en") {
    return typeof value === "object" && value.en ? String(value.en) : "Apuntador no disponible en English";
  }
  return typeof value === "object" ? String(value.es || "") : String(value || "");
}
function showPrompter() {
  if (drawingMode || slideViewport?.view.scale > 1) return false;
  const currentText = prompterText();
  if (!currentText) return false;
  const nextText = prompterText(currentSlideIndex + 1);
  if (!prompterOverlay) {
    prompterOverlay = document.createElement("section");
    prompterOverlay.innerHTML = '<div class="prompter-overlay-current"><div></div></div><div class="prompter-overlay-next"></div>';
    presenterShell.appendChild(prompterOverlay);
  }
  const main = prompterOverlay.firstElementChild;
  main.firstElementChild.textContent = currentText;
  main.scrollTop = 0;
  prompterOverlay.lastElementChild.textContent = nextText;
  prompterOverlay.className = "prompter-overlay is-visible" + (nextText ? " has-preview" : "");
  return true;
}
function hidePrompter() {
  const pointerId = prompterPointerId;
  prompterPointerId = null;
  prompterOverlay?.classList.remove("is-visible", "has-preview");
  if (pointerId !== null && slide.hasPointerCapture?.(pointerId)) slide.releasePointerCapture(pointerId);
}
function bindPrompterGesture() {
  slide.draggable = false;
  slide.addEventListener("dragstart", event => event.preventDefault());
  slide.addEventListener("pointerdown", event => {
    if (!showPrompter()) return;
    prompterPointerId = event.pointerId;
    prompterLastY = event.clientY;
    slide.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  });
  slide.addEventListener("pointermove", event => {
    if (event.pointerId !== prompterPointerId) return;
    const main = prompterOverlay.firstElementChild;
    main.scrollTop += prompterLastY - event.clientY;
    prompterLastY = event.clientY;
    event.preventDefault();
  });
  slide.addEventListener("contextmenu", event => event.preventDefault());
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    slide.addEventListener(type, event => {
      if (event.pointerId === prompterPointerId) hidePrompter();
    });
  }
}
function videoThumbMark(index) { const gradientId = "immersa-video-gradient-" + (index + 1); return '<span class="thumb-video-mark" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><defs><linearGradient id="' + gradientId + '" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#68d8cc"/><stop offset=".52" stop-color="#4368f6"/><stop offset="1" stop-color="#9b4cff"/></linearGradient></defs><path d="M6.5 4.75 19 12 6.5 19.25Z" fill="none" stroke="url(#' + gradientId + ')" stroke-width="3.1" stroke-linejoin="round"/></svg></span>'; }
function applySlideOrientation(container, item, src) { const portrait = item?.orientation === "portrait"; container.classList.toggle("portrait-slide", portrait); if (portrait) container.style.setProperty("--slide-bg", "url('" + src.replace(/'/g, "%27") + "')"); else container.style.removeProperty("--slide-bg"); }
function presenterNavigationLocked(state = currentState) { return Boolean(state?.transmissionPaused && state?.transmissionPausedBy !== "presenter"); }
function renderThumbs() { thumbs.innerHTML = ""; manifest.slides.forEach((item, index) => { const slideNumber = index + 1; const hasVideo = videoSlideIds.has(slideIdentity(item, index)); const button = document.createElement("button"); button.type = "button"; button.className = "thumb" + (hasVideo ? " has-video" : ""); button.setAttribute("aria-label", "Ir a lámina " + slideNumber + (item.title ? ": " + item.title : "") + (hasVideo ? " · contiene video" : "")); button.title = (item.title ? "Lámina " + slideNumber + " · " + item.title : "Lámina " + slideNumber) + (hasVideo ? " · Video" : ""); button.innerHTML = '<span class="thumb-number">' + slideNumber + '</span><img alt="" src="' + assetSrc(item, "thumb") + '">' + (hasVideo ? videoThumbMark(index) : ""); button.addEventListener("click", () => { if (presenterNavigationLocked()) return; socket.emit("slide_go", { slideIndex: index }); closeThumbsPanel(); }); thumbs.appendChild(button); }); }
function render(state) { currentState = state; const nextLocale = state.operationalLocale === 'en' && englishManifest ? 'en' : 'es'; if (nextLocale !== operationalLocale) { operationalLocale = nextLocale; window.ImmersaI18n?.setLocale(operationalLocale); manifest = operationalLocale === 'en' ? { ...baseManifest, slides: englishManifest.slides } : baseManifest; renderThumbs(); hidePrompter(); } const index = state.presenterSlideIndex ?? state.slideIndex; const previousIndex = currentSlideIndex; const changed = index !== previousIndex; currentSlideIndex = index; if (changed || state.transmissionPaused) slideViewportControls?.clear(); slideViewport?.sync(state.slideViewport); if (zoomButton) zoomButton.disabled = !canShareSlideViewport(); const item = manifest.slides[index]; const step = state.presenterStepIndex || 0; const stepCount = state.presenterStepCount || window.ImmersaSlideSteps.count(item); const src = slideSrc(index, step); if (changed && window.ImmersaSlideTransitions?.swap) window.ImmersaSlideTransitions.swap(slide, src, manifest.slideTransition, index - previousIndex); else slide.src = src; window.ImmersaSlideTransitions?.preload([index - 1, index + 1].filter((slideIndex) => manifest.slides[slideIndex]).map(i => slideSrc(i))); applySlideOrientation(streamArea, item, src); window.ImmersaDemoPlanBadge?.update(streamArea, item, manifest); drawingOverlay?.refresh(); current.textContent = index + 1; audience.textContent = state.audienceCount || 0; playPause.innerHTML = state.transmissionPaused ? playIcon : pauseIcon; playPause.classList.toggle("is-paused", state.transmissionPaused); playPause.title = window.ImmersaI18n?.t(state.transmissionPaused ? 'live.resume' : 'live.pause') || (state.transmissionPaused ? 'Reanudar transmisión' : 'Pausar transmisión'); playPause.setAttribute("aria-label", playPause.title); const navigationLocked = presenterNavigationLocked(state); prevSlide.disabled = navigationLocked || (index <= 0 && step <= 0); nextSlide.disabled = navigationLocked || (index >= manifest.slides.length - 1 && step >= stepCount - 1); current.title = stepCount > 1 ? "Clic " + step + " / " + (stepCount - 1) : ""; if (step < stepCount - 1) window.ImmersaSlideTransitions?.preload([slideSrc(index, step + 1)]); updateAudienceQrButton(state); renderPresenterQr(state); updateReactionToggle(state); liveTextControl?.sync(state.overlays || {}); document.querySelectorAll(".thumb").forEach((node, i) => { node.disabled = navigationLocked; node.classList.toggle("active", i === index); node.classList.toggle("live", i === state.liveSlideIndex); }); }
function updateDrawingMode() { if (!drawToggle) return; drawToggle.classList.toggle("is-active", drawingMode); drawToggle.classList.toggle("active", drawingMode); drawToggle.setAttribute("aria-pressed", String(drawingMode)); drawToggle.title = drawingMode ? "Desactivar dibujo" : "Dibujar sobre slide"; streamArea.classList.toggle("is-drawing", drawingMode); drawingOverlay?.setInteractive(drawingMode); }
function initDrawingOverlay() { if (drawingOverlay || !window.ImmersaDrawingOverlay) return; drawingOverlay = window.ImmersaDrawingOverlay.create({ root: streamArea, slide, getSlideIndex: () => currentSlideIndex, getClipRect: () => slideViewport?.clipRect(), emitStroke: (stroke) => socket.emit("drawing_stroke", stroke), zIndex: 2 }); drawingOverlay.setInteractive(drawingMode); }
function ensureInteractionPanel() {
  if (interactionPanel) return interactionPanel;
  interactionPanel = document.createElement("section");
  interactionPanel.className = "interaction-panel";
  interactionPanel.setAttribute("aria-label", window.ImmersaI18n.t("shell.activities"));
  interactionShellMount = document.createElement("div");
  interactionShellMount.className = "interactions-shell-mount";
  interactionPanel.appendChild(interactionShellMount);
  presenterShell.appendChild(interactionPanel);
  return interactionPanel;
}
function ensureInteractionsShell() {
  ensureInteractionPanel();
  if (interactionShell || !window.ImmersaInteractionsShell) return interactionShell;
  interactionShell = window.ImmersaInteractionsShell.create({
    root: interactionShellMount,
    includeGames: true,
    categoryEnabled: {
      selfie: usesCommercialCapabilities ? planAllows("cards.ping") : planAllows("polls.run"),
      polls: planAllows("polls.run"),
      qna: planAllows("qna.run"),
      assessments: planAllows("assessments.run"),
      raffles: planAllows("raffles.run"),
      contests: planAllows("trivia.run"),
      games: crowdLabUi?.available() === true
    },
    categoryVisibility: {
      selfie: true,
      qna: qnaAvailable,
      assessments: knowledgeActivitiesAvailable,
      contests: knowledgeActivitiesAvailable,
      games: crowdLabUi?.available() === true
    },
    onSelectCategory: (view) => {
      if (crowdLabUi?.isActive() && view !== "games") { interactionShell.setView("games"); return; }
      if (view === "qna") {
        interactionShell.setView("home");
        syncRendererVisibility();
        setInteractionPanelOpen(false);
        qnaControls?.open();
        return;
      }
      if (view === "selfie") renderSelfiePanel();
      if (view === "polls") renderInteractionPanel();
      if (view === "games") { crowdLabUi?.render(); syncRendererVisibility(); }
      if (view === "raffles") renderRafflePanel();
      if (view === "assessments" || view === "contests") syncRendererVisibility();
      if (view === "home") syncInteractionShellState();
    },
    onRequestClose: closeInteractionPanelRequest
  });
  pollsRenderer = document.createElement("div");
  pollsRenderer.className = "interaction-polls-renderer";
  raffleRenderer = document.createElement("div");
  raffleRenderer.className = "interaction-raffle-renderer";
  assessmentRenderer = document.createElement("div");
  assessmentRenderer.className = "interaction-knowledge-renderer";
  assessmentRenderer.dataset.interactionsView = "assessments";
  contestRenderer = document.createElement("div");
  contestRenderer.className = "interaction-knowledge-renderer";
  contestRenderer.dataset.interactionsView = "contests";
  selfieRenderer = document.createElement('div');
  selfieRenderer.dataset.interactionsView = 'selfie';
  crowdLabRenderer = document.createElement("div");
  crowdLabRenderer.className = "crowd-lab-panel";
  crowdLabRenderer.dataset.interactionsView = "games";
  crowdLabRenderer.hidden = true;
  interactionShell.getContentRoot().append(pollsRenderer, raffleRenderer, assessmentRenderer, contestRenderer, selfieRenderer, crowdLabRenderer);
  crowdLabUi?.mount(crowdLabRenderer);
  renderSelfiePanel();
  if (raffleController?.mountHost) {
    raffleHostRegistration = raffleController.mountHost({ role: "presenter", root: raffleRenderer, isActive: () => interactionShell.getView() === "raffles" });
  }
  knowledgeActivityController?.mountHost?.({ root: assessmentRenderer, category: "assessment" });
  knowledgeActivityController?.mountHost?.({ root: contestRenderer, category: "contest" });
  syncInteractionShellState();
  return interactionShell;
}
function knowledgeActivityView() {
  const category = knowledgeActivityController?.getState?.().category;
  return category === "contest" ? "contests" : category === "assessment" ? "assessments" : "";
}
function activeInteractionView() { return crowdLabUi?.isActive() ? "games" : activeInteraction ? "polls" : (raffleController?.getState?.().active ? "raffles" : knowledgeActivityView() || (selfieActive ? "selfie" : "home")); }
function hasActiveInteractionShellLock() { return Boolean(crowdLabUi?.isActive() || activeInteraction || raffleController?.getState?.().active || knowledgeActivityView()); }
function resetInactiveRaffleDraft() { if (hasActiveInteractionShellLock()) return false; return raffleController?.resetLocalSetup?.() || false; }
function syncRendererVisibility() {
  if (!interactionShell) return;
  if (pollsRenderer) pollsRenderer.hidden = interactionShell.getView() !== "polls";
  if (raffleRenderer) raffleRenderer.hidden = interactionShell.getView() !== "raffles";
  if (assessmentRenderer) assessmentRenderer.hidden = interactionShell.getView() !== "assessments";
  if (selfieRenderer) selfieRenderer.hidden = interactionShell.getView() !== "selfie";
  if (contestRenderer) contestRenderer.hidden = interactionShell.getView() !== "contests";
  if (crowdLabRenderer) crowdLabRenderer.hidden = interactionShell.getView() !== "games";
}
function returnInteractionsHome() {
  const shell = ensureInteractionsShell();
  if (!shell) return;
  shell.setLocked(false);
  shell.setCloseVisible(true);
  shell.setTitleVisible?.(true);
  shell.setView("home");
  syncRendererVisibility();
}
function syncInteractionShellState() {
  const shell = ensureInteractionsShell();
  if (!shell) return;
  const activeRaffle = Boolean(raffleController?.getState?.().active);
  const activePoll = Boolean(activeInteraction);
  const activeKnowledge = knowledgeActivityView();
  const activeCrowd = crowdLabUi?.isActive() === true;
  shell.setCategoryVisible("games", crowdLabUi?.available() === true);
  shell.setCategoryEnabled("games", crowdLabUi?.available() === true);
  const locked = activeCrowd || activePoll || activeRaffle || Boolean(activeKnowledge);
  const view = activePoll ? "polls" : activeRaffle ? "raffles" : activeKnowledge || shell.getView();
  shell.setLocked(locked);
  shell.setCloseVisible(!locked);
  shell.setLiveView?.(activeCrowd ? "games" : activePoll ? "polls" : activeRaffle ? "raffles" : activeKnowledge || (selfieActive ? "selfie" : (qnaQuestionsOpen ? "qna" : "")));
  if (activeCrowd || activePoll || activeRaffle || selfieActive || shell.getView() === "home") shell.setView(activeInteractionView());
  shell.setTitleVisible?.(true);
  syncRendererVisibility();
  if (locked && !interactionPanelOpen) setInteractionPanelOpen(true);
}
function renderSelfiePanel() {
  if (!selfieRenderer) return;
  const { t } = window.ImmersaI18n;
  selfieRenderer.innerHTML = '<div class="interaction-panel-heading"><h2></h2><p></p></div><div class="interaction-panel-actions"><button type="button" class="primary" data-selfie-action></button></div><p data-selfie-status role="status"></p>';
  selfieRenderer.querySelector('h2').textContent = t('shell.selfie');
  selfieRenderer.querySelector('.interaction-panel-heading p').textContent = t(selfieActive ? 'cards.active' : 'cards.ready');
  selfieRenderer.querySelector('[data-selfie-action]').textContent = t(selfieActive ? 'cards.close' : 'cards.launch');
  selfieRenderer.querySelector('[data-selfie-action]').addEventListener('click', event => {
    event.currentTarget.disabled = true;
    socket.emit(selfieActive ? 'selfie:close' : 'selfie:start');
  });
}
window.addEventListener('immersa:locale-change', renderSelfiePanel);
socket.on('selfie:state', state => {
  const wasActive = selfieActive;
  selfieActive = Boolean(state?.active);
  if (!selfieActive && !wasActive && !interactionShell) return;
  renderSelfiePanel();
  syncInteractionShellState();
  if (wasActive && !selfieActive) returnInteractionsHome();
});
socket.on('selfie:rejected', state => {
  renderSelfiePanel();
  const status = selfieRenderer?.querySelector('[data-selfie-status]');
  if (status) status.textContent = window.ImmersaI18n.t(state?.reason === 'active_interaction_exists' ? 'cards.busy' : 'cards.error');
});
function renderRafflePanel() {
  const shell = ensureInteractionsShell();
  if (!shell) return;
  shell.setView("raffles");
  syncRendererVisibility();
  raffleController?.setTab?.("raffles");
}
function closeInteractionPanelRequest() {
  if (hasActiveInteractionShellLock()) return;
  clearSelectedInteraction();
  returnInteractionsHome();
  setInteractionPanelOpen(false);
}
function setInteractionPanelOpen(open) {
  if (!open && hasActiveInteractionShellLock()) open = true;
  if (!open) resetInactiveRaffleDraft();
  interactionPanelOpen = Boolean(open);
  presenterShell?.classList.toggle("interaction-panel-open", interactionPanelOpen);
  if (interactionPanelOpen) {
    audiovisualPanel?.classList.remove("is-open");
    closeImmersaTimePanel();
    syncAudiovisualToggle();
  }
  syncInteractionToggleVisualState();
  if (interactionPanelOpen) renderInteractionPanel();
}
function syncInteractionToggleVisualState() {
  if (interactionToggle) {
    const visuallyActive = interactionPanelOpen || qnaQuestionsOpen;
    interactionToggle.classList.toggle("is-active", visuallyActive);
    interactionToggle.classList.toggle("is-special-active", visuallyActive);
    interactionToggle.setAttribute("aria-expanded", String(interactionPanelOpen));
    interactionToggle.setAttribute("aria-pressed", String(visuallyActive));
    const { t } = window.ImmersaI18n;
    interactionToggle.title = t(interactionPanelOpen ? "shell.closeActivities" : qnaQuestionsOpen ? "shell.activitiesQuestionsOpen" : "shell.activities");
    interactionToggle.setAttribute("aria-label", interactionToggle.title);
  }
}
function toggleInteractionPanel() { if (interactionPanelOpen && hasActiveInteractionShellLock()) return; setInteractionPanelOpen(!interactionPanelOpen); }
function ensureInteractionToggle() {
  if (!interactionToggle) return null;
  if (!interactionsFeatureEnabled) {
    interactionToggle.disabled = true;
    interactionToggle.classList.add("is-plan-locked");
    interactionToggle.setAttribute("aria-disabled", "true");
    interactionToggle.title = window.ImmersaI18n.t("shell.activitiesLocked");
    interactionToggle.setAttribute("aria-label", interactionToggle.title);
    return interactionToggle;
  }
  interactionToggle.addEventListener("click", toggleInteractionPanel);
  interactionToggle.setAttribute("aria-expanded", "false");
  interactionToggle.setAttribute("aria-pressed", "false");
  syncInteractionToggleVisualState();
  return interactionToggle;
}
function responseCountText(results) { const total = results?.totalResponses || 0; return total + " respuesta" + (total === 1 ? "" : "s"); }
function activeResultRows(interaction, results) {
  const resultOptions = Array.isArray(results?.options) && results.options.length ? results.options : (interaction?.options || []).map((option) => ({ label: option.label, count: 0, percentage: 0 }));
  if (!resultOptions.length) return '<section class="interaction-active-results"><h3>Resultados</h3><p>Sin opciones disponibles.</p></section>';
  return '<section class="interaction-active-results"><h3>Resultados</h3><div class="interaction-results-list">' + resultOptions.map((option) => '<div class="interaction-result-row"><div class="interaction-result-label"><span>' + option.label + '</span><strong>' + (option.count || 0) + ' · ' + (option.percentage || 0) + '%</strong></div><div class="interaction-result-bar"><span style="width:' + (option.percentage || 0) + '%"></span></div></div>').join("") + '</div></section>';
}
function resultRows(results) { if (!results) return '<p>Sin respuestas todavía.</p>'; return '<div class="interaction-results-list">' + results.options.map((option) => '<div class="interaction-result-row"><div class="interaction-result-label"><span>' + option.label + '</span><strong>' + option.count + ' · ' + option.percentage + '%</strong></div><div class="interaction-result-bar"><span style="width:' + option.percentage + '%"></span></div></div>').join("") + '</div><p>' + responseCountText(results) + '</p>'; }
function interactionListMarkup(hasActive) { if (!interactions.length) return ""; return '<div class="interaction-picker" role="listbox" aria-label="Interacciones disponibles">' + interactions.map((item) => { const selected = String(item.id) === String(selectedInteractionId); const disabled = hasActive ? ' disabled' : ''; return '<button type="button" class="interaction-choice ' + (selected ? 'is-selected' : '') + '" data-interaction-select="' + String(item.id).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;") + '" aria-selected="' + selected + '" role="option"' + disabled + '><span class="interaction-choice-title">' + avEscape(item.title || item.prompt || 'Interacción') + '</span><span class="interaction-choice-prompt">' + avEscape(item.prompt || item.title || 'Elige una opción') + '</span></button>'; }).join("") + '</div>'; }
function attachInteractionCloseSlider(control, interactionId) {
  if (!control || control.classList.contains("is-disabled")) return;
  let dragging = false;
  let startX = 0;
  let maxX = 1;
  let progress = 0;
  const reset = () => { progress = 0; control.style.setProperty("--close-progress", "0"); control.style.setProperty("--close-x", "0px"); control.classList.remove("is-complete"); };
  const update = (clientX) => { progress = Math.max(0, Math.min(1, (clientX - startX) / maxX)); control.style.setProperty("--close-progress", String(progress)); control.style.setProperty("--close-x", Math.round(progress * maxX) + "px"); control.classList.toggle("is-complete", progress >= 0.82); };
  const finish = (event) => { if (!dragging) return; dragging = false; control.releasePointerCapture?.(event.pointerId); if (progress >= 0.82) socket.emit("interaction:close", { interactionId }); else reset(); };
  control.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const rect = control.getBoundingClientRect();
    const knob = control.querySelector(".interaction-close-slider-knob");
    maxX = Math.max(1, rect.width - (knob?.offsetWidth || 38) - 8);
    startX = event.clientX;
    dragging = true;
    control.setPointerCapture?.(event.pointerId);
    update(event.clientX);
  });
  control.addEventListener("pointermove", (event) => { if (dragging) update(event.clientX); });
  control.addEventListener("pointerup", finish);
  control.addEventListener("pointercancel", (event) => { finish(event); reset(); });
}
function renderInteractionPanel() {
  ensureInteractionsShell();
  syncInteractionShellState();
  const shell = interactionShell;
  if (crowdLabUi?.isActive() || shell.getView() === "games") { crowdLabUi?.render(); return; }
  if (selfieActive || shell.getView() === "selfie") { renderSelfiePanel(); return; }
  const panel = pollsRenderer;
  const active = activeInteraction || null;
  const hasInteractions = interactions.length > 0;
  const selected = selectedInteraction();
  const hasActive = Boolean(active);
  if (!hasActive) {
    if (shell.getView() !== "home" && !raffleController?.getState?.().active) shell.setView("polls");
    syncRendererVisibility();
    panel.innerHTML = '<div class="interaction-panel-heading"><h2>Encuestas disponibles</h2><p>Selecciona una encuesta para lanzarla.</p></div>' + (hasInteractions ? interactionListMarkup(false) : '<p>Este deck aún no tiene interacciones.</p>') + '<div class="interaction-panel-actions"><button class="primary" data-interaction-launch ' + (!selected ? 'disabled' : '') + '>' + interactionLaunchRocketMarkup + '<span>Lanzar encuesta</span></button></div>';
    panel.querySelectorAll("[data-interaction-select]").forEach((button) => button.addEventListener("click", () => { selectedInteractionId = button.dataset.interactionSelect || ""; renderInteractionPanel(); }));
    panel.querySelector("[data-interaction-launch]")?.addEventListener("click", () => socket.emit("interaction:launch", { interactionId: selected?.id }));
    return;
  }
  if (active.responseFormat === "text") {
    interactionShell.setView("polls");
    syncRendererVisibility();
    window.ImmersaOpenPoll.renderController(panel, active, interactionResults, socket);
    return;
  }
  const revealLabel = interactionResultsVisible ? 'Ocultar resultados' : 'Mostrar resultados';
  const closeControl = '<div class="interaction-close-slider" data-interaction-close-slider role="button" aria-label="Desliza para cerrar encuesta" tabindex="0" style="--close-progress:0;--close-x:0px"><span class="interaction-close-slider-track"></span><span class="interaction-close-slider-label">Desliza para cerrar encuesta</span><span class="interaction-close-slider-knob" aria-hidden="true">›</span></div>';
  shell.setView("polls");
  syncRendererVisibility();
  panel.innerHTML = '<div class="interaction-panel-heading"><span>Encuesta activa</span><h2>' + (active.title || 'Encuesta') + '</h2></div><p>' + (active.prompt || active.title || 'Interacción') + '</p>' + activeResultRows(active, interactionResults) + '<div class="interaction-panel-actions interaction-active-actions"><button data-interaction-reveal>' + revealLabel + '</button>' + closeControl + '</div>';
  panel.querySelector("[data-interaction-reveal]")?.addEventListener("click", () => { const eventName = interactionResultsVisible ? "interaction:hide_results" : "interaction:reveal_results"; socket.emit(eventName, { interactionId: activeInteraction?.id }); });
  attachInteractionCloseSlider(panel.querySelector("[data-interaction-close-slider]"), activeInteraction?.id);
}
prevSlide.addEventListener("click", () => { if (!presenterNavigationLocked()) socket.emit("slide_prev"); });
nextSlide.addEventListener("click", () => { if (!presenterNavigationLocked()) socket.emit("slide_next"); });
if (speakerMinimalToggle) {
  try { setSpeakerMinimal(sessionStorage.getItem("immersa:speaker-minimal") === "true"); } catch (_error) {}
  speakerMinimalToggle.addEventListener("click", () => {
    const enabled = !presenterShell.classList.contains("is-speaker-minimal");
    setSpeakerMinimal(enabled);
    try { sessionStorage.setItem("immersa:speaker-minimal", String(enabled)); } catch (_error) {}
  });
}
speakerToolsToggle.addEventListener("click", () => {
  const open = speakerToolsToggle.getAttribute("aria-expanded") === "false";
  if (open) closeThumbsPanel();
  setSpeakerToolsOpen(open);
});
speakerToolsToggle.parentElement.addEventListener("keydown", event => {
  if (event.key !== "Escape" || speakerToolsToggle.getAttribute("aria-expanded") !== "true") return;
  event.stopPropagation();
  setSpeakerToolsOpen(false);
  speakerToolsToggle.focus({ preventScroll: true });
});
playPause.addEventListener("click", () => socket.emit(currentState?.transmissionPaused ? "transmission_play" : "transmission_pause"));
audienceQr.addEventListener("click", () => publishAudienceQr(!audienceQrVisible(currentState)));
if (drawToggle) drawToggle.addEventListener("click", () => { drawingMode = !drawingMode; if(drawingMode) { hidePrompter(); slideViewportControls?.clear(); } updateDrawingMode(); });
if (audiovisualToggle) audiovisualToggle.addEventListener("click", toggleAudiovisualPanel);
if (timeToggle) timeToggle.addEventListener("click", toggleImmersaTimePanel);
if (speakerTimer) speakerTimer.addEventListener("click", toggleSpeakerTimer);
if (speakerTimerResume) speakerTimerResume.addEventListener("click", resumeSpeakerTimer);
if (speakerTimerFinish) speakerTimerFinish.addEventListener("click", finishPresentationFromSpeaker);
if (fullscreenToggle) fullscreenToggle.addEventListener("click", toggleFullscreen);
if (thumbsToggle) thumbsToggle.addEventListener("click", toggleThumbsPanel);
if (compactLandscapeQuery?.addEventListener) compactLandscapeQuery.addEventListener("change", syncThumbsPanelMode);
else if (compactLandscapeQuery?.addListener) compactLandscapeQuery.addListener(syncThumbsPanelMode);
document.addEventListener("fullscreenchange", updateFullscreenButton);
document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && interactionPanelOpen && !hasActiveInteractionShellLock()) closeInteractionPanelRequest(); });
socket.on("presentation_state", (state) => {
  if (!manifest) return;
  render(state);
  followActiveThumb(state);
});
socket.on("overlay_update", (overlays) => {
  currentState = { ...(currentState || {}), overlays: { ...(currentState?.overlays || {}), ...overlays } };
  updateAudienceQrButton({ overlays });
  renderPresenterQr(currentState);
  liveTextControl?.sync(overlays);
});
socket.on("audience_count", (count) => { audience.textContent = count; });
socket.on("audiovisual:state", applyAudiovisualState);
socket.on("audio-react:state", (next = {}) => {
  const available = next.available === true;
  audioReactState = { available, enabled: available && next.enabled === true, reaction: Math.max(0, Math.min(11, Number(next.reaction) || 0)) };
  if (!available && audiovisualTab === "react") audiovisualTab = "audio";
  renderAudiovisualPanel(true);
});
socket.on("time:state", applyImmersaTime);
socket.on("presentation:lifecycle:state", applyPresentationLifecycle);
socket.on("presentation:lifecycle:rejected", rejectPresentationLifecycle);
socket.on("plan:features", applyPresentationLifecycleFeature);
socket.on("plan:features", syncTemporaryMedia);
socket.on("commercial:media-until", ({ capability, expiresAt }) => {
  if (!temporaryMediaFeatures.includes(capability)) return;
  temporaryMediaUntil[capability] = Number(expiresAt) || 0;
  refreshTemporaryMedia();
});
syncTemporaryMedia(roleOpenContext);
socket.on("plan:feature_locked", (payload = {}) => {
  if (payload.feature === "metrics.basic" && presentationLifecyclePending) rejectPresentationLifecycle(payload);
});
socket.on("local-library:updated", (payload = {}) => { localAudiovisualResources = Array.isArray(payload.resources) ? payload.resources : []; warmAudiovisualDurations(localAudiovisualResources); renderAudiovisualPanel(); });
socket.on("interaction:state", (state) => { activeInteraction = state?.active || null; if (activeInteraction?.id) selectedInteractionId = String(activeInteraction.id); interactionResultsVisible = Boolean(state?.resultsVisible); if (!activeInteraction) interactionResults = null; renderInteractionPanel(); });
socket.on("interaction:active", (interaction) => { activeInteraction = interaction || null; if (activeInteraction?.id) selectedInteractionId = String(activeInteraction.id); interactionResults = null; interactionResultsVisible = false; renderInteractionPanel(); });
socket.on("interaction:text_response", (update) => {
  const next = window.ImmersaOpenPoll.withAnswer(activeInteraction, interactionResults, update);
  if (next === interactionResults) return;
  interactionResults = next;
  renderInteractionPanel();
});
socket.on("interaction:results_updated", (results) => { interactionResults = results || null; renderInteractionPanel(); });
socket.on("interaction:closed", () => { activeInteraction = null; interactionResults = null; interactionResultsVisible = false; clearSelectedInteraction(); renderInteractionPanel(); returnInteractionsHome(); });
syncThumbsPanelMode();
ensureInteractionToggle();
socket.on("deck:commercial_access_changed", () => window.location.reload());
socket.on("deck:slide_order_changed", () => window.location.reload());
overlaySocket.on("deck:slide_order_changed", () => window.location.reload());
function getPresentationJoinPayload() {
  return { session: sessionId, deck: deckId, role: "presenter", liveShopToken: roleOpenContext.access_token, slideRevision: baseManifest?.slideRevision };
}
loadDeck().then(() => {
  initDrawingOverlay();
  bindPrompterGesture();
  updateDrawingMode();
  let locale = requestedLocale;
  function joinPresentation() {
    socket.emit("join_presentation", { ...getPresentationJoinPayload(), locale });
    locale = undefined;
  }
  socket.on("connect", () => {
    if (locale || !window.ImmersaPresentationConnectionClient?.isActive()) joinPresentation();
  });
  if (socket.connected) joinPresentation();
});
