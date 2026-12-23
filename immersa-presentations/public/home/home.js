const PUBLIC_ORIGIN = "https://immersa.mx";
const roles = ["screen", "speaker", "audience", "stage"];
const labels = { speaker: "Speaker", audience: "Público", screen: "Pantalla", stage: "Asistente" };
let profilePublicTitle = String(window.IMMERSA_PROFILE_PUBLIC_TITLE || labels.speaker).trim() || labels.speaker;
let decks = [];
let activeDeck = null;
let detailParticipationRequest = 0;
let detailParticipationAccess = null;
let detailBusinessPlan = null;
let detailDeck = null;
let planUsage = null;

function bindBackdropDismissal(backdrop, onDismiss) {
  if (!backdrop) return;
  let startedOnBackdrop = false;
  let endedOnBackdrop = false;
  let pointerId = null;
  function reset() {
    startedOnBackdrop = false;
    endedOnBackdrop = false;
    pointerId = null;
  }
  // Capture the full gesture, including fields moved into Deck Home panels.
  document.addEventListener("pointerdown", (event) => {
    reset();
    if (event.button !== 0 || event.isPrimary === false) return;
    startedOnBackdrop = event.target === backdrop;
    pointerId = event.pointerId;
  }, true);
  document.addEventListener("pointerup", (event) => {
    if (event.pointerId !== pointerId) return;
    endedOnBackdrop = event.target === backdrop;
  }, true);
  document.addEventListener("pointercancel", reset, true);
  window.addEventListener("blur", reset);
  backdrop.addEventListener("click", (event) => {
    const dismiss = startedOnBackdrop && endedOnBackdrop && event.target === backdrop;
    reset();
    if (dismiss) onDismiss();
  });
}

const deckList = document.getElementById("deckList");
const deckNotice = document.getElementById("deckNotice");
const uploadForm = document.getElementById("uploadForm");
const uploadButton = document.getElementById("uploadButton"); // Puede no existir: el flujo abre el modal al seleccionar archivo.
const uploadStatus = document.getElementById("uploadStatus");
const fileDrop = document.getElementById("fileDrop");
const fileInput = document.getElementById("pptxFile");
const createDeckImages = document.getElementById("createDeckImages");
const createDeckFromImages = document.getElementById("createDeckFromImages");
let pendingImages = [];
const selectedFileName = document.getElementById("selectedFileName");
const accountPlanBadge = document.getElementById("accountPlanBadge");
const planBadge = document.getElementById("planBadge");
const billingOpenButton = document.getElementById("billingOpen");
const billingActionsAvailable = Boolean(billingOpenButton) && document.getElementById("billingModal")?.dataset.planPreview !== "true";
const planUpgradeLink = document.getElementById("planUpgradeLink");
const adminAccountsLink = document.getElementById("adminAccountsLink");
const planUsagePanel = document.getElementById("planUsage");
const planName = document.getElementById("planName");
const planUsageTitle = document.getElementById("planUsageTitle");
const planDeckUsage = document.getElementById("planDeckUsage");
const planStorageUsage = document.getElementById("planStorageUsage");
const planAudienceLimit = document.getElementById("planAudienceLimit");
const planDeckBar = document.getElementById("planDeckBar");
const planStorageBar = document.getElementById("planStorageBar");
const planPassStatus = document.getElementById("planPassStatus");
const planLimitMessage = document.getElementById("planLimitMessage");
const deckTabParticipation = document.getElementById("deckTabParticipation");
const deckTabSelfie = document.getElementById("deckTabSelfie");
const deckTabMetrics = document.getElementById("deckTabMetrics");
const nameModal = document.getElementById("nameModal");
const nameForm = document.getElementById("nameForm");
const presentationName = document.getElementById("presentationName");
const cancelName = document.getElementById("cancelName");
const deckDetailModal = document.getElementById("deckDetailModal");
const closeDeckDetail = document.getElementById("closeDeckDetail");
const detailThumb = document.getElementById("detailThumb");
const detailSlideStrip = document.getElementById("detailSlideStrip");
const detailOrganizeSlides = document.getElementById("detailOrganizeSlides");
const detailPreviousSlide = document.getElementById("detailPreviousSlide");
const detailNextSlide = document.getElementById("detailNextSlide");
const detailVideoAction = document.getElementById("detailVideoAction");
const detailTitle = document.getElementById("detailTitle");
const detailDate = document.getElementById("detailDate");
const detailSlides = document.getElementById("detailSlides");
const detailStatus = document.getElementById("detailStatus");
const detailActions = document.getElementById("detailActions");
const deckTransitionSettings = document.getElementById("deckTransitionSettings");
const deckTransitionOptions = document.getElementById("deckTransitionOptions");
const deckTransitionStatus = document.getElementById("deckTransitionStatus");
const detailRename = document.getElementById("detailRename");
const detailReplace = document.getElementById("detailReplace");
const detailLanguage = document.getElementById("detailLanguage");
const detailDemoAdmin = document.getElementById("detailDemoAdmin");
const detailDemoPlan = document.getElementById("detailDemoPlan");
const detailDemoPublish = document.getElementById("detailDemoPublish");
const replacementFile = document.getElementById("replacementFile");
const replacementReview = document.getElementById("replacementReview");
const replacementReviewed = document.getElementById("replacementReviewed");
const conversionOverlay = document.getElementById("conversionOverlay");
const conversionCard = conversionOverlay?.querySelector(".conversion-card");
const conversionTitle = document.getElementById("conversionTitle");
const conversionMessage = document.getElementById("conversionMessage");
const conversionPercent = document.getElementById("conversionPercent");
const conversionBarFill = document.getElementById("conversionBarFill");
let conversionProgressTimer = null;
let conversionProgressValue = 0;
let pendingFile = null;
let renameDeckTarget = null;
let detailSlidesRequestId = 0;
let detailSlideNavigation = null;

function roleLabel(role) {
  return role === "speaker" ? profilePublicTitle : (labels[role] || role);
}

function applyProfilePublicTitle(value) {
  profilePublicTitle = String(value || labels.speaker).trim() || labels.speaker;
  document.querySelectorAll(".detail-role-action.role-speaker").forEach((action) => {
    const label = action.querySelector(".detail-role-label");
    if (label) label.textContent = profilePublicTitle;
    else if (!action.disabled) action.textContent = profilePublicTitle;
    action.title = action.classList.contains("speaker-locale-actions") ? "Elegir idioma de " + profilePublicTitle : "Abrir como " + profilePublicTitle;
  });
}

window.addEventListener("immersa:profile-public-title", (event) => {
  applyProfilePublicTitle(event.detail?.publicTitle);
});

