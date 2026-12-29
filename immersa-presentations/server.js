const slideSteps = require('./public/shared/slide-steps');
const slideViewport = require('./public/shared/slide-viewport');
const { SessionDataRepository } = require("./session-data");
const { createSessionDataHandlers } = require("./session-export");
const { AudienceRegistrationRepository, registrationHandlers } = require("./audience-registration");
const { PULSE, PULSE_CONFIG, PulseRuntime, PulseRepository } = require("./pulse-runtime");
const { participantIdFor } = require("./knowledge-activity-sockets");
const { AudienceEngagementRepository, createEngagementHandler } = require("./audience-engagement");
const {DeckSpeakersStore, DeckSpeakerError}=require('./deck-speakers');
const {createDeckSpeakersHttp}=require('./deck-speakers-http');
const { liveShopEnabled, liveShopTester } = require("./live-shop-config");
const { createCatalogStore, createCatalogRouter } = require("./live-shop-catalog");
const { createLiveShopRuntime } = require("./live-shop-runtime");
const { createSelfieRuntime } = require('./selfie-runtime');
const { createSelfieCollectionStore, createSelfieCollectionHttp } = require('./selfie-collection');
const path = require("path");
const fs = require("fs");
const express = require("express");
const http = require("http");
const { execFile } = require("child_process");
const { Server } = require("socket.io");
const { createUploadHandler, createImageDeck, createDeckReplacementHandler, createLocaleVariantUploadHandler, createLocaleVariantMutationHandler } = require("./pdf-upload-support");
const { createAccessLinkHandlers } = require("./access-links");
const { readLiveCameraPilot, readLiveCameraDemo, readLiveCameraWorkDecks, liveCameraPageAssets, attachLiveCamera } = require("./live-camera");
const { createLiveGuests } = require("./live-guests");
const { createGuestSlideReader } = require("./live-guest-slides");
const { guestPollResults, guestQuestion } = require("./live-guest-content");
const { createLiveProjection } = require("./live-projection");
const { createCloudflareTurn } = require("./cloudflare-turn");
const { createLiveCameraSetup, pilotRoleUrls } = require("./event-hub/live-camera-setup");
const { generateUniqueSessionId, manifestSessionId } = require("./session-id");
const { InteractionStore, createInteractionSocketHandlers } = require("./interaction-store");
const { RaffleStore, createRaffleSocketHandlers } = require("./raffle-store");
const { ActiveInteractionCoordinator } = require("./active-interaction-coordinator");
const { GameQueueStore } = require("./game-queue-store");
const { createCrowdLabRuntime } = require("./crowd-lab-runtime");
const { createRushSponsors } = require("./rush-sponsors");
const { createGameQueueSocketHandlers } = require("./game-queue-sockets");
const { businessAudienceInOtherRooms, canRegisterAudience, registerAudience, unregisterAudience } = require("./audience-registry");
const { getPlanLimits } = require("./auth/plan-limits");
const {
  resolveSessionInactivityMs,
  isMeaningfulSessionEvent,
  isSessionInactive
} = require("./session-inactivity");
const { createDeckInteractionHandlers } = require("./deck-interactions-api");
const {
  readDeckSlideOrder, readEnglishSlideOrder, slideIds, saveDeckSlideOrder,
  acquireDeckReplacementLock, createDeckSlideOrderGate, localSlideImage, englishSlidePreview
} = require("./deck-slide-order");
const { receiveSlideImages } = require("./deck-slide-images");
const { resolveOperationalLocale, validateOperationalLocale } = require("./deck-locale-runtime");
const { listAudiovisualResources } = require("./audiovisual-library");
const { normalizeCue: normalizeFxCue, isFx: isAudiovisualFx } = require("./public/shared/audiovisual-fx");
const { createAudiovisualFxRuntime } = require("./audiovisual-fx-runtime");
const { createAudiovisualGlobalRuntime } = require("./audiovisual-global-runtime");
const { createImmersaTimeState, applyCommand: applyImmersaTimeCommand, snapshot: immersaTimeSnapshot } = require("./immersa-time-runtime");
const { createQnaRuntime } = require("./qna-runtime");
const { createQnaHistoryHandlers } = require("./qna-export");
const { createKnowledgeActivityRuntime } = require("./knowledge-activity-runtime");
const { EventHubAdminInteractions } = require("./event-hub/admin-interactions");
const { createKnowledgeActivityHistoryHandlers } = require("./knowledge-activity-export");
const {
  PresentationLifecycleRepository,
  createPresentationLifecycleRuntime
} = require("./presentation-lifecycle");
const { PresentationMetricsRepository, createPresentationMetricsHandlers } = require("./presentation-metrics");
const { GlobalImpactRepository } = require("./global-impact/repository");
const { createGlobalImpactHandlers } = require("./global-impact/http");
const { createNonRecordingLifecycle } = require("./non-recording-lifecycle");
const { ReactionRuntime } = require("./reaction-runtime");
const { createBrandMentionHandlers } = require("./brand-mentions-api");
const { BrandMentionRuntime } = require("./brand-mention-runtime");
const { SPONSORS, createCommercialCapabilityResolver } = require("./auth/commercial-capabilities");
const { canUsePing, commercialEnabled, catalogError, demoFeatureAccess, planOverview, productFeatureAccess, FLOATING_VIDEO, FX, PING } = require("./commercial/catalog");
const { BusinessBenefits } = require("./commercial/business-benefits");
const { CommercialRepository, DEMO_SESSION_ID } = require("./commercial/repository");
const { createCommercialRouter } = require("./commercial/http");
const { TemporaryPermissions, TEMPORARY_PERMISSION_FEATURES } = require("./commercial/temporary-permissions");
const { FULL_SESSION_ID, FULL_REHEARSAL_PREFIX, ROLE_CODES, fullSessionId, validRoomProof, roomState } = require("./commercial/full-room");
const { createBetterAuthCompatibilityBridge } = require("./auth/better-auth-bridge");
const { createProfileHandlers } = require("./profile-api");
const { createResendEmailSender } = require("./auth/resend-email");
const { createBillingRuntime } = require("./billing/runtime");
const { BETA_URL, referralsEnabled, createSessionProof } = require("./referrals/config");
const { ReferralRepository } = require("./referrals/repository");
const { createReferralHttp } = require("./referrals/http");
const { createReferralLive } = require("./referrals/live");
const { EventHubRepository, EventHubError } = require("./event-hub/repository");
const { EventHubLoadTestFootprint } = require("./event-hub/load-test-footprint");
const { EventBrandMentionStore } = require("./event-hub/brand-mentions");
const {
  CAPABILITIES,
  featureAccessForPlan,
  canUseFeature,
  requiredCapabilityForControllerEvent,
  changedDeckCapabilities
} = require("./auth/plan-features");
const {
  DEMO_MASTER_DECK_ID,
  DEMO_PUBLISHED_DECK_ID,
  isImmersaAdmin,
  demoSessionIdForAccount,
  createDemoSessionVisibilityStore,
  isSystemDemoDeckId,
  systemDemoRole,
  readSystemDemoManifest,
  seedSystemDemoDeck,
  decorateMasterManifest,
  updateMasterSlidePlan,
  publishMasterDeck
} = require("./system-demo-deck");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const AUDIO_REACT_AVAILABLE = process.env.RAILWAY_ENVIRONMENT_NAME !== "beta"
  && process.env.IMMERSA_AUDIO_REACT_ENABLED !== "false";
const individualMediaDefaults = commercialEnabled() ? { [FLOATING_VIDEO]: false, [FX]: false } : null;
const AUTO_START_AUDIENCE_THRESHOLD = 5;
const SESSION_INACTIVITY_MS = resolveSessionInactivityMs();
const SESSION_INACTIVITY_SWEEP_MS = Math.min(60_000, Math.max(5_000, Math.round(SESSION_INACTIVITY_MS / 12)));
const PUBLIC_DIR = path.join(__dirname, "public");
const STATIC_DECKS_DIR = path.join(PUBLIC_DIR, "decks");
const DATA_DIR = process.env.IMMERSA_DATA_DIR
  ? path.resolve(process.env.IMMERSA_DATA_DIR)
  : path.join(__dirname, "data");
const DATA_DECKS_DIR = path.join(DATA_DIR, "decks");
const DATA_TMP_DIR = path.join(DATA_DIR, "tmp");
const DATA_PROFILES_DIR = path.join(DATA_DIR, "profiles");
const DATA_EVENT_HUBS_DIR = path.join(DATA_DIR, "event-hubs");
const sessions = new Map();
const pulseRooms = new Map();
const pendingPulseSessions = new Set();
const audienceTutorialEnabled = commercialEnabled();
const pulseBetaEnabled = commercialEnabled() && process.env.IMMERSA_PULSE_ENABLED !== "false";
const deckSlideOrderGate = createDeckSlideOrderGate();
let liveGuests = null;
const liveProjection = createLiveProjection({ onAirChanged: pulseBetaEnabled ? updatePulseLivePlayback : undefined });
const sessionShutdowns = new Map();
const demoSessionVisibilityStore = createDemoSessionVisibilityStore();
const deckSlideCounts = { demo: 3 };
const controllerRoles = new Set(["presenter", "stage"]);
const interactionStore = new InteractionStore();
const raffleStore = new RaffleStore();
const activeInteractionCoordinator = new ActiveInteractionCoordinator({ interactionStore, raffleStore });
const pingCollectionDir = path.join(DATA_DIR, 'selfie-ping');
const pingCollectionStore = createSelfieCollectionStore({
  findDeckDir: async () => { await fs.promises.mkdir(pingCollectionDir, { recursive: true }); return pingCollectionDir; },
  assetPrefix: () => '/selfie/ping/assets/'
});
const selfieCollectionStore = createSelfieCollectionStore({ findDeckDir, defaultStore: pingCollectionStore });
const selfieRuntime = createSelfieRuntime({ io, coordinator: activeInteractionCoordinator,
  loadCollection: deckId => selfieCollectionStore.read(deckId), getRoleRoomKey, getConnectedAudience });
const liveShopCatalog = createCatalogStore({
  root: path.join(DATA_DIR, "live-shop"),
  onChange: (deckId, catalog) => {
    for (const [roomKey, session] of sessions) {
      if (session.deckId === deckId) liveShopRuntime.changeCatalog(roomKey, session, catalog);
    }
  }
});
const liveShopRuntime = createLiveShopRuntime({
  io,
  enabled: liveShopEnabled,
  store: liveShopCatalog,
  getSession: getSessionByRoomKey,
  touch: touchSession,
  capturePulseAction,
  pulseMarker,
  onSimulation: commercialEnabled() ? (context, receipt) => sessionDataRepository?.recordShopSimulation({
    ...context, presentationSessionId: context.session.recordingPresentationId
  }, receipt) : undefined,
  authorize: async (socket, context, token) => {
    if (typeof token !== "string" || !token) return false;
    const { role, deckId, sessionId } = context;
    const linkRole = role === "presenter" ? "speaker" : role;
    const link = role === "audience" && token.startsWith("p_")
      ? await accessLinkHandlers.resolvePublicAudienceLink(token)
      : await accessLinkHandlers.resolveRoleLink(token, linkRole);
    if (link?.deck.deckId !== deckId || link?.accessLink.session_id !== sessionId) return false;
    if (role !== "presenter") return true;
    const user = socket.data.accountSession?.user;
    return liveShopTester(user) && (await betterAuthCompatibilityBridge.listDeckIdsForUser(user.id)).includes(deckId);
  }
});
const gameQueueStore = new GameQueueStore();
// RUSH is intentionally restricted to the Railway Beta environment; no plan is changed.
const rushSponsors=createRushSponsors(path.join(DATA_DIR,"rush-sponsors"));
const crowdLab = process.env.RAILWAY_ENVIRONMENT_NAME === "beta" &&
  process.env.IMMERSA_CROWD_LAB_ENABLED !== "false" ? createCrowdLabRuntime({
    io, coordinator: activeInteractionCoordinator, getRoleRoomKey,
    getAudienceCount: roomKey => getSessionByRoomKey(roomKey)?.audience.size || 0,
    isCurrentAudience: (context, socketId) => getSessionByRoomKey(context.roomKey)?.audience.get(context.audienceId)?.socketId === socketId,
    hasScreen: roomKey => Boolean(io.sockets.adapter.rooms.get(getRoleRoomKey(roomKey, "screen"))?.size),
    capturePulseAction, pulseMarker, loadSponsors:async deckId=>await deckSponsorsAvailable(deckId)?rushSponsors.read(deckId):{}
  }) : null;
if (crowdLab) activeInteractionCoordinator.registerGame("crowd-lab", crowdLab);
const preserveImpact = commercialEnabled() ? (connection, kind, id) => globalImpact?.preserve(connection, kind, id) : undefined;
const betterAuthCompatibilityBridge = createBetterAuthCompatibilityBridge({ preserveImpact });
let presentationMetricsRepository = null;
let sessionDataRepository = null;
let eventHubRepository = null;
const gameQueueSockets = createGameQueueSocketHandlers({
  io,
  store: gameQueueStore,
  coordinator: activeInteractionCoordinator
});
const interactionSockets = createInteractionSocketHandlers({
  io,
  store: interactionStore,
  loadInteractionsForDeck,
  getRoleRoomKey,
  coordinator: activeInteractionCoordinator,
  onGameFinished: gameQueueSockets.handleGameFinished,
  onMediaPlayback: updatePulseSlidePlayback,
  capturePulseAction,
  pulseMarker,
  onPublicResultsChanged: roomKey => {
    const session = getSessionByRoomKey(roomKey);
    if (session) liveGuests?.updateContent({ deckId: session.deckId, sessionId: session.sessionId });
  },
  onPollChanged: (context, snapshot, closedAt, presentationSessionId = null) => (
    presentationSessionId
      ? presentationMetricsRepository?.recordPollSnapshot({ presentationSessionId, snapshot, closedAt })
      : presentationMetricsRepository?.recordPollForContext(context, snapshot, closedAt)
  )
});
const raffleSockets = createRaffleSocketHandlers({
  capturePulseAction,
  pulseMarker,
  onChanged: (context, raffle) => context && sessionDataRepository?.captureRaffle({...context, presentationSessionId:getSessionByRoomKey(context.roomKey)?.recordingPresentationId}, raffle),
  io,
  store: raffleStore,
  getRoleRoomKey,
  getConnectedAudience,
  coordinator: activeInteractionCoordinator
});
const deckInteractionHandlers = createDeckInteractionHandlers({
  dataDecksDir: DATA_DECKS_DIR,
  staticDecksDir: STATIC_DECKS_DIR,
  tmpDir: DATA_TMP_DIR
});
const qnaRuntime = createQnaRuntime({
  io,
  preserveImpact,
  capturePulseAction,
  getRoleRoomKey,
  getRoomKey,
  getConnectedAudience,
  onScreenChanged: context => liveGuests?.updateContent({ deckId: context.deckId, sessionId: context.sessionId })
});
const knowledgeActivityRuntime = createKnowledgeActivityRuntime({
  io,
  capturePulseAction,
  pulseMarker,
  coordinator: activeInteractionCoordinator,
  loadDefinitionsForDeck: (deckId) => deckInteractionHandlers.readDeckConfig(deckId),
  getRoleRoomKey,
  getRoomKey,
  getConnectedAudience
});
const lifecyclePool = qnaRuntime.pool || knowledgeActivityRuntime.pool || null;
const pulseRepository = pulseBetaEnabled && lifecyclePool ? new PulseRepository(lifecyclePool) : null;
const commercialRepository = lifecyclePool && commercialEnabled() ? new CommercialRepository(lifecyclePool) : null;
const globalImpact = commercialRepository ? new GlobalImpactRepository(lifecyclePool, process.env.RAILWAY_ENVIRONMENT_ID) : null;
const businessBenefits = commercialRepository ? new BusinessBenefits(lifecyclePool, commercialRepository) : null;
const temporaryPermissions = commercialRepository ? new TemporaryPermissions(lifecyclePool) : null;
const referralRepository = referralsEnabled() && lifecyclePool ? new ReferralRepository(lifecyclePool) : null;
const referralProof = referralRepository ? createSessionProof(process.env.BETTER_AUTH_SECRET) : null;
function decorateReferralPage(html, mode = "live") {
  const assets = '<link rel="stylesheet" href="/referrals/referrals.css?v=3">' +
    '<script src="/referrals/landing.js?v=4" data-referral-mode="' + mode + '"></script>';
  return html.replace("</head>", assets + "</head>");
}
const referralLive = referralRepository ? createReferralLive({
  io, repository: referralRepository, proof: referralProof, coordinator: activeInteractionCoordinator, getRoleRoomKey, getRoomKey,
  recheckSpeaker: async (socket) => {
    const runtime = await betterAuthCompatibilityBridge.initialize();
    const session = await runtime?.getSession(socket.handshake.headers);
    return session?.user;
  }
}) : null;
async function finishReferralInvitation(context) {
  await referralLive?.end(context).catch((error) => console.error("[referrals] unable to finish invitation", error.code || error.name));
}
async function workspaceHasActivePresentation(workspaceId) {
  const deckIds = new Set(await betterAuthCompatibilityBridge.listWorkspaceDeckIds(workspaceId));
  return Array.from(sessions.values()).some((session) => (
    deckIds.has(String(session.deckId))
    && !session.inactivityShutdownAt
    && (session.presenterConnected || session.stageConnected || session.screenConnected || session.audience.size > 0)
  ));
}
const billingRuntime = createBillingRuntime({
  pool: lifecyclePool,
  env: process.env,
  isAdmin: isImmersaAdmin,
  isWorkspaceActive: workspaceHasActivePresentation,
  onLicenseContracted: referralRepository && (purchase => referralRepository.recordContract(purchase)),
  emailSender: createResendEmailSender({ env: process.env })
});
const eventHubEmailSender = createResendEmailSender({ env: process.env });
eventHubRepository = lifecyclePool ? new EventHubRepository(lifecyclePool) : null;
const eventHubLoadTestFootprint = lifecyclePool ? new EventHubLoadTestFootprint(lifecyclePool) : null;
const eventHubAdminInteractions = eventHubRepository ? new EventHubAdminInteractions({ io, repository: eventHubRepository }) : null;
const billingHandlers = billingRuntime.handlers;
presentationMetricsRepository = lifecyclePool ? new PresentationMetricsRepository(lifecyclePool) : null;
const audienceRegistrationEnabled = liveShopEnabled() || ["7c782d5a-b07f-4340-849a-063dd22d016f", "9ae7d5ba-2954-4c96-818a-ee918310e20d"]
  .includes(process.env.RAILWAY_ENVIRONMENT_ID);
const audienceRegistrationRepository = lifecyclePool && audienceRegistrationEnabled ? new AudienceRegistrationRepository(lifecyclePool) : null;
const audienceRegistrationHandlers = audienceRegistrationRepository ? registrationHandlers(audienceRegistrationRepository) : null;
const audienceEngagementRepository = lifecyclePool ? new AudienceEngagementRepository(lifecyclePool) : null;
sessionDataRepository = lifecyclePool ? new SessionDataRepository(lifecyclePool, presentationMetricsRepository, audienceEngagementRepository, {
  shopMetrics: commercialEnabled(), pulse: pulseRepository
}) : null;
const sessionDataHandlers = sessionDataRepository ? createSessionDataHandlers(sessionDataRepository) : null;
const presentationMetricsHandlers = presentationMetricsRepository
  ? createPresentationMetricsHandlers(presentationMetricsRepository, { includePulse: Boolean(pulseRepository) })
  : null;
async function presentationCompletionFor(context, state, reason = "FINISHED") {
  const completedId = String(state?.completedPresentationSessionId || "");
  const sessions = completedId && presentationMetricsRepository
    ? await presentationMetricsRepository.listDeckSessions(context.deckId, {
      includeRehearsals: context.sessionId?.startsWith(FULL_REHEARSAL_PREFIX)
    })
    : [];
  const session = sessions.find((item) => item.id === completedId) || null;
  const pollResponses = (session?.polls || []).reduce((total, poll) => total + Number(poll.totalResponses || 0), 0);
  const qnaReceived = Number(session?.qna?.received || 0);
  return {
    reason,
    presentationSessionId: completedId || null,
    deckId: context.deckId,
    summary: {
      durationSeconds: Number(session?.durationSeconds || 0),
      attendance: Math.max(Number(session?.participants?.connected || 0), Number(session?.participants?.peak || 0)),
      activityCount: pollResponses + qnaReceived,
      pollCount: Number(session?.polls?.length || 0),
      pollResponses,
      qnaReceived,
      qnaProjected: Number(session?.qna?.projected || 0)
    }
  };
}
const presentationLifecycleRuntime = lifecyclePool
  ? createPresentationLifecycleRuntime({
      io,
      repository: new PresentationLifecycleRepository(lifecyclePool),
      getRoleRoomKey,
      onState: (context, state) => {
        const liveSession = getSessionByRoomKey(context.roomKey);
        if (liveSession) liveSession.recordingPresentationId = state.mode === "live" ? state.presentationSessionId : null;
        const reactions = liveSession?.reactions;
        if (state.mode === "live") {
          reactions?.setRecording(state.presentationSessionId);
          runPulse(() => {
            const pulse = pulseRooms.get(context.roomKey);
            if (pulseRepository && pulse && pulse.collector?.sessionId !== state.presentationSessionId) {
              if (pulse.collector) finishPulse(context.roomKey);
              pulse.start(state.presentationSessionId, pulseSlide(liveSession));
            }
          });
        }
        else reactions?.resetCounts(null);
      },
      beforeStart: async (context) => {
        await knowledgeActivityRuntime.resetSession(context);
        interactionSockets.resetSession(context);
        raffleSockets.resetSession(context);
        selfieRuntime.resetSession(context);
        gameQueueSockets.resetSession(context);
      },
      preserveAutomaticStart: async (context) => (
        activeInteractionCoordinator.hasAnyActive(context.sessionId)
      ),
      afterStart: async (context, state) => {
        await qnaRuntime.resetSessionState?.({
          deckId: context.deckId,
          sourceSessionId: context.sessionId,
          presentationSessionId: state.presentationSessionId
        });
        const liveSession = getSessionByRoomKey(context.roomKey);
        await presentationMetricsRepository?.recordAudienceSnapshot({
          presentationSessionId: state.presentationSessionId,
          audience: getMetricsAudience(context.roomKey),
          connectedCount: liveSession?.audience?.size || 0
        });
        const raffle = raffleStore.getControllerState(context.sessionId).active;
        if (raffle) sessionDataRepository?.captureRaffle({...context, presentationSessionId:state.presentationSessionId}, raffle);
        await sessionDataRepository?.flushRaffles();
        await interactionSockets.persistMetricsForPresentation?.(context, state.presentationSessionId);
      },
      beforeFinish: async (context) => {
        await sessionDataRepository?.flushRaffles();
        if (activeInteractionCoordinator.hasAnyActive(context.sessionId)) {
          return {
            ok: false,
            reason: "ACTIVE_INTERACTION",
            message: "Cierra la interacción activa antes de finalizar"
          };
        }
        const presentationSessionId = await presentationMetricsRepository?.activeLiveSession(context);
        if (presentationSessionId) {
          await interactionSockets.persistMetricsForPresentation?.(context, presentationSessionId);
        }
        return { ok: true };
      },
      afterFinish: async (context, state) => {
        const liveSession = getSessionByRoomKey(context.roomKey);
        if (liveSession) liveSession.slideViewport = null;
        finishPulse(context.roomKey);
        liveShopRuntime.resetSession(context);
        await liveGuests?.endSession(context);
        sessionDataRepository?.releaseSession(context);
        const reactions = getSessionByRoomKey(context.roomKey)?.reactions;
        if (reactions) {
          reactions.accepting = false;
          await reactions.flush(presentationMetricsRepository, context, state.completedPresentationSessionId);
        }
        await knowledgeActivityRuntime.resetSession(context);
        interactionSockets.resetSession(context);
        raffleSockets.resetSession(context);
        selfieRuntime.resetSession(context);
        gameQueueSockets.resetSession(context);
        await qnaRuntime.resetSessionState?.({
          deckId: context.deckId,
          sourceSessionId: context.sessionId,
          presentationSessionId: state.presentationSessionId
        });
        await billingRuntime.service.recalculateWorkspaceForDeck(context.deckId, { force: true })
          .catch((error) => console.error("[billing] Unable to apply deferred entitlement", error));
        await finishReferralInvitation(context);
        return presentationCompletionFor(context, state, context.finishReason || "FINISHED");
      }
    })
  : {
      attach() {},
      async startAutomatically() {},
      async finishInactive() { return null; },
      emitClosed() {},
      async sendCurrentState(socket) {
        socket.emit("presentation:lifecycle:state", { available: false, mode: "test" });
      }
    };