function normalizeSlug(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function sessionId() {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  let value = "";
  const cryptoObj = window.crypto || window.msCrypto;
  if (cryptoObj?.getRandomValues) {
    const bytes = new Uint8Array(8);
    cryptoObj.getRandomValues(bytes);
    bytes.forEach((byte) => value += alphabet[byte % alphabet.length]);
  } else {
    for (let i = 0; i < 8; i += 1) value += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return value;
}

function titleFromFile(file) {
  return String(file?.name || "")
    .replace(/\.(pptx|pdf)$/i, "")
    .replace(/[-_]+/g, " ")
    .trim();
}

function percentage(used, limit) {
  if (!Number.isFinite(Number(limit)) || Number(limit) <= 0) return 0;
  return Math.max(0, Math.min(100, (Number(used) / Number(limit)) * 100));
}

function storageLabel(bytes) {
  const megabytes = Math.max(0, Number(bytes) || 0) / (1024 * 1024);
  if (megabytes === 0) return "0 MB";
  if (megabytes < 0.1) return "< 0.1 MB";
  if (megabytes >= 1024) return (megabytes / 1024).toLocaleString("es-MX", { maximumFractionDigits: 2 }) + " GB";
  return (megabytes >= 10 ? Math.round(megabytes) : Math.round(megabytes * 10) / 10) + " MB";
}

function planLabel(plan) {
  return String(plan || "FREE").replace(/_/g, " ");
}

function capabilityEnabled(capability) {
  if (planUsage?.pendingDowngrade?.adjustmentRequired) return false;
  return planUsage?.capabilities?.[capability] === true || planUsage?.features?.[capability] === true;
}

async function loadDeckParticipationAccess(deck) {
  const result = await loadDeckPermissions(deck);
  return result.capabilities || result.features || {};
}

async function loadDeckPermissions(deck) {
  const url = deck.systemDemo ? "/api/account/plan"
    : "/api/decks/" + encodeURIComponent(deck.deckId) + "/participation-access";
  const response = await fetch(url, { cache: "no-store" });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "No se pudieron consultar los permisos del Deck.");
  return result;
}

async function refreshDetailParticipationAccess(deck) {
  const request = ++detailParticipationRequest;
  detailParticipationAccess = deck.systemDemo || deck.missing ? null : {};
  detailBusinessPlan = null;
  syncPlanTabs();
  if (deck.systemDemo || deck.missing) return;
  const permissions = await loadDeckPermissions(deck).catch(() => ({}));
  if (request !== detailParticipationRequest) return;
  detailParticipationAccess = permissions.capabilities || {};
  detailBusinessPlan = permissions.business || null;
  syncPlanTabs();
}

function deckCapabilityEnabled(capability) {
  return detailParticipationAccess === null
    ? capabilityEnabled(capability)
    : detailParticipationAccess[capability] === true;
}

function deckPingEnabled() {
  if (!detailDeck || detailDeck.missing) return false;
  if (detailDeck.systemDemo) {
    return detailDeck.demoRole === "master" && planUsage?.admin === true
      && !planUsage.pendingDowngrade?.adjustmentRequired;
  }
  return detailParticipationAccess?.["cards.ping"] === true;
}

function syncPlanTabs() {
  const participationEnabled = detailParticipationAccess === null
    ? capabilityEnabled("polls.configure")
    : ["polls.configure", "trivia.run", "assessments.run"].some((key) => detailParticipationAccess[key] === true);
  const metricsEnabled = deckCapabilityEnabled("metrics.basic");
  if (deckTabParticipation) {
    deckTabParticipation.dataset.planEnabled = String(participationEnabled);
    const demoMasterEnabled = detailDeck?.demoRole === "master" && !detailDeck.missing;
    const enabled = participationEnabled || demoMasterEnabled;
    deckTabParticipation.disabled = !enabled;
    deckTabParticipation.setAttribute("aria-disabled", String(!enabled));
    deckTabParticipation.title = demoMasterEnabled ? "Crear o editar interacciones del Deck Demo Maestro"
      : enabled ? "Crear o editar interacciones" : "Disponible en otros planes";
  }
  const pingEnabled = deckPingEnabled();
  deckTabSelfie.disabled = !pingEnabled;
  deckTabSelfie.setAttribute("aria-disabled", String(!pingEnabled));
  deckTabSelfie.title = pingEnabled ? "" : "Tarjetas no disponibles en esta presentación";
  if (deckTabMetrics) {
    deckTabMetrics.disabled = false;
    const sessionsTab = document.getElementById("deckTabSessions");
    if (sessionsTab) sessionsTab.disabled = !metricsEnabled;
    deckTabMetrics.setAttribute("aria-disabled", "false");
  }
}

function currentPlanBlockMessage() {
  if (!planUsage) return "";
  const pending = planUsage.pendingDowngrade;
  if (pending?.targetPlan) {
    const deckAction = pending.excess?.decks > 0
      ? "Elimina " + pending.excess.decks + " Deck" + (pending.excess.decks === 1 ? "" : "s")
      : "";
    const storageAction = pending.excess?.storageBytes > 0
      ? "libera al menos " + storageLabel(pending.excess.storageBytes)
      : "";
    const deadline = pending.deadlineAt
      ? new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short" }).format(new Date(pending.deadlineAt))
      : "";
    const action = [deckAction, storageAction].filter(Boolean).join(" y ");
    if (pending.adjustmentRequired) {
      return "Ajuste requerido. " + action
        + ". No puedes iniciar ni modificar presentaciones hasta completar el cambio a " + pending.targetPlan + ".";
    }
    return "Solicitaste cambiar a " + pending.targetPlan + ". " + action
      + " antes del " + deadline + " para evitar que se bloqueen las presentaciones y funciones de tu plan.";
  }
  const usedDecks = Math.max(0, Number(planUsage.usage?.decks) || 0);
  const deckLimit = Math.max(0, Number(planUsage.limits?.decks) || 0);
  const usedStorage = Math.max(0, Number(planUsage.usage?.storageBytes) || 0);
  const storageLimit = Math.max(0, Number(planUsage.limits?.storageBytes) || 0);
  const excessDecks = Math.max(0, usedDecks - deckLimit);
  const excessStorage = Math.max(0, usedStorage - storageLimit);
  const usageOwner = planUsage.commercialBusiness ? "tu cuenta" : "tu plan " + planUsage.plan;
  if (excessDecks > 0 || excessStorage > 0) {
    const current = (planUsage.commercialBusiness ? "Tu cuenta" : "Tu plan " + planUsage.plan) + " permite " + deckLimit + " Decks y " + storageLabel(storageLimit)
      + ". Actualmente tienes " + usedDecks + " Decks y usas " + storageLabel(usedStorage) + ". ";
    const actions = [];
    if (excessDecks > 0) actions.push("elimina " + excessDecks + " Deck" + (excessDecks === 1 ? "" : "s"));
    if (excessStorage > 0) actions.push("libera al menos " + storageLabel(excessStorage));
    return current + actions.join(" y ").replace(/^./, (letter) => letter.toUpperCase()) + " para ajustar tu cuenta.";
  }
  if (planUsage.remaining?.decks < 1) {
    return "Alcanzaste las " + planUsage.limits.decks + " presentaciones de " + usageOwner + ".";
  }
  if (planUsage.remaining?.storageBytes < 1) {
    return "Alcanzaste los " + storageLabel(planUsage.limits.storageBytes) + " de " + usageOwner + ". Elimina una presentación para liberar espacio.";
  }
  return "";
}

function uploadIssue(file) {
  const blocked = currentPlanBlockMessage();
  if (blocked) return blocked;
  return "";
}

function replacementIssue(file, deck) {
  if (!file || !deck || !planUsage) return "";
  if (deck.systemDemo) return "";
  return "";
}

function renderPlanUsage() {
  if (!planUsage) return;
  const business = planUsage.commercialBusiness;
  const plan = business ? String(business.plan).toUpperCase() : String(planUsage.plan || "FREE");
  if (accountPlanBadge) {
    const passActive = !business && Boolean(planUsage.eventPass?.endsAt && new Date(planUsage.eventPass.endsAt).getTime() > Date.now());
    accountPlanBadge.textContent = planLabel(plan) + (passActive ? " · 7 DÍAS" : "");
    accountPlanBadge.classList.toggle("is-free", plan === "FREE");
    accountPlanBadge.classList.toggle("is-speaker", plan === "SPEAKER");
    accountPlanBadge.classList.toggle("is-pro", plan === "SPEAKER_PRO");
  }
  if (planName) planName.textContent = planLabel(plan);
  if (planUsageTitle) planUsageTitle.textContent = business ? "Uso de tu cuenta" : "Uso de tu plan " + planLabel(plan);
  if (planUsagePanel) planUsagePanel.setAttribute("aria-label", "Uso del plan " + plan);
  if (planDeckUsage) planDeckUsage.textContent = planUsage.usage.decks + " de " + planUsage.limits.decks;
  if (planStorageUsage) planStorageUsage.textContent = storageLabel(planUsage.usage.storageBytes) + " de " + storageLabel(planUsage.limits.storageBytes);
  if (planAudienceLimit) {
    const audienceLimit = Math.max(0, Number(business?.connections ?? planUsage.limits.audience) || 0);
    planAudienceLimit.closest(".plan-usage-metric-limit").hidden = !business && audienceLimit === 500;
    planAudienceLimit.textContent = "Hasta " + audienceLimit + " participantes simultáneos";
  }
  if (planPassStatus) {
    const end = new Date(planUsage.eventPass?.endsAt || "").getTime();
    const remaining = Number.isFinite(end) ? Math.max(0, Math.ceil((end - Date.now()) / (24 * 60 * 60 * 1000))) : 0;
    planPassStatus.hidden = remaining < 1;
    planPassStatus.textContent = remaining === 1 ? "Acceso por 7 días · queda 1 día" : `Acceso por 7 días · quedan ${remaining} días`;
  }
  if (planDeckBar) planDeckBar.style.width = percentage(planUsage.usage.decks, planUsage.limits.decks) + "%";
  if (planStorageBar) planStorageBar.style.width = percentage(planUsage.usage.storageBytes, planUsage.limits.storageBytes) + "%";

  const blockedMessage = currentPlanBlockMessage();
  const atLimit = Boolean(
    Number(planUsage.usage?.decks) >= Number(planUsage.limits?.decks)
    || Number(planUsage.usage?.storageBytes) >= Number(planUsage.limits?.storageBytes)
  );
  accountPlanBadge?.classList.toggle("is-limit", atLimit);
  const billingAlert = billingActionsAvailable && planUsage.billingStatus === "past_due";
  planBadge?.classList.toggle("is-billing-alert", billingAlert);
  planBadge?.setAttribute("title", billingAlert ? "Pago pendiente: actualiza tu método de pago" : "Mi cuenta");
  accountPlanBadge?.setAttribute("aria-label", atLimit ? "Plan " + planLabel(plan) + ": límite alcanzado" : "Ver uso del plan " + planLabel(plan));
  if (planLimitMessage) {
    planLimitMessage.textContent = blockedMessage;
    planLimitMessage.hidden = !blockedMessage;
  }
  fileDrop.classList.toggle("is-disabled", Boolean(blockedMessage));
  fileDrop.setAttribute("aria-disabled", blockedMessage ? "true" : "false");
  fileDrop.tabIndex = blockedMessage ? -1 : 0;
  fileInput.disabled = Boolean(blockedMessage);
  if (createDeckFromImages) createDeckFromImages.disabled = Boolean(blockedMessage);
  syncPlanTabs();
  if (adminAccountsLink) adminAccountsLink.hidden = planUsage.admin !== true;
  if (detailDeck) renderDetailActions(detailDeck);
}

async function loadPlanUsage() {
  try {
    const response = await fetch("/api/account/plan", { cache: "no-store" });
    if (!response.ok) throw new Error("No se pudo cargar el plan");
    planUsage = await response.json();
    try {
      const billingResponse = await fetch("/api/billing/status", { cache: "no-store" });
      if (billingResponse.ok) {
        const billing = await billingResponse.json();
        planUsage.billingStatus = String(billing?.subscription?.status || "");
        const pass = (billing?.grants || []).find((grant) => grant.origin === "event_pass" && (grant.ends_at || grant.endsAt));
        planUsage.eventPass = pass ? { endsAt: pass.ends_at || pass.endsAt } : null;
      }
    } catch (_error) {
      planUsage.billingStatus = "";
    }
    renderPlanUsage();
  } catch (_error) {
    planUsage = null;
  }
}

function openNameModal(file, images = []) {
  const issue = uploadIssue(file);
  if (issue) return setUploadStatus(issue, "error");
  if (!nameModal || !presentationName) return;
  pendingFile = file || fileInput.files[0] || null;
  pendingImages = images;
  renameDeckTarget = null;
  document.getElementById("nameModalTitle").textContent = "Nombra tu presentación";
  nameModal.querySelector("p").textContent = "¿Cómo quieres identificar esta presentación en Immersa?";
  document.getElementById("confirmName").textContent = "Crear presentación";
  presentationName.value = titleFromFile(pendingFile);
  nameModal.hidden = false;
  nameModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  window.setTimeout(() => presentationName.focus(), 20);
}

function closeNameModal(clearFile = false) {
  if (!nameModal) return;
  nameModal.hidden = true;
  nameModal.setAttribute("aria-hidden", "true");
  renameDeckTarget = null;
  if (deckDetailModal && !deckDetailModal.hidden) {
    deckDetailModal.setAttribute("aria-hidden", "false");
  }
  if (!deckDetailModal || deckDetailModal.hidden) document.body.classList.remove("modal-open");
  if (clearFile) {
    pendingFile = null;
    pendingImages = [];
    uploadForm.reset();
    updateSelectedFileName(false);
  }
}

function openRenameModal(deck) {
  if (!nameModal || !presentationName || !deck) return;
  renameDeckTarget = deck;
  pendingFile = null;
  document.getElementById("nameModalTitle").textContent = "Renombra tu presentación";
  nameModal.querySelector("p").textContent = "El nuevo nombre se mostrará en todo Immersa.";
  document.getElementById("confirmName").textContent = "Guardar nombre";
  presentationName.value = niceTitle(deck.title || deck.deckId || "Presentación");
  nameModal.hidden = false;
  nameModal.setAttribute("aria-hidden", "false");
  if (deckDetailModal && !deckDetailModal.hidden) {
    deckDetailModal.setAttribute("aria-hidden", "true");
  }
  document.body.classList.add("modal-open");
  window.setTimeout(() => {
    presentationName.focus();
    presentationName.select();
  }, 20);
}

function deckSession(deck) {
  const value = deck?.sessionCode || deck?.session || deck?.linkName || deck?.publicCode || deck?.deckId || "";
  return normalizeSlug(value) || "";
}

function activeDeckMeta() {
  return decks.find((deck) => deck.deckId === activeDeck);
}

function isPendingDeck(deck) {
  return deck && (deck.status === "uploaded" || deck.conversionStatus === "pending");
}

function isFailedDeck(deck) {
  return deck && (deck.status === "conversion_failed" || deck.conversionStatus === "failed");
}

function isConvertedDeck(deck) {
  return deck && (deck.status === "converted" || deck.conversionStatus === "completed" || deck.status === "ready" || deck.conversionStatus === "ready");
}

function deckStatusLabel(deck) {
  if (deck?.missing && deck?.demoRole === "master") return "Por crear";
  if (deck?.isLive || deck?.status === "live") return "En vivo";
  if (isConvertedDeck(deck)) return "Lista";
  if (isFailedDeck(deck)) return "Falló";
  if (isPendingDeck(deck)) return deck.conversionStatus === "pending" ? "Convirtiendo" : "Pendiente";
  return "Borrador";
}

function deckBadgeClass(deck) {
  const label = deckStatusLabel(deck).toLowerCase();
  if (label.includes("vivo")) return " live";
  if (label.includes("borrador") || label.includes("pendiente") || label.includes("convirtiendo")) return " draft";
  if (label.includes("fall")) return " failed";
  return "";
}

function demoRoleLabel(deck) {
  if (deck?.demoRole === "master") return "MAESTRO";
  if (deck?.demoRole === "published") return "DEMO";
  return "";
}

function deckSlideCount(deck) {
  const value = deck?.slideCount ?? deck?.slidesCount ?? (Array.isArray(deck?.slides) ? deck.slides.length : deck?.slides);
  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric > 0 ? numeric : 0;
}

function deckSlideLabel(deck) {
  const count = deckSlideCount(deck);
  if (!count) return "Slides pendientes";
  return count + " slide" + (count === 1 ? "" : "s");
}

function parseDeckDate(deck) {
  const raw = deck?.convertedAt || deck?.conversionCompletedAt || deck?.conversionFinishedAt || deck?.completedAt || deck?.converted_at || deck?.updatedAt || deck?.updated_at || deck?.createdAt || deck?.created_at || "";
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDeckDate(date) {
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date).replace(",", " ·");
}

function deckConversionDate(deck) {
  const date = parseDeckDate(deck);
  return date ? formatDeckDate(date) : "Fecha no disponible";
}

function deckConversionMeta(deck) {
  if (isPendingDeck(deck)) return "Convirtiendo…";
  if (isFailedDeck(deck)) return "Conversión fallida";
  return deckConversionDate(deck);
}

function setConversionProgress(value) {
  conversionProgressValue = Math.max(0, Math.min(100, Math.round(value || 0)));
  if (conversionPercent) conversionPercent.textContent = conversionProgressValue + "%";
  if (conversionBarFill) conversionBarFill.style.width = conversionProgressValue + "%";
}

function setConversionOverlay(visible, options = {}) {
  if (!conversionOverlay) return;

  if (!visible) {
    window.clearInterval(conversionProgressTimer);
    conversionProgressTimer = null;
    conversionOverlay.hidden = true;
    conversionOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("conversion-open");
    conversionCard?.classList.remove("success", "error");
    return;
  }

  const state = options.state || "loading";
  conversionOverlay.hidden = false;
  conversionOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("conversion-open");
  conversionCard?.classList.toggle("success", state === "success");
  conversionCard?.classList.toggle("error", state === "error");

  if (conversionTitle) conversionTitle.textContent = options.title || "Convirtiendo tu presentación";
  if (conversionMessage) conversionMessage.textContent = options.message || "Preparando slides y archivos para Immersa.";
  setConversionProgress(options.percent ?? conversionProgressValue);
}

function startConversionProgress() {
  window.clearInterval(conversionProgressTimer);
  conversionProgressTimer = null;
  setConversionProgress(0);

  conversionProgressTimer = window.setInterval(() => {
    const next = conversionProgressValue < 72
      ? conversionProgressValue + 4
      : conversionProgressValue < 90
        ? conversionProgressValue + 2
        : conversionProgressValue < 96
          ? conversionProgressValue + 1
          : conversionProgressValue;
    setConversionProgress(Math.min(next, 96));
  }, 260);
}

function finishConversionOverlay(state, title, message, hold = 1600) {
  window.clearInterval(conversionProgressTimer);
  conversionProgressTimer = null;
  setConversionOverlay(true, { state, title, message, percent: 100 });
  window.setTimeout(() => setConversionOverlay(false), hold);
}

function accessRoute(role) {
  return role === "speaker" ? "speaker" : role;
}

function accessUrl(role, data) {
  if (role === "audience") {
    if (!data?.public_id) throw new Error("El backend no devolvió public_id.");
    return window.location.origin + "/" + data.public_id;
  }
  if (!data?.access_token) throw new Error("El backend no devolvió access_token.");
  return window.location.origin + "/" + accessRoute(role) + "/" + data.access_token;
}

async function createAccessLink(role, deck) {
  const sessionIdValue = String(deck?.session_id || "").trim();
  if (!sessionIdValue) throw new Error("Esta presentación aún no tiene session_id.");

  const res = await fetch("/api/access-links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionIdValue, role })
  });

  let data = null;
  try {
    data = await res.json();
  } catch (_error) {}

  if (!res.ok) throw new Error(data?.error || "No se pudo generar el link.");
  return accessUrl(role, data);
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch (_error) {
      // iOS and in-app browsers can expose Clipboard API but reject writeText.
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (_error) {}
  textarea.remove();
  if (copied) return true;

  window.prompt("Copia este link:", value);
  return false;
}

function localizedSpeakerUrl(url, locale) {
  const localized = new URL(url, window.location.origin);
  localized.searchParams.set("locale", locale === "en" ? "en" : "es");
  return localized.toString();
}

async function copyRoleLink(role, deck, button, locale = "es") {
  const label = roleLabel(role);
  const original = button.innerHTML;
  const flagOnly = button.classList.contains("speaker-locale-choice");
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  if (!flagOnly) button.textContent = role === "speaker" ? "Abriendo" : "Generando";

  try {
    const accessLink = await createAccessLink(role, deck);
    const url = role === "speaker" ? localizedSpeakerUrl(accessLink, locale) : accessLink;
    if (role === "speaker") {
      window.location.assign(url);
      if (!flagOnly) button.textContent = "Acceso abierto";
    } else {
      const copied = await copyText(url);
      button.textContent = copied ? "Link copiado" : "Link listo";
      button.classList.add("copied");
    }
  } catch (error) {
    if (!flagOnly) button.textContent = role === "speaker" ? "No se pudo abrir" : "No se pudo copiar";
    console.error("No se pudo preparar el acceso " + label + ":", error);
  } finally {
    window.setTimeout(() => {
      button.innerHTML = original;
      button.classList.remove("copied");
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }, 1600);
  }
}

async function deleteDeck(deck) {
  const title = niceTitle(deck.title || deck.deckId || "esta presentación");
  const confirmed = window.confirm('¿Eliminar "' + title + '"?\n\nEsta acción no se puede deshacer.');
  if (!confirmed || (detailDeck?.deckId === deck.deckId && !canLeaveDeck())) return;

  try {
    const res = await fetch("/api/decks/" + encodeURIComponent(deck.deckId), { method: "DELETE" });
    if (!res.ok) {
      let message = "No se pudo eliminar la presentación.";
      try {
        const data = await res.json();
        message = data.error || data.message || message;
      } catch (_error) {}
      throw new Error(message);
    }

    decks = decks.filter((item) => item.deckId !== deck.deckId);
    if (detailDeck?.deckId === deck.deckId) closeDeckModal({ discardDrafts: true });
    activeDeck = decks[0]?.deckId || null;
    renderAll();
    await loadPlanUsage();
    setUploadStatus("Presentación eliminada.", "success");
  } catch (error) {
    setUploadStatus("Error: " + error.message, "error");
  }
}

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

function firstSlideThumbnailCandidates(deck) {
  const direct = [
    deck.thumbnail,
    deck.thumbnailUrl,
    deck.cover,
    deck.coverUrl,
    deck.firstSlide,
    deck.firstSlideUrl,
    deck.slide1,
    deck.slide1Url,
    deck.thumbnailPath,
    deck.coverPath
  ];

  if (Array.isArray(deck.slideImages) && deck.slideImages[0]) direct.push(deck.slideImages[0]);
  if (Array.isArray(deck.slides) && deck.slides[0]) {
    if (typeof deck.slides[0] === "string") direct.push(deck.slides[0]);
    else direct.push(
      deck.slides[0].thumbnail,
      deck.slides[0].thumbnailUrl,
      deck.slides[0].image,
      deck.slides[0].imageUrl,
      deck.slides[0].url,
      deck.slides[0].path
    );
  }

  const id = deck.deckId ? encodeURIComponent(deck.deckId) : "";
  const derived = id ? [
    `/decks/${id}/slide-1.png`,
    `/decks/${id}/slide-1.jpg`,
    `/decks/${id}/slide1.png`,
    `/decks/${id}/slide1.jpg`,
    `/decks/${id}/slides/slide-1.png`,
    `/decks/${id}/slides/slide-1.jpg`,
    `/decks/${id}/slides/slide-001.png`,
    `/decks/${id}/slides/slide-001.jpg`,
    `/decks/${id}/slides/1.png`,
    `/decks/${id}/slides/1.jpg`,
    `/uploads/decks/${id}/slide-1.png`,
    `/uploads/decks/${id}/slides/slide-1.png`,
    `/api/decks/${id}/thumbnail`,
    `/api/decks/${id}/slide/1/thumbnail`
  ] : [];

  return unique([
    ...direct.map((value) => deckAssetUrl(deck.deckId, value)),
    ...derived
  ]);
}

function deckAssetUrl(deckId, value) {
  if (!value || typeof value !== "string") return "";
  if (/^(https?:)?\/\//.test(value) || value.startsWith("data:") || value.startsWith("blob:")) return value;
  if (value.startsWith("/")) return value;
  const [rawPath, ...queryParts] = value.split("?");
  const safePath = rawPath
    .replace(/^\.\//, "")
    .split("/")
    .filter(Boolean)
    .map((part) => encodeURIComponent(part))
    .join("/");
  const query = queryParts.length ? "?" + queryParts.join("?") : "";
  return safePath ? "/decks/" + encodeURIComponent(deckId) + "/" + safePath + query : "";
}

function slideImageCandidates(deck, slide, preferThumbnail = false) {
  const thumbnail = [slide?.thumb, slide?.thumbnail, slide?.thumbnailUrl];
  const full = [slide?.poster, slide?.image, slide?.imageUrl, slide?.src, slide?.url, slide?.path];
  return unique((preferThumbnail ? [...thumbnail, ...full] : [...full, ...thumbnail]).map((value) => deckAssetUrl(deck.deckId, value)));
}

function niceTitle(title = "Presentación") {
  return String(title).replace(/[-_]+/g, " ").trim() || "Presentación";
}

function attachImageWithFallback(img, thumb, candidates, index = 0) {
  const candidate = candidates[index];
  if (!candidate) {
    img.remove();
    thumb.classList.remove("is-loading");
    thumb.classList.add("has-fallback");
    return;
  }

  img.onload = () => {
    thumb.classList.remove("is-loading", "has-fallback");
    thumb.classList.add("has-image");
  };
  img.onerror = () => {
    attachImageWithFallback(img, thumb, candidates, index + 1);
  };
  img.src = candidate;
}

function renderThumb(deck, className = "deck-thumb") {
  const thumb = document.createElement("div");
  const candidates = firstSlideThumbnailCandidates(deck);
  thumb.className = className + (candidates.length ? " is-loading" : " has-fallback");

  if (candidates.length) {
    const img = document.createElement("img");
    img.alt = "Slide 1 de " + niceTitle(deck.title || deck.deckId);
    img.loading = "lazy";
    thumb.appendChild(img);
    attachImageWithFallback(img, thumb, candidates);
  }

  const fallback = document.createElement("span");
  fallback.className = "thumb-fallback";
  fallback.textContent = "Slide 1 no disponible";

  thumb.append(fallback);
  return thumb;
}

function renderDetailSlide(deck, slide, index) {
  const thumb = document.createElement("div");
  const candidates = slideImageCandidates(deck, slide);
  thumb.className = "deck-detail-thumb" + (candidates.length ? " is-loading" : " has-fallback");

  if (candidates.length) {
    const img = document.createElement("img");
    img.alt = "Slide " + (index + 1) + " de " + niceTitle(deck.title || deck.deckId);
    thumb.appendChild(img);
    attachImageWithFallback(img, thumb, candidates);
  }

  const fallback = document.createElement("span");
  fallback.className = "thumb-fallback";
  fallback.textContent = "Slide " + (index + 1) + " no disponible";
  thumb.appendChild(fallback);
  return thumb;
}

function detailSlideId(slide, index) {
  return String(slide?.id || "slide-" + String(index + 1).padStart(3, "0"));
}

function videoMarker() {
  const marker = document.createElement("span");
  marker.className = "deck-detail-slide-video-mark";
  marker.setAttribute("aria-hidden", "true");
  marker.innerHTML = '<svg viewBox="0 0 24 24"><path d="m7 5 12 7-12 7Z"/></svg>';
  return marker;
}

function syncDetailVideoControls() {
  const navigation = detailSlideNavigation;
  if (!navigation || navigation.index < 0) return;
  const slideId = detailSlideId(navigation.slides[navigation.index], navigation.index);
  if (detailVideoAction) {
    detailVideoAction.hidden = false;
    const label = detailVideoAction.querySelector("span");
    if (label) label.textContent = "Apuntador";
    detailVideoAction.setAttribute("aria-label", "Configurar Apuntador del slide " + (navigation.index + 1));
  }
  navigation.buttons.forEach((button, index) => {
    const marked = navigation.videoSlideIds.has(detailSlideId(navigation.slides[index], index));
    button.classList.toggle("has-video", marked);
    button.querySelector(".deck-detail-slide-video-mark")?.remove();
    if (marked) button.appendChild(videoMarker());
    button.setAttribute("aria-label", "Ver slide " + (index + 1) + (marked ? " · contiene video" : ""));
  });
}

function planLevelLabel(value) {
  const level = String(value || "");
  return level === "SPEAKER_PRO" ? "SPEAKER PRO" : level;
}

function slidePlanMarker(slide) {
  const marker = document.createElement("span");
  const label = planLevelLabel(slide?.planLevel);
  marker.className = "deck-detail-slide-plan" + (label ? "" : " is-unassigned");
  marker.textContent = label || "SIN ASIGNAR";
  return marker;
}

function syncDemoAdminControls() {
  const navigation = detailSlideNavigation;
  const isMaster = detailDeck?.demoRole === "master" && !detailDeck?.missing;
  if (detailDemoAdmin) detailDemoAdmin.hidden = !isMaster;
  if (!isMaster || !navigation || navigation.index < 0) return;
  const slide = navigation.slides[navigation.index];
  if (detailDemoPlan) detailDemoPlan.value = String(slide?.planLevel || "");
}

function detailPrompterSlide(navigation) {
  const { deck, index, slides } = navigation;
  return { deck, slideId: detailSlideId(slides[index], index), slideIndex: index };
}

function selectDetailSlide(index, options = {}) {
  const navigation = detailSlideNavigation;
  if (!navigation?.slides.length || detailDeck?.deckId !== navigation.deck.deckId) return;
  const nextIndex = Math.max(0, Math.min(navigation.slides.length - 1, Number(index) || 0));
  navigation.index = nextIndex;
  detailThumb.replaceChildren(renderDetailSlide(navigation.deck, navigation.slides[nextIndex], nextIndex));
  navigation.buttons.forEach((button, itemIndex) => {
    const selected = itemIndex === nextIndex;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  if (detailPreviousSlide) {
    detailPreviousSlide.hidden = navigation.slides.length < 2;
    detailPreviousSlide.disabled = nextIndex === 0;
  }
  if (detailNextSlide) {
    detailNextSlide.hidden = navigation.slides.length < 2;
    detailNextSlide.disabled = nextIndex === navigation.slides.length - 1;
  }
  syncDetailVideoControls();
  syncDemoAdminControls();
  document.dispatchEvent(new CustomEvent("immersa:deck-prompter-slide-change", {
    detail: detailPrompterSlide(navigation)
  }));
  if (options.scroll !== false) {
    const button = navigation.buttons[nextIndex];
    const offset = button.getBoundingClientRect().left - detailSlideStrip.getBoundingClientRect().left;
    detailSlideStrip.scrollTo({ left: detailSlideStrip.scrollLeft + offset - (detailSlideStrip.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
  }
}

async function loadDetailSlideNavigation(deck) {
  if (!detailSlideStrip || !detailThumb) return;
  const requestId = ++detailSlidesRequestId;
  detailSlideStrip.hidden = true;
  detailSlideStrip.replaceChildren();
  detailSlideNavigation = null;
  if (detailPreviousSlide) detailPreviousSlide.hidden = true;
  if (detailNextSlide) detailNextSlide.hidden = true;
  if (detailVideoAction) detailVideoAction.hidden = true;

  try {
    const [response, interactionsResponse] = await Promise.all([
      fetch("/decks/" + encodeURIComponent(deck.deckId) + "/manifest.json", { cache: "no-store" }),
      fetch("/api/decks/" + encodeURIComponent(deck.deckId) + "/interactions", { cache: "no-store" }).catch(() => null)
    ]);
    if (!response.ok) throw new Error("No se pudieron cargar las miniaturas");
    const manifest = await response.json();
    const interactions = interactionsResponse?.ok ? await interactionsResponse.json().catch(() => ({})) : {};
    const slides = Array.isArray(manifest?.slides) ? manifest.slides : [];
    if (requestId !== detailSlidesRequestId || detailDeck?.deckId !== deck.deckId || !slides.length) return;

    const buttons = slides.map((slide, index) => {
      const button = document.createElement("button");
      const candidates = slideImageCandidates(deck, slide, true);
      button.type = "button";
      button.className = "deck-detail-slide-thumb" + (candidates.length ? " is-loading" : " has-fallback");
      button.setAttribute("aria-label", "Ver slide " + (index + 1));
      button.setAttribute("aria-pressed", "false");

      if (candidates.length) {
        const image = document.createElement("img");
        image.alt = "";
        image.loading = "lazy";
        image.draggable = false;
        button.appendChild(image);
        attachImageWithFallback(image, button, candidates);
      }

      const fallback = document.createElement("span");
      fallback.className = "deck-detail-slide-fallback";
      fallback.textContent = String(index + 1);
      button.appendChild(fallback);

      const number = document.createElement("span");
      number.className = "deck-detail-slide-number";
      number.textContent = String(index + 1);
      button.appendChild(number);

      if (deck.demoRole === "master") button.appendChild(slidePlanMarker(slide));

      button.addEventListener("click", () => selectDetailSlide(index, { scroll: false }));
      return button;
    });

    detailSlideNavigation = {
      deck,
      slides,
      buttons,
      index: 0,
      videoSlideIds: new Set((Array.isArray(interactions?.videos) ? interactions.videos : []).map((video) => String(video?.slide_id || "")).filter(Boolean))
    };
    detailSlideStrip.append(...buttons);
    detailSlideStrip.hidden = false;
    selectDetailSlide(0, { scroll: false });
  } catch (_error) {
    if (requestId === detailSlidesRequestId) detailSlideStrip.hidden = true;
  }
}

function renderEmptyDecks() {
  const empty = document.createElement("article");
  empty.className = "deck-empty-state";

  const icon = document.createElement("div");
  icon.className = "empty-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "↥";

  const title = document.createElement("strong");
  title.textContent = "Aún no hay presentaciones";

  const hint = document.createElement("p");
  hint.textContent = "Sube un PPTX o PDF para crear tu primera experiencia Immersa.";

  empty.append(icon, title, hint);
  deckList.appendChild(empty);
}

function renderDecks() {
  deckList.innerHTML = "";

  if (!decks.length) {
    activeDeck = null;
    deckNotice.hidden = true;
    renderEmptyDecks();
    return;
  }

  decks.forEach((deck) => {
    const row = document.createElement("article");
    row.className = "deck-option deck-row" + (isPendingDeck(deck) ? " pending" : "") + (isFailedDeck(deck) ? " failed" : "") + (isConvertedDeck(deck) ? " converted" : "");
    row.tabIndex = 0;
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", "Ver detalles de " + niceTitle(deck.title || deck.deckId || "Presentación"));

    const thumb = renderThumb(deck);

    const info = document.createElement("div");
    info.className = "deck-info";

    const titleLine = document.createElement("div");
    titleLine.className = "deck-title-line";

    const title = document.createElement("strong");
    title.textContent = niceTitle(deck.title || deck.deckId || "Presentación");

    titleLine.append(title);

    if (deck.systemDemo) {
      const demoBadge = document.createElement("em");
      demoBadge.className = "deck-badge converted";
      demoBadge.textContent = demoRoleLabel(deck);
      titleLine.appendChild(demoBadge);
    }

    if (!isConvertedDeck(deck) || deck?.isLive || deck?.status === "live") {
      const badge = document.createElement("em");
      badge.className = "deck-badge" + deckBadgeClass(deck);
      badge.textContent = deckStatusLabel(deck);
      titleLine.appendChild(badge);
    }

    const metaLine = document.createElement("div");
    metaLine.className = "deck-meta-line";

    const convertedAt = document.createElement("span");
    convertedAt.textContent = deckConversionMeta(deck);

    const slides = document.createElement("span");
    slides.textContent = deckSlideLabel(deck);

    metaLine.append(convertedAt, slides);

    info.append(titleLine, metaLine);

    if (isFailedDeck(deck) && deck.conversionMessage) {
      const error = document.createElement("span");
      error.className = "deck-error";
      error.textContent = deck.conversionMessage;
      info.appendChild(error);
    }

    row.append(thumb, info);
    if (!deck.systemDemo) {
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "deck-delete";
      deleteButton.setAttribute("aria-label", "Eliminar presentación");
      deleteButton.title = "Eliminar presentación";
      deleteButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M5 6l1 14h12l1-14M10 10v6M14 10v6"/></svg>';
      deleteButton.addEventListener("click", (event) => {
        event.stopPropagation();
        deleteDeck(deck);
      });
      row.appendChild(deleteButton);
    }
    row.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      openDeckModal(deck);
    });
    row.addEventListener("keydown", (event) => {
      if (event.target !== row || (event.key !== "Enter" && event.key !== " ")) return;
      event.preventDefault();
      openDeckModal(deck);
    });
    deckList.appendChild(row);
  });

  const deck = activeDeckMeta();
  deckNotice.hidden = !(isPendingDeck(deck) || isFailedDeck(deck));
  if (isFailedDeck(deck)) deckNotice.textContent = deck.conversionMessage || "La conversión falló. Verás una pantalla provisional.";
  else deckNotice.textContent = "Esta presentación aún no ha sido convertida. Verás una pantalla provisional.";
}

function renderDetailActions(deck) {
  if (!detailActions) return;
  detailActions.innerHTML = "";
  if (deck?.missing || planUsage?.pendingDowngrade?.adjustmentRequired) return;

  roles
    .filter((role) => role !== "stage" || deckCapabilityEnabled("access.backstage") || deck?.systemDemo)
    .forEach((role) => {
    const label = roleLabel(role);
    if (role === "speaker" && deck?.locales?.en?.active === true) {
      const group = document.createElement("div");
      group.className = "detail-role-action role-speaker speaker-locale-actions";
      group.title = "Elegir idioma de " + label;
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", label + ": elegir idioma");
      const text = document.createElement("span");
      text.className = "detail-role-label";
      text.textContent = label;
      group.appendChild(text);
      const choices = document.createElement("span");
      choices.className = "speaker-locale-choices";
      [{ locale: "es", flag: "mex", label: "Español" }, { locale: "en", flag: "usa", label: "inglés" }].forEach((choice) => {
        const localeButton = document.createElement("button");
        localeButton.type = "button";
        localeButton.className = "speaker-locale-choice";
        localeButton.title = "Abrir " + label + " en " + choice.label;
        localeButton.setAttribute("aria-label", localeButton.title);
        localeButton.innerHTML = '<img src="/shared/flags/' + choice.flag + '.png" alt="" aria-hidden="true">';
        localeButton.addEventListener("click", (event) => {
          event.stopPropagation();
          copyRoleLink(role, deck, event.currentTarget, choice.locale);
        });
        choices.appendChild(localeButton);
      });
      group.appendChild(choices);
      detailActions.appendChild(group);
      return;
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className = "detail-role-action role-" + role;
    const text = document.createElement("span");
    text.className = "detail-role-label";
    text.textContent = label;
    button.appendChild(text);
    button.title = role === "speaker" ? "Abrir como " + label : "Copiar link de " + label;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      copyRoleLink(role, deck, event.currentTarget, "es");
    });
    detailActions.appendChild(button);
    });
}

document.addEventListener("immersa:deck-locale-updated", (event) => {
  const deckId = String(event.detail?.deckId || "");
  if (!deckId) return;
  const variant = event.detail?.variant || null;
  const index = decks.findIndex((deck) => String(deck.deckId) === deckId);
  if (index >= 0) decks[index] = { ...decks[index], locales: { ...(decks[index].locales || {}), en: variant } };
  if (detailDeck && String(detailDeck.deckId) === deckId) {
    detailDeck = { ...detailDeck, locales: { ...(detailDeck.locales || {}), en: variant } };
    renderDetailActions(detailDeck);
  }
});

function syncDeckTransitionEditor(deck) {
  if (!deckTransitionSettings || !deckTransitionOptions) return;
  const editable = Boolean(deck && !deck.systemDemo && !deck.missing && !planUsage?.pendingDowngrade?.adjustmentRequired);
  deckTransitionSettings.hidden = !editable;
  const selected = String(deck?.slideTransition || "flash");
  deckTransitionOptions.value = selected;
  deckTransitionOptions.disabled = !editable;
  if (deckTransitionStatus) {
    deckTransitionStatus.textContent = "";
    deckTransitionStatus.classList.remove("is-error");
  }
}

async function saveDeckTransition(transition) {
  const deck = detailDeck;
  if (!deck || deck.systemDemo || deck.missing || !deckTransitionOptions) return;
  const buttons = [deckTransitionOptions];
  buttons.forEach((button) => { button.disabled = true; });
  if (deckTransitionStatus) {
    deckTransitionStatus.textContent = "Guardando…";
    deckTransitionStatus.classList.remove("is-error");
  }
  try {
    const response = await fetch("/api/decks/" + encodeURIComponent(deck.deckId) + "/transition", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slideTransition: transition })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo guardar la transición");
    Object.assign(deck, data);
    const listed = decks.find((item) => item.deckId === deck.deckId);
    if (listed) Object.assign(listed, data);
    syncDeckTransitionEditor(deck);
    if (deckTransitionStatus) deckTransitionStatus.textContent = "Transición guardada.";
  } catch (error) {
    syncDeckTransitionEditor(deck);
    if (deckTransitionStatus) {
      deckTransitionStatus.textContent = error.message || "No se pudo guardar la transición.";
      deckTransitionStatus.classList.add("is-error");
    }
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
  }
}

function openDeckModal(deck) {
  if (!deckDetailModal || !deck) return;
  if (detailDeck && detailDeck.deckId !== deck.deckId && !canLeaveDeck()) return;
  detailDeck = deck;
  const permissions = refreshDetailParticipationAccess(deck);
  const permissionsRequest = detailParticipationRequest;
  if (replacementReview) replacementReview.hidden = !deck.associationsReviewRequired;
  activeDeck = deck.deckId;

  if (detailThumb) {
    detailThumb.innerHTML = "";
    detailThumb.appendChild(renderThumb(deck, "deck-detail-thumb"));
  }
  if (detailTitle) detailTitle.textContent = niceTitle(deck.title || deck.deckId || "Presentación");
  if (detailDate) detailDate.textContent = deckConversionMeta(deck);
  if (detailSlides) detailSlides.textContent = deckSlideLabel(deck);
  const businessLabel = document.getElementById("detailBusinessPlan");
  if (businessLabel) businessLabel.hidden = true;
  if (detailStatus) {
    detailStatus.textContent = deckStatusLabel(deck);
    detailStatus.className = "deck-detail-status" + deckBadgeClass(deck);
  }
  renderDetailActions(deck);
  syncDeckTransitionEditor(deck);
  const isMaster = deck.demoRole === "master";
  const isPublishedDemo = deck.demoRole === "published";
  const adjustmentRequired = Boolean(planUsage?.pendingDowngrade?.adjustmentRequired);
  if (detailRename) detailRename.hidden = Boolean(deck.systemDemo) || adjustmentRequired;
  if (detailReplace) {
    detailReplace.hidden = isPublishedDemo || adjustmentRequired;
    const label = detailReplace.querySelector("span");
    if (label) label.textContent = deck.missing ? "Subir" : "Reemplazar";
  }
  if (detailLanguage) {
    detailLanguage.hidden = Boolean(deck.systemDemo) || adjustmentRequired;
    detailLanguage.disabled = true;
  }
  if (detailOrganizeSlides) {
    detailOrganizeSlides.hidden = Boolean(deck.systemDemo || deck.demoRole || deck.immutable || deck.missing
      || adjustmentRequired || !isConvertedDeck(deck));
  }
  if (detailDemoAdmin) detailDemoAdmin.hidden = !isMaster || Boolean(deck.missing);
  loadDetailSlideNavigation(deck);

  deckDetailModal.hidden = false;
  deckDetailModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  void permissions.then(() => {
    if (permissionsRequest !== detailParticipationRequest) return;
    if (businessLabel && detailBusinessPlan) {
      businessLabel.textContent = detailBusinessPlan.plan + " · " + detailBusinessPlan.connections + " conexiones por licencia";
      businessLabel.hidden = false;
    }
    if (detailLanguage) {
      const languageEnabled = deckCapabilityEnabled("multilanguage.manage") && !deck.missing && !deck.immutable && !deck.systemDemo && !adjustmentRequired;
      detailLanguage.disabled = !languageEnabled;
      detailLanguage.title = languageEnabled ? "Gestionar versión en inglés" : "Disponible en otros planes";
    }
    renderDetailActions(detailDeck);
    document.dispatchEvent(new CustomEvent("immersa:deck-detail-open", {
      detail: {
        deck: detailDeck,
        capabilities: detailParticipationAccess || planUsage?.capabilities || planUsage?.features || {},
        pingEnabled: deckPingEnabled()
      }
    }));
  });
  window.setTimeout(() => closeDeckDetail?.focus(), 20);
}

function canLeaveDeck() {
  return document.dispatchEvent(new CustomEvent("immersa:deck-detail-before-close", { cancelable: true }));
}

function closeDeckModal({ discardDrafts = false } = {}) {
  if (!deckDetailModal || deckDetailModal.hidden) return true;
  if (!discardDrafts && !canLeaveDeck()) return false;
  detailSlidesRequestId += 1;
  if (detailSlideStrip) {
    detailSlideStrip.hidden = true;
    detailSlideStrip.replaceChildren();
  }
  detailSlideNavigation = null;
  if (detailPreviousSlide) detailPreviousSlide.hidden = true;
  if (detailNextSlide) detailNextSlide.hidden = true;
  if (detailVideoAction) detailVideoAction.hidden = true;
  deckDetailModal.hidden = true;
  deckDetailModal.setAttribute("aria-hidden", "true");
  document.dispatchEvent(new CustomEvent("immersa:deck-detail-close"));
  detailDeck = null;
  detailParticipationRequest += 1;
  detailParticipationAccess = null;
  if (!nameModal || nameModal.hidden) document.body.classList.remove("modal-open");
  return true;
}

async function replaceDeckFile(file) {
  const deck = detailDeck;
  if (!deck || !file) return;
  const lowerName = String(file.name || "").toLowerCase();
  if (!lowerName.endsWith(".pptx") && !lowerName.endsWith(".pdf")) {
    return setUploadStatus("Error: solo se aceptan archivos PPTX o PDF.", "error");
  }
  const issue = replacementIssue(file, deck);
  if (issue) return setUploadStatus(issue, "error");
  const accepted = window.confirm(deck.missing
    ? "Crearemos el Deck Demo Maestro con este archivo. Después asignarás el nivel de cada slide antes de publicarlo."
    : "Sustituiremos las slides de “" + (deck.title || "esta presentación") + "”.\n\n" +
      "Se conservarán Interacciones, Videos, enlaces y configuración. Las etiquetas de nivel deberán revisarse antes de volver a publicar."
  );
  if (!accepted || !closeDeckModal()) {
    replacementFile.value = "";
    return;
  }

  const formData = new FormData();
  formData.append("pptx", file);
  startConversionProgress();
  setConversionOverlay(true, {
    state: "loading",
    title: "Sustituyendo tu presentación",
    message: "La versión actual seguirá intacta hasta terminar la conversión.",
    percent: 0
  });
  setUploadStatus("", "");
  try {
    const endpoint = deck.demoRole === "master" && deck.missing
      ? "/api/admin/demo/master"
      : "/api/decks/" + encodeURIComponent(deck.deckId) + "/replace";
    const response = await fetch(endpoint, { method: "POST", body: formData });
    const data = await response.json();
    if (data.plan) {
      planUsage = data.plan;
      renderPlanUsage();
    }
    if (!response.ok) throw new Error(data.error || "No se pudo sustituir la presentación");
    const deckIndex = decks.findIndex((item) => item.deckId === deck.deckId);
    if (deckIndex >= 0) decks[deckIndex] = { ...decks[deckIndex], ...data };
    renderDecks();
    await Promise.all([loadDecks(deck.deckId), loadPlanUsage()]);
    finishConversionOverlay(
      "success",
      "Presentación actualizada",
      deck.demoRole === "master"
        ? "Ahora asigna FREE, SPEAKER o SPEAKER PRO a cada slide antes de publicar."
        : data.associationsReviewRequired
        ? "Tus configuraciones se conservaron. Revisa sus asociaciones porque cambió la estructura."
        : "Tus configuraciones y asociaciones se conservaron."
    );
  } catch (error) {
    finishConversionOverlay("error", "No se pudo sustituir", (error.message || "Inténtalo nuevamente.") + " Tu versión anterior permanece intacta.", 3200);
  } finally {
    replacementFile.value = "";
  }
}

function renderAll() {
  renderDecks();
  renderPlanUsage();
}

async function loadDecks(selectedDeckId = activeDeck) {
  try {
    const res = await fetch("/api/decks", { cache: "no-store" });
    if (!res.ok) throw new Error("No se pudo cargar la lista de presentaciones");
    const data = await res.json();
    decks = Array.isArray(data) ? data : [];
    activeDeck = decks.length && decks.some((deck) => deck.deckId === selectedDeckId) ? selectedDeckId : decks[0]?.deckId || null;
  } catch (_error) {
    decks = [];
    activeDeck = null;
  }
  renderAll();
}

function setUploadStatus(message, type = "") {
  uploadStatus.textContent = message;
  uploadStatus.className = "upload-status" + (type ? " " + type : "");
}

function updateSelectedFileName(askName = false) {
  const file = fileInput.files[0];
  const issue = uploadIssue(file);
  if (file && issue) {
    fileInput.value = "";
    selectedFileName.textContent = "Ningún archivo seleccionado";
    setUploadStatus(issue, "error");
    return;
  }
  selectedFileName.textContent = file ? file.name : "Ningún archivo seleccionado";
  if (askName && file) openNameModal(file);
}

fileInput.addEventListener("change", () => updateSelectedFileName(true));

["dragenter", "dragover"].forEach((eventName) => {
  fileDrop.addEventListener(eventName, (event) => {
    event.preventDefault();
    fileDrop.classList.add("dragging");
  });
});

["dragleave", "drop"].forEach((eventName) => {
  fileDrop.addEventListener(eventName, (event) => {
    event.preventDefault();
    fileDrop.classList.remove("dragging");
  });
});

fileDrop.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  if (!file) return;
  const issue = uploadIssue(file);
  if (issue) return setUploadStatus(issue, "error");
  const transfer = new DataTransfer();
  transfer.items.add(file);
  fileInput.files = transfer.files;
  updateSelectedFileName(true);
});

fileDrop.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    fileInput.click();
  }
});

createDeckFromImages?.addEventListener("click", () => createDeckImages.click());
createDeckImages?.addEventListener("change", () => {
  const files = [...createDeckImages.files];
  createDeckImages.value = "";
  if (!files.length) return;
  if (files.length > 40 || files.some(file => !/\.(?:jpe?g|png|webp)$/i.test(file.name) || !file.size || file.size > 10 * 1024 * 1024)) {
    return setUploadStatus("Selecciona hasta 40 imágenes JPG, PNG o WebP de máximo 10 MB cada una.", "error");
  }
  openNameModal(files[0], files);
});

uploadForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const file = fileInput.files[0];
  if (!file) return setUploadStatus("Arrastra o selecciona un archivo para crear la presentación.", "error");
  openNameModal(file);
});

if (cancelName) {
  cancelName.addEventListener("click", () => closeNameModal(true));
}

if (nameModal) {
  bindBackdropDismissal(nameModal, () => closeNameModal(false));
}

if (closeDeckDetail) {
  closeDeckDetail.addEventListener("click", closeDeckModal);
}

if (deckDetailModal) {
  bindBackdropDismissal(deckDetailModal, closeDeckModal);
}

deckTransitionOptions?.addEventListener("change", () => {
  if (!deckTransitionOptions.disabled) saveDeckTransition(deckTransitionOptions.value);
});