async function getDeckFeatureAccess(deckId, { live = false, link = null } = {}) {
  if (isSystemDemoDeckId(deckId)) return featureAccessForPlan("SPEAKER_PRO");
  const access = await betterAuthCompatibilityBridge.getDeckFeatureAccess(deckId);
  if (!businessBenefits || !deckId || access.adjustmentRequired) return access;
  if (access.betaDemo && !link?.commercialFull) return access;
  const event = link?.commercialFull || await businessBenefits.activeEvent(deckId, { legacyOnly: live });
  if (event) return {
    ...productFeatureAccess(event),
    commercialEvent: { plan: event.name, connections: event.conditions.connections, endsAt: event.endsAt }
  };
  const seat = await businessBenefits.activeSeat(deckId);
  if (!seat) return access;
  return {
    ...productFeatureAccess(seat),
    whiteLabelWorkspaceId: seat.whiteLabelWorkspaceId,
    commercialBusiness: { plan: seat.name, connections: seat.conditions.connections, endsAt: seat.endsAt, licenseId: seat.seatId }
  };
}

async function getStageFeatureAccess(deckId, link = null) {
  const { individualMedia, individualPulse, ...access } = await getDeckFeatureAccess(deckId, { live: true, link });
  if (link?.commercialFull || access.betaDemo) return access;
  const stageControl = await eventHubRepository?.getStageControlForDeck(deckId);
  if (!stageControl) {
    const legacyMedia = access.commercialEvent || access.commercialBusiness ? null : individualMediaDefaults;
    if (!legacyMedia && !individualMedia && individualPulse === undefined) return access;
    const individualCapabilities = { ...legacyMedia, ...individualMedia };
    if (individualPulse !== undefined) individualCapabilities[PULSE] = pulseBetaEnabled && individualPulse;
    const temporaryMedia = temporaryPermissions
      ? Object.keys(TEMPORARY_PERMISSION_FEATURES).filter(capability => individualCapabilities[capability] === false)
      : [];
    let temporaryGrants = {};
    if (temporaryMedia.length) {
      try {
        temporaryGrants = await temporaryPermissions.activeForDeck(deckId);
      } catch (error) {
        console.error("[commercial] No se pudieron leer los permisos audiovisuales", error.code || error.name);
      }
    }
    const temporaryMediaUntil = Object.fromEntries(temporaryMedia.map(capability => [capability, temporaryGrants[capability] ?? 0]));
    return {
      ...access,
      individualPulse,
      ...(temporaryMedia.length ? { temporaryMediaUntil } : {}),
      ...(Object.hasOwn(temporaryMediaUntil, FX) ? { temporaryFxUntil: temporaryMediaUntil[FX] } : {}),
      capabilities: { ...access.capabilities, ...individualCapabilities },
      features: { ...access.features, ...individualCapabilities }
    };
  }
  return {
    ...access,
    capabilities: { ...access.capabilities, [CAPABILITIES.ACCESS_BACKSTAGE]: true },
    eventHubStage: stageControl
  };
}

const nonRecordingLifecycleRuntime = createNonRecordingLifecycle({
  io, getRoleRoomKey,
  getSession: ({ deckId, sourceSessionId }) => getSessionByRoomKey(getRoomKey(sourceSessionId, deckId)),
  onFinish: async context => {
    const liveSession = getSessionByRoomKey(context.roomKey);
    if (liveSession) liveSession.slideViewport = null;
    finishPulse(context.roomKey);
    brandMentionRuntime.stop(context.roomKey);
    selfieRuntime.resetSession(context);
    crowdLab?.resetSession(context);
    liveShopRuntime.resetSession(context);
    await liveGuests?.endSession(context);
    await finishReferralInvitation(context);
  }
});

const liveCameraEnabled = process.env.IMMERSA_LIVE_CAMERA_ENABLED !== "false";
const manualLiveCameraPilot = eventHubRepository ? readLiveCameraPilot() : null;
const liveCameraSetup = manualLiveCameraPilot ? null : createLiveCameraSetup({ env: process.env, dataDir: DATA_DIR, eventHub: eventHubRepository });
let liveCameraPilot = null;
let liveCameraDemo = readLiveCameraWorkDecks();
const privateLiveCameraTokens = new Set();
const isEventLiveCameraLink = token => Object.values(liveCameraPilot?.links || {}).includes(token);
const accessLinkHandlers = createAccessLinkHandlers({
  dataDir: DATA_DIR,
  staticDecksDir: STATIC_DECKS_DIR,
  dataDecksDir: DATA_DECKS_DIR,
  publicDir: PUBLIC_DIR,
  startScreenExecution: qnaRuntime.startScreenExecution,
  resolveDeckFeatureAccess: (deckId, link) => link?.commercialDemo
    ? demoFeatureAccess(link.commercialDemo)
    : getStageFeatureAccess(deckId, link),
  resolveBusinessBrand: businessBenefits && ((access) => businessBenefits.whiteLabelForDeckAccess(access?.whiteLabelWorkspaceId)),
  resolveCommercialDemo: commercialRepository && ((token) => commercialRepository.resolveDemo(token)),
  resolveCommercialFull: businessBenefits && ((token) => businessBenefits.resolveFull(token)),
  rolePageAssets: context => context.featureAccess?.commercialBusiness ? "" : [
    liveCameraPageAssets(liveCameraPilot, context) || liveCameraPageAssets(liveCameraDemo, context, isEventLiveCameraLink),
    liveGuests?.pageAssets(context)
  ].filter(Boolean).join(""),
  audienceRegistration: audienceRegistrationRepository,
  audienceWelcome: audienceRegistrationEnabled,
  decorateReferralPage: referralRepository ? decorateReferralPage : null,
  privateRoleTokens: privateLiveCameraTokens
});
const cloudflareTurn = createCloudflareTurn();
if (cloudflareTurn && (liveCameraDemo || liveCameraPilot)) {
  cloudflareTurn().then(() => {
    console.log("[live-camera] Cloudflare TURN credentials verified; configuration includes TLS/443");
  }).catch(() => {
    console.error("[live-camera] Cloudflare TURN credentials unavailable; check Beta TURN configuration");
  });
}
function attachDeckLiveCamera(pilot) {
  if (!pilot) return;
  attachLiveCamera(io, {
    pilot,
    accessLinks: {
      async resolveRoleLink(token, role) {
        const result = await accessLinkHandlers.resolveRoleLink(token, role);
        if (result && (await getStageFeatureAccess(result.deck.deckId, result.accessLink)).commercialBusiness) return null;
        return result;
      }
    },
    getRtcConfiguration: cloudflareTurn || undefined,
    projection: liveProjection,
    eventHub: eventHubRepository,
    isEventLink: isEventLiveCameraLink,
    canProject: (sessionId, deckId = pilot.deckId) => {
      const room = getRoomKey(sessionId, deckId);
      const video = getSessionByRoomKey(room)?.audiovisual?.video;
      return !video?.resource || video.status === "stopped";
    }
  });
}
function enableLiveCamera(pilot) {
  if (!pilot || liveCameraPilot) return;
  privateLiveCameraTokens.add(pilot.links.screen);
  privateLiveCameraTokens.add(pilot.links.stage);
  if (!liveCameraEnabled) return;
  liveCameraPilot = pilot;
  attachDeckLiveCamera(pilot);
}
enableLiveCamera(manualLiveCameraPilot || liveCameraSetup?.getPilot());
async function enableLiveCameraDemo(config) {
  if (!config) return;
  let { deckId } = config;
  if (!deckId) {
    const decks = await readDecksFrom(DATA_DECKS_DIR, new Set(), new Set());
    const matches = decks.filter(deck => deck.title === config.deckTitle);
    if (matches.length !== 1) {
      console.warn("[live-camera] Demo inactive. Expected one Deck with the configured title, found", matches.length);
      return;
    }
    deckId = matches[0].deckId;
  }
  liveCameraDemo = { ...config, deckId };
  attachDeckLiveCamera(liveCameraDemo);
  console.log("[live-camera] Demo enabled for Deck", deckId);
}
if (liveCameraDemo) {
  attachDeckLiveCamera(liveCameraDemo);
} else if (liveCameraEnabled) {
  enableLiveCameraDemo(readLiveCameraDemo()).catch(error => console.error("[live-camera] Unable to enable demo", error.code || error.name));
}
liveGuests = createLiveGuests({
  io, dataDir: DATA_DIR, publicDir: PUBLIC_DIR,
  origin: liveCameraDemo?.origin,
  enabled: Boolean(liveCameraDemo?.workDecks && cloudflareTurn) && process.env.IMMERSA_LIVE_GUESTS_ENABLED === "true",
  getRtcConfiguration: cloudflareTurn,
  getPublicQuestion: async ({ deckId, sessionId }) => guestQuestion(await qnaRuntime.getPublicScreenState?.({
    deckId, sessionId, roomKey: getRoomKey(sessionId, deckId)
  })),
  getPublicResults: ({ deckId, sessionId }) => {
    const session = getSessionByRoomKey(getRoomKey(sessionId, deckId));
    if (!session || !interactionStore.getSession(sessionId).resultsVisible) return null;
    return guestPollResults(interactionStore.getResults(sessionId), session.operationalLocale);
  },
  getPresentationSlide: createGuestSlideReader({
    getSession: (sessionId, deckId) => getSessionByRoomKey(getRoomKey(sessionId, deckId)),
    readManifest,
    readEnglishManifest: async deckId => {
      const deckDir = await findDeckDir(deckId);
      return readEnglishSlideOrder(deckDir, await readDeckSlideOrder(deckDir));
    }
  }),
  projection: liveProjection,
  authorizeRole: async (role, token) => {
    const resolved = await accessLinkHandlers.resolveRoleLink(token, role);
    if (!resolved || isSystemDemoDeckId(resolved.deck.deckId)) return null;
    const access = await getStageFeatureAccess(resolved.deck.deckId, resolved.accessLink);
    if (access.commercialBusiness || (role === "stage" && !canUseFeature(access, CAPABILITIES.ACCESS_BACKSTAGE))) return null;
    return resolved;
  },
  canProject: (sessionId, deckId) => {
    const video = getSessionByRoomKey(getRoomKey(sessionId, deckId))?.audiovisual?.video;
    return !video?.resource || video.status === "stopped";
  }
});
const qnaHistoryHandlers = createQnaHistoryHandlers({ runtime: qnaRuntime });
const knowledgeActivityHistoryHandlers = createKnowledgeActivityHistoryHandlers({
  runtime: knowledgeActivityRuntime
});
const brandMentionHandlers = createBrandMentionHandlers({
  dataDecksDir: DATA_DECKS_DIR,
  staticDecksDir: STATIC_DECKS_DIR
});
const eventBrandMentionStore = new EventBrandMentionStore({ dataEventHubsDir: DATA_EVENT_HUBS_DIR });
const eventBrandMentionHandlers = createBrandMentionHandlers({
  dataDecksDir: DATA_EVENT_HUBS_DIR,
  staticDecksDir: DATA_EVENT_HUBS_DIR,
  store: eventBrandMentionStore
});
const commercialCapabilities = createCommercialCapabilityResolver();
function sponsorsAvailable(sourceId, demo) {
  const context = sourceId.startsWith("event:")
    ? { eventWorkspaceId: sourceId.slice("event:".length) }
    : { deckId: sourceId };
  return commercialCapabilities.allows(SPONSORS, { ...context, demo }, true);
}
function sponsorAccessDenied(res) {
  return res.status(403).json({
    error: "Los patrocinadores no están disponibles para esta presentación o evento.",
    code: "SPONSORS_NOT_AVAILABLE"
  });
}
async function deckSponsorsAvailable(deckId) {
  if ((await betterAuthCompatibilityBridge.getDeckFeatureAccess(deckId)).betaDemo) return true;
  const event = await businessBenefits?.activeEvent(deckId);
  const product = event || await businessBenefits?.activeSeat(deckId);
  return product ? product.capabilities[SPONSORS] === true : sponsorsAvailable(deckId);
}
async function requireDeckSponsors(req, res, next) {
  try {
    return await deckSponsorsAvailable(req.params.deckId) ? next() : sponsorAccessDenied(res);
  } catch (error) {
    return next(error);
  }
}
const brandMentionRuntime = new BrandMentionRuntime({
  recordEvent: (...args) => presentationMetricsRepository?.recordBannerEvent(...args),
  sponsorsAvailable: (sourceId, context) => {
    const session = sessions.get(context?.roomKey);
    if (session?.betaDemo && sourceId === session.deckId) return true;
    const event = session?.commercialEventAccess;
    const business = session?.commercialBusinessAccess;
    if (event && event.commercialEvent.endsAt > Date.now() && sourceId === session.deckId) {
      return event.capabilities[SPONSORS] === true;
    }
    if (business && business.commercialBusiness.endsAt > Date.now() && sourceId === session.deckId) {
      return business.capabilities[SPONSORS] === true;
    }
    return sponsorsAvailable(sourceId, session?.commercialDemo);
  },
  io,
  store: {
    read: (sourceId) => {
      const source = String(sourceId || "");
      return source.startsWith("event:")
        ? eventBrandMentionStore.read(source.slice("event:".length))
        : brandMentionHandlers.store.read(source);
    }
  },
  coordinator: activeInteractionCoordinator,
  getRoleRoomKey
});
const deckSpeakersPilotEnvironmentId = process.env.IMMERSA_DECK_SPEAKERS_PILOT_ENVIRONMENT_ID
  || "9ae7d5ba-2954-4c96-818a-ee918310e20d";
const deckSpeakersEnabled = () => process.env.IMMERSA_DECK_SPEAKERS_PILOT === "true"
  && process.env.RAILWAY_ENVIRONMENT_ID === deckSpeakersPilotEnvironmentId;
const deckSpeakersStore = new DeckSpeakersStore({
  root:path.join(DATA_DIR,"deck-speaker-profiles-pilot"),
  assertDeck:async deckId => { try { await findDeckDir(deckId); } catch (_) { throw new DeckSpeakerError("DECK_NOT_FOUND", "Deck no encontrado.", 404); } },
  onChange:(deckId,revision) => {
    if(!deckSpeakersEnabled())return;
    for(const [roomKey,session] of sessions)if(session.deckId===deckId)
      io.to(getRoleRoomKey(roomKey,"audience")).emit("speaker-profiles:changed",{deckId,revision});
  }
});
const profileHandlers = createProfileHandlers({
  bridge: betterAuthCompatibilityBridge,
  profilesDir: DATA_PROFILES_DIR
});

function normalizeSessionId(sessionId) {
  return String(sessionId || "demo01");
}

function normalizeDeckId(deckId) {
  return String(deckId || "demo");
}

function getRoomKey(sessionId, deckId) {
  return normalizeSessionId(sessionId) + "::" + normalizeDeckId(deckId);
}

function getRoleRoomKey(roomKey, role) {
  return roomKey + "::" + role;
}

function canControlPresentation(role) {
  return controllerRoles.has(role);
}

function canNavigatePresentation(role, session) {
  if (!canControlPresentation(role)) return false;
  return !session?.transmissionPaused || session.transmissionPausedBy === role;
}

function canStepPresentation(role, session) {
  if (role === "screen") return true;
  return canNavigatePresentation(role, session);
}

async function ensureDataDirs() {
  await fs.promises.mkdir(DATA_DECKS_DIR, { recursive: true });
  await fs.promises.mkdir(DATA_TMP_DIR, { recursive: true });
  await seedSystemDemoDeck(DATA_DECKS_DIR);
}

async function findDeckDir(deckId) {
  const candidates = [path.join(DATA_DECKS_DIR, deckId), path.join(STATIC_DECKS_DIR, deckId)];
  for (const candidate of candidates) {
    try {
      await fs.promises.access(path.join(candidate, "manifest.json"), fs.constants.R_OK);
      return candidate;
    } catch (_error) {
      // Try the next storage location.
    }
  }
  throw new Error("Deck manifest not found: " + deckId);
}

function parseInteractionsContent(content) {
  const parsed = JSON.parse(content);
  if (Array.isArray(parsed)) return parsed;
  if (Array.isArray(parsed.interactions)) return parsed.interactions;
  return [];
}

async function readInteractionsFile(interactionPath) {
  return parseInteractionsContent(await fs.promises.readFile(interactionPath, "utf8"));
}

async function loadInteractionsForDeck(deckId) {
  const candidates = [
    path.join(DATA_DECKS_DIR, deckId, "interactions.json"),
    path.join(STATIC_DECKS_DIR, deckId, "interactions.json")
  ];

  let deckInteractions = [];
  for (const interactionPath of candidates) {
    try {
      const interactions = await readInteractionsFile(interactionPath);
      if (interactions.length) {
        deckInteractions = interactions;
        break;
      }
    } catch (error) {
      if (error.code !== "ENOENT") console.warn("Unable to load deck interactions", deckId, error.message);
    }
  }
  return deckInteractions;
}

function dateInfo(value) {
  if (!value) return null;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return null;
  return { iso: new Date(time).toISOString(), time };
}

function firstDateInfo(values) {
  for (const value of values) {
    const info = dateInfo(value);
    if (info) return info;
  }
  return null;
}

function manifestTimestamps(manifest, manifestStats) {
  const converted = firstDateInfo([
    manifest.conversion?.completedAt,
    manifest.conversion?.convertedAt,
    manifest.convertedAt,
    manifest.conversionCompletedAt,
    manifest.conversionFinishedAt,
    manifest.completedAt,
    manifest.converted_at
  ]);
  const updated = firstDateInfo([
    manifest.updatedAt,
    manifest.updated_at,
    manifest.conversion?.updatedAt
  ]);
  const created = firstDateInfo([
    manifest.createdAt,
    manifest.created_at,
    manifest.conversion?.createdAt
  ]);
  const fallback = manifestStats?.mtimeMs ? { iso: new Date(manifestStats.mtimeMs).toISOString(), time: manifestStats.mtimeMs } : null;
  const sort = converted || updated || created || fallback;

  return {
    convertedAt: converted?.iso || "",
    updatedAt: updated?.iso || fallback?.iso || "",
    createdAt: created?.iso || "",
    sortTimestamp: sort?.time || 0
  };
}

function manifestSummary(manifest, manifestStats = null) {
  const slides = Array.isArray(manifest.slides) ? manifest.slides.length : 0;
  const status = manifest.status || "ready";
  const conversionStatus = manifest.conversion?.status || "ready";
  const converted = status === "converted" && conversionStatus === "completed";
  const ready = status === "ready" && conversionStatus === "ready";
  const realSlideCount = converted || ready;

  return {
    deckId: manifest.deckId,
    title: manifest.title,
    session_id: manifestSessionId(manifest),
    slides,
    slideCount: realSlideCount ? slides : null,
    placeholderSlides: realSlideCount ? 0 : slides,
    ratio: manifest.ratio || "16:9",
    status,
    conversionStatus,
    conversionMessage: manifest.conversion?.message || "",
    sourceSizeBytes: Number(manifest.source?.sizeBytes || 0),
    associationsReviewRequired: Boolean(manifest.replacement?.associationsReviewRequired),
    replacement: manifest.replacement || null,
    thumbnail: manifest.slides?.[0]?.thumb || manifest.slides?.[0]?.src || "",
    slideTransition: normalizeSlideTransition(manifest.slideTransition),
    systemDemo: Boolean(manifest.systemDemo),
    demoRole: manifest.systemDemo?.role || systemDemoRole(manifest.deckId),
    immutable: manifest.systemDemo?.role === "published",
    publishedAt: manifest.systemDemo?.publishedAt || "",
    locales: manifest.locales || null,
    ...manifestTimestamps(manifest, manifestStats)
  };
}

const SLIDE_TRANSITIONS = new Set(["none", "dissolve", "wipe", "flash"]);

function normalizeSlideTransition(value) {
  const transition = String(value || "").trim().toLowerCase();
  if (transition === "swipe") return "wipe";
  return SLIDE_TRANSITIONS.has(transition) ? transition : "flash";
}

async function readManifest(deckId) {
  const { manifest } = await readDeckSlideOrder(await findDeckDir(deckId));
  return manifest;
}

function resolveDataDeckDirForDelete(deckId) {
  const normalizedDeckId = String(deckId || "").trim();
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(normalizedDeckId)) {
    const error = new Error("Invalid deck id");
    error.statusCode = 400;
    throw error;
  }

  const dataDecksRoot = path.resolve(DATA_DECKS_DIR);
  const deckDir = path.resolve(dataDecksRoot, normalizedDeckId);
  const relativePath = path.relative(dataDecksRoot, deckDir);
  if (!relativePath || relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    const error = new Error("Invalid deck id");
    error.statusCode = 400;
    throw error;
  }

  return { deckId: normalizedDeckId, deckDir };
}

async function deleteDataDeck(deckId) {
  const resolved = resolveDataDeckDirForDelete(deckId);
  const manifestPath = path.join(resolved.deckDir, "manifest.json");

  try {
    await fs.promises.access(manifestPath, fs.constants.R_OK);
  } catch (error) {
    if (error.code === "ENOENT") {
      const notFound = new Error("Deck not found");
      notFound.statusCode = 404;
      throw notFound;
    }
    throw error;
  }

  const release = await acquireDeckReplacementLock(DATA_TMP_DIR, resolved.deckId);
  try {
    await fs.promises.rm(resolved.deckDir, { recursive: true, force: true });
    delete deckSlideCounts[resolved.deckId];
    return resolved.deckId;
  } finally {
    await release().catch(console.error);
  }
}

function deckHasActiveConnections(deckId) {
  const normalizedDeckId = normalizeDeckId(deckId);
  return [...sessions.values()].some((session) => (
    session.deckId === normalizedDeckId
    && (session.presenterConnected || session.stageConnected || session.screenConnected || session.audience.size > 0)
  ));
}

function assertDeckCanBeReplaced(deckId) {
  if (!deckHasActiveConnections(deckId)) return;
  const error = new Error("Cierra Speaker, Backstage, Pantalla y Público antes de sustituir esta presentación.");
  error.statusCode = 409;
  error.code = "DECK_IN_USE";
  error.publicMessage = error.message;
  throw error;
}

async function markDeckAssociationsReviewed(deckId) {
  const { deckDir } = resolveDataDeckDirForDelete(deckId);
  const manifestPath = path.join(deckDir, "manifest.json");
  const manifest = JSON.parse(await fs.promises.readFile(manifestPath, "utf8"));
  if (!manifest.replacement) return manifestSummary((await readDeckSlideOrder(deckDir, manifest)).manifest);
  manifest.replacement = {
    ...manifest.replacement,
    associationsReviewRequired: false,
    reviewedAt: new Date().toISOString()
  };
  await fs.promises.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  return manifestSummary((await readDeckSlideOrder(deckDir, manifest)).manifest);
}

async function renameDeck(deckId, requestedTitle) {
  const title = String(requestedTitle || "").trim();
  if (!title || title.length > 120) {
    const error = new Error("Invalid presentation name");
    error.statusCode = 400;
    throw error;
  }
  const { deckDir } = resolveDataDeckDirForDelete(deckId);
  const manifestPath = path.join(deckDir, "manifest.json");
  const manifest = JSON.parse(await fs.promises.readFile(manifestPath, "utf8"));
  manifest.title = title;
  manifest.updatedAt = new Date().toISOString();
  await fs.promises.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  return manifestSummary((await readDeckSlideOrder(deckDir, manifest)).manifest);
}

async function updateDeckSlideTransition(deckId, requestedTransition) {
  const requested = String(requestedTransition || "").trim().toLowerCase();
  const transition = normalizeSlideTransition(requested);
  if (!SLIDE_TRANSITIONS.has(requested) && requested !== "swipe") {
    const error = new Error("Invalid slide transition");
    error.statusCode = 400;
    throw error;
  }
  const { deckDir } = resolveDataDeckDirForDelete(deckId);
  const manifestPath = path.join(deckDir, "manifest.json");
  const manifest = JSON.parse(await fs.promises.readFile(manifestPath, "utf8"));
  manifest.slideTransition = transition;
  manifest.updatedAt = new Date().toISOString();
  await fs.promises.writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  return manifestSummary((await readDeckSlideOrder(deckDir, manifest)).manifest);
}