detailPreviousSlide?.addEventListener("click", () => selectDetailSlide((detailSlideNavigation?.index || 0) - 1));
detailNextSlide?.addEventListener("click", () => selectDetailSlide((detailSlideNavigation?.index || 0) + 1));
detailVideoAction?.addEventListener("click", () => {
  const navigation = detailSlideNavigation;
  if (!navigation || navigation.index < 0) return;
  document.dispatchEvent(new CustomEvent("immersa:deck-prompter-slide-request", {
    detail: detailPrompterSlide(navigation)
  }));
});
detailSlideStrip?.addEventListener("wheel", (event) => {
  if (detailSlideStrip.scrollWidth <= detailSlideStrip.clientWidth) return;
  event.preventDefault();
  detailSlideStrip.scrollLeft += Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
}, { passive: false });

detailDemoPlan?.addEventListener("change", async () => {
  const navigation = detailSlideNavigation;
  const slide = navigation?.slides?.[navigation.index];
  if (!slide || !detailDemoPlan.value || detailDeck?.demoRole !== "master") return;
  detailDemoPlan.disabled = true;
  try {
    const response = await fetch("/api/admin/demo/slides/" + encodeURIComponent(slide.id) + "/plan", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planLevel: detailDemoPlan.value })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo guardar el nivel");
    slide.planLevel = data.planLevel;
    const button = navigation.buttons[navigation.index];
    button?.querySelector(".deck-detail-slide-plan")?.remove();
    button?.appendChild(slidePlanMarker(slide));
    setUploadStatus("Nivel de slide actualizado.", "success");
  } catch (error) {
    setUploadStatus(error.message, "error");
    detailDemoPlan.value = String(slide.planLevel || "");
  } finally {
    detailDemoPlan.disabled = false;
  }
});