async function ensureManifestSessionId(manifestPath, manifest, usedSessionIds, canPersist) {
  const existingSessionId = manifestSessionId(manifest);
  if (existingSessionId) {
    usedSessionIds.add(existingSessionId);
    return manifest;
  }

  const migratedManifest = { ...manifest, session_id: generateUniqueSessionId(usedSessionIds) };
  if (canPersist) {
    await fs.promises.writeFile(manifestPath, JSON.stringify(migratedManifest, null, 2) + "\n");
  }
  return migratedManifest;
}

async function readDecksFrom(rootDir, seen, usedSessionIds, canPersistSessionId = false) {
  let entries = [];
  try {
    entries = await fs.promises.readdir(rootDir, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const decks = [];
  for (const entry of entries) {
    if (!entry.isDirectory() || seen.has(entry.name)) continue;
    const manifestPath = path.join(rootDir, entry.name, "manifest.json");
    try {
      const manifestStats = await fs.promises.stat(manifestPath);
      const manifest = JSON.parse(await fs.promises.readFile(manifestPath, "utf8"));
      const withSessionId = await ensureManifestSessionId(manifestPath, manifest, usedSessionIds, canPersistSessionId);
      const { manifest: manifestWithSessionId } = await readDeckSlideOrder(path.dirname(manifestPath), withSessionId);
      seen.add(entry.name);
      decks.push(manifestSummary({ ...manifestWithSessionId, deckId: manifestWithSessionId.deckId || entry.name, title: manifestWithSessionId.title || entry.name }, manifestStats));
    } catch (error) {
      console.warn("Skipping deck manifest", manifestPath, error.message);
    }
  }

  return decks;
}

async function listDecks(allowedDeckIds = null) {
  await ensureDataDirs();
  const seen = new Set();
  const usedSessionIds = new Set();
  const decks = [
    ...(await readDecksFrom(STATIC_DECKS_DIR, seen, usedSessionIds, false)),
    ...(await readDecksFrom(DATA_DECKS_DIR, seen, usedSessionIds, true))
  ];
  const allowed = allowedDeckIds ? new Set(allowedDeckIds.map(String)) : null;
  return decks
    .filter((deck) => !allowed || allowed.has(String(deck.deckId)))
    .sort((a, b) => (b.sortTimestamp || 0) - (a.sortTimestamp || 0) || a.title.localeCompare(b.title));
}

async function directorySizeBytes(directory) {
  let total = 0;
  const entries = await fs.promises.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) total += await directorySizeBytes(target);
    else if (entry.isFile()) total += Number((await fs.promises.stat(target)).size || 0);
  }
  return total;
}

async function meteredStorageForDeck(deckId) {
  try {
    const deckDir = await findDeckDir(deckId);
    const manifestPath = path.join(deckDir, "manifest.json");
    const manifest = JSON.parse(await fs.promises.readFile(manifestPath, "utf8"));
    const sourceFilename = String(manifest.source?.filename || "").trim();
    const conversionCompleted = manifest.conversion?.status === "completed";
    if (conversionCompleted && /^original\.(pdf|pptx)$/i.test(sourceFilename)) {
      await fs.promises.rm(path.join(deckDir, sourceFilename), { force: true });
      manifest.source = { ...(manifest.source || {}), filename: null };
      await fs.promises.writeFile(manifestPath, JSON.stringify(manifest, null, 2));
    }
    return directorySizeBytes(deckDir);
  } catch (error) {
    if (error.code === "ENOENT") return 0;
    console.warn("Unable to measure Deck storage", deckId, error.message);
    return null;
  }
}

async function synchronizeWorkspaceStorageSizes(req) {
  const deckIds = await betterAuthCompatibilityBridge.listDeckIdsForStorageSync(req);
  await Promise.all(deckIds.map(async (deckId) => {
    let release;
    try {
      release = await acquireDeckReplacementLock(DATA_TMP_DIR, deckId);
      const sourceSizeBytes = await meteredStorageForDeck(deckId);
      if (sourceSizeBytes !== null) await betterAuthCompatibilityBridge.setDeckSourceSize(req, deckId, sourceSizeBytes);
    } catch (error) {
      if (error.code !== "REPLACEMENT_IN_PROGRESS") throw error;
    } finally {
      if (release) await release().catch(console.error);
    }
  }));
}

async function reserveUploadedDeck(req, deck) {
  await synchronizeWorkspaceStorageSizes(req);
  return betterAuthCompatibilityBridge.reserveDeck(req, { ...deck, sourceSizeBytes: 0 });
}

function execFileAsync(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    execFile(command, args, { windowsHide: true, maxBuffer: 1024 * 1024 * 8, ...options }, (error, stdout, stderr) => {
      if (error) {
        error.stdout = stdout;
        error.stderr = stderr;
        reject(error);
        return;
      }
      resolve({ stdout, stderr });
    });
  });
}

async function commandAvailable(command, args = ["--version"]) {
  try {
    await execFileAsync(command, args, { timeout: 10000 });
    return true;
  } catch (_error) {
    return false;
  }
}

async function commandExists(command) {
  const lookupCommand = process.platform === "win32" ? "where" : "which";
  try {
    await execFileAsync(lookupCommand, [command], { timeout: 10000 });
    return true;
  } catch (_error) {
    return false;
  }
}

async function findLibreOfficeCommand() {
  const candidates = [
    process.env.LIBREOFFICE_PATH,
    "libreoffice",
    "soffice",
    process.platform === "win32" ? "C:\\Program Files\\LibreOffice\\program\\soffice.exe" : null
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (await commandAvailable(candidate)) return candidate;
  }

  return null;
}

async function detectPdftoppm() {
  const exists = await commandExists("pdftoppm");
  if (!exists) return false;

  try {
    await execFileAsync("pdftoppm", ["-v"], { timeout: 10000 });
    return true;
  } catch (error) {
    const output = String(error.stdout || "") + String(error.stderr || "");
    return !/command not found|not recognized|no such file/i.test(output);
  }
}

async function conversionHealth() {
  const libreOfficeCommand = await findLibreOfficeCommand();
  const pdftoppmAvailable = await detectPdftoppm();
  let libreOfficeVersion = null;
  if (libreOfficeCommand) {
    try {
      const { stdout } = await execFileAsync(libreOfficeCommand, ["--version"], { timeout: 10000 });
      libreOfficeVersion = String(stdout || "").match(/LibreOffice(?:Dev)?\s+([0-9]+(?:\.[0-9]+)+)/)?.[1] || null;
    } catch (_error) { /* Health still reports command availability. */ }
  }
  return {
    libreOfficeVersion,
    libreOfficeAvailable: Boolean(libreOfficeCommand),
    libreOfficeCommand: libreOfficeCommand && libreOfficeCommand.includes(path.sep) ? path.basename(libreOfficeCommand) : libreOfficeCommand,
    pdftoppmAvailable,
    pdftoppmCommand: pdftoppmAvailable ? "pdftoppm" : null
  };
}

async function logConversionHealth() {
  try {
    const health = await conversionHealth();
    console.log("Conversion health: LibreOffice command found: " + (health.libreOfficeCommand || "none") + " version: " + (health.libreOfficeVersion || "unknown"));
    console.log("Conversion health: pdftoppm available: " + health.pdftoppmAvailable);
  } catch (error) {
    console.warn("Conversion health check failed", error.message);
  }
}


function emptyAudiovisualChannel() {
  return { resource: null, status: "stopped", loop: false, volume: 1, position: 0, updatedAt: Date.now() };
}
function createAudiovisualChannels() {
  return { audio: emptyAudiovisualChannel(), video: emptyAudiovisualChannel() };
}
function createAudioReactState() {
  return { available: AUDIO_REACT_AVAILABLE, enabled: false, reaction: 0, updatedAt: Date.now() };
}
function getAudiovisualChannels(session) {
  const existing = session?.audiovisual;
  if (existing?.audio && existing?.video) return existing;
  const channels = createAudiovisualChannels();
  if (existing?.resource?.type === "audio" || existing?.resource?.type === "video") channels[existing.resource.type] = existing;
  if (session) session.audiovisual = channels;
  return channels;
}
function createSession(sessionId, deckId, slideCount = deckSlideCounts[deckId] || 1) {
  return {
    sessionId,
    deckId,
    slideCount,
    slideIndex: 0,
    presenterSlideIndex: 0,
    presenterStepIndex: 0,
    liveStepIndex: 0,
    slideStepCounts: [],
    navigationRevision: 0,
    liveSlideIndex: 0,
    operationalLocale: "es",
    transmissionPaused: false,
    transmissionPausedBy: null,
    presenterConnected: false,
    screenConnected: false,
    stageConnected: false,
    automaticLifecycleStarted: false,
    lastActivityAt: Date.now(),
    inactivityShutdownAt: null,
    audience: new Map(),
    reactions: new ReactionRuntime({ emitScreen: (payload) => {
      io.to(getRoleRoomKey(getRoomKey(sessionId, deckId), "screen")).emit("reaction", payload);
      void liveGuests?.reaction({ deckId, sessionId }, payload);
    } }),
    audiovisual: createAudiovisualChannels(),
    audioReact: createAudioReactState(),
    time: createImmersaTimeState(),
    audiovisualVolume: 1,
    localAudiovisual: [],
    overlays: {
      reactionsOnScreen: true,
      showReactions: true,
      qrVisible: false,
      messageVisible: false,
      messageText: "",
      selectedQuestion: null,
      questionVisible: false
    }
  };
}

function normalizeLocalAudiovisualResources(payload = {}) {
  const resources = Array.isArray(payload.resources) ? payload.resources : [];
  return resources.slice(0, 200).map((item) => {
    const type = item?.type === "video" ? "video" : item?.type === "audio" ? "audio" : "";
    const id = String(item?.id || "");
    const name = String(item?.name || "").trim().slice(0, 120);
    const thumbnailUrl = String(item?.thumbnail_url || "");
    const duration = Math.max(0, Math.min(86400, Number(item?.duration) || 0));
    const playlistId = String(item?.playlist?.id || "");
    const playlistName = String(item?.playlist?.name || "").trim().slice(0, 120);
    const playlistOrder = Math.max(0, Math.min(999, Number(item?.playlist?.order) || 0));
    if (!type || !id.startsWith("local:") || !name) return null;
    const fx = item.category === "fx" && type === "video" ? normalizeFxCue(item.fx) : null;
    if (item.category === "fx" && (!fx || !duration || fx.seconds >= duration)) return null;
    // Screens with older JavaScript may publish videos without a category.
    const category = type === "video" ? (fx ? FX : item.category === "video" ? "video" : FLOATING_VIDEO) : "";
    const playlistPrefix = "local-playlist:" + type + ":";
    const playlist = !fx && playlistId.startsWith(playlistPrefix) && playlistName
      ? {
          id: (category === FLOATING_VIDEO
            ? "local-playlist:floating-video:" + playlistId.slice(playlistPrefix.length)
            : playlistId).slice(0, 240),
          name: playlistName,
          order: playlistOrder
        }
      : null;
    return {
      id: id.slice(0, 240),
      type,
      name,
      source: "local",
      thumbnail_url: thumbnailUrl.startsWith("data:image/") && thumbnailUrl.length <= 260000 ? thumbnailUrl : "",
      duration,
      playlist,
      ...(category ? { category } : {}),
      ...(fx ? { fx } : {})
    };
  }).filter(Boolean);
}
function localPlaylistItems(session, playlistId, type) {
  return (session?.localAudiovisual || [])
    .filter((item) => item.type === type && String(item.playlist?.id || "") === String(playlistId || ""))
    .sort((a, b) => Number(a.playlist?.order || 0) - Number(b.playlist?.order || 0) || String(a.name || "").localeCompare(String(b.name || ""), "es", { numeric: true }));
}

function getSession(sessionId, deckId) {
  const normalizedSessionId = normalizeSessionId(sessionId);
  const normalizedDeckId = normalizeDeckId(deckId);
  const roomKey = getRoomKey(normalizedSessionId, normalizedDeckId);
  if (!sessions.has(roomKey)) sessions.set(roomKey, createSession(normalizedSessionId, normalizedDeckId));
  return sessions.get(roomKey);
}

function getSessionByRoomKey(roomKey) {
  return sessions.get(roomKey);
}

function getConnectedAudience(roomKey) {
  const session = getSessionByRoomKey(roomKey);
  if (!session) return [];
  return Array.from(session.audience.entries()).map(([audienceId, audience]) => ({
    audienceId,
    joinedAt: audience.joinedAt,
    name: audience.name || "",
    label: audience.label || audience.name || "",
    locale: audience.locale || "es"
  }));
}

function getMetricsAudience(roomKey) {
  const session = getSessionByRoomKey(roomKey);
  return getConnectedAudience(roomKey).map(audience => ({
    ...audience, ...session?.audience.get(audience.audienceId)?.registration
  }));
}

function clampSlide(session, slideIndex) {
  const lastSlide = Math.max(0, (session.slideCount || 1) - 1);
  const numeric = Number.isFinite(slideIndex) ? slideIndex : 0;
  return Math.max(0, Math.min(numeric, lastSlide));
}

async function refreshSessionDeck(session, deckId = session.deckId) {
  if (deckId && session.deckId !== deckId) {
    session.deckId = normalizeDeckId(deckId);
    session.slideViewport = null;
  }
  let slideCount;
  try {
    const deckDir = await findDeckDir(session.deckId);
    const ordered = await readDeckSlideOrder(deckDir);
    const base = ordered.manifest;
    const english = base.locales?.en?.active ? await readEnglishSlideOrder(deckDir, ordered).catch(() => null) : null;
    const slides = base.slides || [];
    slideCount = slides.length || 1;
    deckSlideCounts[session.deckId] = slideCount;
    session.slideStepCounts = slideSteps.counts(slides, english?.slides?.length === slides.length ? english.slides : null);
  } catch (_error) {
    slideCount = deckSlideCounts[session.deckId] || 1;
    session.slideStepCounts ||= [];
  }
  session.slideCount = slideCount;
  session.presenterSlideIndex = clampSlide(session, session.presenterSlideIndex);
  session.slideIndex = session.presenterSlideIndex;
  setLiveSlideIndex(session, clampSlide(session, session.liveSlideIndex));
  session.presenterStepIndex = slideSteps.clamp(session.presenterStepIndex, session.slideStepCounts[session.presenterSlideIndex] || 1);
  session.liveStepIndex = slideSteps.clamp(session.liveStepIndex, session.slideStepCounts[session.liveSlideIndex] || 1);
  return slideCount;
}

function setLiveSlideIndex(session, index) {
  if (session.liveSlideIndex !== index) session.slideViewport = null;
  session.liveSlideIndex = index;
}

function publicState(session) {
  return {
    deckId: session.deckId,
    slideIndex: session.slideIndex,
    presenterSlideIndex: session.presenterSlideIndex,
    liveSlideIndex: session.liveSlideIndex,
    slideViewport: session.slideViewport || null,
    presenterStepIndex: session.presenterStepIndex || 0,
    liveStepIndex: session.liveStepIndex || 0,
    presenterStepCount: session.slideStepCounts?.[session.presenterSlideIndex] || 1,
    operationalLocale: session.operationalLocale || "es",
    slideCount: session.slideCount,
    transmissionPaused: session.transmissionPaused,
    transmissionPausedBy: session.transmissionPausedBy,
    presenterConnected: session.presenterConnected,
    screenConnected: session.screenConnected,
    stageConnected: session.stageConnected,
    audienceCount: session.audience.size,
    ...(session.pulseSlides ? { pulseAt: Date.now() } : {}),
    audiovisual: session.audiovisual,
    audioReact: session.audioReact,
    overlays: session.overlays
  };
}

function emitState(roomKey, session) {
  if (pulseBetaEnabled) runPulse(() => {
    const pulse = pulseRooms.get(roomKey);
    if (!pulse) return;
    const now = Date.now();
    pulse.setSlide(pulseSlide(session), now);
    syncPulsePlayback(session, pulse, now);
  });
  io.to(roomKey).emit("presentation_state", publicState(session));
  io.to(roomKey).emit("audience_count", session.audience.size);
  liveGuests?.updatePresentation({
    deckId: session.deckId, sessionId: session.sessionId,
    liveSlideIndex: session.liveSlideIndex, liveStepIndex: session.liveStepIndex, operationalLocale: session.operationalLocale
  });
}

function emitImmersaTimeState(roomKey, session) {
  const state = immersaTimeSnapshot(session.time || (session.time = createImmersaTimeState()));
  ["presenter", "screen"].forEach((role) => io.to(getRoleRoomKey(roomKey, role)).emit("time:state", state));
}

function touchSession(roomKey, now = Date.now()) {
  const session = getSessionByRoomKey(roomKey);
  if (!session) return;
  session.lastActivityAt = now;
  session.inactivityShutdownAt = null;
}

async function shutdownInactiveSession(roomKey, session, now = Date.now()) {
  if (!session || session.inactivityShutdownAt || sessionShutdowns.has(roomKey)) return false;
  const context = {
    roomKey,
    sessionId: session.sessionId,
    deckId: session.deckId,
    role: "system"
  };
  const shutdown = (async () => {
    await liveGuests?.endSession(context);
    context.finishReason = "INACTIVITY";
    const access = session.commercialDemo ? demoFeatureAccess(session.commercialDemo)
      : session.commercialEventAccess || session.commercialBusinessAccess || await getStageFeatureAccess(context.deckId);
    if (!canUseFeature(access, CAPABILITIES.METRICS_BASIC)) {
      const closed = await nonRecordingLifecycleRuntime.finishInactive(context);
      finishPulse(roomKey, true);
      if (!closed) {
        await finishReferralInvitation(context);
        liveShopRuntime.resetSession(context);
        nonRecordingLifecycleRuntime.emitClosed(context, { reason: "INACTIVITY", deckId: context.deckId, presentationSessionId: null, recorded: false });
      }
      brandMentionRuntime.stop(roomKey);
      session.time = createImmersaTimeState();
      session.lastActivityAt = now;
      session.inactivityShutdownAt = now;
      io.to(roomKey).emit("presentation:inactive_shutdown", { reason: "INACTIVITY", inactivityMinutes: Math.round(SESSION_INACTIVITY_MS / 60_000) });
      return true;
    }
    const lifecycleResult = await presentationLifecycleRuntime.finishInactive(context);
    finishPulse(roomKey, true);
    const asyncResets = await Promise.allSettled([
      knowledgeActivityRuntime.resetSession(context),
      lifecycleResult
        ? Promise.resolve({ presentationSessionId: lifecycleResult.state.presentationSessionId })
        : qnaRuntime.shutdownSession?.({ deckId: session.deckId, sourceSessionId: session.sessionId })
    ]);
    asyncResets.forEach((result) => {
      if (result.status === "rejected") console.error("Unable to fully reset inactive session", result.reason);
    });
    interactionSockets.resetSession(context);
    raffleSockets.resetSession(context);
    selfieRuntime.resetSession(context);
    gameQueueSockets.resetSession(context);
    brandMentionRuntime.stop(roomKey);

    const qnaReplacement = asyncResets[1]?.status === "fulfilled" ? asyncResets[1].value : null;
    session.slideIndex = 0;
    session.presenterSlideIndex = 0;
    session.liveSlideIndex = 0;
    session.slideViewport = null;
    session.presenterStepIndex = session.liveStepIndex = 0;
    session.transmissionPaused = false;
    session.transmissionPausedBy = null;
    session.automaticLifecycleStarted = false;
    session.overlays = createSession(session.sessionId, session.deckId, session.slideCount).overlays;
    session.lastActivityAt = now;
    session.inactivityShutdownAt = now;
    io.to(roomKey).emit("presentation:inactive_shutdown", {
      reason: "INACTIVITY",
      inactivityMinutes: Math.round(SESSION_INACTIVITY_MS / 60_000)
    });
    if (!lifecycleResult) {
      await finishReferralInvitation(context);
      liveShopRuntime.resetSession(context);
      presentationLifecycleRuntime.emitClosed(context, await presentationCompletionFor(context, null, "INACTIVITY"));
    }
    if (qnaReplacement?.presentationSessionId) {
      presentationLifecycleRuntime.emitState(context, {
        available: true,
        mode: "test",
        presentationSessionId: qnaReplacement.presentationSessionId,
        startedAt: null
      });
    }
    emitState(roomKey, session);
    console.log("[session] inactive shutdown", roomKey);
    return true;
  })().finally(() => sessionShutdowns.delete(roomKey));
  sessionShutdowns.set(roomKey, shutdown);
  return shutdown;
}

const sessionInactivitySweep = setInterval(() => {
  const now = Date.now();
  for (const [roomKey, session] of sessions) {
    if (!session.inactivityShutdownAt && isSessionInactive(session, now, SESSION_INACTIVITY_MS)) {
      void shutdownInactiveSession(roomKey, session, now);
    }
  }
}, SESSION_INACTIVITY_SWEEP_MS);
sessionInactivitySweep.unref?.();

async function setPresenterSlide(roomKey, session, nextIndex, options = {}) {
  // Resolve commands in arrival order even when deck reads complete asynchronously.
  const previous = session.navigationQueue || Promise.resolve();
  const operation = previous.catch(() => {}).then(async () => {
    const slideCount = await refreshSessionDeck(session);
    if (options.when && !options.when()) return false;
    const totals = Array.from({ length: slideCount }, (_, i) => session.slideStepCounts[i] || 1);
    const visible = Array.isArray(options.visibleIndices)
      ? [...new Set(options.visibleIndices.filter(i => Number.isInteger(i) && i >= 0 && i < slideCount))].sort((a,b) => a-b)
      : undefined;
    const target = options.direction
      ? slideSteps.navigate(session.presenterSlideIndex, session.presenterStepIndex, totals, options.direction, visible?.length ? visible : undefined)
      : { index: clampSlide(session, Number.isInteger(nextIndex) ? nextIndex : 0), step: 0 };
    if (session.presenterSlideIndex !== target.index || session.presenterStepIndex !== target.step) session.navigationRevision = (session.navigationRevision || 0) + 1;
    session.presenterSlideIndex = target.index;
    session.presenterStepIndex = target.step;
    session.slideIndex = target.index;
    if (!session.transmissionPaused) {
      setLiveSlideIndex(session, target.index);
      session.liveStepIndex = target.step;
    }
    return true;
  });
  session.navigationQueue = operation;
  return operation;
}

const audiovisualFxRuntime = createAudiovisualFxRuntime({
  getChannel: (session) => getAudiovisualChannels(session).video,
  navigate: (context, session, nextIndex, when) => setPresenterSlide(context.roomKey, session, nextIndex, { when }),
  publish: (context, session) => {
    io.to(context.roomKey).emit("audiovisual:state", session.audiovisual);
    emitState(context.roomKey, session);
  }
});
const audiovisualGlobalRuntime = createAudiovisualGlobalRuntime({
  getChannels: getAudiovisualChannels,
  publish: (context, session) => {
    io.to(context.roomKey).emit("audiovisual:state", session.audiovisual);
    emitState(context.roomKey, session);
  }
});

function runPulse(operation) {
  try { return operation(); }
  catch (error) { console.error("[PULSE]", error.message); }
}

function pulseSlide(session) {
  const index = session?.liveSlideIndex;
  const slide = session?.pulseSlides?.[index];
  if (!slide) return null;
  const thumbnail = slide.thumb || slide.poster || slide.src || "";
  return {
    id: String(slide.id || "slide-" + String(index + 1).padStart(3, "0")),
    number: index + 1,
    thumbnail: thumbnail && !thumbnail.startsWith("http") ? "/decks/" + session.deckId + "/" + thumbnail : thumbnail
  };
}

function syncPulsePlayback(session, pulse, at = Date.now()) {
  if (!session.screenConnected || session.pulseVideoSlide !== session.liveSlideIndex) session.pulseVideoSlide = null;
  const { audio, video } = getAudiovisualChannels(session);
  const playing = channel => channel.resource && (channel.status === "playing" || channel.status === "fading");
  const mediaActive = playing(audio) || playing(video);
  const screenMediaActive = session.screenConnected && (mediaActive || session.pulseVideoSlide !== null);
  const stream = liveProjection.onAirKind(session.sessionId, session.deckId);
  const projectedMedia = session.screenConnected && playing(video)
    ? { kind: isAudiovisualFx(video.resource) ? "fx" : "video", label: video.resource.name }
    : session.pulseVideoSlide !== null ? { kind: "video", label: "Video del slide " + (session.pulseVideoSlide + 1) } : null;
  pulse.setPlayback(Boolean(screenMediaActive || stream), at);
  pulse.setMedia(projectedMedia, stream ? { kind: stream } : null, at);
}

function updatePulseLivePlayback(sessionId, deckId) {
  runPulse(() => {
    const roomKey = getRoomKey(sessionId, deckId);
    const session = getSessionByRoomKey(roomKey);
    const pulse = pulseRooms.get(roomKey);
    if (session && pulse) syncPulsePlayback(session, pulse);
  });
}

function updatePulseSlidePlayback(context, playback) {
  if (!pulseBetaEnabled) return;
  runPulse(() => {
    const session = getSessionByRoomKey(context.roomKey);
    const pulse = pulseRooms.get(context.roomKey);
    if (!session || !pulse || playback.slide_index !== session.liveSlideIndex) return;
    const index = playback.playing ? playback.slide_index : null;
    if (session.pulseVideoSlide === index) return;
    session.pulseVideoSlide = index;
    syncPulsePlayback(session, pulse);
  });
}

function capturePulseAction(context, socket) {
  if (!pulseBetaEnabled) return;
  return runPulse(() => {
    const { roomKey, audienceId } = context || {};
    const pulse = pulseRooms.get(roomKey);
    if (!pulse || getSessionByRoomKey(roomKey)?.audience.get(audienceId)?.socketId !== socket.id) return;
    const captured = pulse.capture(audienceId);
    return kind => runPulse(() => pulse.record(kind, captured));
  });
}

function pulseMarker(context, kind, label) {
  if (pulseBetaEnabled) runPulse(() => pulseRooms.get(context?.roomKey)?.marker(kind, undefined, { label }));
}

function pulseActivityFloor(session, attendees, at) {
  const assessment = knowledgeActivityRuntime.service?.runningAssessment(session.sessionId, session.deckId, at);
  const answered = assessment?.answers.length ? new Set(assessment.answers.map(answer => answer.participantId)) : null;
  const poll = interactionStore.getSession(session.sessionId);
  const pollResponses = poll.active?.type === "poll" ? poll.responses : null;
  const raffle = raffleStore.getActive(session.sessionId);
  const collecting = raffle?.state === "collecting" ? raffle : null;
  const raffleParticipants = collecting?.mode === "visual_key" ? collecting.selections : collecting?.entries;
  const viewers = session.liveShop?.active ? session.liveShop.viewers : null;
  if (!answered && !pollResponses?.size && !raffleParticipants?.size && !viewers?.size) return 0;
  let participating = 0;
  for (const [id, visible] of attendees) {
    const shopping = visible && viewers?.has(id) && viewers.get(id) === session.audience.get(id)?.socketId;
    const pollVote = pollResponses?.size && interactionStore.getAudienceResponse(session.sessionId, id);
    if (shopping || pollVote || raffleParticipants?.has(id) || answered?.has(participantIdFor(assessment.id, id))) participating += 1;
  }
  return 100 * participating / attendees.size;
}

function finishPulse(roomKey, remove = false) {
  if (!pulseBetaEnabled) return;
  runPulse(() => {
    const pulse = pulseRooms.get(roomKey);
    if (!pulse) return;
    const collector = pulse.finish();
    if (remove) pulseRooms.delete(roomKey);
    pulse.emit(null);
    if (collector && pulseRepository) {
      pendingPulseSessions.add(collector);
      void pulseRepository.flush(collector, { final: true })
        .catch(error => console.error("[PULSE] Unable to save session", error.message));
    }
  });
}

if (pulseBetaEnabled) {
  const pulseTimer = setInterval(() => {
    const now = Date.now();
    for (const [roomKey, pulse] of pulseRooms) runPulse(() => {
      const session = getSessionByRoomKey(roomKey);
      if (session?.retiredFull || session?.inactivityShutdownAt) return finishPulse(roomKey, true);
      pulse.expireFinished(now);
      if (pulse.attendees.size || pulse.collector || pulse.score !== null) {
        if (session) syncPulsePlayback(session, pulse, now);
        pulse.sample(now);
      }
      const collector = pulse.collector;
      if (collector && now >= collector.checkpointAt) {
        void pulseRepository?.flush(collector, { at: now })
          .catch(error => console.error("[PULSE] Unable to save checkpoint", error.message));
      }
    });
    for (const collector of pendingPulseSessions) {
      if (collector.saving || now < collector.closedAt + PULSE_CONFIG.localDelayMs ||
        (collector.finalRetryAt && now < collector.finalRetryAt)) continue;
      collector.lateSignals = null;
      collector.finalRetryAt = now + PULSE_CONFIG.checkpointMs;
      void pulseRepository.flush(collector, { final: true, at: now })
        .then(() => pendingPulseSessions.delete(collector))
        .catch(error => console.error("[PULSE] Unable to retry final checkpoint", error.message));
    }
  }, PULSE_CONFIG.sampleMs);
  pulseTimer.unref();
}

const reactionMetricsSweep = setInterval(() => {
  void sessionDataRepository?.flushRaffles().catch(error => console.error("Unable to persist raffle metrics", error));
  for (const session of sessions.values()) {
    void session.reactions.flush(presentationMetricsRepository, { deckId: session.deckId, sessionId: session.sessionId })
      .catch((error) => console.error("Unable to persist reactions", error));
  }
}, 2000);
reactionMetricsSweep.unref?.();

function normalizeOverlayPatch(overlays = {}) {
  const patch = { ...overlays };
  const reactionState = patch.showReactions ?? patch.reactionsOnScreen;
  if (typeof reactionState !== "undefined") {
    const enabled = Boolean(reactionState);
    patch.showReactions = enabled;
    patch.reactionsOnScreen = enabled;
  }
  return patch;
}

function normalizeDrawingStroke(session, stroke) {
  const points = Array.isArray(stroke?.points) ? stroke.points : [];
  if (points.length < 2) return null;
  const normalizedPoints = points.slice(0, 240).map((point) => ({
    x: Math.max(0, Math.min(1, Number(point?.x) || 0)),
    y: Math.max(0, Math.min(1, Number(point?.y) || 0))
  }));
  const slideIndex = clampSlide(session, Number(stroke?.slideIndex));
  return {
    slideIndex,
    points: normalizedPoints,
    color: "#b20de9",
    width: Math.max(0.003, Math.min(0.02, Number(stroke?.width) || 0.009)),
    createdAt: Date.now(),
    ttl: Math.max(3000, Math.min(5000, Number(stroke?.ttl) || 4200))
  };
}

ensureDataDirs().catch((error) => console.error("Unable to prepare Immersa data directory", error));
app.post("/api/billing/webhooks/stripe", express.raw({ type: "application/json", limit: "1mb" }), billingHandlers.webhook);
app.all("/api/auth/*", betterAuthCompatibilityBridge.handler);
app.get("/api/auth-spike/session", betterAuthCompatibilityBridge.sessionHandler);
app.use(express.json({ limit: "2mb" }));
app.use("/decks/:deckId/locales/en", async (req, res, next) => {
  const deckId = String(req.params.deckId || "");
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(deckId)) return res.sendStatus(404);
  try {
    const access = await getDeckFeatureAccess(deckId);
    if (!canUseFeature(access, CAPABILITIES.MULTILANGUAGE_MANAGE)) return res.sendStatus(404);
    const deckDir = path.join(DATA_DECKS_DIR, deckId);
    const state = await readDeckSlideOrder(deckDir);
    if (state.manifest.locales?.en?.active !== true) return res.sendStatus(404);
    if (req.path === "/manifest.json" && (req.method === "GET" || req.method === "HEAD")) {
      return res.set("Cache-Control", "no-store").json(await readEnglishSlideOrder(deckDir, state));
    }
    if (req.path.startsWith("/shared/")) {
      const asset = localSlideImage(req.path.slice("/shared/".length));
      if (!asset || !["GET", "HEAD"].includes(req.method)) return res.sendStatus(404);
      return res.sendFile(asset, { root: deckDir });
    }
    return next();
  } catch (_error) {
    return res.sendStatus(404);
  }
});
app.use("/selfie/ping/assets", express.static(path.join(pingCollectionDir, "selfie-assets"), { immutable: true, maxAge: "1y" }));
app.get("/decks/:deckId/manifest.json", async (req, res, next) => {
  try {
    const { deckDir } = resolveDataDeckDirForDelete(req.params.deckId);
    const { manifest } = await readDeckSlideOrder(deckDir);
    return res.set("Cache-Control", "no-store").json(manifest);
  } catch (error) {
    if (error.code === "ENOENT" || error.statusCode === 400) return next();
    return next(error);
  }
});
app.get("/decks/:deckId/interactions.json", async (req, res, next) => {
  try {
    const { deckDir } = resolveDataDeckDirForDelete(req.params.deckId);
    const { retiredIds } = await readDeckSlideOrder(deckDir);
    if (retiredIds.length) return deckInteractionHandlers.getInteractions(req, res.set("Cache-Control", "no-store"));
    return next();
  } catch (error) {
    if (error.code === "ENOENT" || error.statusCode === 400) return next();
    return next(error);
  }
});
app.use(async (req, res, next) => {
  if (!commercialCapabilities.enforcing && !businessBenefits) return next();
  let pathname;
  try { pathname = path.posix.normalize(decodeURIComponent(req.path)); }
  catch { return next(); }
  const [, collection, deckId, resource] = pathname.split("/");
  try {
    if (collection === "decks" && deckId && ["brand-mentions.json", "brand-assets"].includes(resource) && !await deckSponsorsAvailable(deckId)) {
      return res.sendStatus(404);
    }
    return next();
  } catch (error) {
    return next(error);
  }
});
app.use("/decks", express.static(DATA_DECKS_DIR));
app.use("/profile-images", express.static(DATA_PROFILES_DIR, { immutable: true, maxAge: "1y" }));
app.get("/auth", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "auth", "index.html")));
app.get("/api/account/capabilities", betterAuthCompatibilityBridge.capabilitiesHandler);
const homePlansPreview = process.env.RAILWAY_ENVIRONMENT_NAME === "beta";
async function sendHome(_req, res, next) {
  const homeFile = path.join(PUBLIC_DIR, "home", "index.html");
  if (!homePlansPreview && !referralRepository && !commercialRepository) return res.sendFile(homeFile);
  try {
    let html = await fs.promises.readFile(homeFile, "utf8");
    if (homePlansPreview) html = html.replace('id="billingModal"', 'id="billingModal" data-plan-preview="true"');
    if (crowdLab) html = html.replace("</body>", '<link rel="stylesheet" href="/home/rush-sponsors.css?v=1"><script src="/home/rush-sponsors.js?v=1"></script></body>');
    if (commercialRepository) {
      html = html.replace("</head>", '<link rel="stylesheet" href="/home/full-events.css?v=2"></head>');
      html = html.replace("<!-- full-events -->", `<details id="homeFullEvents" class="event-invitations-panel" hidden>
        <summary>Mis eventos Full</summary>
        <button id="homeFullRefresh" type="button">Actualizar Decks</button>
        <div id="homeFullEventsList"></div>
      </details>
      <script defer src="/home/full-events.js?v=2"></script>`);
    }
    if (referralRepository) html = decorateReferralPage(html, "home");
    return res.type("html").send(html);
  } catch (error) {
    return next(error);
  }
}
app.get("/", betterAuthCompatibilityBridge.requirePageAuth(), sendHome);
app.get("/home", betterAuthCompatibilityBridge.requirePageAuth(), sendHome);
if (homePlansPreview) {
  app.get("/home/index.html", betterAuthCompatibilityBridge.requirePageAuth(), sendHome);
}
app.get("/presentacion-completada", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "completion", "speaker.html")));
app.get("/gracias-por-participar", async (_req, res, next) => {
  const audiencePage = path.join(PUBLIC_DIR, "completion", "audience.html");
  if (!referralRepository) return res.sendFile(audiencePage);
  try {
    return res.type("html").send(decorateReferralPage(await fs.promises.readFile(audiencePage, "utf8"), "completion"));
  } catch (error) {
    return next(error);
  }
});
app.get("/presentacion-finalizada", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "completion", "screen.html")));
app.get("/operacion-finalizada", (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "completion", "backstage.html")));

const requireAccount = betterAuthCompatibilityBridge.requireApiAuth();
function fullDeckReady(manifest) {
  return Boolean(manifest?.slides?.length
    && ["ready", "converted"].includes(manifest.status || "ready")
    && ["ready", "completed"].includes(manifest.conversion?.status || "ready"));
}

async function describeFullDeck(id) {
  const manifest = await readManifest(id).catch(() => null);
  return { id, title: manifest?.title || id, ready: !isSystemDemoDeckId(id) && fullDeckReady(manifest) };
}

async function fullRoomState(row, role) {
  const state = roomState(row, role);
  if (state.deckIds) state.deckIds = await Promise.all(state.deckIds.map(describeFullDeck));
  return state;
}

function fullWatcherRoom(id, role) {
  return "full-watch:" + id + ":" + role;
}

function beforeFullSwitch(row) {
  if (activeInteractionCoordinator.hasAnyActive(fullSessionId(row))) {
    throw catalogError("Cierra la actividad antes de cambiar el Deck.", 409);
  }
}

function publishFullSwitch(previous, current) {
  if (previous) {
    const old = getSession(fullSessionId(previous), previous.event_deck_id);
    const oldRoom = getRoomKey(old.sessionId, old.deckId);
    old.retiredFull = true;
    io.to(oldRoom).emit("full:deck-replaced");
    io.in(oldRoom).disconnectSockets();
    void shutdownInactiveSession(oldRoom, old).catch((error) => console.error("[full] No se pudo cerrar el Deck anterior", error));
  }
  for (const role of Object.keys(ROLE_CODES)) {
    void fullRoomState(current, role).then((state) => {
      io.to(fullWatcherRoom(current.event_room_id, role)).emit("full:state", state);
    }).catch((error) => console.error("[full] No se pudo sincronizar el evento", error));
  }
}

function invalidateBusinessDecks(ids) {
  if (!ids.length) return;
  const deckIds = new Set(ids);
  for (const [roomKey, session] of sessions) {
    if (!deckIds.has(session.deckId) || FULL_SESSION_ID.test(session.sessionId)
      || session.commercialEventAccess?.commercialEvent.endsAt > Date.now()) continue;
    session.businessAccessChanged = Symbol();
    io.to(roomKey).emit("deck:commercial_access_changed");
    io.in(roomKey).disconnectSockets();
    brandMentionRuntime.stop(roomKey);
    void liveGuests?.endSession({ roomKey, sessionId: session.sessionId, deckId: session.deckId })
      .catch((error) => console.error("[business] Unable to close guest session", error));
  }
}

async function publishTemporaryPermission({ workspaceId, deckId, capability }) {
  try {
    const deckIds = new Set(deckId === null ? await betterAuthCompatibilityBridge.listWorkspaceDeckIds(workspaceId) : [deckId]);
    const expiryByDeck = new Map();
    for (const [roomKey, session] of sessions) {
      if (!deckIds.has(session.deckId) || !session.temporaryMedia?.has(capability)) continue;
      if (!expiryByDeck.has(session.deckId)) {
        expiryByDeck.set(session.deckId, temporaryPermissions.activeUntil(session.deckId, capability));
      }
      const expiresAt = await expiryByDeck.get(session.deckId);
      if (sessions.get(roomKey) === session && session.temporaryMedia?.has(capability)) {
        const presenters = io.to(getRoleRoomKey(roomKey, "presenter"));
        presenters.emit("commercial:media-until", { capability, expiresAt });
        if (capability === FX) presenters.emit("commercial:fx-until", expiresAt);
      }
    }
  } catch (error) {
    console.error("[commercial] No se pudo actualizar el permiso audiovisual", error.code || error.name);
  }
}