detailDemoPublish?.addEventListener("click", async () => {
  if (detailDeck?.demoRole !== "master") return;
  detailDemoPublish.disabled = true;
  try {
    const response = await fetch("/api/admin/demo/publish", { method: "POST" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "No se pudo publicar el Demo");
    await loadDecks(detailDeck.deckId);
    setUploadStatus("Deck Demo publicado para todas las cuentas.", "success");
  } catch (error) {
    setUploadStatus(error.message, "error");
  } finally {
    detailDemoPublish.disabled = false;
  }
});

detailOrganizeSlides?.addEventListener("click", () => {
  if (detailDeck) window.ImmersaSlideOrganizer?.open(detailDeck);
});

document.addEventListener("immersa:slide-order-saved", (event) => {
  const { deckId, slides, locales } = event.detail;
  const summary = {
    thumbnail: slides[0]?.thumb || slides[0]?.poster || slides[0]?.src || "",
    slideCount: slides.length,
    locales: locales || null
  };
  decks = decks.map(deck => deck.deckId === deckId ? { ...deck, ...summary } : deck);
  renderDecks();
  if (detailDeck?.deckId === deckId) {
    const hadEnglish = Boolean(detailDeck.locales?.en);
    detailDeck = { ...detailDeck, ...summary };
    if (detailSlides) detailSlides.textContent = deckSlideLabel(detailDeck);
    if (hadEnglish || locales?.en) {
      document.dispatchEvent(new CustomEvent("immersa:deck-locale-updated", {
        detail: { deckId, variant: locales?.en || null }
      }));
    }
    void loadDetailSlideNavigation(detailDeck);
  }
});

document.addEventListener("immersa:deck-videos-changed", (event) => {
  if (!detailSlideNavigation || event.detail?.deckId !== detailSlideNavigation.deck.deckId) return;
  detailSlideNavigation.videoSlideIds = new Set((Array.isArray(event.detail?.videos) ? event.detail.videos : []).map((video) => String(video?.slide_id || "")).filter(Boolean));
  syncDetailVideoControls();
});

if (detailReplace && replacementFile) {
  detailReplace.addEventListener("click", (event) => {
    event.stopPropagation();
    replacementFile.click();
  });
  replacementFile.addEventListener("change", () => replaceDeckFile(replacementFile.files[0]));
}

if (detailRename) {
  detailRename.addEventListener("click", (event) => {
    event.stopPropagation();
    openRenameModal(detailDeck);
  });
}

if (replacementReviewed) {
  replacementReviewed.addEventListener("click", async () => {
    if (!detailDeck) return;
    replacementReviewed.disabled = true;
    try {
      const response = await fetch("/api/decks/" + encodeURIComponent(detailDeck.deckId) + "/replacement-review", { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudo guardar la revisión");
      detailDeck = { ...detailDeck, ...data };
      const index = decks.findIndex((deck) => deck.deckId === detailDeck.deckId);
      if (index >= 0) decks[index] = { ...decks[index], ...data };
      replacementReview.hidden = true;
      renderDecks();
    } catch (error) {
      setUploadStatus(error.message, "error");
    } finally {
      replacementReviewed.disabled = false;
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || window.ImmersaSlideOrganizer?.isOpen()) return;
  if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && deckDetailModal && !deckDetailModal.hidden && deckDetailModal.dataset.activeDeckTab === "links") {
    if (event.target.closest?.("input, textarea, select, [contenteditable='true']")) return;
    if (!detailSlideNavigation?.slides.length || !detailThumb?.getClientRects().length) return;
    event.preventDefault();
    selectDetailSlide(detailSlideNavigation.index + (event.key === "ArrowRight" ? 1 : -1));
    return;
  }
  if (event.key !== "Escape") return;
  if (nameModal && !nameModal.hidden) return closeNameModal(false);
  if (deckDetailModal && !deckDetailModal.hidden) closeDeckModal();
});

if (nameForm) {
  nameForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (renameDeckTarget) {
      const deck = renameDeckTarget;
      const title = presentationName.value.trim();
      if (!title || title.length > 120) return setUploadStatus("Escribe un nombre de hasta 120 caracteres.", "error");
      try {
        const response = await fetch("/api/decks/" + encodeURIComponent(deck.deckId) + "/title", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "No se pudo renombrar la presentación");
        const index = decks.findIndex((item) => item.deckId === deck.deckId);
        if (index >= 0) decks[index] = { ...decks[index], ...data };
        detailDeck = index >= 0 ? decks[index] : { ...deck, ...data };
        closeNameModal(false);
        renderDecks();
        openDeckModal(detailDeck);
        setUploadStatus("Presentación renombrada.", "success");
      } catch (error) {
        setUploadStatus(error.message, "error");
      }
      return;
    }
    const file = pendingFile || fileInput.files[0];
    if (!file) {
      closeNameModal(true);
      return setUploadStatus("Arrastra o selecciona un archivo para crear la presentación.", "error");
    }

    const issue = uploadIssue(file);
    if (issue) {
      closeNameModal(true);
      return setUploadStatus(issue, "error");
    }

    const images = pendingImages;
    const lowerName = file.name.toLowerCase();
    const isPdf = lowerName.endsWith(".pdf");
    const isPptx = lowerName.endsWith(".pptx");
    if (!images.length && !isPdf && !isPptx) return setUploadStatus("Error: solo se aceptan archivos PPTX o PDF.", "error");

    const title = presentationName.value.trim() || titleFromFile(file) || "Nueva presentación";
    const newSessionId = sessionId();
    const sourceLabel = isPdf ? "PDF" : "PPTX";
    const formData = new FormData();
    if (images.length) images.forEach(image => formData.append("images", image));
    else {
      formData.append("pptx", file);
      formData.append("sessionId", newSessionId);
    }
    formData.append("title", title);
    formData.append("deckId", newSessionId); // Compatibilidad temporal con el backend actual.

    if (uploadButton) uploadButton.disabled = true;
    closeNameModal(false);
    startConversionProgress();
    setConversionOverlay(true, {
      state: "loading",
      title: "Convirtiendo tu presentación",
      message: images.length ? "Preparando las imágenes de tus slides." : "Subiendo archivo y preparando slides para Immersa.",
      percent: 0
    });
    setUploadStatus("", "");

    try {
      const uploadEndpoint = images.length ? "/api/upload-slide-images" : "/api/upload-pptx";
      const res = await fetch(uploadEndpoint, { method: "POST", body: formData });
      const data = await res.json();
      if (data.plan) {
        planUsage = data.plan;
        renderPlanUsage();
      }
      if (!res.ok) throw new Error(data.error || "No se pudo subir el archivo");

      uploadForm.reset();
      pendingFile = null;
      pendingImages = [];
      updateSelectedFileName(false);
      await Promise.all([loadDecks(data.deckId || newSessionId), loadPlanUsage()]);

      if (data.conversionStatus === "completed") {
        finishConversionOverlay("success", "Presentación lista", images.length ? "Imágenes agregadas al Deck." : sourceLabel + " convertido correctamente.");
      } else if (data.conversionStatus === "failed") {
        finishConversionOverlay("error", "La conversión falló", data.conversionMessage || "Verás una pantalla provisional.", 2400);
      } else {
        finishConversionOverlay("success", "Archivo recibido", sourceLabel + " cargado. La conversión continúa en segundo plano.", 2200);
      }
    } catch (error) {
      finishConversionOverlay("error", "No se pudo convertir", error.message || "Intenta subir el archivo nuevamente.", 2600);
    } finally {
      if (uploadButton) uploadButton.disabled = false;
    }
  });
}

const planUsagePopover = document.getElementById("planUsage");
function setPlanUsageOpen(open) {
  if (!planBadge || !planUsagePopover) return;
  planUsagePopover.hidden = !open;
  planBadge.setAttribute("aria-expanded", String(open));
}
planBadge?.addEventListener("click", (event) => {
  if (planUsagePopover?.contains(event.target)) return;
  event.stopPropagation();
  if (billingActionsAvailable && planUsage?.billingStatus === "past_due") {
    setPlanUsageOpen(false);
    billingOpenButton.click();
    return;
  }
  setPlanUsageOpen(planUsagePopover.hidden);
});
planBadge?.addEventListener("keydown", (event) => {
  if (planUsagePopover?.contains(event.target)) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (billingActionsAvailable && planUsage?.billingStatus === "past_due") {
    setPlanUsageOpen(false);
    billingOpenButton.click();
    return;
  }
  setPlanUsageOpen(planUsagePopover.hidden);
});
planUpgradeLink?.addEventListener("click", (event) => {
  event.stopPropagation();
  setPlanUsageOpen(false);
  billingOpenButton?.click();
});
document.addEventListener("click", (event) => {
  if (!planUsagePopover?.hidden && !planUsagePopover.contains(event.target) && event.target !== planBadge) setPlanUsageOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setPlanUsageOpen(false);
});
window.addEventListener("immersa:billing-updated", () => { void loadPlanUsage(); });

Promise.all([loadDecks(), loadPlanUsage()]).then(() => {
  const homeParams = new URLSearchParams(window.location.search);
  const requestedDeckId = homeParams.get("deck");
  const requestedTab = homeParams.get("tab");
  if (!requestedDeckId) return;
  const requestedDeck = decks.find((deck) => deck.deckId === requestedDeckId);
  if (!requestedDeck) return;
  openDeckModal(requestedDeck);
  if (requestedTab === "metrics") window.setTimeout(() => { deckTabMetrics?.click(); document.getElementById("deckTabSessions")?.click(); }, 0);
});