if (commercialRepository) {
  app.use(createCommercialRouter({
    repository: commercialRepository,
    businessBenefits,
    temporaryPermissions,
    requireAccount,
    requirePage: betterAuthCompatibilityBridge.requirePageAuth(),
    requireAdmin: requireImmersaAdmin,
    demoDeckAvailable: () => readSystemDemoManifest(DATA_DECKS_DIR, DEMO_PUBLISHED_DECK_ID),
    listWorkspaceDeckIds: betterAuthCompatibilityBridge.listWorkspaceDeckIds,
    describeFullDeck,
    fullRoomState,
    beforeFullSwitch,
    publishFullSwitch,
    onBusinessSeatChange: invalidateBusinessDecks,
    onTemporaryPermissionChange: publishTemporaryPermission,
    prepareDeck: async (deckId) => {
      try {
        const manifest = await readManifest(deckId);
        if (!fullDeckReady(manifest)) {
          throw catalogError("El Deck debe estar listo antes de asignar el evento.", 409);
        }
      }
      catch (error) {
        if (error.message === "Deck manifest not found: " + deckId) {
          throw catalogError("Publica el Deck antes de asignar el evento.", 409);
        }
        throw error;
      }
    }
  }));
}
if (referralRepository) {
  app.use(createReferralHttp({
    repository: referralRepository,
    proof: referralProof,
    publicDir: PUBLIC_DIR,
    baseURL: process.env.RAILWAY_ENVIRONMENT_ID ? BETA_URL : process.env.BETTER_AUTH_URL,
    requireAccount,
    requirePage: betterAuthCompatibilityBridge.requirePageAuth(),
    requireAdmin: requireImmersaAdmin,
    onProfileChange: id => referralLive.refreshProfile(id)
  }));
}
// Pages are served by their guarded routes. Only the shared frontend assets are static.
app.use("/referrals", (req, res, next) => {
  if (!referralRepository || !/\.(css|js)$/.test(req.path)) return res.sendStatus(404);
  return next();
});
app.get("/api/billing/catalog", requireAccount, billingHandlers.catalog);
app.get("/api/billing/status", requireAccount, billingHandlers.status);
app.post("/api/billing/checkout", requireAccount, billingHandlers.checkout);
app.post("/api/billing/event-pass", requireAccount, billingHandlers.eventPassCheckout);
app.post("/api/billing/change", requireAccount, billingHandlers.change);
app.post("/api/billing/cancel", requireAccount, billingHandlers.cancel);
app.post("/api/billing/portal", requireAccount, billingHandlers.portal);
app.post("/api/billing/recover", requireAccount, billingHandlers.recoverPayment);
app.get("/api/billing/invoices", requireAccount, billingHandlers.invoices);
app.post("/api/billing/invoice-requests", requireAccount, billingHandlers.requestInvoice);
app.get("/api/admin/billing/invoice-requests", requireAccount, requireImmersaAdmin, billingHandlers.adminInvoiceRequests);
app.put("/api/admin/billing/invoice-requests/:requestId", requireAccount, requireImmersaAdmin, billingHandlers.adminUpdateInvoiceRequest);
app.get("/api/admin/accounts/:workspaceId/billing", requireAccount, requireImmersaAdmin, billingHandlers.adminStatus);
app.post("/api/admin/accounts/:workspaceId/billing/grants", requireAccount, requireImmersaAdmin, billingHandlers.adminGrant);
const requireDatabaseOwnedDeck = betterAuthCompatibilityBridge.requireDeckOwnership();
async function requireAccountAdjustmentCleared(req, res, next) {
  if (!req.accountContext) return next();
  try {
    const usage = await betterAuthCompatibilityBridge.getPlanUsage(req);
    if (!usage.pendingDowngrade?.adjustmentRequired) return next();
    return res.status(409).json({
      error: "Tu cuenta requiere ajustar sus Decks antes de continuar",
      code: "ACCOUNT_ADJUSTMENT_REQUIRED",
      pendingDowngrade: usage.pendingDowngrade
    });
  } catch (error) {
    console.error("Unable to validate account adjustment", error);
    return res.status(503).json({ error: "No se pudo validar el estado de la cuenta" });
  }
}
function requireOwnedDeck(req, res, next) {
  if (req.params?.deckId === DEMO_MASTER_DECK_ID && isImmersaAdmin(req.accountContext)) return next();
  return requireDatabaseOwnedDeck(req, res, next);
}
const requireDeckAccount = [requireAccount, requireOwnedDeck];
const requireControllerDeck = accessLinkHandlers.guardDeckRoles(["speaker", "stage"]);
const requireStageDeck = accessLinkHandlers.guardDeckRoles(["stage"]);
function requireImmersaAdmin(req, res, next) {
  if (!isImmersaAdmin(req.accountContext)) return res.status(403).json({ error: "Administración de IMMERSA requerida" });
  return next();
}
function eventHubUnavailable(res) {
  return res.status(503).json({ error: "Event Hub requiere la base de datos de IMMERSA" });
}
function sendEventHubError(res, error) {
  if (error instanceof EventHubError) {
    return res.status(error.statusCode).json({ error: error.message, code: error.code });
  }
  console.error("Event Hub request failed", error);
  return res.status(500).json({ error: "No se pudo completar la operación de Event Hub" });
}
app.post("/api/admin/event-hubs", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const hub = await eventHubRepository.createHub({
      slug: req.body?.slug,
      title: req.body?.title,
      createdByUserId: req.accountContext.user.id,
      stages: req.body?.stages || ["CCC Sala THX", "CHURUBUSCO Foro NELA", "CHURUBUSCO Foro A", "CHURUBUSCO Foro 2", "CHURUBUSCO Lobby"]
    });
    return res.status(201).json(hub);
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/api/admin/event-hubs", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json({ hubs: await eventHubRepository.listHubs() });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/api/admin/event-hubs/:workspaceId", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const hub = await eventHubRepository.getHub(req.params.workspaceId);
    if (!sponsorsAvailable(`event:${req.params.workspaceId}`)) hub.sponsorsAvailable = false;
    return res.json(liveCameraEnabled && liveCameraSetup?.available(hub) ? { ...hub, liveCameraPilotAvailable: true } : hub);
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/live-camera-pilot", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!liveCameraEnabled || !liveCameraSetup) return res.status(404).json({ error: "Piloto LIVE no disponible" });
  if (req.get("origin") !== liveCameraSetup.origin) return res.status(403).json({ error: "Origen de solicitud no permitido" });
  try {
    const pilot = await liveCameraSetup.enroll({ ...req.params, accessLinks: accessLinkHandlers });
    enableLiveCamera(pilot);
    res.set("Cache-Control", "no-store");
    return res.json({ urls: pilotRoleUrls(pilot) });
  } catch (error) { return sendEventHubError(res, error); }
});
function eventBrandRequest(handler) {
  return async (req, res, next) => {
    try {
      if (!eventHubRepository) return eventHubUnavailable(res);
      await eventHubRepository.getHub(req.params.workspaceId);
      if (!sponsorsAvailable(`event:${req.params.workspaceId}`)) return sponsorAccessDenied(res);
      req.params.deckId = req.params.workspaceId;
      return handler(req, res, next);
    } catch (error) { return sendEventHubError(res, error); }
  };
}
app.get("/api/admin/event-hubs/:workspaceId/brand-mentions", requireAccount, requireImmersaAdmin, eventBrandRequest(eventBrandMentionHandlers.getConfig));
app.post("/api/admin/event-hubs/:workspaceId/brand-mentions", requireAccount, requireImmersaAdmin, eventBrandRequest(eventBrandMentionHandlers.createBrand));
app.put("/api/admin/event-hubs/:workspaceId/brand-mentions/order", requireAccount, requireImmersaAdmin, eventBrandRequest(eventBrandMentionHandlers.reorderBrands));
app.put("/api/admin/event-hubs/:workspaceId/brand-mentions/:brandId", requireAccount, requireImmersaAdmin, eventBrandRequest(eventBrandMentionHandlers.updateBrand));
app.delete("/api/admin/event-hubs/:workspaceId/brand-mentions/:brandId", requireAccount, requireImmersaAdmin, eventBrandRequest(eventBrandMentionHandlers.deleteBrand));
app.get("/api/admin/event-hubs/:workspaceId/polls", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try { return res.json({ polls: await eventHubRepository.listEventPolls(req.params.workspaceId) }); }
  catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/polls", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.status(201).json(await eventHubRepository.createEventPoll({
      eventWorkspaceId: req.params.workspaceId,
      title: req.body?.title,
      prompt: req.body?.prompt,
      options: req.body?.options
    }));
  } catch (error) { return sendEventHubError(res, error); }
});
app.delete("/api/admin/event-hubs/:workspaceId/polls/:pollId", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try { return res.json(await eventHubRepository.deleteEventPoll({ eventWorkspaceId: req.params.workspaceId, pollId: req.params.pollId })); }
  catch (error) { return sendEventHubError(res, error); }
});
app.get("/api/admin/event-hubs/:workspaceId/overview", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const overview = await eventHubRepository.getAdminOverview(req.params.workspaceId);
    const interactionSummary = await eventHubRepository.getEventInteractionSummary(req.params.workspaceId);
    return res.json({ ...overview, eventInteraction: { ...interactionSummary, active: eventHubAdminInteractions?.status(req.params.workspaceId).active || null } });
  } catch (error) { return sendEventHubError(res, error); }
});
app.get("/api/admin/event-hubs/:workspaceId/activities", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json({ activities: await eventHubRepository.listActivities(req.params.workspaceId) });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/admin/event-hubs/:workspaceId/activities", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const activity = await eventHubRepository.createActivity({
      eventWorkspaceId: req.params.workspaceId,
      eventStageId: req.body?.eventStageId,
      title: req.body?.title,
      activityType: req.body?.activityType,
      accessLevel: req.body?.accessLevel,
      deckId: req.body?.deckId,
      scheduledStartsAt: req.body?.scheduledStartsAt,
      durationMinutes: req.body?.durationMinutes
    });
    return res.status(201).json(activity);
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.put("/api/admin/event-hubs/:workspaceId/activities/:activityId", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json(await eventHubRepository.updateActivity({
      activityId: req.params.activityId,
      eventWorkspaceId: req.params.workspaceId,
      eventStageId: req.body?.eventStageId,
      title: req.body?.title,
      activityType: req.body?.activityType,
      accessLevel: req.body?.accessLevel,
      scheduledStartsAt: req.body?.scheduledStartsAt,
      durationMinutes: req.body?.durationMinutes
    }));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/speakers", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.status(201).json({ speakers: await eventHubRepository.addActivitySpeaker({
      eventWorkspaceId: req.params.workspaceId,
      activityId: req.params.activityId,
      accountUserId: req.body?.accountUserId,
      name: req.body?.name,
      roleTitle: req.body?.roleTitle,
      bio: req.body?.bio,
      photoUrl: req.body?.photoUrl
    }) });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.delete("/api/admin/event-hubs/:workspaceId/activities/:activityId/speakers/:speakerId", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json(await eventHubRepository.removeActivitySpeaker({
      eventWorkspaceId: req.params.workspaceId,
      activityId: req.params.activityId,
      eventSpeakerId: req.params.speakerId
    }));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/api/admin/event-hubs/:workspaceId/decks", requireAccount, requireImmersaAdmin, async (_req, res) => {
  try { return res.json({ decks: await listDecks() }); }
  catch (error) { console.error("Unable to list Event Hub decks", error); return res.status(500).json({ error: "No se pudieron cargar los Decks" }); }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/deck-check", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const speaker = await eventHubRepository.getLinkedSpeakerForActivity({ activityId: req.params.activityId, eventWorkspaceId: req.params.workspaceId, eventSpeakerId: req.body?.speakerId });
    const deckId = String(req.body?.deckId || "").trim();
    const speakerDeckIds = await betterAuthCompatibilityBridge.listDeckIdsForUser(speaker.userId);
    if (!speakerDeckIds.map(String).includes(deckId)) return res.status(404).json({ error: "Deck not found for this speaker" });
    return res.json(await eventHubRepository.requestDeckCheck({ activityId: req.params.activityId, eventWorkspaceId: req.params.workspaceId, deckId }));
  }
  catch (error) { return sendEventHubError(res, error); }
});
app.get("/api/admin/event-hubs/:workspaceId/activities/:activityId/speakers/:speakerId/decks", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const speaker = await eventHubRepository.getLinkedSpeakerForActivity({ activityId: req.params.activityId, eventWorkspaceId: req.params.workspaceId, eventSpeakerId: req.params.speakerId });
    return res.json({ decks: await listDecks(await betterAuthCompatibilityBridge.listDeckIdsForUser(speaker.userId)) });
  } catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/speakers/:speakerId/invite-link", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const invitation = await eventHubRepository.inviteSpeakerToLinkAccount({ activityId: req.params.activityId, eventWorkspaceId: req.params.workspaceId, eventSpeakerId: req.params.speakerId });
    // Event Hub invitations must return to the exact environment that created them.
    // BETTER_AUTH_URL may point to production while this Event Hub runs on its isolated DB.
    const baseUrl = `${req.protocol}://${req.get("host")}`.replace(/\/$/, "");
    let email = { status: "not_configured" };
    if (eventHubEmailSender && invitation.speakerEmail) {
      try {
        await eventHubEmailSender({
          kind: "event-speaker-invitation",
          to: invitation.speakerEmail,
          name: invitation.speakerName,
          url: `${baseUrl}/home#invitaciones`,
          eventInvitation: invitation
        });
        email = { status: "sent" };
      } catch (error) {
        console.error("Unable to send Event Hub speaker invitation", error);
        email = { status: "failed", detail: String(error?.message || error).slice(0, 300) };
      }
    }
    return res.status(201).json({ ...invitation, email });
  }
  catch (error) { return sendEventHubError(res, error); }
});
app.get("/api/event-hub/speaker-invitations", requireAccount, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try { return res.json({ invitations: await eventHubRepository.listSpeakerInvitations(req.accountContext.user.id) }); }
  catch (error) { return sendEventHubError(res, error); }
});
app.put("/api/event-hub/speaker-invitations/:assignmentId/accept", requireAccount, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json(await eventHubRepository.acceptSpeakerInvitation({ assignmentId: req.params.assignmentId, userId: req.accountContext.user.id }));
  } catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/reset-live-session", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try { return res.json(await eventHubRepository.resetLiveActivity({ eventWorkspaceId: req.params.workspaceId, activityId: req.params.activityId })); }
  catch (error) { return sendEventHubError(res, error); }
});
app.put("/api/event-hub/speaker-invitations/:assignmentId/decline", requireAccount, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json(await eventHubRepository.declineSpeakerInvitation({ assignmentId: req.params.assignmentId, userId: req.accountContext.user.id }));
  } catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/event-hub/speaker-invitations/:assignmentId/speaker-access", requireAccount, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const access = await eventHubRepository.getSpeakerPresentationAccess({
      assignmentId: req.params.assignmentId,
      userId: req.accountContext.user.id
    });
    const ownedDeckIds = await betterAuthCompatibilityBridge.listDeckIdsForUser(req.accountContext.user.id);
    if (!ownedDeckIds.map(String).includes(String(access.deckId))) {
      throw new EventHubError("SPEAKER_DECK_ACCESS_DENIED", "No tienes acceso a este Deck", 403);
    }
    const speakerLink = await accessLinkHandlers.createAccessLinkForDeck({ deckId: access.deckId, role: "speaker" });
    const baseUrl = `${req.protocol}://${req.get("host")}`.replace(/\/$/, "");
    return res.status(201).json({
      activityId: access.activityId,
      url: `${baseUrl}/speaker/${speakerLink.access_token}`
    });
  } catch (error) { return sendEventHubError(res, error); }
});
app.delete("/api/admin/event-hubs/:workspaceId/activities/:activityId/deck-check", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try { return res.json(await eventHubRepository.clearActivityDeck({ activityId: req.params.activityId, eventWorkspaceId: req.params.workspaceId })); }
  catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/deck-check/approve", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try { return res.json(await eventHubRepository.approveDeckCheck({ activityId: req.params.activityId, eventWorkspaceId: req.params.workspaceId })); }
  catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/activities/:activityId/stage-access", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const activity = await eventHubRepository.getActivity(req.params.activityId);
    if (activity.event_workspace_id !== req.params.workspaceId) throw new EventHubError("ACTIVITY_WORKSPACE_MISMATCH", "This activity does not belong to this Event Hub", 403);
    const eventDeckId = activity.deck_id || activity.pending_deck_id;
    if (!eventDeckId) throw new EventHubError("EVENT_DECK_REQUIRED", "Selecciona un Deck antes de abrir Event Stage", 409);
    const stageLink = await accessLinkHandlers.createAccessLinkForDeck({ deckId: eventDeckId, role: "stage" });
    await eventHubRepository.grantStageOperatorAccess({ eventStageId: activity.event_stage_id, accessSecret: stageLink.access_token });
    const baseUrl = `${req.protocol}://${req.get("host")}`.replace(/\/$/, "");
    return res.status(201).json({ url: `${baseUrl}/stage/${stageLink.access_token}?eventActivityId=${encodeURIComponent(activity.id)}`, activityId: activity.id, stageId: activity.event_stage_id });
  } catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-stages/:stageId/operator-access", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.status(201).json(await eventHubRepository.grantStageOperatorAccess({
      eventStageId: req.params.stageId,
      accessSecret: req.body?.accessSecret,
      expiresAt: req.body?.expiresAt || null
    }));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.put("/api/admin/event-stages/:stageId/capacity", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json(await eventHubRepository.setStageCapacity({
      eventStageId: req.params.stageId,
      audienceCapacity: req.body?.audienceCapacity
    }));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/event/stages/:stageId/live-sessions", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    await eventHubRepository.authorizeStageOperation({
      eventStageId: req.params.stageId,
      accessSecret: req.headers["x-immersa-event-stage-access"]
    });
    const activity = await eventHubRepository.getActivity(req.body?.eventActivityId);
    if (activity.event_stage_id !== req.params.stageId) {
      throw new EventHubError("ACTIVITY_STAGE_MISMATCH", "This activity does not belong to this Event Stage", 403);
    }
    return res.status(201).json(await eventHubRepository.startLiveSession({ eventActivityId: activity.id }));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/api/event/stage-control/:deckId", requireStageDeck, async (req, res) => {
  if (req.immersaAccess?.accessLink?.commercialDemo) return res.sendStatus(404);
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const control = await eventHubRepository.getStageControlForDeck(req.params.deckId, req.query?.eventActivityId);
    if (!control) return res.status(404).json({ error: "Esta presentación no tiene una actividad Event Hub operable" });
    return res.json(control);
  } catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/polls/:pollId/launch", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubAdminInteractions) return eventHubUnavailable(res);
  try { return res.json(await eventHubAdminInteractions.launch({ eventWorkspaceId: req.params.workspaceId, pollId: req.params.pollId })); }
  catch (error) { return sendEventHubError(res, error); }
});
app.get("/api/admin/event-hubs/:workspaceId/polls/interaction", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubAdminInteractions) return eventHubUnavailable(res);
  try { return res.json(eventHubAdminInteractions.status(req.params.workspaceId)); }
  catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/admin/event-hubs/:workspaceId/polls/close", requireAccount, requireImmersaAdmin, async (req, res) => {
  if (!eventHubAdminInteractions) return eventHubUnavailable(res);
  try { return res.json(eventHubAdminInteractions.close(req.params.workspaceId)); }
  catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/event/stage-control/:deckId/conference/:action", requireStageDeck, async (req, res) => {
  if (req.immersaAccess?.accessLink?.commercialDemo) return res.sendStatus(404);
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const action = String(req.params.action || "");
    if (!new Set(["start", "finish"]).has(action)) {
      throw new EventHubError("INVALID_CONFERENCE_ACTION", "La operación de conferencia no es válida", 400);
    }
    const control = await eventHubRepository.getStageControlForDeck(req.params.deckId, req.query?.eventActivityId);
    if (!control) throw new EventHubError("EVENT_STAGE_CONTROL_NOT_FOUND", "Esta presentación no tiene una actividad Event Hub operable", 404);
    const accessLink = req.immersaAccess?.accessLink;
    await eventHubRepository.authorizeStageOperation({
      eventStageId: control.stageId,
      accessSecret: accessLink?.access_token
    });
    const lifecycleContext = {
      roomKey: getRoomKey(accessLink.session_id, req.params.deckId),
      role: "stage",
      sessionId: accessLink.session_id,
      deckId: req.params.deckId
    };
    if (action === "start") {
      if (control.liveSessionId) {
        return res.json({ liveSessionId: control.liveSessionId, status: "LIVE" });
      }
      const liveSession = await eventHubRepository.startLiveSession({ eventActivityId: control.activityId });
      try {
        await presentationLifecycleRuntime.start(lifecycleContext);
      } catch (error) {
        await eventHubRepository.finishLiveSession(liveSession.id).catch(() => {});
        throw error;
      }
      return res.status(201).json({ liveSessionId: liveSession.id, status: "LIVE" });
    }
    if (!control.liveSessionId) throw new EventHubError("LIVE_SESSION_NOT_FOUND", "No hay una conferencia en vivo para finalizar", 404);
    try {
      await presentationLifecycleRuntime.finish(lifecycleContext);
    } catch (error) {
      if (error?.code !== "NOT_LIVE") throw error;
    }
    await eventHubRepository.finishLiveSession(control.liveSessionId);
    return res.json({ liveSessionId: null, status: "FINISHED" });
  } catch (error) { return sendEventHubError(res, error); }
});
app.post("/api/event/stages/:stageId/live-sessions/:liveSessionId/finish", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    await eventHubRepository.authorizeStageOperation({
      eventStageId: req.params.stageId,
      accessSecret: req.headers["x-immersa-event-stage-access"]
    });
    const liveSession = await eventHubRepository.getLiveSession(req.params.liveSessionId);
    if (liveSession.event_stage_id !== req.params.stageId) {
      throw new EventHubError("LIVE_SESSION_STAGE_MISMATCH", "This LiveSession does not belong to this Event Stage", 403);
    }
    return res.json(await eventHubRepository.finishLiveSession(liveSession.id));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/api/event/public/:publicId", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    return res.json(await eventHubRepository.getPublicQr(req.params.publicId));
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/api/event/public/:publicId/brand-mentions", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const qr = await eventHubRepository.getPublicQr(req.params.publicId);
    res.setHeader("Cache-Control", "no-store");
    if (!sponsorsAvailable(`event:${qr.eventWorkspaceId}`)) return res.json({ brands: [] });
    return res.json(await eventBrandMentionStore.read(qr.eventWorkspaceId));
  } catch (error) { return sendEventHubError(res, error); }
});
app.get("/api/event/public/:publicId/activities", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const qr = await eventHubRepository.getPublicQr(req.params.publicId);
    return res.json({
      event: { title: qr.title, slug: qr.slug },
      audienceLevel: qr.audienceLevel,
      activities: await eventHubRepository.listPublicActivities({
        eventWorkspaceId: qr.eventWorkspaceId,
        audienceLevel: qr.audienceLevel
      })
    });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/event/public/:publicId/registration", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const qr = await eventHubRepository.getPublicQr(req.params.publicId);
    const participant = await eventHubRepository.registerParticipant({
      eventWorkspaceId: qr.eventWorkspaceId,
      registrationKey: req.body?.registrationKey,
      audienceLevel: qr.audienceLevel
    });
    return res.status(201).json({ participantId: participant.id, audienceLevel: participant.audienceLevel, event: { title: qr.title, slug: qr.slug } });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/event/live-sessions/:liveSessionId/enter", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const admission = await eventHubRepository.admitParticipant({
      eventLiveSessionId: req.params.liveSessionId,
      eventParticipantId: req.body?.participantId
    });
    const liveSession = await eventHubRepository.getLiveSession(req.params.liveSessionId);
    const audiencePath = await accessLinkHandlers.publicAudiencePathForDeck(liveSession.deck_id);
    if (!audiencePath) throw new EventHubError("EVENT_DECK_AUDIENCE_LINK_MISSING", "La presentación aún no tiene acceso Público", 409);
    const publicId = await eventHubRepository.getPublicQrForAudience({
      eventWorkspaceId: liveSession.event_workspace_id,
      audienceLevel: admission.audienceLevel || "PAID"
    });
    return res.json({ ...admission, audiencePath, returnPath: publicId ? `/${publicId}` : null });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.post("/api/event/live-sessions/:liveSessionId/status", async (req, res) => {
  if (!eventHubRepository) return eventHubUnavailable(res);
  try {
    const live = await eventHubRepository.isParticipantLiveSessionActive({
      eventLiveSessionId: req.params.liveSessionId,
      eventParticipantId: req.body?.participantId
    });
    return res.json({ live });
  } catch (error) {
    return sendEventHubError(res, error);
  }
});
app.get("/admin/accounts", betterAuthCompatibilityBridge.requirePageAuth(), requireImmersaAdmin, async (_req, res, next) => {
  const accountsPage = path.join(PUBLIC_DIR, "admin", "accounts.html");
  if (!referralRepository && !commercialRepository) return res.sendFile(accountsPage);
  try {
    const html = await fs.promises.readFile(accountsPage, "utf8");
    const links = [
      referralRepository ? '<a href="/admin/referidos">Referidos</a>' : '',
      commercialRepository ? '<a href="/admin/comercial">Comercial</a>' : '',
      globalImpact ? '<a href="/admin/global-impact">Global Impact</a>' : ''
    ];
    return res.type("html").send(html.replace("</nav>", links.join("") + "</nav>"));
  } catch (error) {
    return next(error);
  }
});
if (globalImpact) {
  const impact = createGlobalImpactHandlers(globalImpact, commercialRepository);
  app.get("/admin/global-impact", betterAuthCompatibilityBridge.requirePageAuth(), requireImmersaAdmin, (_req, res) => {
    res.set("Cache-Control", "no-store");
    res.sendFile(path.join(__dirname, "global-impact", "index.html"));
  });
  app.get("/api/admin/global-impact", requireAccount, requireImmersaAdmin, impact.json);
  app.get("/api/admin/global-impact.xlsx", requireAccount, requireImmersaAdmin, impact.excel);
}
app.get("/admin/event-hub", betterAuthCompatibilityBridge.requirePageAuth(), requireImmersaAdmin, (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, "admin", "event-hub.html"));
});
async function requireOwnedOrPublishedSession(req, res, next) {
  const requestedSessionId = String(req.body?.session_id || "").trim();
  const published = await readSystemDemoManifest(DATA_DECKS_DIR, DEMO_PUBLISHED_DECK_ID).catch(() => null);
  if (published && requestedSessionId && demoSessionIdForAccount(req.accountContext) === requestedSessionId) {
    req.ownedDeckId = DEMO_PUBLISHED_DECK_ID;
    return next();
  }
  if (isImmersaAdmin(req.accountContext)) {
    const master = await readSystemDemoManifest(DATA_DECKS_DIR, DEMO_MASTER_DECK_ID).catch(() => null);
    if (requestedSessionId && manifestSessionId(master) === requestedSessionId) {
      req.ownedDeckId = DEMO_MASTER_DECK_ID;
      return next();
    }
  }
  return betterAuthCompatibilityBridge.requireOwnedSession(req, res, next);
}
function requireDeckFeature(feature) {
  return async (req, res, next) => {
    try {
      const deckId = req.immersaAccess?.deck?.deckId || req.params?.deckId;
      const demo = req.immersaAccess?.accessLink?.commercialDemo;
      const access = demo ? demoFeatureAccess(demo) : await getDeckFeatureAccess(deckId, { link: req.immersaAccess?.accessLink });
      const allowed = feature === PING ? canUsePing(access) : canUseFeature(access, feature);
      if (!allowed) {
        return res.status(403).json({ error: "Disponible en planes de pago", code: "PLAN_FEATURE_LOCKED", feature });
      }
      req.immersaFeatureAccess = access;
      return next();
    } catch (error) {
      console.error("Unable to validate plan feature", error);
      return res.status(503).json({ error: "No se pudo validar el plan" });
    }
  };
}
async function requireRequestedRoleFeature(req, res, next) {
  const role = String(req.body?.role || "").trim();
  if (role !== "stage") return next();
  try {
    const deckId = req.ownedDeckId;
    const access = await getStageFeatureAccess(deckId);
    if (canUseFeature(access, CAPABILITIES.ACCESS_BACKSTAGE)) return next();
    return res.status(403).json({
      error: "BACKSTAGE está disponible desde SPEAKER",
      code: "PLAN_FEATURE_LOCKED",
      feature: CAPABILITIES.ACCESS_BACKSTAGE
    });
  } catch (error) {
    console.error("Unable to validate role access", error);
    return res.status(503).json({ error: "No se pudo validar el plan" });
  }
}
function requireDeckConfigurationWrite(req, res, next) {
  return (async () => {
    try {
      const deckId = req.immersaAccess?.deck?.deckId || req.params?.deckId;
      if (deckId === DEMO_PUBLISHED_DECK_ID) {
        return res.status(403).json({ error: "El Deck Demo publicado es de solo lectura", code: "SYSTEM_DEMO_IMMUTABLE" });
      }
      const access = await getDeckFeatureAccess(deckId);
      const current = await deckInteractionHandlers.readDeckConfig(deckId);
      const unavailable = changedDeckCapabilities(req.body, current)
        .find((capability) => !canUseFeature(access, capability));
      if (unavailable) {
        return res.status(403).json({
          error: "Esta función no está disponible en tu plan",
          code: "PLAN_FEATURE_LOCKED",
          feature: unavailable
        });
      }
      req.immersaFeatureAccess = access;
      return next();
    } catch (error) {
      console.error("Unable to validate Deck configuration access", error);
      return res.status(503).json({ error: "No se pudo validar el plan" });
    }
  })();
}
function requireAccountOrControllerDeck(req, res, next) {
  if (String(req.headers["x-immersa-access-token"] || "").trim()) {
    return requireControllerDeck(req, res, next);
  }
  return betterAuthCompatibilityBridge.attachOptionalAccount(req, res, () => {
    if (req.accountContext) return requireOwnedDeck(req, res, next);
    return requireControllerDeck(req, res, next);
  });
}
function publishedDemoSlideIds(manifest) {
  return (Array.isArray(manifest?.slides) ? manifest.slides : []).map((slide, index) =>
    String(slide?.id || "slide-" + String(index + 1).padStart(3, "0"))
  );
}
async function handleDemoSessionSlideVisibility(req, res) {
  try {
    if (req.params.deckId !== DEMO_PUBLISHED_DECK_ID || req.immersaAccess?.deck?.deckId !== DEMO_PUBLISHED_DECK_ID) {
      return res.status(404).json({ error: "Deck Demo no encontrado" });
    }
    const manifest = await readSystemDemoManifest(DATA_DECKS_DIR, DEMO_PUBLISHED_DECK_ID);
    if (!manifest) return res.status(404).json({ error: "Deck Demo no encontrado" });
    const sessionId = req.immersaAccess?.accessLink?.session_id;
    const slideIds = publishedDemoSlideIds(manifest);
    const publishedConfig = req.method === "GET"
      ? await deckInteractionHandlers.readDeckConfig(DEMO_PUBLISHED_DECK_ID)
      : null;
    const hiddenSlideIds = req.method === "PUT"
      ? demoSessionVisibilityStore.set(sessionId, req.body?.hidden_slide_ids, slideIds)
      : demoSessionVisibilityStore.get(sessionId, slideIds, publishedConfig?.hidden_slide_ids);
    return res.json({ deck_id: DEMO_PUBLISHED_DECK_ID, hidden_slide_ids: hiddenSlideIds });
  } catch (error) {
    const status = Number(error.statusCode) || 500;
    if (status >= 500) console.error("Unable to update Demo session slide visibility", error);
    return res.status(status).json({ error: error.message || "No se pudo actualizar la visibilidad del Demo" });
  }
}
app.get("/api/decks", requireAccount, async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");
    const ownedDeckIds = await betterAuthCompatibilityBridge.listDeckIds(req);
    const visibleDeckIds = [...ownedDeckIds];
    const published = await readSystemDemoManifest(DATA_DECKS_DIR, DEMO_PUBLISHED_DECK_ID);
    if (published) visibleDeckIds.push(DEMO_PUBLISHED_DECK_ID);
    if (isImmersaAdmin(req.accountContext)) visibleDeckIds.push(DEMO_MASTER_DECK_ID);
    const visibleDecks = await listDecks(visibleDeckIds);
    await Promise.all(visibleDecks.map(async (deck) => {
      if (!await deckSponsorsAvailable(deck.deckId)) deck.sponsorsAvailable = false;
    }));
    const publishedDeck = visibleDecks.find((deck) => deck.deckId === DEMO_PUBLISHED_DECK_ID);
    if (publishedDeck) publishedDeck.session_id = demoSessionIdForAccount(req.accountContext);
    if (isImmersaAdmin(req.accountContext) && !visibleDecks.some((deck) => deck.deckId === DEMO_MASTER_DECK_ID)) {
      visibleDecks.unshift({
        deckId: DEMO_MASTER_DECK_ID,
        title: "Deck Demo Maestro",
        status: "not_created",
        conversionStatus: "missing",
        slides: 0,
        slideCount: 0,
        sourceSizeBytes: 0,
        systemDemo: true,
        demoRole: "master",
        missing: true,
        immutable: false
      });
    }
    res.json(visibleDecks);
  } catch (error) {
    console.error("Unable to list decks", error);
    res.status(500).json({ error: "Unable to list decks" });
  }
});
app.get("/api/account/plan-options", requireAccount, async (req, res) => {
  try {
    const workspace = req.accountContext.workspace;
    const [terms, business] = await Promise.all([
      commercialRepository?.readCatalog(),
      businessBenefits?.activeSeatForWorkspace(workspace.id)
    ]);
    res.set("Cache-Control", "no-store");
    res.json(planOverview(terms?.catalog, business, workspace.plan));
  } catch (error) {
    console.error("Unable to load plan options", error);
    res.status(500).json({ error: "No se pudieron consultar las capacidades de los planes." });
  }
});
app.get("/api/account/plan", requireAccount, async (req, res) => {
  try {
    await synchronizeWorkspaceStorageSizes(req);
    res.json({
      ...await betterAuthCompatibilityBridge.getPlanUsage(req),
      admin: isImmersaAdmin(req.accountContext)
    });
  } catch (error) {
    console.error("Unable to load account plan", error);
    res.status(500).json({ error: "Unable to load account plan" });
  }
});
app.get("/api/admin/accounts", requireAccount, requireImmersaAdmin, async (_req, res) => {
  try {
    res.set("Cache-Control", "no-store");
    res.json({ accounts: await betterAuthCompatibilityBridge.listAdminAccounts() });
  } catch (error) {
    console.error("Unable to list Immersa accounts", error);
    res.status(500).json({ error: "No se pudieron cargar las cuentas" });
  }
});
app.put("/api/admin/accounts/:workspaceId/plan", requireAccount, requireImmersaAdmin, async (req, res) => {
  try {
    const workspaceId = String(req.params.workspaceId || "").trim();
    const deckIds = new Set(await betterAuthCompatibilityBridge.listWorkspaceDeckIds(workspaceId));
    const active = Array.from(sessions.values()).some((session) => (
      deckIds.has(String(session.deckId))
      && !session.inactivityShutdownAt
      && (session.presenterConnected || session.stageConnected || session.screenConnected || session.audience.size > 0)
    ));
    if (active) return res.status(409).json({ error: "No puedes cambiar el plan durante una presentación activa", code: "ACTIVE_PRESENTATION" });
    await billingRuntime.service.assertManualPlanChangeAllowed(workspaceId, req.body?.plan);
    res.json(await betterAuthCompatibilityBridge.changeWorkspacePlan(req, {
      workspaceId,
      plan: req.body?.plan,
      note: req.body?.note
    }));
  } catch (error) {
    const status = Number(error.statusCode) || 500;
    if (status >= 500) console.error("Unable to change Immersa plan", error);
    res.status(status).json({
      error: error.publicMessage || error.message || "No se pudo cambiar el plan",
      code: error.code || "PLAN_CHANGE_FAILED",
      details: error.details || null
    });
  }
});
app.post("/api/admin/accounts/:workspaceId/downgrade-email", requireAccount, requireImmersaAdmin, async (req, res) => {
  try {
    const emailNotification = await betterAuthCompatibilityBridge.resendWorkspaceDowngradeEmail(String(req.params.workspaceId || "").trim());
    res.status(["sent", "already_sent"].includes(emailNotification?.status) ? 200 : 502).json({ emailNotification });
  } catch (error) {
    console.error("Unable to resend Immersa downgrade notification", error);
    res.status(500).json({
      error: "No se pudo reenviar el correo",
      emailNotification: { status: "failed", detail: String(error?.message || error).slice(0, 300) }
    });
  }
});
app.get("/api/account/profile", requireAccount, profileHandlers.getProfile);
app.put("/api/account/profile", requireAccount, profileHandlers.saveProfile);
app.post("/api/account/profile/photo", requireAccount, profileHandlers.uploadPhoto);
app.delete("/api/account/profile/photo", requireAccount, profileHandlers.deletePhoto);
app.use(createCatalogRouter({
  store: liveShopCatalog, requireAccount, requireOwnedDeck, requireAccountAdjustmentCleared,
  couponImageProduct: liveShopRuntime.couponImageProduct
}));
app.use(createDeckSpeakersHttp({store:deckSpeakersStore,enabled:deckSpeakersEnabled,
  owner:[...requireDeckAccount,requireAccountAdjustmentCleared],account:requireAccount,
  legacyProfile:profileHandlers.getDeckSpeakerProfile}));
app.use(createSelfieCollectionHttp({ store: pingCollectionStore,
  base: '/api/admin/selfie/ping', collectionId: () => 'ping', owner: [requireAccount, requireImmersaAdmin] }));
app.use(createSelfieCollectionHttp({ store: selfieCollectionStore,
  owner: [...requireDeckAccount, requireAccountAdjustmentCleared, requireDeckFeature(PING)] }));
app.get("/api/demo-session/decks/:deckId/slide-visibility", requireControllerDeck, handleDemoSessionSlideVisibility);
app.put("/api/demo-session/decks/:deckId/slide-visibility", requireControllerDeck, handleDemoSessionSlideVisibility);
app.get("/api/decks/:deckId/interactions", deckInteractionHandlers.getInteractions);
app.get("/api/decks/:deckId/participation-access", ...requireDeckAccount, async (req, res, next) => {
  try {
    const access = await getDeckFeatureAccess(req.params.deckId);
    const capabilities = [
      CAPABILITIES.POLLS_CONFIGURE, CAPABILITIES.TRIVIA_RUN,
      CAPABILITIES.ASSESSMENTS_RUN, CAPABILITIES.MULTILANGUAGE_MANAGE,
      CAPABILITIES.ACCESS_BACKSTAGE, CAPABILITIES.METRICS_BASIC, CAPABILITIES.METRICS_EXPORT
    ];
    const business = access.commercialBusiness;
    return res.set("Cache-Control", "no-store").json({
      capabilities: {
        ...Object.fromEntries(capabilities.map((key) => [key, canUseFeature(access, key)])),
        [PING]: canUsePing(access),
        ...(pulseRepository ? { [PULSE]: canUseFeature(access, CAPABILITIES.METRICS_BASIC) } : {})
      },
      ...(business ? { business: { plan: business.plan, connections: business.connections } } : {})
    });
  } catch (error) {
    return next(error);
  }
});
app.get("/api/decks/:deckId/audiovisual-library", deckInteractionHandlers.getDeckAudiovisualLibrary);
app.put("/api/decks/:deckId/interactions", requireAccountOrControllerDeck, requireAccountAdjustmentCleared, requireDeckConfigurationWrite, deckInteractionHandlers.putInteractions);
app.get("/api/audiovisual-library", (_req, res) => res.json({ resources: listAudiovisualResources() }));
app.post("/api/decks/:deckId/knowledge-questions/:questionId/image", ...requireDeckAccount, requireAccountAdjustmentCleared, requireDeckFeature(CAPABILITIES.TRIVIA_RUN), deckInteractionHandlers.uploadQuestionImage);
if (audienceRegistrationHandlers) {
  app.get("/api/decks/:deckId/audience-registration", ...requireDeckAccount, audienceRegistrationHandlers.read);
  app.put("/api/decks/:deckId/audience-registration", ...requireDeckAccount, requireAccountAdjustmentCleared, audienceRegistrationHandlers.save);
}
app.post("/api/audience/:public_id/registration", accessLinkHandlers.registerPublicAudience);
if (crowdLab) rushSponsors.mount(app,
  [...requireDeckAccount, requireDeckFeature(CAPABILITIES.GAMES_RUN), requireDeckSponsors],
  [...requireDeckAccount, requireAccountAdjustmentCleared, requireDeckFeature(CAPABILITIES.GAMES_RUN), requireDeckSponsors], requireDeckSponsors);
app.get("/api/decks/:deckId/brand-mentions", ...requireDeckAccount, requireDeckSponsors, brandMentionHandlers.getConfig);
app.post("/api/decks/:deckId/brand-mentions", ...requireDeckAccount, requireDeckSponsors, requireAccountAdjustmentCleared, brandMentionHandlers.createBrand);
app.put("/api/decks/:deckId/brand-mentions/order", ...requireDeckAccount, requireDeckSponsors, requireAccountAdjustmentCleared, brandMentionHandlers.reorderBrands);
app.put("/api/decks/:deckId/brand-mentions/:brandId", ...requireDeckAccount, requireDeckSponsors, requireAccountAdjustmentCleared, brandMentionHandlers.updateBrand);
app.delete("/api/decks/:deckId/brand-mentions/:brandId", ...requireDeckAccount, requireDeckSponsors, requireAccountAdjustmentCleared, brandMentionHandlers.deleteBrand);
app.get("/api/decks/:deckId/qna/history", ...requireDeckAccount, requireDeckFeature(CAPABILITIES.METRICS_BASIC), qnaHistoryHandlers.listHistory);
app.get("/api/decks/:deckId/knowledge-activities/history", ...requireDeckAccount, requireDeckFeature(CAPABILITIES.METRICS_EXPORT), knowledgeActivityHistoryHandlers.listHistory);
if (sessionDataHandlers) {
  app.get("/api/decks/:deckId/metrics/sessions/:sessionId/summary", ...requireDeckAccount,
    requireDeckFeature(CAPABILITIES.METRICS_BASIC), sessionDataHandlers.summary);
  app.get("/api/decks/:deckId/metrics/sessions/:sessionId/export", ...requireDeckAccount,
    requireDeckFeature(CAPABILITIES.METRICS_EXPORT), sessionDataHandlers.export);
}
if (pulseRepository) {
  app.get("/api/decks/:deckId/metrics/sessions/:sessionId/pulse", ...requireDeckAccount,
    requireDeckFeature(CAPABILITIES.METRICS_BASIC), async (req, res, next) => {
      try {
        res.set("Cache-Control", "no-store");
        const pulse = await pulseRepository.details(req.params.deckId, req.params.sessionId);
        if (!pulse) return res.sendStatus(404);
        res.json(pulse);
      } catch (error) { next(error); }
    });
}
if (presentationMetricsHandlers) {
  app.get("/api/decks/:deckId/metrics/sessions/:sessionId/engagement", ...requireDeckAccount,
    requireDeckFeature(CAPABILITIES.METRICS_BASIC), createEngagementHandler(audienceEngagementRepository));
  app.get("/api/decks/:deckId/metrics/basic", ...requireDeckAccount, requireDeckFeature(CAPABILITIES.METRICS_BASIC), presentationMetricsHandlers.listDeckSessions);
}
function requireOrganizerDeck(req, res, next) {
  if (isSystemDemoDeckId(req.params.deckId)) {
    return res.status(403).json({ code: "SYSTEM_DEMO_IMMUTABLE", error: "El organizador está disponible para Decks de tu cuenta." });
  }
  return next();
}

function sendSlideOrderError(res, error) {
  const status = error.statusCode || (error.code === "ENOENT" ? 404 : 500);
  if (status >= 500) console.error("Unable to manage slide order", error);
  const message = status >= 500 ? "No se pudieron guardar o leer los slides."
    : status === 404 ? "Deck no encontrado." : error.publicMessage || error.message;
  return res.status(status).json({ error: message, code: status < 500 ? error.code : undefined });
}

function organizerSlideList({ manifest, revision, englishRevision, englishSlides }) {
  const slides = Array.isArray(manifest.slides) ? manifest.slides : [];
  const ids = slideIds(slides);
  return {
    revision, locales: manifest.locales, englishRevision,
    english: [...englishSlides].map(([id, { mode }]) => ({ id, mode })),
    slides: slides.map((slide, index) => ({ ...slide, id: ids[index] }))
  };
}

async function assertSlideOrderEditable(deckId, joining) {
  const rooms = io.of("/").adapter.rooms;
  const inUse = [...sessions].some(([roomKey, session]) => session.deckId === deckId
    && (rooms.get(roomKey)?.size || session.recordingPresentationId || session.nonRecordingLifecycle?.mode === "live"));
  if (joining() || inUse || await presentationMetricsRepository?.hasLiveDeckSession(deckId)) {
    throw Object.assign(new Error("Cierra Speaker, Stage, Pantalla y Público y finaliza la sesión antes de guardar el orden."), {
      statusCode: 409, code: "DECK_IN_USE"
    });
  }
}

app.get("/api/decks/:deckId/slide-order", ...requireDeckAccount, requireOrganizerDeck, async (req, res) => {
  try {
    const { deckDir } = resolveDataDeckDirForDelete(req.params.deckId);
    const state = await readDeckSlideOrder(deckDir);
    return res.set("Cache-Control", "no-store").json(organizerSlideList(state));
  } catch (error) {
    return sendSlideOrderError(res, error);
  }
});

app.get("/api/decks/:deckId/locales/en/slide-preview", ...requireDeckAccount, requireOrganizerDeck,
  requireDeckFeature(CAPABILITIES.MULTILANGUAGE_MANAGE), async (req, res) => {
    try {
      const { deckDir } = resolveDataDeckDirForDelete(req.params.deckId);
      const asset = englishSlidePreview(await readDeckSlideOrder(deckDir), String(req.query.slideId || ""));
      if (!asset) return res.sendStatus(404);
      return res.set("Cache-Control", "no-store").sendFile(asset, { root: deckDir });
    } catch (error) {
      return sendSlideOrderError(res, error);
    }
  });
app.put("/api/decks/:deckId/slide-order", ...requireDeckAccount, requireAccountAdjustmentCleared, requireOrganizerDeck,
  receiveSlideImages(DATA_TMP_DIR, async (req, res) => {
    try {
      const { deckId, deckDir } = resolveDataDeckDirForDelete(req.params.deckId);
      let draft = req.body;
      if (req.slideUploadDir) {
        try { draft = JSON.parse(req.body.draft); }
        catch {
          return res.status(400).json({ code: "INVALID_SLIDE_ORDER", error: "El borrador de slides no es válido." });
        }
      }
      if (draft?.englishChanges !== undefined || req.files?.some(file => file.fieldname.startsWith("en:"))) {
        const access = await getDeckFeatureAccess(deckId);
        if (!canUseFeature(access, CAPABILITIES.MULTILANGUAGE_MANAGE)) {
          return res.status(403).json({ error: "Tu plan no incluye versiones en otros idiomas." });
        }
      }
      const saved = await deckSlideOrderGate.publish(deckId, async joining => {
        const releaseLock = await acquireDeckReplacementLock(DATA_TMP_DIR, deckId);
        try {
          const guard = () => assertSlideOrderEditable(deckId, joining);
          await guard();
          return await saveDeckSlideOrder(deckDir, {
            expectedRevision: draft?.revision,
            expectedEnglishRevision: draft?.englishRevision,
            englishChanges: draft?.englishChanges,
            ids: draft?.slideIds,
            editImages: Boolean(req.slideUploadDir || draft?.editImages === true),
            confirmedVideoDeletes: draft?.confirmedVideoDeletes,
            files: req.files || [],
            stageDir: req.slideUploadDir,
            measureStorage: directorySizeBytes,
            accountForStorage: sourceSizeBytes => betterAuthCompatibilityBridge.replaceDeckSource(req, { deckId, sourceSizeBytes }),
            rollbackStorage: sourceSizeBytes => betterAuthCompatibilityBridge.setDeckSourceSize(req, deckId, sourceSizeBytes),
            beforePublish: guard
          });
        } finally {
          await releaseLock().catch(error => console.error("Unable to release Deck change lock", error));
        }
      });
      delete deckSlideCounts[deckId];
      return res.json(organizerSlideList(saved));
    } catch (error) {
      return sendSlideOrderError(res, error);
    }
  }, sendSlideOrderError)
);

app.post(
  "/api/decks/:deckId/replace",
  ...requireDeckAccount,
  requireAccountAdjustmentCleared,
  createDeckReplacementHandler({
    beforeDeckSwap: ({ deck }) => assertDeckCanBeReplaced(deck.deckId),
    onDeckReplaced: async ({ req, deck }) => {
      if (deck.deckId === DEMO_MASTER_DECK_ID) {
        await decorateMasterManifest(DATA_DECKS_DIR);
        delete deckSlideCounts[deck.deckId];
        return null;
      }
      const result = await betterAuthCompatibilityBridge.replaceDeckSource(req, deck);
      delete deckSlideCounts[deck.deckId];
      return result;
    }
  })
);
app.post("/api/decks/:deckId/locales/en", ...requireDeckAccount, requireAccountAdjustmentCleared,
  requireDeckFeature(CAPABILITIES.MULTILANGUAGE_MANAGE),
  createLocaleVariantUploadHandler({
    onDeckChanged: ({ req, deck }) => betterAuthCompatibilityBridge.replaceDeckSource(req, deck)
  }));
app.get("/api/decks/:deckId/locales", ...requireDeckAccount,
  requireDeckFeature(CAPABILITIES.MULTILANGUAGE_MANAGE), async (req, res) => {
    try {
      const manifest = await readManifest(req.params.deckId);
      res.json({ baseLocale: "es", en: manifest.locales?.en || null });
    } catch (_error) { res.status(404).json({ error: "Deck no encontrado" }); }
  });
app.patch("/api/decks/:deckId/locales/en", ...requireDeckAccount, requireAccountAdjustmentCleared,
  requireDeckFeature(CAPABILITIES.MULTILANGUAGE_MANAGE),
  createLocaleVariantMutationHandler("toggle", { onDeckChanged: ({ req, deck }) => betterAuthCompatibilityBridge.replaceDeckSource(req, deck) }));
app.delete("/api/decks/:deckId/locales/en", ...requireDeckAccount, requireAccountAdjustmentCleared,
  requireDeckFeature(CAPABILITIES.MULTILANGUAGE_MANAGE),
  createLocaleVariantMutationHandler("delete", { onDeckChanged: ({ req, deck }) => betterAuthCompatibilityBridge.replaceDeckSource(req, deck) }));
app.post("/api/decks/:deckId/replacement-review", ...requireDeckAccount, requireAccountAdjustmentCleared, async (req, res) => {
  try {
    res.json(await markDeckAssociationsReviewed(req.params.deckId));
  } catch (error) {
    const statusCode = error.statusCode || (error.code === "ENOENT" ? 404 : 500);
    if (statusCode >= 500) console.error("Unable to mark replacement associations reviewed", error);
    res.status(statusCode).json({ error: statusCode === 404 ? "Deck not found" : "Unable to update presentation review" });
  }
});
app.put("/api/decks/:deckId/title", ...requireDeckAccount, requireAccountAdjustmentCleared, async (req, res) => {
  try {
    if (isSystemDemoDeckId(req.params.deckId)) return res.status(409).json({ error: "El nombre del Deck Demo es administrado por IMMERSA" });
    res.json(await renameDeck(req.params.deckId, req.body?.title));
  } catch (error) {
    const statusCode = error.statusCode || (error.code === "ENOENT" ? 404 : 500);
    if (statusCode >= 500) console.error("Unable to rename deck", error);
    res.status(statusCode).json({ error: statusCode === 400 ? "Escribe un nombre de hasta 120 caracteres" : statusCode === 404 ? "Deck not found" : "Unable to rename presentation" });
  }
});
app.put("/api/decks/:deckId/transition", ...requireDeckAccount, requireAccountAdjustmentCleared, async (req, res) => {
  try {
    if (isSystemDemoDeckId(req.params.deckId)) return res.status(409).json({ error: "La transición del Deck Demo es administrada por IMMERSA" });
    res.json(await updateDeckSlideTransition(req.params.deckId, req.body?.slideTransition));
  } catch (error) {
    const statusCode = error.statusCode || (error.code === "ENOENT" ? 404 : 500);
    if (statusCode >= 500) console.error("Unable to update Deck slide transition", error);
    res.status(statusCode).json({ error: statusCode === 400 ? "Selecciona una transición válida" : statusCode === 404 ? "Deck not found" : "Unable to update slide transition" });
  }
});
app.delete("/api/decks/:deckId", ...requireDeckAccount, async (req, res) => {
  try {
    if (isSystemDemoDeckId(req.params.deckId)) return res.status(409).json({ error: "El Deck Demo no puede eliminarse" });
    const deckId = await deleteDataDeck(req.params.deckId);
    await betterAuthCompatibilityBridge.unregisterDeck(req, deckId);
    if(deckSpeakersEnabled())await deckSpeakersStore.removeDeck(deckId).catch(error=>console.warn("Unable to remove pilot Deck profiles",error.code||"UNKNOWN"));
    if (liveShopEnabled()) await liveShopCatalog.removeDeck(deckId).catch(error => console.warn("Unable to remove Live Shop catalog", error.code));
    res.json({ ok: true, deckId });
  } catch (error) {
    const statusCode = error.statusCode || 500;
    if (statusCode >= 500) console.error("Unable to delete deck", error);
    res.status(statusCode).json({ error: statusCode === 404 ? "Deck not found" : statusCode === 400 ? "Invalid deck id" : statusCode === 409 ? error.publicMessage : "Unable to delete deck" });
  }
});
app.post("/api/admin/demo/master", requireAccount, requireImmersaAdmin, createUploadHandler({
  fixedDeckId: DEMO_MASTER_DECK_ID,
  decorateManifest: ({ manifest }) => ({
    ...manifest,
    deckId: DEMO_MASTER_DECK_ID,
    title: "Deck Demo Maestro",
    systemDemo: { role: "master", editableBy: "immersa-admin" },
    slides: (Array.isArray(manifest.slides) ? manifest.slides : []).map((slide) => ({ ...slide, planLevel: null }))
  })
}));
app.put("/api/admin/demo/slides/:slideId/plan", requireAccount, requireImmersaAdmin, async (req, res) => {
  try {
    const manifest = await updateMasterSlidePlan(DATA_DECKS_DIR, req.params.slideId, req.body?.planLevel);
    res.json({ ok: true, slideId: req.params.slideId, planLevel: manifest.slides.find((slide) => String(slide.id) === String(req.params.slideId))?.planLevel });
  } catch (error) {
    res.status(error.statusCode || 500).json({ error: error.message || "No se pudo asignar el nivel" });
  }
});
app.post("/api/admin/demo/publish", requireAccount, requireImmersaAdmin, async (_req, res) => {
  try {
    const manifest = await publishMasterDeck(DATA_DECKS_DIR);
    delete deckSlideCounts[DEMO_PUBLISHED_DECK_ID];
    res.json(manifestSummary(manifest));
  } catch (error) {
    const payload = { error: error.message || "No se pudo publicar el Deck Demo" };
    if (error.code) payload.code = error.code;
    if (error.unassignedSlides) payload.unassignedSlides = error.unassignedSlides;
    res.status(error.statusCode || 500).json(payload);
  }
});
app.post("/api/access-links", requireAccount, requireAccountAdjustmentCleared, requireOwnedOrPublishedSession, requireRequestedRoleFeature, accessLinkHandlers.createAccessLink);
app.get("/api/access-links/:access_token", accessLinkHandlers.resolveAccessLink);
app.get("/api/open/:access_token", accessLinkHandlers.openPresentation);
app.get("/api/qna/export/:access_token", accessLinkHandlers.guardAccessRoles(["speaker"]), requireDeckFeature(CAPABILITIES.METRICS_EXPORT), qnaHistoryHandlers.exportDeck);
app.get(
  "/api/knowledge-activities/:executionId/export/:access_token",
  accessLinkHandlers.guardAccessRoles(["speaker"]),
  requireDeckFeature(CAPABILITIES.METRICS_EXPORT),
  knowledgeActivityHistoryHandlers.exportExecution
);
app.delete("/api/qna/history/:access_token", accessLinkHandlers.guardAccessRoles(["speaker"]), requireDeckFeature(CAPABILITIES.METRICS_BASIC), qnaHistoryHandlers.clearHistory);
app.get("/guest/:token", liveGuests.openGuest);
app.get("/speaker/:access_token", accessLinkHandlers.openRole("speaker", "presenter"));
app.get("/presenter/:access_token", accessLinkHandlers.openRole("speaker", "presenter"));
app.get("/stage/:access_token", accessLinkHandlers.openRole("stage", "stage"));
app.get("/audience/:access_token", accessLinkHandlers.openRole("audience", "audience"));
app.get("/screen/:access_token", accessLinkHandlers.openRole("screen", "screen"));
app.get("/viewer/:access_token", accessLinkHandlers.openRole("viewer", "viewer"));
app.get("/api/conversion-health", async (_req, res) => {
  try {
    res.json(await conversionHealth());
  } catch (error) {
    console.error("Unable to check conversion health", error);
    res.status(500).json({ error: "Unable to check conversion health" });
  }
});
const newDeckHooks = {
  onDeckCreateStart: ({ req, deck }) => reserveUploadedDeck(req, deck),
  onDeckCreateFinalized: ({ req, deck }) => betterAuthCompatibilityBridge.replaceDeckSource(req, deck),
  onDeckCreateFailed: ({ req, deck }) => betterAuthCompatibilityBridge.unregisterDeck(req, deck.deckId, { recordImpact: false })
};
app.post("/api/upload-pptx", requireAccount, requireAccountAdjustmentCleared, createUploadHandler(newDeckHooks));
app.post("/api/upload-slide-images", requireAccount, requireAccountAdjustmentCleared,
  receiveSlideImages(DATA_TMP_DIR, async (req, res) => {
    const summary = await createImageDeck({ req, stageDir: req.slideUploadDir, files: req.files || [], ...newDeckHooks });
    return res.status(201).json(summary);
  }, sendSlideOrderError)
);
app.get("/presenter", accessLinkHandlers.guardLegacyRoute("speaker", "presenter"), (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "presenter", "index.html")));
app.get("/screen", accessLinkHandlers.guardLegacyRoute("screen", "screen"), (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "screen", "index.html")));
app.get("/viewer", accessLinkHandlers.guardLegacyRoute("viewer", "viewer"), (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "screen", "index.html")));
app.get("/stage", accessLinkHandlers.guardLegacyRoute("stage", "stage"), (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "stage", "index.html")));
app.get("/audience", accessLinkHandlers.guardLegacyRoute("audience", "audience"), (_req, res) => res.sendFile(path.join(PUBLIC_DIR, "audience", "index.html")));
app.get("/audience/tutorial-v1.html", (_req, res) => {
  if (!audienceTutorialEnabled) return res.sendStatus(404);
  res.sendFile(path.join(PUBLIC_DIR, "audience", "tutorial-v1.html"), { maxAge: "1h" });
});
app.get("/assets/games/breakout/intro.mp4", (_req, res) => {
  res.set("Cache-Control", "no-store");
  res.type("video/mp4");
  res.sendFile(path.join(PUBLIC_DIR, "assets", "games", "breakout", "intro.mp4"));
});
app.get("/p_evt_:eventPublicId", async (req, res, next) => {
  if (!eventHubRepository) return next();
  const publicId = `p_evt_${String(req.params.eventPublicId || "")}`;
  try {
    await eventHubRepository.getPublicQr(publicId);
    const html = await fs.promises.readFile(path.join(PUBLIC_DIR, "event", "index.html"), "utf8");
    const context = JSON.stringify({ publicId }).replace(/</g, "\\u003c");
    return res.type("html").send(html.replace("window.IMMERSA_EVENT_PUBLIC = null;", `window.IMMERSA_EVENT_PUBLIC = ${context};`));
  } catch (error) {
    if (error instanceof EventHubError && error.code === "EVENT_QR_NOT_FOUND") return next();
    return sendEventHubError(res, error);
  }
});
app.get("/event-hubs/:workspaceId/brand-assets/:fileName", async (req, res) => {
  if (!eventHubRepository) return res.sendStatus(404);
  if (!sponsorsAvailable(`event:${req.params.workspaceId}`)) return res.sendStatus(404);
  try {
    await eventHubRepository.getHub(req.params.workspaceId);
    const asset = eventBrandMentionStore.assetPath(req.params.workspaceId, req.params.fileName);
    if (!asset) return res.sendStatus(404);
    return res.sendFile(asset, (error) => { if (error && !res.headersSent) res.sendStatus(error.code === "ENOENT" ? 404 : 500); });
  } catch (error) { return sendEventHubError(res, error); }
});
app.get("/:public_id", accessLinkHandlers.openPublicAudience);
app.use(express.static(PUBLIC_DIR));

io.use(betterAuthCompatibilityBridge.socketMiddleware);
io.on("connection", (socket) => {
  eventHubAdminInteractions?.attach(socket);
  let fullWatchRoom = null;
  if (businessBenefits) socket.on("full:watch", async (input = {}) => {
    const { id, role, proof } = input || {};
    try {
      const row = await businessBenefits.fullRoom(id);
      if (!row || !validRoomProof(row, role, proof)) return socket.emit("full:unavailable");
      const room = fullWatcherRoom(id, role);
      if (fullWatchRoom && fullWatchRoom !== room) return socket.emit("full:unavailable");
      fullWatchRoom = room;
      await socket.join(room);
      // Read after subscribing so a switch racing the initial join is visible.
      const current = await businessBenefits.fullRoom(id);
      if (current) socket.emit("full:state", await fullRoomState(current, role));
    } catch (error) {
      console.error("[full] No se pudo abrir el evento", error);
      socket.emit("full:unavailable");
    }
  });
  let currentRoomKey = null;
  let currentRole = null;
  let currentSessionId = null;
  let currentDeckId = null;
  let currentRoleToken = "";
  let viewportAuthorization;
  let currentAudienceId = null;
  let currentFeatureAccess = featureAccessForPlan("FREE");
  let currentBusinessAccessVersion;
  let currentCommercialDemo = null;
  let currentTutorialAvailable = false;
  let demoExpiryTimer = null;
  let eventExpiryTimer = null;

  function expireCommercialEvent(endsAt) {
    const remaining = endsAt - Date.now();
    if (remaining <= 0) return socket.disconnect(true);
    eventExpiryTimer = setTimeout(() => expireCommercialEvent(endsAt), Math.min(remaining, 2_147_483_647));
    eventExpiryTimer.unref();
  }

  socket.use(([eventName], next) => {
    const scoped = currentFeatureAccess.commercialEvent || currentFeatureAccess.commercialBusiness;
    if (scoped?.endsAt <= Date.now()) return socket.disconnect(true);
    if (currentRoomKey && getSessionByRoomKey(currentRoomKey)?.businessAccessChanged !== currentBusinessAccessVersion) {
      return socket.disconnect(true);
    }
    if (getSessionByRoomKey(currentRoomKey)?.retiredFull) return socket.disconnect(true);
    if ((currentCommercialDemo || scoped) && eventName === "selfie:start") {
      if (currentFeatureAccess.capabilities[PING] === true) return next();
      socket.emit("plan:feature_locked", { feature: PING, message: "Tarjetas PING no está disponible para este producto." });
      return;
    }
    const feature = requiredCapabilityForControllerEvent(eventName);
    if (!feature || canUseFeature(currentFeatureAccess, feature)) return next();
    socket.emit("plan:feature_locked", {
      feature,
      plan: currentFeatureAccess.plan,
      message: "Esta función no está disponible en tu plan"
    });
  });

  socket.use(([eventName], next) => {
    if (currentRoomKey && eventName !== "reaction" && eventName !== "crowd:dir" && isMeaningfulSessionEvent(eventName)) touchSession(currentRoomKey);
    next();
  });

  interactionSockets.attach(socket, () => ({
    roomKey: currentRoomKey,
    role: currentRole,
    sessionId: currentSessionId,
    deckId: currentDeckId,
    audienceId: currentAudienceId
  }));
  const crowdContext = () => socket.rooms.has(getRoleRoomKey(currentRoomKey, currentRole)) ? {
    roomKey:currentRoomKey, role:currentRole, sessionId:currentSessionId, deckId:currentDeckId,
    audienceId:currentAudienceId, allowed:canUseFeature(currentFeatureAccess, CAPABILITIES.GAMES_RUN)
  } : null;
  crowdLab?.attach(socket, crowdContext);
  gameQueueSockets.attach(socket, () => ({
    roomKey: currentRoomKey,
    role: currentRole,
    sessionId: currentSessionId,
    deckId: currentDeckId,
    audienceId: currentAudienceId
  }));
  raffleSockets.attach(socket, () => ({
    roomKey: currentRoomKey,
    role: currentRole,
    sessionId: currentSessionId,
    deckId: currentDeckId,
    audienceId: currentAudienceId
  }));
  selfieRuntime.attach(socket, () => ({
    roomKey: currentRoomKey, role: currentRole, sessionId: currentSessionId,
    deckId: currentDeckId, audienceId: currentAudienceId
  }));
  qnaRuntime.attach(socket, () => ({
    roomKey: currentRoomKey,
    role: currentRole,
    sessionId: currentSessionId,
    deckId: currentDeckId,
    audienceId: currentAudienceId
  }));
  knowledgeActivityRuntime.attach(socket, () => ({
    roomKey: currentRoomKey,
    role: currentRole,
    sessionId: currentSessionId,
    deckId: currentDeckId,
    audienceId: currentAudienceId
  }));
  const lifecycleContext = () => ({
    roomKey: currentRoomKey,
    role: currentRole,
    sessionId: currentSessionId,
    deckId: currentDeckId,
    audienceId: currentAudienceId
  });
  presentationLifecycleRuntime.attach(socket, () => canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC) ? lifecycleContext() : null);
  nonRecordingLifecycleRuntime.attach(socket, () => !canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC) && canUseFeature(currentFeatureAccess, CAPABILITIES.PRESENTATION_LIFECYCLE) ? lifecycleContext() : null);

  const liveShop = liveShopEnabled() ? liveShopRuntime.attach(socket, lifecycleContext) : null;
  const syncReferrals = referralLive?.attach(socket, lifecycleContext);
  socket.on("join_presentation", async (payload = {}) => {
    if (!payload?.role) return;
    const deckId = normalizeDeckId(payload.deck);
    if (!/^[a-z0-9][a-z0-9-]*$/i.test(deckId)) return;
    const releaseJoin = await deckSlideOrderGate.beginJoin(deckId);
    try {
      if (!socket.connected) return;
      // Older links without a manifest keep their existing join behavior.
      const manifest = await readManifest(deckId).catch(error => {
        if (error.message === "Deck manifest not found: " + deckId) return null;
        throw error;
      });
      const slideRevision = manifest?.slideRevision;
      if (slideRevision !== (payload.slideRevision || undefined)) {
        socket.emit("deck:slide_order_changed", { slideRevision });
        return;
      }
      await joinPresentation({ ...payload, slideRevision, pulseManifest: pulseBetaEnabled ? manifest : null });
    } catch (error) {
      console.error("Unable to join presentation", error);
    } finally {
      releaseJoin();
    }
  });

  async function joinPresentation({ session: sessionId, deck: deckId, role, audienceId, audienceName, registrationToken, label, locale, liveShopToken, slideRevision, pulseManifest, pulseVisible }) {
    if (!role) return;
    const joinedSessionId = normalizeSessionId(sessionId);
    const joinedDeckId = normalizeDeckId(deckId);
    const joinedRoomKey = getRoomKey(joinedSessionId, joinedDeckId);
    const businessAccessVersion = getSessionByRoomKey(joinedRoomKey)?.businessAccessChanged;
    const linkRole = role === "presenter" ? "speaker" : role;
    let fullLink;
    if (FULL_SESSION_ID.test(joinedSessionId)) {
      fullLink = (await businessBenefits?.resolveFull(String(liveShopToken || "")))?.accessLink;
      if (fullLink?.role !== linkRole || fullLink?.session_id !== joinedSessionId || fullLink?.deck_id !== joinedDeckId
        || (currentRoomKey && currentRoomKey !== joinedRoomKey)) return socket.disconnect(true);
    }
    if (DEMO_SESSION_ID.test(joinedSessionId)) {
      const demo = await commercialRepository?.resolveDemo(String(liveShopToken || ""));
      const link = demo?.accessLink;
      if (link?.role !== linkRole || link?.session_id !== joinedSessionId || link?.deck_id !== joinedDeckId
        || !socket.connected || (currentRoomKey && currentRoomKey !== joinedRoomKey)) {
        return socket.disconnect(true);
      }
      currentCommercialDemo = link.commercialDemo;
      if (!demoExpiryTimer) {
        demoExpiryTimer = setTimeout(() => socket.disconnect(true), Math.max(0, currentCommercialDemo.expiresAt - Date.now()));
        demoExpiryTimer.unref();
      }
    } else if (currentCommercialDemo) {
      return socket.disconnect(true);
    }
    let access;
    try {
      access = currentCommercialDemo ? demoFeatureAccess(currentCommercialDemo) : await getStageFeatureAccess(joinedDeckId, fullLink);
    } catch (error) {
      access = featureAccessForPlan("FREE");
      if (individualMediaDefaults) {
        Object.assign(access.capabilities, individualMediaDefaults);
        Object.assign(access.features, individualMediaDefaults);
      }
      console.error("Unable to resolve live plan features", error);
    }
    if (fullLink && !access.commercialEvent) return socket.disconnect(true);
    const scoped = access.commercialEvent || access.commercialBusiness;
    if ((scoped || access.betaDemo) && !fullLink) {
      const token = String(liveShopToken || "");
      const resolved = role === "audience" && token.startsWith("p_")
        ? await accessLinkHandlers.resolvePublicAudienceLink(token)
        : await accessLinkHandlers.resolveRoleLink(token, linkRole);
      if (resolved?.deck.deckId !== joinedDeckId || resolved?.accessLink.session_id !== joinedSessionId
        || (currentRoomKey && currentRoomKey !== joinedRoomKey) || scoped?.endsAt <= Date.now()) {
        return socket.disconnect(true);
      }
    } else if (!scoped && (currentFeatureAccess.commercialEvent || currentFeatureAccess.commercialBusiness || currentFeatureAccess.betaDemo)) {
      return socket.disconnect(true);
    }
    if (scoped) {
      clearTimeout(eventExpiryTimer);
      expireCommercialEvent(scoped.endsAt);
    }
    if (!socket.connected) return;
    currentFeatureAccess = access;
    currentBusinessAccessVersion = businessAccessVersion;
    currentRoomKey = joinedRoomKey;
    currentRole = role;
    currentSessionId = joinedSessionId;
    currentDeckId = joinedDeckId;
    currentRoleToken = typeof liveShopToken === "string" ? liveShopToken : "";
    let session = getSessionByRoomKey(currentRoomKey);
    try {
      if (session && isSessionInactive(session, Date.now(), SESSION_INACTIVITY_MS)) {
        await shutdownInactiveSession(currentRoomKey, session);
      } else if (!session && canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC) && qnaRuntime.shutdownSessionIfStale) {
        const staleResult = await qnaRuntime.shutdownSessionIfStale({
          deckId: joinedDeckId,
          sourceSessionId: joinedSessionId,
          inactivityMs: SESSION_INACTIVITY_MS
        });
        if (staleResult?.expired) console.log("[session] stale persisted Q&A reset", currentRoomKey);
      }
    } catch (error) {
      console.error("Unable to verify session inactivity during join", error);
    }
    session = getSession(joinedSessionId, joinedDeckId);
    if (currentCommercialDemo) session.commercialDemo = currentCommercialDemo;
    session.betaDemo = access.betaDemo === true;
    if (currentFeatureAccess.commercialEvent) session.commercialEventAccess = currentFeatureAccess;
    session.commercialBusinessAccess = currentFeatureAccess.commercialBusiness ? currentFeatureAccess : null;
    session.temporaryMedia = currentFeatureAccess.temporaryMediaUntil
      ? new Set(Object.keys(currentFeatureAccess.temporaryMediaUntil)) : null;
    if (session.slideRevision !== slideRevision) {
      session.slideRevision = slideRevision;
      session.presenterSlideIndex = 0;
      session.slideIndex = 0;
      session.liveSlideIndex = 0;
      session.slideViewport = null;
      session.presenterStepIndex = session.liveStepIndex = 0;
    }
    touchSession(currentRoomKey);
    if (role === "presenter" && ["es", "en"].includes(locale)) {
      try {
        const manifest = locale === "en" ? await readManifest(joinedDeckId) : null;
        const validation = validateOperationalLocale(locale, currentFeatureAccess, manifest);
        if (validation.ok) session.operationalLocale = validation.locale;
        else socket.emit("presentation:locale_rejected", { code: validation.code });
      } catch (_error) {
        socket.emit("presentation:locale_rejected", { code: "LOCALE_NOT_READY" });
      }
    }
    if (session.operationalLocale === "en") {
      try {
        const manifest = await readManifest(joinedDeckId);
        session.operationalLocale = resolveOperationalLocale(session.operationalLocale, currentFeatureAccess, manifest);
      } catch (_error) { session.operationalLocale = "es"; }
    }
    let brandSourceId = joinedDeckId;
    let brandSourceResolved = true;
    if (!currentCommercialDemo && !access.betaDemo && (role === "audience" || commercialCapabilities.active)) {
      try {
        const liveEvent = await eventHubRepository?.getLiveEventForDeck(joinedDeckId);
        if (liveEvent?.event_workspace_id) brandSourceId = `event:${liveEvent.event_workspace_id}`;
      } catch (error) {
        brandSourceResolved = !commercialCapabilities.enforcing;
        console.error("Unable to resolve Event Hub brands", error);
      }
    }
    if (!currentCommercialDemo && !scoped && !access.betaDemo && commercialCapabilities.active) {
      const allowed = brandSourceResolved && sponsorsAvailable(brandSourceId);
      currentFeatureAccess = {
        ...currentFeatureAccess,
        capabilities: { ...currentFeatureAccess.capabilities, [SPONSORS]: allowed }
      };
      if (!allowed) brandMentionRuntime.stop(currentRoomKey);
    }
    socket.emit("plan:features", currentFeatureAccess);
    if (currentFeatureAccess.adjustmentRequired) {
      socket.emit("plan:adjustment_required", {
        code: "ACCOUNT_ADJUSTMENT_REQUIRED",
        message: "Esta cuenta debe ajustar sus Decks antes de iniciar una presentación"
      });
      return socket.disconnect(true);
    }
    if (role === "stage" && !canUseFeature(currentFeatureAccess, CAPABILITIES.ACCESS_BACKSTAGE)) {
      socket.emit("plan:feature_locked", {
        feature: CAPABILITIES.ACCESS_BACKSTAGE,
        plan: currentFeatureAccess.plan,
        message: "BACKSTAGE está disponible desde SPEAKER"
      });
      return socket.disconnect(true);
    }
    const slideCount = await refreshSessionDeck(session, joinedDeckId);
    if (role === "presenter") console.log("[session]", joinedSessionId, "deck", session.deckId, "room", currentRoomKey, "slideCount", slideCount);
    let registration = null;
    if (role === "audience" && audienceRegistrationRepository && !currentCommercialDemo) {
      try {
        const full = fullLink?.commercialFull;
        const registrationDeck = full?.registrationDeckId || joinedDeckId;
        const config = await audienceRegistrationRepository.config(registrationDeck);
        registration = await audienceRegistrationRepository.verify(registrationDeck, audienceId, registrationToken, full?.rehearsal ? full.roomId : undefined);
        if (config.mode === "required" && !registration) {
          socket.emit("audience:registration_required", { message: "Completa el registro para entrar a esta presentación." });
          return socket.disconnect(true);
        }
      } catch (error) {
        console.error("Unable to validate audience registration", error);
        socket.emit("audience:registration_unavailable", { message: "No se pudo verificar tu registro. Intenta entrar de nuevo." });
        return socket.disconnect(true);
      }
    }
    if (!socket.connected || session.retiredFull || session.businessAccessChanged !== businessAccessVersion) return socket.disconnect(true);
    socket.join(currentRoomKey);
    socket.join(getRoleRoomKey(currentRoomKey, role));

    if (role === "presenter") {
      session.presenterConnected = true;
      io.to(currentRoomKey).emit("presenter_connected");
    }
    if (role === "screen") session.screenConnected = true;
    if (role === "stage") session.stageConnected = true;
    let joinedAudienceName = "";
    if (role === "audience") {
      const requestedAudienceId = String(audienceId || socket.id);
      let eventStageCapacity = null;
      try {
        eventStageCapacity = await eventHubRepository?.getLiveStageCapacityForDeck(joinedDeckId);
      } catch (error) {
        console.error("Unable to resolve Event Stage capacity", error);
      }
      if (!socket.connected || session.businessAccessChanged !== businessAccessVersion) return socket.disconnect(true);
      const audienceLimit = scoped?.connections
        ?? (eventStageCapacity?.audienceCapacity || currentFeatureAccess.individualAudienceLimit || getPlanLimits(currentFeatureAccess.plan).audience);
      const business = currentFeatureAccess.commercialBusiness;
      const inOtherRooms = business ? businessAudienceInOtherRooms(sessions.values(), session, business.licenseId) : 0;
      if (!canRegisterAudience(session, requestedAudienceId, audienceLimit - inOtherRooms)) {
        socket.emit("plan:audience_limit", {
          code: "AUDIENCE_LIMIT_REACHED",
          limit: audienceLimit,
          plan: business?.plan || (eventStageCapacity ? null : currentFeatureAccess.plan),
          eventStageId: eventStageCapacity?.eventStageId || null,
          message: business ? "La licencia Business alcanzó su límite de Público simultáneo." : "Esta presentación alcanzó el límite de Público simultáneo."
        });
        return socket.disconnect(true);
      }
      joinedAudienceName = String(registration?.name || audienceName || "").slice(0, 120);
      currentAudienceId = registerAudience(session, {
        audienceId: requestedAudienceId,
        socketId: socket.id,
        audienceName: joinedAudienceName,
        label,
        locale: locale === "en" && canUseFeature(currentFeatureAccess, CAPABILITIES.MULTILANGUAGE_MANAGE) ? "en" : "es"
      });
      session.audience.get(currentAudienceId).registration = registration;
      socket.join(getRoleRoomKey(currentRoomKey, "audience:" + currentAudienceId));
    }
    const joinedContext = {
      roomKey: currentRoomKey,
      role: currentRole,
      sessionId: currentSessionId,
      deckId: currentDeckId,
      audienceId: currentAudienceId,
      brandSourceId
    };
    currentTutorialAvailable = audienceTutorialEnabled && role === "audience"
      && !currentFeatureAccess.eventHubStage && !brandSourceId.startsWith("event:");
    if(role==="audience"&&deckSpeakersEnabled())socket.emit("speaker-profiles:changed",{deckId:joinedDeckId});
    runPulse(() => {
      if (!pulseManifest || !["presenter", "audience", "stage"].includes(role)) return;
      const pulseAllowed = currentCommercialDemo ? canUseFeature(currentFeatureAccess, PULSE)
        : currentFeatureAccess.individualPulse !== false;
      if (!pulseAllowed) {
        if (pulseRooms.has(joinedRoomKey)) {
          finishPulse(joinedRoomKey, true);
          io.to(joinedRoomKey).emit("pulse:unavailable");
        } else {
          socket.emit("pulse:unavailable");
        }
        return;
      }
      session.pulseSlides = pulseManifest.slides;
      let pulse = pulseRooms.get(joinedRoomKey);
      const firstPulseJoin = !pulse;
      if (firstPulseJoin) {
        pulse = new PulseRuntime({
          activityFloor: (attendees, at) => pulseActivityFloor(session, attendees, at),
          emit: value => io.to(getRoleRoomKey(joinedRoomKey, "presenter")).volatile.emit("pulse:state", { value })
        });
        pulseRooms.set(joinedRoomKey, pulse);
        if (pulseRepository && session.recordingPresentationId) {
          pulse.start(session.recordingPresentationId, pulseSlide(session));
        }
      }
      pulse.setSlide(pulseSlide(session));
      if (role === "presenter") socket.emit("pulse:state", { value: pulse.score });
      if (role === "audience") pulse.setPresence(currentAudienceId, pulseVisible === true);
      if (firstPulseJoin) io.to(getRoleRoomKey(joinedRoomKey, "audience")).emit("pulse:available");
      else if (role === "audience") socket.emit("pulse:available");
    });
    emitState(currentRoomKey, session);
    socket.emit("audiovisual:state", session.audiovisual);
    socket.emit("audio-react:state", session.audioReact || (session.audioReact = createAudioReactState()));
    if (role === "presenter" || role === "screen") socket.emit("time:state", immersaTimeSnapshot(session.time || (session.time = createImmersaTimeState())));
    if (role === "presenter") socket.emit("local-library:updated", { resources: session.localAudiovisual || [] });
    if (
      role === "audience"
      && canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC)
      && session.audience.size >= AUTO_START_AUDIENCE_THRESHOLD
      && !session.automaticLifecycleStarted
    ) {
      session.automaticLifecycleStarted = true;
      void presentationLifecycleRuntime.startAutomatically(joinedContext)
        .then((state) => {
          if (state?.mode !== "live") session.automaticLifecycleStarted = false;
        });
    } else if (role === "audience" && canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC)) {
      void presentationMetricsRepository?.recordAudienceConnection(
        joinedContext,
        getMetricsAudience(currentRoomKey).find(audience => audience.audienceId === currentAudienceId),
        session.audience.size
      ).catch((error) => console.error("Unable to persist presentation attendance", error));
    }

    const snapshotJobs = [
      ["game queue", () => gameQueueSockets.sendCurrentState(socket, joinedContext)],
      ["crowd lab", () => crowdLab?.sendCurrentState(socket, crowdContext())],
      ["poll", () => interactionSockets.sendCurrentState(socket, joinedContext)],
      ["raffle", () => raffleSockets.sendCurrentState(socket, joinedContext)],
      ["selfie", () => selfieRuntime.sendCurrentState(socket, joinedContext)],
      ["Live Shop", () => !currentCommercialDemo && liveShop?.join({ ...joinedContext, audienceName: joinedAudienceName }, liveShopToken)],
      ["referrals", async () => {
        if (!syncReferrals || currentCommercialDemo) return;
        let link;
        if (!currentFeatureAccess.eventHubStage && typeof liveShopToken === "string" && liveShopToken.length < 192) {
          if (role === "presenter") link = await accessLinkHandlers.resolveRoleLink(liveShopToken, "speaker");
          if (role === "audience") link = await accessLinkHandlers.resolvePublicAudienceLink(liveShopToken)
            || await accessLinkHandlers.resolveRoleLink(liveShopToken, "audience");
        }
        return syncReferrals(joinedContext, link);
      }],
      ["Q&A", () => canUseFeature(currentFeatureAccess, currentCommercialDemo ? CAPABILITIES.QNA_RUN : CAPABILITIES.METRICS_BASIC)
        ? qnaRuntime.sendCurrentState(socket, joinedContext) : null],
      ["knowledge activity", () => canUseFeature(currentFeatureAccess, currentCommercialDemo ? CAPABILITIES.TRIVIA_RUN : CAPABILITIES.METRICS_BASIC)
        ? knowledgeActivityRuntime.sendCurrentState(socket, joinedContext) : null],
      ["presentation lifecycle", () => (canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC) ? presentationLifecycleRuntime : nonRecordingLifecycleRuntime).sendCurrentState(socket, joinedContext)]
    ];
    void Promise.allSettled(snapshotJobs.map(([, send]) => Promise.resolve().then(send)))
      .then((results) => {
        results.forEach((result, index) => {
          if (result.status === "rejected") {
            console.error("[join] Unable to synchronize " + snapshotJobs[index][0], result.reason);
          }
        });
        if (currentTutorialAvailable && socket.connected && currentRoomKey === joinedRoomKey
          && session.audience.get(joinedContext.audienceId)?.socketId === socket.id) {
          socket.emit("audience:tutorial-ready");
        }
      });

    if (role === "audience" && brandSourceResolved) {
      void Promise.resolve(brandMentionRuntime.start(joinedContext))
        .then(() => brandMentionRuntime.sendCurrentState(socket, joinedContext))
        .catch((error) => console.error("[join] Unable to start brand mentions", error));
    }
  }

  socket.on("local-library:publish", (payload = {}) => {
    if (!currentRoomKey || currentRole !== "screen") return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    session.localAudiovisual = normalizeLocalAudiovisualResources(payload);
    io.to(getRoleRoomKey(currentRoomKey, "presenter")).emit("local-library:updated", { resources: session.localAudiovisual });
  });

  socket.on("audiovisual:control", async (payload = {}) => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    const action = String(payload.action || "");
    const channels = getAudiovisualChannels(session);
    const globalContext = { roomKey: currentRoomKey, session };
    if (action === "volume") { audiovisualGlobalRuntime.setVolume(globalContext, payload.volume); return; }
    if (action === "stop-all") { audiovisualGlobalRuntime.stopAll(globalContext); return; }
    const requestedId = String(payload.resourceId || "");
    const requestedType = payload.type === "video" || payload.type === "audio" ? payload.type : "";
    const channelType = requestedType || (channels.audio.resource && String(channels.audio.resource.id) === requestedId ? "audio" : channels.video.resource && String(channels.video.resource.id) === requestedId ? "video" : "");
    const publish = () => {
      io.to(currentRoomKey).emit("audiovisual:state", session.audiovisual);
      emitState(currentRoomKey, session);
    };
    const commercialProduct = currentCommercialDemo || currentFeatureAccess.commercialEvent || currentFeatureAccess.commercialBusiness;
    const role = currentRole;
    const sessionId = currentSessionId;
    const deckId = currentDeckId;
    const roleToken = currentRoleToken;
    const stillInRoom = () => socket.connected && currentRoomKey === globalContext.roomKey && currentRole === role;
    const canPlayResource = async (resource) => {
      const capability = isAudiovisualFx(resource) ? FX : resource.category === FLOATING_VIDEO ? FLOATING_VIDEO : null;
      if (!capability) return true;
      if (currentFeatureAccess.capabilities[capability] ?? !commercialProduct) return true;
      if (!Object.hasOwn(currentFeatureAccess.temporaryMediaUntil || {}, capability) || !roleToken) return false;
      const linkRole = role === "presenter" ? "speaker" : role;
      try {
        const resolved = await accessLinkHandlers.resolveRoleLink(roleToken, linkRole);
        if (resolved?.deck.deckId !== deckId || resolved?.accessLink.session_id !== sessionId) return false;
        const expiresAt = await temporaryPermissions.activeUntil(deckId, capability);
        return expiresAt > Date.now();
      } catch (error) {
        console.error("[commercial] No se pudo validar el permiso audiovisual", error.code || error.name);
        return false;
      }
    };

    if (action === "select" || action === "select-playlist") {
      const remoteResource = listAudiovisualResources().find((item) => String(item.id) === requestedId);
      const localResource = (session.localAudiovisual || []).find((item) => String(item.id) === requestedId);
      const playlistItems = action === "select-playlist" && requestedType ? localPlaylistItems(session, payload.playlistId, requestedType) : [];
      const resource = playlistItems[0] || localResource || remoteResource;
      if (!resource) return;
      if (resource === remoteResource) {
        try {
          const configuration = await deckInteractionHandlers.readDeckConfig(session.deckId);
          if (!configuration.audiovisual.includes(remoteResource.id)) return;
        } catch (_error) {
          return;
        }
      }
      if (!await canPlayResource(resource) || !stillInRoom()) return;
      const type = resource.type;
      const current = channels[type];
      const savedVolume = Number(session.audiovisualVolume);
      const next = { resource, status: "playing", loop: Boolean(payload.loop), volume: Number.isFinite(savedVolume) ? savedVolume : 1, position: 0, startedAt: Date.now(), updatedAt: Date.now(), lastAction: "select" };
      if (isAudiovisualFx(resource)) {
        next.loop = false;
        next.fxPlayback = audiovisualFxRuntime.begin(resource, session);
      }
      const shouldFade = type === "audio" && current.resource && current.status === "playing" && String(current.resource.id) !== String(resource.id);
      if (shouldFade) {
        const fadingResourceId = String(current.resource.id);
        channels.audio = { ...current, status: "fading", updatedAt: Date.now(), lastAction: "fade-replace", pendingResource: next };
        publish();
        setTimeout(() => {
          const latest = getAudiovisualChannels(session).audio;
          if (!latest || latest.status !== "fading" || latest.lastAction !== "fade-replace" || String(latest.resource?.id) !== fadingResourceId) return;
          getAudiovisualChannels(session).audio = { ...latest.pendingResource, updatedAt: Date.now(), lastAction: "select" };
          publish();
        }, 1000);
        return;
      }
      channels[type] = next;
      publish();
      return;
    }

    const type = channelType || (action === "fade-stop" ? "audio" : "");
    if (!type) return;
    const current = channels[type];
    if (!current?.resource) return;
    if (current.fadeOut && action !== "stop") return;

    if (action === "fade-stop" && type === "audio" && current.status === "playing") {
      const fadedResourceId = String(current.resource.id);
      channels.audio = { ...current, status: "fading", updatedAt: Date.now(), lastAction: "fade-stop" };
      publish();
      setTimeout(() => {
        const latest = getAudiovisualChannels(session).audio;
        if (!latest || latest.status !== "fading" || latest.fadeOut || String(latest.resource?.id) !== fadedResourceId) return;
        getAudiovisualChannels(session).audio = { ...latest, status: "stopped", position: 0, startedAt: null, updatedAt: Date.now(), lastAction: "stop" };
        publish();
      }, 1000);
      return;
    }

    if (action === "stop") {
      channels[type] = { ...current, status: "stopped", position: 0, startedAt: null, fadeOut: null, pendingResource: null, updatedAt: Date.now(), lastAction: "stop" };
      publish();
      return;
    }
    if (!await canPlayResource(current.resource) || !stillInRoom() || channels[type] !== current) return;

    const now = Date.now();
    const currentPosition = current.status === "playing" && current.startedAt ? Math.max(0, Number(current.position || 0) + ((now - current.startedAt) / 1000)) : Number(current.position || 0);
    const nextStatus = action === "play" ? "playing" : action === "pause" ? "paused" : current.status;
    const nextPosition = action === "seek" ? Math.max(0, Number(payload.position) || 0) : (nextStatus === "playing" ? currentPosition : action === "pause" ? currentPosition : current.position);
    const nextVolume = current.volume;
      channels[type] = {
        ...current,
        status: nextStatus,
        loop: isAudiovisualFx(current.resource) ? false : action === "loop" ? Boolean(payload.loop) : current.loop,
        volume: nextVolume,
        position: nextPosition,
        startedAt: nextStatus === "playing" ? now : null,
        updatedAt: now,
        lastAction: action
      };
    publish();
  });

  socket.on("audio-react:control", (payload = {}) => {
    if (!AUDIO_REACT_AVAILABLE || !currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    const previous = session.audioReact || createAudioReactState();
    const action = String(payload.action || "");
    const nextReaction = action === "next"
      ? (Number(previous.reaction || 0) + 1) % 12
      : Math.max(0, Math.min(11, Number.isFinite(Number(payload.reaction)) ? Math.floor(Number(payload.reaction)) : Number(previous.reaction || 0)));
    session.audioReact = {
      available: AUDIO_REACT_AVAILABLE,
      enabled: typeof payload.enabled === "boolean" ? payload.enabled : previous.enabled === true,
      reaction: nextReaction,
      updatedAt: Date.now()
    };
    io.to(currentRoomKey).emit("audio-react:state", session.audioReact);
    emitState(currentRoomKey, session);
  });

  socket.on("audiovisual:metadata", (payload = {}) => {
    if (!currentRoomKey || currentRole !== "screen") return;
    const session = getSessionByRoomKey(currentRoomKey);
    const channels = getAudiovisualChannels(session);
    const type = payload.type === "video" || payload.type === "audio" ? payload.type : "";
    const channel = type ? channels[type] : Object.values(channels).find((item) => String(item.resource?.id || "") === String(payload.resourceId));
    if (!channel?.resource || String(payload.resourceId) !== String(channel.resource.id)) return;
    const duration = Math.max(0, Number(payload.duration) || 0);
    if (!duration || channel.duration === duration) return;
    channel.duration = duration;
    io.to(getRoleRoomKey(currentRoomKey, "presenter")).emit("audiovisual:state", session.audiovisual);
  });

  socket.on("audiovisual:fx-cue", (payload = {}) => {
    if (!currentRoomKey || currentRole !== "screen") return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    void audiovisualFxRuntime.advance({ role: currentRole, roomKey: currentRoomKey, session }, payload)
      .catch((error) => console.error("Unable to advance FX transition", error));
  });

  function advanceLocalPlaylistChannel(session, channels, type, resourceId, finishOnLast) {
    const channel = channels[type];
    if (!channel?.resource || channel.status !== "playing" || String(resourceId) !== String(channel.resource.id)) return false;
    const playlistId = String(channel.resource.playlist?.id || "");
    if (!playlistId) return false;
    const playlist = localPlaylistItems(session, playlistId, type);
    const currentIndex = playlist.findIndex((item) => String(item.id) === String(channel.resource.id));
    const nextResource = playlist[currentIndex + 1] || (channel.loop ? playlist[0] : null);
    if (nextResource) {
      channels[type] = { ...channel, resource: nextResource, status: "playing", position: 0, startedAt: Date.now(), updatedAt: Date.now(), lastAction: "playlist-next" };
      return true;
    }
    if (finishOnLast) {
      channels[type] = { ...channel, status: "stopped", position: 0, startedAt: null, updatedAt: Date.now(), lastAction: "ended" };
      return true;
    }
    return false;
  }

  socket.on("audiovisual:playlist-advance", (payload = {}) => {
    if (!currentRoomKey || currentRole !== "screen" || payload.type !== "video") return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    const channels = getAudiovisualChannels(session);
    if (!advanceLocalPlaylistChannel(session, channels, "video", payload.resourceId, false)) return;
    io.to(currentRoomKey).emit("audiovisual:state", session.audiovisual);
    emitState(currentRoomKey, session);
  });

  socket.on("audiovisual:ended", (payload = {}) => {
    if (!currentRoomKey || currentRole !== "screen") return;
    const session = getSessionByRoomKey(currentRoomKey);
    const channels = getAudiovisualChannels(session);
    const type = payload.type === "video" || payload.type === "audio" ? payload.type : "";
    const channel = type ? channels[type] : Object.values(channels).find((item) => String(item.resource?.id || "") === String(payload.resourceId));
    if (!channel?.resource || String(payload.resourceId) !== String(channel.resource.id)) return;
    if (isAudiovisualFx(channel.resource) && payload.playbackId !== channel.fxPlayback?.id) return;
    if (channel.fadeOut) return;
    if (advanceLocalPlaylistChannel(session, channels, type, payload.resourceId, true)) {
      io.to(currentRoomKey).emit("audiovisual:state", session.audiovisual);
      emitState(currentRoomKey, session);
      return;
    }
    if (channel.loop) return;
    channel.status = "stopped"; channel.position = 0; channel.startedAt = null; channel.updatedAt = Date.now(); channel.lastAction = "ended";
    io.to(currentRoomKey).emit("audiovisual:state", session.audiovisual);
    emitState(currentRoomKey, session);
  });

  socket.on("transmission_pause", () => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    if (!session.transmissionPaused) {
      session.transmissionPaused = true;
      session.transmissionPausedBy = currentRole;
    }
    emitState(currentRoomKey, session);
  });

  socket.on("transmission_play", () => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    session.transmissionPaused = false;
    session.transmissionPausedBy = null;
    setLiveSlideIndex(session, session.presenterSlideIndex);
    session.liveStepIndex = session.presenterStepIndex;
    session.slideIndex = session.presenterSlideIndex;
    emitState(currentRoomKey, session);
  });

  socket.on("slide:viewport", async (payload) => {
    if (currentRole !== "presenter" || !currentRoomKey || !currentRoleToken) return;
    const roomKey = currentRoomKey;
    const token = currentRoleToken;
    const session = getSessionByRoomKey(roomKey);
    const view = slideViewport.normalize(payload);
    if (!view || !session || session.transmissionPaused || payload.slideIndex !== session.liveSlideIndex) return;
    try {
      if (viewportAuthorization?.token !== token) {
        viewportAuthorization = { token, link: accessLinkHandlers.resolveRoleLink(token, "speaker") };
      }
      const resolved = await viewportAuthorization.link;
      if (!socket.connected || currentRoomKey !== roomKey || currentRole !== "presenter" || currentRoleToken !== token
        || resolved?.deck.deckId !== session.deckId || resolved?.accessLink.session_id !== session.sessionId
        || session.transmissionPaused || payload.slideIndex !== session.liveSlideIndex) return;
      const viewport = { ...view, slideIndex: session.liveSlideIndex };
      session.slideViewport = view.scale > 1 ? viewport : null;
      socket.to(roomKey).emit("slide:viewport", viewport);
    } catch (error) {
      viewportAuthorization = null;
      console.error("Unable to authorize live slide viewport", error);
    }
  });

  socket.on("slide_next", async (payload) => {
    if (!currentRoomKey) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session || !canStepPresentation(currentRole, session)) return;
    await setPresenterSlide(currentRoomKey, session, null, { direction: 1, visibleIndices: payload?.visibleIndices, when: () => canStepPresentation(currentRole, session) });
    emitState(currentRoomKey, session);
  });

  socket.on("slide_prev", async (payload) => {
    if (!currentRoomKey) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session || !canStepPresentation(currentRole, session)) return;
    await setPresenterSlide(currentRoomKey, session, null, { direction: -1, visibleIndices: payload?.visibleIndices, when: () => canStepPresentation(currentRole, session) });
    emitState(currentRoomKey, session);
  });

  socket.on("slide_go", async ({ slideIndex }) => {
    if (!currentRoomKey) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session || !canNavigatePresentation(currentRole, session)) return;
    await setPresenterSlide(currentRoomKey, session, Number(slideIndex));
    emitState(currentRoomKey, session);
  });

  socket.on("presentation:set_locale", async ({ locale } = {}) => {
    if (!currentRoomKey || !["presenter", "stage"].includes(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    try {
      const access = await getStageFeatureAccess(currentDeckId);
      const manifest = locale === "en" ? await readManifest(currentDeckId) : null;
      const validation = validateOperationalLocale(locale, access, manifest);
      if (!validation.ok) return socket.emit("presentation:locale_rejected", { code: validation.code });
      session.operationalLocale = validation.locale;
      emitState(currentRoomKey, session);
    } catch (_error) { socket.emit("presentation:locale_rejected", { code: "LOCALE_NOT_READY" }); }
  });

  socket.on("presentation:set_audience_locale", ({ locale } = {}) => {
    if (currentRole !== "audience" || !currentRoomKey || !currentAudienceId) return;
    const session = getSessionByRoomKey(currentRoomKey);
    const audience = session?.audience?.get(currentAudienceId);
    if (!audience || audience.socketId !== socket.id) return;
    audience.locale = locale === "en" && canUseFeature(currentFeatureAccess, CAPABILITIES.MULTILANGUAGE_MANAGE) ? "en" : "es";
    void presentationMetricsRepository?.recordAudienceConnection(
      { deckId: currentDeckId, sessionId: currentSessionId },
      getMetricsAudience(currentRoomKey).find(item => item.audienceId === currentAudienceId),
      session.audience.size
    ).catch((error) => console.error("Unable to persist audience locale", error));
  });

  if (pulseBetaEnabled) socket.on("pulse:report", (payload) => {
    if (currentRole !== "audience" || !currentAudienceId) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (session?.audience.get(currentAudienceId)?.socketId !== socket.id) return;
    runPulse(() => {
      const pulse = pulseRooms.get(currentRoomKey);
      if (!pulse) return;
      const now = Date.now();
      if (typeof payload?.visible === "boolean") pulse.setPresence(currentAudienceId, payload.visible, now);
      if (currentTutorialAvailable && typeof payload?.tutorial === "boolean") {
        pulse.setTutorial(currentAudienceId, payload.tutorial, now);
      }
      pulse.local(currentAudienceId, payload?.actions, now, currentTutorialAvailable && typeof payload?.tutorial === "boolean");
    });
  });

  socket.on("slide:download", (payload) => {
    if (currentRole !== "audience" || !currentAudienceId || !canUseFeature(currentFeatureAccess, CAPABILITIES.METRICS_BASIC)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    const audience = session?.audience.get(currentAudienceId);
    const slideIndex = payload?.slideIndex;
    if (audience?.socketId !== socket.id || !Number.isInteger(slideIndex) || slideIndex < 0 || slideIndex >= session.slideCount) return;

    void sessionDataRepository?.recordSlideDownload({
      deckId: currentDeckId, sessionId: currentSessionId, slideNumber: slideIndex + 1,
      locale: audience.locale === "en" ? "en" : "es"
    }).catch(error => console.error("Unable to record slide download", error.code || error.name));
  });

  socket.on("brand_mention:engagement", async (payload, acknowledge) => {
    const respond = typeof acknowledge === "function" ? acknowledge : () => {};
    if (currentRole !== "audience" || !currentAudienceId || currentFeatureAccess.capabilities?.[SPONSORS] === false) {
      return respond({ ok: false });
    }
    const session = getSessionByRoomKey(currentRoomKey);
    if (session?.audience.get(currentAudienceId)?.socketId !== socket.id) return respond({ ok: false });
    const measure = payload?.kind === "click" ? capturePulseAction({ roomKey: currentRoomKey, audienceId: currentAudienceId }, socket) : null;
    try {
      const ok = await brandMentionRuntime.recordAudienceEvent({
        roomKey: currentRoomKey, role: currentRole, deckId: currentDeckId, sessionId: currentSessionId, audienceId: currentAudienceId
      }, payload);
      if (ok) measure?.("sponsor");
      respond({ ok: Boolean(ok) });
    } catch (error) {
      console.error("Unable to persist banner engagement", error);
      // A timeout lets the client retry the same event ID without duplicating it.
    }
  });

  socket.on("reaction", (payload) => {
    if (!currentRoomKey || currentRole !== "audience") return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session || session.audience.get(currentAudienceId)?.socketId !== socket.id) return;
    const accepted = session.reactions.react({ socket, audienceId: currentAudienceId, emoji: payload?.emoji,
      showOnScreen: session.overlays.showReactions ?? session.overlays.reactionsOnScreen });
    if (accepted) {
      capturePulseAction({ roomKey: currentRoomKey, audienceId: currentAudienceId }, socket)?.("reaction");
      touchSession(currentRoomKey);
    }
  });

  socket.on("drawing_stroke", (stroke) => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    const normalizedStroke = normalizeDrawingStroke(session, stroke);
    if (!normalizedStroke) return;
    socket.to(currentRoomKey).emit("drawing_stroke", normalizedStroke);
  });

  socket.on("overlay_update", ({ overlays }) => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    const patch = normalizeOverlayPatch(overlays);
    session.overlays = { ...session.overlays, ...patch };
    io.to(currentRoomKey).emit("overlay_update", session.overlays);
    emitState(currentRoomKey, session);
  });

  socket.on("clear_message", () => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    session.overlays = { ...session.overlays, messageVisible: false, messageText: "" };
    io.to(currentRoomKey).emit("overlay_update", session.overlays);
    emitState(currentRoomKey, session);
  });

  socket.on("clear_screen", () => {
    if (!currentRoomKey || !canControlPresentation(currentRole)) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    session.overlays = { ...session.overlays, qrVisible: false, messageVisible: false, messageText: "", selectedQuestion: null, questionVisible: false };
    io.to(currentRoomKey).emit("clear_overlays");
    io.to(currentRoomKey).emit("overlay_update", session.overlays);
    emitState(currentRoomKey, session);
  });

  socket.on("time:control", (payload = {}) => {
    if (!currentRoomKey || currentRole !== "presenter") return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    const result = applyImmersaTimeCommand(session.time || (session.time = createImmersaTimeState()), payload, Date.now());
    if (!result.changed) return;
    touchSession(currentRoomKey);
    emitImmersaTimeState(currentRoomKey, session);
  });

  socket.on("disconnect", () => {
    clearTimeout(demoExpiryTimer);
    clearTimeout(eventExpiryTimer);
    if (!currentRoomKey) return;
    const session = getSessionByRoomKey(currentRoomKey);
    if (!session) return;
    if (currentRole === "presenter") {
      session.presenterConnected = false;
      socket.to(currentRoomKey).emit("presenter_disconnected");
    }
    if (currentRole === "screen") session.screenConnected = false;
    if (currentRole === "stage") session.stageConnected = false;
    if (currentRole === "audience" && currentAudienceId) {
      if (unregisterAudience(session, currentAudienceId, socket.id)) {
        runPulse(() => pulseRooms.get(currentRoomKey)?.setPresence(currentAudienceId, null));
      }
      if (session.audience.size === 0) brandMentionRuntime.stop(currentRoomKey);
    }
    emitState(currentRoomKey, session);
  });
});

server.listen(PORT, () => {
  console.log("Immersa Presentations running at http://localhost:" + PORT);
  console.log("Q&A runtime enabled:", qnaRuntime.enabled);
  console.log("Contest and assessment runtime enabled:", knowledgeActivityRuntime.enabled);
  console.log("Session inactivity shutdown:", Math.round(SESSION_INACTIVITY_MS / 60_000), "minutes");
  logConversionHealth();
});

globalImpact?.start();

knowledgeActivityRuntime.start().catch((error) => {
  console.error("Unable to start contest and assessment runtime", error);
});
