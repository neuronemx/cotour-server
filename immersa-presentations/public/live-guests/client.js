(() => {
  const context = window.IMMERSA_ROLE_OPEN;
  const role = document.body.dataset.liveGuest ? "guest" : context?.role;
  if (!["guest", "stage", "screen", "speaker"].includes(role)) return;
  const eventAudioIncluded = document.currentScript?.dataset.eventAudio === "included";
  const token = role === "guest" ? location.pathname.split("/").pop() : context.access_token;
  const socket = io("/live-guests", { auth: { role, token }, transports: ["websocket"], forceNew: true });
  const peers = new Map();
  let state = { phase: "waiting" };
  let capture;
  let guestEnteredWaiting = false;
  let selfMuted = false;
  let guestContent;
  let guestZoom;
  let guestCamera;
  let sourceSelect, speakerButton, lastReturnReady, screenInput, screenApply, screenSourceNote;
  let productionAudio;
  let stageAudio;
  let audioContext;
  let video;
  let dialog;
  let overlay;
  let screenHost;
  let eventAudioButton, eventAudioDialog;
  let message;
  let enter;
  let phaseLabel;
  let connect;
  let take;
  let end;
  let mute;
  let invite;
  let startAudio;
  let microphone;
  let returnInput;
  let wait;
  let eventMixer;
  let stagePanelToggle;
  let compactStatus;
  let compactWait;
  let compactMute;
  let compactEnd;
  let previousPhase = "waiting";

  function foldStagePanel(folded) {
    if (role !== "stage") return;
    dialog.hidden = folded;
    document.body.classList.toggle("guest-panel-open", !folded);
    stagePanelToggle.setAttribute("aria-expanded", String(!folded));
  }
  let link;
  let guestName;
  let slideVersion = 0;
  let slideSource = "";
  let audioUnlocked = false;
  let busy = false;
  let taking = false;
  let takePending = false;
  let captureVersion = 0;
  let notice = "";
  const errors = {
    busy: "Espera a que el invitado, el audio de producción y Pantalla estén listos.",
    access: "El enlace ya no está autorizado. Abre los enlaces actuales del Deck.",
    service: "No se pudo preparar la conexión. Intenta nuevamente.",
    signal: "Se perdió la conexión. Puedes preparar el enlace nuevamente.",
    timeout: "No se recibió la señal a tiempo. Prepara el enlace nuevamente.",
    production: "Pantalla está ocupada con otro LIVE o video. Córtalo antes de dar entrada al invitado."
  };

  function initAudio() {
    if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
    return audioContext.resume();
  }

  function stopStreams() {
    captureVersion++;
    const hadMedia = Boolean(capture || productionAudio || stageAudio);
    for (const stream of new Set([capture, productionAudio, stageAudio])) stream?.getTracks().forEach(track => track.stop());
    capture = productionAudio = stageAudio = null;
    if (hadMedia && socket.connected) socket.emit("guest:media-ready", false);
    if (role === "guest") { guestEnteredWaiting = false; selfMuted = false; video.srcObject = null; clearGuestSlide(); guestContent?.clear(); }
  }

  function clearGuestSlide() {
    if (role !== "guest") return;
    guestZoom?.reset();
    slideVersion++;
    slideSource = "";
    const image = document.getElementById("guestSlide");
    image.hidden = true;
    image.removeAttribute("src");
    document.getElementById("guestSlidePlaceholder").hidden = false;
  }

  function receiveGuestSlide(slide) {
    if (role !== "guest" || !capture || !socket.connected || state.phase === "ended") return;
    if (typeof slide?.src !== "string" || !slide.src.startsWith("/decks/") || slide.src.includes("\\")) return clearGuestSlide();
    if (slide.src === slideSource) return;
    guestZoom?.reset();
    const version = ++slideVersion;
    slideSource = slide.src;
    const next = new Image();
    next.onload = () => {
      if (version !== slideVersion || !capture || !socket.connected || state.phase === "ended") return;
      const image = document.getElementById("guestSlide");
      guestZoom?.reset();
      image.src = slide.src;
      image.alt = slide.title || "Slide en curso";
      image.dataset.slideIndex = String(slide.index);
      image.hidden = false;
      document.getElementById("guestSlidePlaceholder").hidden = true;
    };
    next.onerror = () => { if (version === slideVersion) clearGuestSlide(); };
    next.src = slide.src;
  }

  function clearPeers() {
    if (role === "screen") eventMixer?.setRemoteVoice(null);
    for (const peer of peers.values()) {
      clearInterval(peer.watchdog);
      if (peer.frameRequest != null) video.cancelVideoFrameCallback?.(peer.frameRequest);
      peer.connection.close();
      peer.source?.disconnect();
      peer.gain?.disconnect();
    }
    peers.clear();
    if (role !== "guest" && video) video.srcObject = null;
  }

  function usesEventReturn() {
    return taking || ["starting", "countdown", "live"].includes(state.phase);
  }

  function audioGain(peer) {
    if (!peer.gain) return;
    const audible = role === "guest" || (role === "stage" && peer.channel === "monitor" && !usesEventReturn())
      || (role === "screen" && state.phase === "live" && !state.muted);
    peer.gain.gain.value = audible && socket.connected ? 1 : 0;
  }

  async function updateReturn() {
    if (role !== "stage") return;
    // Close the private mic immediately, even while replaceTrack or the event return is pending.
    for (const track of productionAudio?.getAudioTracks() || []) track.enabled = !usesEventReturn();
    const peer = peers.get("monitor");
    if (!peer?.sender) return;
    audioGain(peer);
    // Recheck current intent when each operation runs; an older async update must never restore Stage.
    peer.returnQueue = (peer.returnQueue || Promise.resolve()).then(async () => {
      if (peers.get("monitor") !== peer) return;
      const stream = usesEventReturn() ? peers.get("program")?.remote : productionAudio;
      const track = stream?.getAudioTracks()[0] || null;
      if (peer.sender.track !== track) await peer.sender.replaceTrack(track);
    });
    await peer.returnQueue;
  }

  function screenMixer() {
    if (!eventMixer && window.ImmersaGuestEventAudio && audioContext) eventMixer = window.ImmersaGuestEventAudio.create({ context: audioContext, document, onLost: () => {
      if (state.audioSource !== "speaker") { lastReturnReady = false; socket.emit("guest:return-ready", false); }
    } });
    eventMixer?.setSpeakerMode(state.audioSource === "speaker");
    if (screenInput) {
      const speaker = state.audioSource === "speaker";
      screenInput.disabled = screenApply.disabled = speaker;
      screenSourceNote.textContent = speaker ? "Voz desde Speaker. No necesitas activar una entrada de consola; los medios de IMMERSA siguen disponibles." : "Voz desde esta entrada de Pantalla. La consola debe excluir la voz del invitado.";
    }
    const ready = Boolean(eventMixer?.ready);
    if (ready !== lastReturnReady && eventMixer && socket.connected) { lastReturnReady = ready; socket.emit("guest:return-ready", ready); }
    return eventMixer;
  }

  function render() {
    guestCamera?.render();
    if (role === "speaker") {
      const waiting = ["waiting", "preparing", "ready"].includes(state.phase);
      const guestLive = socket.connected && state.phase === "live";
      const guestConnected = socket.connected && state.guestConnected && state.phase !== "ended";
      speakerButton.hidden = !(state.audioSource === "speaker" || guestConnected || guestLive);
      const voiceMode = !speakerButton.hidden;
      const guestCameraAvailable = guestLive && Boolean(guestCamera);
      if (window.__immersaGuestVoiceMode !== voiceMode || window.__immersaGuestLive !== guestCameraAvailable) {
        window.__immersaGuestVoiceMode = voiceMode;
        window.__immersaGuestLive = guestCameraAvailable;
        window.dispatchEvent(new Event("immersa:guest-voice-mode"));
      }
      const inWaiting = socket.connected && state.guestInWaitingRoom === true && waiting;
      speakerButton.classList.toggle("guest-waiting-alert", Boolean(inWaiting));
      speakerButton.textContent = state.phase === "countdown" ? "EN VIVO en " + state.countdown
        : state.phase === "starting" ? "Preparando enlace…"
        : guestConnected || guestLive ? "Invitado conectado"
        : productionAudio ? "Voz preparada" : "Activar voz invitado";
      speakerButton.title = inWaiting ? "Invitado en sala de espera. Abrir controles de voz y cámara."
        : state.audioSource === "speaker" && !productionAudio && !guestLive ? "Activa tu voz para dar salida al Invitado. Puede entrar a la sala de espera mientras tanto."
        : "Abrir controles de voz y cámara del Invitado";
      if (productionAudio) for (const track of productionAudio.getAudioTracks()) track.enabled = socket.connected && usesEventReturn();
      speakerButton.disabled = busy || (!socket.connected && !productionAudio);
      speakerButton.setAttribute("aria-pressed", String(Boolean(productionAudio)));
      return;
    }
    for (const peer of peers.values()) audioGain(peer);
    if (role === "screen") {
      eventAudioButton.hidden = !(eventAudioIncluded || (socket.connected && state.streamActive === true));
      if (eventAudioButton.hidden && eventAudioDialog.open) eventAudioDialog.close();
      if (audioUnlocked && state.phase !== "ended") screenMixer();
      const mediaOnScreen = document.querySelector(".audiovisual-screen-layer.is-video, .immersa-video-slide:not([hidden]), .immersa-youtube-slide:not([hidden])");
      const projecting = state.phase === "live" && Boolean(peers.get("program")?.ready) && !mediaOnScreen;
      overlay.hidden = !projecting;
      overlay.classList.toggle("is-live", projecting);
      const portrait = projecting && !state.camera?.ready && video.videoWidth > 0 && video.videoHeight > video.videoWidth;
      screenHost.classList.toggle("guest-camera-portrait", portrait);
      if (portrait) screenHost.style.setProperty("--guest-camera-aspect", video.videoWidth / video.videoHeight);
      else screenHost.style.removeProperty("--guest-camera-aspect");
      if (video.videoWidth > 0 && video.videoHeight > 0) {
        const tile = overlay.querySelector(".guest-program-guest");
        tile.style.aspectRatio = video.videoWidth + " / " + video.videoHeight;
        tile.classList.toggle("is-landscape", video.videoWidth > video.videoHeight);
      }
      overlay.querySelector(".guest-name").textContent = state.guestName || "Invitado";
      return;
    }
    if (role === "guest") {
      const showingPresentation = Boolean(capture) && state.phase !== "ended";
      document.body.classList.toggle("guest-in-session", showingPresentation);
      document.getElementById("guestHeader").hidden = showingPresentation;
      if (video.videoWidth > 0 && video.videoHeight > 0) document.getElementById("guestMonitor").style.aspectRatio = video.videoWidth + " / " + video.videoHeight;
      const selfMute = document.getElementById("guestSelfMute");
      selfMute.hidden = !showingPresentation || (state.phase !== "live" && !selfMuted);
      selfMute.disabled = !socket.connected;
      selfMute.setAttribute("aria-pressed", String(selfMuted));
      selfMute.textContent = selfMuted ? "Activar micrófono" : "Silenciar micrófono";
      document.getElementById("guestWelcome").hidden = Boolean(capture) || state.phase === "ended";
      document.getElementById("guestEnded").hidden = state.phase !== "ended";
      document.getElementById("guestVisual").hidden = !showingPresentation;
      document.getElementById("guestVisual").classList.toggle("has-presentation", showingPresentation);
      document.getElementById("guestSlideView").hidden = !showingPresentation;
      phaseLabel.classList.toggle("is-countdown", state.phase === "countdown");
      phaseLabel.textContent = state.phase === "countdown" ? String(state.countdown || "") : state.phase === "ended" ? "ENLACE TERMINADO" : state.phase === "live" ? "LIVE" : "EN ESPERA";
      document.getElementById("guestCountdown").hidden = state.phase !== "countdown";
      document.getElementById("guestMonitor").classList.toggle("is-live", state.phase === "live");
      document.getElementById("guestLiveSticker").hidden = state.phase !== "live";
      document.getElementById("guestEntryNotice").textContent = notice;
      message.textContent = state.phase === "ended" ? "Gracias por acompañarnos."
        : state.phase === "live" ? ""
        : state.phase === "countdown" ? "Tu entrada está por comenzar."
        : notice || "Estás en la SALA DE ESPERA.\nProducción está en vivo contigo por voz, recomendamos usar audífonos";
      enter.hidden = Boolean(capture) || state.phase === "ended";
      enter.disabled = busy || !socket.connected;
      return;
    }
    const descriptions = {
      waiting: state.guestConnected ? "Invitado conectado · En espera" : "Esperando al invitado",
      preparing: "Conectando con el invitado…", ready: "En espera · Comunicación privada con producción",
      starting: "Preparando Pantalla y retorno…", countdown: "Entrada en " + state.countdown + "…", live: "EN VIVO", ended: "ENLACE TERMINADO"
    };
    const missingVoice = state.audioSource === "speaker" && state.guestConnected && !state.speakerConnected;
    message.textContent = notice || (missingVoice ? "Falta activar voz de Speaker. Puedes preparar la sala de espera." : descriptions[state.phase]) || "En espera";
    compactStatus.textContent = (state.guestName || "Invitado") + " · " + (state.phase === "live" ? "LIVE" : state.phase === "countdown" ? String(state.countdown) : state.phase === "ended" ? "ENLACE TERMINADO" : "EN ESPERA");
    compactWait.hidden = !["starting", "countdown", "live"].includes(state.phase);
    compactWait.disabled = compactMute.disabled = compactEnd.disabled = busy || !socket.connected;
    compactMute.hidden = state.phase !== "live";
    compactMute.textContent = state.muted ? "Abrir audio" : "Silenciar";
    compactEnd.hidden = !state.id && !state.guestConnected;
    if (state.phase === "live" && previousPhase !== "live") foldStagePanel(true);
    previousPhase = state.phase;
    sourceSelect.value = state.audioSource || "screen";
    sourceSelect.disabled = busy || Boolean(state.id && state.phase !== "ready");
    invite.disabled = busy || Boolean(state.id) || !socket.connected;
    startAudio.disabled = busy;
    microphone.disabled = busy;
    connect.disabled = busy || Boolean(state.id) || !state.stageReady || !state.guestConnected;
    take.disabled = busy || state.phase !== "ready" || !state.screenReady || !state.returnReady || (state.audioSource === "speaker" && !state.speakerReady);
    wait.hidden = !["starting", "countdown", "live"].includes(state.phase);
    wait.disabled = busy;
    end.disabled = busy || (!state.id && !state.guestConnected);
    mute.hidden = state.phase !== "live";
    mute.textContent = state.muted ? "Abrir audio del invitado" : "Silenciar invitado";
  }

  async function command(event, input) {
    busy = true;
    notice = "";
    render();
    try {
      const result = await socket.timeout(12000).emitWithAck(event, ...input);
      if (!result?.ok) throw new Error(errors[result?.reason] || errors.service);
      return result;
    } catch (error) {
      notice = error.message?.startsWith("operation has timed out") ? errors.timeout : error.message || errors.service;
      return null;
    } finally { busy = false; render(); }
  }

  async function startGuest() {
    const version = ++captureVersion;
    busy = true;
    notice = "";
    render();
    try {
      await initAudio();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 30 } },
        audio: { echoCancellation: true, noiseSuppression: true }
      });
      if (version !== captureVersion || state.phase === "ended") { stream.getTracks().forEach(track => track.stop()); return; }
      capture = stream;
      video.srcObject = capture;
      await video.play();
      if (version !== captureVersion || state.phase === "ended") return;
      guestEnteredWaiting = true;
      for (const track of stream.getTracks()) track.onended = () => fail(state.id);
      socket.emit("guest:media-ready", { entered: true });
    } catch { notice = "Permite la cámara y el micrófono para entrar."; stopStreams(); }
    finally { busy = false; render(); }
  }

  function audioOptions(select) {
    return { deviceId: select.value ? { exact: select.value } : undefined, echoCancellation: true, noiseSuppression: true };
  }

  async function startProduction() {
    busy = true;
    notice = "";
    render();
    try {
      await initAudio();
      const next = await navigator.mediaDevices.getUserMedia({ video: false, audio: audioOptions(microphone) });
      const previous = productionAudio;
      productionAudio = next;
      try { await updateReturn(); }
      catch (error) { productionAudio = previous; next.getTracks().forEach(track => track.stop()); throw error; }
      previous?.getTracks().forEach(track => track.stop());
      next.getAudioTracks()[0].onended = () => { fail(state.id); stopStreams(); };
      const devices = await navigator.mediaDevices.enumerateDevices();
      for (const select of [microphone]) {
        const current = select.value;
        select.replaceChildren(new Option("Predeterminado", ""));
        for (const device of devices.filter(item => item.kind === "audioinput")) select.add(new Option(device.label || "Entrada de audio", device.deviceId));
        select.value = current;
      }
      audioUnlocked = true;
      socket.emit("guest:media-ready");
    } catch { notice = "No se pudo cambiar el micrófono. Se conserva la entrada anterior."; }
    finally { busy = false; render(); }
  }

  if (role === "guest") {
    guestZoom = window.ImmersaGuestSlideZoom?.create({
      surface: document.getElementById("guestSlideView"), image: document.getElementById("guestSlide"), view: window
    });
    guestContent = window.ImmersaGuestContent?.create({ document,
      questionHost: document.getElementById("guestQuestion"), slideHost: document.getElementById("guestSlideView"),
      resultsHost: document.getElementById("guestPollResults"), reactionsHost: document.getElementById("guestReactions") });
    video = document.getElementById("guestPreview");
    video.addEventListener("resize", render);
    message = document.getElementById("guestMessage");
    phaseLabel = document.getElementById("guestState");
    enter = document.getElementById("guestEnter");
    enter.addEventListener("click", () => void startGuest());
    document.getElementById("guestSelfMute").addEventListener("click", () => {
      if (!capture || state.phase === "ended" || !socket.connected) return;
      selfMuted = !selfMuted;
      for (const track of capture.getAudioTracks()) track.enabled = !selfMuted;
      render();
    });
  } else if (role === "speaker") {
    speakerButton = document.createElement("button");
    speakerButton.type = "button"; speakerButton.className = "guest-open guest-speaker-voice";
    document.querySelector(".top-actions").prepend(speakerButton);
    speakerButton.onclick = async () => {
      if (!productionAudio && speakerButton.hidden) return;
      if (productionAudio) { fail(state.audioSource === "speaker" ? state.id : null); stopStreams(); return render(); }
      const version = ++captureVersion;
      busy = true; render();
      try {
        await initAudio();
        const next = await navigator.mediaDevices.getUserMedia({ video: false, audio: { echoCancellation: true, noiseSuppression: true } });
        if (version !== captureVersion || state.audioSource !== "speaker") {
          next.getTracks().forEach(track => track.stop()); return;
        }
        productionAudio = next;
        productionAudio.getAudioTracks()[0].onended = () => { fail(state.audioSource === "speaker" ? state.id : null); stopStreams(); render(); };
        audioUnlocked = true;
        socket.emit("guest:media-ready");
      } catch { stopStreams(); speakerButton.title = "Permite el micrófono para enviar tu voz al invitado."; }
      finally { busy = false; render(); }
    };
  } else if (role === "stage") {
    const button = document.createElement("button");
    button.className = "guest-open";
    button.textContent = "Invitados LIVE";
    document.querySelector(".stage-toolbar").append(button);
    stagePanelToggle = button;
    button.setAttribute("aria-controls", "guestStagePanel");
    button.setAttribute("aria-expanded", "false");
    dialog = document.createElement("aside");
    dialog.id = "guestStagePanel";
    dialog.hidden = true;
    dialog.className = "guest-production guest-stage-panel";
    dialog.setAttribute("aria-label", "Invitados LIVE");
    dialog.innerHTML = `<header><h2>Invitados LIVE</h2><button type="button" data-close aria-label="Plegar panel">Plegar</button></header>
      <div class="guest-grid"><section>
        <label>Invitado<input data-name placeholder="Nombre del invitado" maxlength="100"></label>
        <button type="button" data-invite>Crear enlace</button>
        <label>Enlace del invitado<input data-link readonly placeholder="Crea el enlace para compartirlo"></label>
        <button type="button" data-copy>Copiar enlace</button>
        <hr><label>Voz del evento<select data-source><option value="screen">Entrada de Pantalla / consola</option><option value="speaker">Micrófono de Speaker</option></select></label><p class="guest-note">Speaker puede preparar su voz antes de que llegue el Invitado. La sala de espera no depende de esa activación. Para cambiar la fuente durante LIVE, vuelve a espera; después prepara la conexión nuevamente.</p><label>Micrófono de producción<select data-microphone><option value="">Predeterminado</option></select></label>
        <button type="button" data-audio>Activar / actualizar audio</button>
        <p class="guest-note">Micrófono para conversar en espera. El retorno del evento se configura en Pantalla. Usa audífonos para la comunicación privada.</p>
      </section><section>
        <video autoplay muted playsinline aria-label="Monitor privado del invitado"></video>
        <p class="guest-status" data-status aria-live="polite"></p>
        <div class="guest-actions"><button type="button" data-connect>Preparar conexión</button>
        <button type="button" data-take>Enviar a Pantalla</button>
        <button type="button" data-wait hidden>Volver a espera</button>
        <button type="button" data-mute hidden>Silenciar invitado</button>
        <button type="button" class="guest-cut" data-end>Terminar enlace</button></div>
      </section></div>`;
    document.body.append(dialog);
    button.onclick = () => foldStagePanel(!dialog.hidden);
    dialog.querySelector("[data-close]").onclick = () => foldStagePanel(true);
    const compact = document.createElement("section");
    compact.className = "guest-stage-compact";
    compact.setAttribute("aria-label", "Control del invitado");
    compact.innerHTML = '<span data-status role="status"></span><div><button type="button" data-expand>Invitado</button><button type="button" data-wait hidden>Volver a espera</button><button type="button" data-mute hidden>Silenciar</button><button type="button" data-end hidden>Terminar enlace</button></div>';
    const toolbar = document.querySelector(".stage-toolbar");
    const top = document.createElement("div");
    top.className = "guest-stage-top";
    toolbar.before(top);
    top.append(toolbar, compact);
    compactStatus = compact.querySelector("[data-status]");
    compactWait = compact.querySelector("[data-wait]");
    compactMute = compact.querySelector("[data-mute]");
    compactEnd = compact.querySelector("[data-end]");
    compact.querySelector("[data-expand]").onclick = () => foldStagePanel(!dialog.hidden);
    compactWait.onclick = () => void command("guest:wait", []);
    compactMute.onclick = () => socket.emit("guest:mute", !state.muted);
    compactEnd.onclick = () => void command("guest:end", []);
    const find = selector => dialog.querySelector(selector);
    video = find("video");
    message = find("[data-status]");
    guestName = find("[data-name]");
    microphone = find("[data-microphone]");
    sourceSelect = find("[data-source]");
    sourceSelect.onchange = () => void command("guest:source", [sourceSelect.value]);
    wait = find("[data-wait]");
    wait.onclick = () => void command("guest:wait", []);
    link = find("[data-link]");
    invite = find("[data-invite]");
    startAudio = find("[data-audio]");
    connect = find("[data-connect]");
    take = find("[data-take]");
    end = find("[data-end]");
    mute = find("[data-mute]");
    invite.onclick = async () => {
      const result = await command("guest:invite", [{ name: guestName.value }]);
      if (result) link.value = result.url;
    };
    find("[data-copy]").onclick = async () => {
      if (!link.value) return;
      try { await navigator.clipboard.writeText(link.value); }
      catch { link.select(); }
    };
    startAudio.onclick = () => void startProduction();
    connect.onclick = () => void command("guest:connect", []);
    take.onclick = async () => {
      taking = true;
      takePending = true;
      try {
        await updateReturn();
        if (!await command("guest:take", [])) { taking = false; await updateReturn(); }
      } catch { taking = false; fail(state.id); }
      finally { takePending = false; }
    };
    end.onclick = () => void command("guest:end", []);
    mute.onclick = () => socket.emit("guest:mute", !state.muted);
  } else {
    screenHost = document.getElementById("screen");
    overlay = document.createElement("div");
    overlay.className = "guest-program live-camera-program";
    overlay.hidden = true;
    overlay.innerHTML = '<section class="guest-program-guest" aria-label="Invitado"><video autoplay muted playsinline aria-label="Invitado LIVE"></video><img class="guest-live-label" src="/live-camera/live-sticker.png" alt="LIVE"><span class="guest-name"></span></section>';
    screenHost.append(overlay);
    video = overlay.querySelector("video");
    video.addEventListener("resize", render);
    const settings = eventAudioButton = document.createElement("button");
    settings.className = "guest-event-audio";
    settings.textContent = "Audio del evento";
    settings.type = "button";
    settings.hidden = true;
    screenHost.append(settings);
    const audioDialog = eventAudioDialog = document.createElement("dialog");
    audioDialog.className = "guest-production";
    audioDialog.innerHTML = `<header><h2>Audio hacia el invitado</h2><button type="button" data-close>×</button></header>
      <p class="guest-note" data-source-note></p><label>Entrada del escenario<select data-input><option value="">Predeterminado</option></select></label>
      <label><span><input type="checkbox" data-media checked> Incluir audios y videos de IMMERSA</span></label>
      <p class="guest-note">La entrada de consola debe excluir la voz del invitado. Si ya incluye los medios de IMMERSA, desmarca la casilla para evitar duplicarlos. Los videos de YouTube requieren retorno de consola.</p>
      <button type="button" data-apply>Activar / actualizar entrada</button><p data-status aria-live="polite"></p>`;
    document.body.append(audioDialog);
    settings.onclick = () => { if (!settings.hidden) audioDialog.showModal(); };
    audioDialog.querySelector("[data-close]").onclick = () => audioDialog.close();
    const eventInput = audioDialog.querySelector("[data-input]");
    screenInput = eventInput; screenApply = audioDialog.querySelector("[data-apply]"); screenSourceNote = audioDialog.querySelector("[data-source-note]");
    const includeMedia = audioDialog.querySelector("[data-media]");
    includeMedia.onchange = () => eventMixer?.setIncludeMedia(includeMedia.checked);
    audioDialog.querySelector("[data-apply]").onclick = async () => {
      if (settings.hidden) return;
      const apply = audioDialog.querySelector("[data-apply]");
      const status = audioDialog.querySelector("[data-status]");
      apply.disabled = true;
      try {
        await initAudio();
        if (settings.hidden) return;
        screenMixer();
        await eventMixer.setInput(eventInput.value);
        eventMixer.setIncludeMedia(includeMedia.checked);
        const current = eventInput.value;
        eventInput.replaceChildren(new Option("Predeterminado", ""));
        for (const device of (await navigator.mediaDevices.enumerateDevices()).filter(item => item.kind === "audioinput")) eventInput.add(new Option(device.label || "Entrada de audio", device.deviceId));
        eventInput.value = current;
        lastReturnReady = true; socket.emit("guest:return-ready", true);
        status.textContent = "Entrada lista. Puedes corregirla durante el enlace.";
      } catch { status.textContent = "No se pudo activar la entrada. Comprueba el permiso de micrófono y el dispositivo."; }
      finally { apply.disabled = false; }
    };
    let unlock;
    function ensureSharedUnlock() {
      if (audioUnlocked) return;
      const shared = [...document.querySelectorAll("[data-immersa-media-unlock]:not([hidden])")]
        .some(button => button !== unlock);
      if (shared) { unlock?.remove(); return; }
      if (!unlock) {
        unlock = document.createElement("button");
        unlock.type = "button";
        unlock.className = "guest-audio-unlock";
        unlock.dataset.immersaMediaUnlock = "1";
        unlock.textContent = "Activar audio";
      }
      if (!unlock.isConnected) screenHost.append(unlock);
    }
    const unlockObserver = new MutationObserver(ensureSharedUnlock);
    unlockObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["hidden"] });
    async function unlockGuestAudio() {
      try {
        await initAudio();
        if (!audioUnlocked) {
          audioUnlocked = true;
          socket.emit("guest:media-ready");
        }
        unlockObserver.disconnect();
        unlock?.remove();
        const first = !window.__immersaMediaUnlocked;
        window.__immersaMediaUnlocked = true;
        if (first) document.dispatchEvent(new Event("immersa:media-unlocked"));
      } catch {
        ensureSharedUnlock();
        if (unlock?.isConnected) unlock.textContent = "Reintentar audio";
      }
    }
    document.addEventListener("click", event => {
      if (event.target.closest?.("[data-immersa-media-unlock]")) void unlockGuestAudio();
    }, true);
    document.addEventListener("immersa:media-unlocked", () => {
      if (!audioUnlocked) void unlockGuestAudio();
    });
    if (window.__immersaMediaUnlocked) void unlockGuestAudio();
    else ensureSharedUnlock();
  }

  function fail(id) {
    clearPeers();
    if (overlay) {
      overlay.hidden = true;
      overlay.classList.remove("is-live");
      screenHost.classList.remove("guest-camera-portrait");
      screenHost.style.removeProperty("--guest-camera-aspect");
    }
    if (id && socket.connected) socket.emit("guest:failed", { id });
  }

  async function checkFrames(peer) {
    if (!peer.receiver || video.readyState < 2 || !video.videoWidth || video.paused) return;
    peer.checkingFrames = true;
    try {
      const reports = await peer.receiver.getStats();
      if (peers.get(peer.channel) !== peer) return;
      for (const report of reports.values()) {
        if (report.type !== "inbound-rtp" || !(report.framesDecoded > (peer.decodedFrames || 0))) continue;
        peer.decodedFrames = report.framesDecoded;
        peer.lastFrame = performance.now();
        if (!peer.ready && peer.remote.getAudioTracks().some(track => !track.muted)) {
          peer.ready = true;
          socket.emit("guest:ready", { id: peer.id, channel: peer.channel });
        }
      }
    } catch {
      // Without fresh decoded video the monitor stays private or the program watchdog cuts it.
    } finally { peer.checkingFrames = false; }
  }

  async function prepare(setup) {
    if (peers.has(setup.channel)) {
      const existing = peers.get(setup.channel);
      if (existing.ready) socket.emit("guest:ready", { id: setup.id, channel: setup.channel });
      return;
    }
    if (role === "guest" && !capture) return fail(setup.id);
    if (role !== "guest" && !audioUnlocked) return fail(setup.id);
    if (role === "screen" && !eventMixer?.ready) return fail(setup.id);
    const connection = new RTCPeerConnection(setup.rtc);
    const peer = {
      connection, id: setup.id, channel: setup.channel, remote: new MediaStream(), candidates: [],
      queue: Promise.resolve(), deadline: performance.now() + setup.duration, lastFrame: 0, ready: false
    };
    peers.set(setup.channel, peer);
    connection.onicecandidate = ({ candidate }) => {
      if (candidate && peers.get(setup.channel) === peer) socket.emit("guest:signal", {
        id: peer.id, channel: peer.channel, candidate: candidate.toJSON()
      });
    };
    connection.onconnectionstatechange = () => {
      if (connection.connectionState === "failed") fail(peer.id);
    };
    connection.ontrack = ({ track, receiver }) => {
      if (peers.get(peer.channel) !== peer) return;
      peer.remote.addTrack(track);
      if (track.kind === "video") peer.receiver = receiver;
      if (peer.channel === "speaker" && role === "screen") {
        if (track.kind !== "audio") return fail(peer.id);
        screenMixer()?.setRemoteVoice(peer.remote);
        track.onended = () => fail(peer.id);
        const ready = () => { if (peers.get(peer.channel) === peer && !track.muted) { peer.ready = true; socket.emit("guest:ready", { id: peer.id, channel: peer.channel }); } };
        track.onmute = () => { if (peer.ready) fail(peer.id); };
        track.onunmute = ready; ready(); return;
      }
      if (role === "screen" || (role === "stage" && peer.channel === "monitor")) if (video.srcObject !== peer.remote) {
        video.srcObject = peer.remote;
        void video.play().catch(() => fail(peer.id));
      }
      if (track.kind === "audio") {
        if (role === "stage" && peer.channel === "program") {
          track.onended = () => fail(peer.id);
          const ready = () => {
            if (peers.get(peer.channel) !== peer || track.muted) return;
            peer.ready = true;
            socket.emit("guest:ready", { id: peer.id, channel: peer.channel });
            void updateReturn().catch(() => fail(peer.id));
          };
          track.onunmute = ready;
          ready();
          return;
        }
        peer.source = audioContext.createMediaStreamSource(new MediaStream([track]));
        peer.gain = audioContext.createGain();
        peer.gain.gain.value = 0;
        peer.source.connect(peer.gain).connect(audioContext.destination);
        audioGain(peer);
      }
    };
    peer.watchdog = setInterval(() => {
      if (peers.get(peer.channel) !== peer) return;
      if (performance.now() >= peer.deadline) return fail(peer.id);
      if (role === "screen") render();
      if (peer.channel === "speaker") return;
      if (role === "guest" || (role === "stage" && peer.channel === "program")) return;
      if (!peer.checkingFrames) void checkFrames(peer);
      if (peer.ready && performance.now() - peer.lastFrame > 3000) fail(peer.id);
    }, 250);
    if (setup.offer) {
      const stream = role === "speaker" ? productionAudio : role === "guest" ? capture : peers.get("monitor")?.remote;
      if (!stream?.getAudioTracks().length || (setup.channel !== "speaker" && !stream.getVideoTracks().length)) return fail(peer.id);
      for (const track of stream.getTracks()) connection.addTransceiver(track, {
        direction: track.kind === "audio" && setup.channel !== "speaker" ? "sendrecv" : "sendonly",
        streams: [stream], sendEncodings: track.kind === "video" ? [{ maxBitrate: 1800000 }] : undefined
      });
      await connection.setLocalDescription(await connection.createOffer());
      socket.emit("guest:signal", { id: peer.id, channel: peer.channel, description: connection.localDescription.toJSON() });
    }
  }

  async function signal(peer, body) {
    const connection = peer.connection;
    if (body.candidate) {
      if (connection.remoteDescription) await connection.addIceCandidate(body.candidate);
      else peer.candidates.push(body.candidate);
      return;
    }
    await connection.setRemoteDescription(body.description);
    for (const candidate of peer.candidates.splice(0)) await connection.addIceCandidate(candidate);
    if (body.description.type === "offer") {
      for (const transceiver of connection.getTransceivers()) {
        transceiver.direction = "recvonly";
        if (peer.channel !== "speaker" && ["stage", "screen"].includes(role) && transceiver.receiver.track.kind === "audio") {
          transceiver.direction = "sendrecv";
          peer.sender = transceiver.sender;
          if (role === "stage") await updateReturn();
          else await peer.sender.replaceTrack(eventMixer?.stream.getAudioTracks()[0] || null);
        }
      }
      await connection.setLocalDescription(await connection.createAnswer());
      socket.emit("guest:signal", { id: peer.id, channel: peer.channel, description: connection.localDescription.toJSON() });
    }
  }

  const speakerVoiceAction = speakerButton?.onclick;
  guestCamera = window.ImmersaGuestCamera?.create({ role, socket, getState: () => state, button: speakerButton,
    toggleVoice: () => speakerVoiceAction(), voiceActive: () => Boolean(productionAudio) });

  socket.on("guest:prepare", setup => { void prepare(setup).catch(() => fail(setup.id)); });
  socket.on("guest:slide", receiveGuestSlide);
  socket.on("guest:content", payload => {
    if (role === "guest" && capture && socket.connected && state.phase !== "ended") {
      if (payload?.results || payload?.question) guestZoom?.reset();
      guestContent?.setResults(payload?.results || null);
      guestContent?.setQuestion?.(payload?.question || null);
    }
  });
  socket.on("guest:reaction", payload => {
    if (role === "guest" && capture && socket.connected && state.phase !== "ended") guestContent?.react(payload);
  });
  socket.on("guest:signal", body => {
    const peer = peers.get(body.channel);
    if (!peer || peer.id !== body.id) return;
    peer.queue = peer.queue.then(() => signal(peer, body)).catch(() => fail(peer.id));
  });
  socket.on("guest:lease", ({ id, duration }) => {
    for (const peer of peers.values()) if (peer.id === id) peer.deadline = performance.now() + duration;
  });
  socket.on("guest:state", next => {
    const changed = state.id !== next.id;
    state = next;
    if (["ready", "waiting", "ended"].includes(next.phase) && !takePending) taking = false;
    notice = errors[next.reason] || "";
    if (changed) { clearPeers(); taking = false; }
    if ((next.phase === "ended" && role === "guest") || (role === "speaker" && (next.audioSource !== "speaker"))) stopStreams();
    if (next.phase === "ended" && role === "screen" && eventMixer) {
      eventMixer?.stop(); eventMixer = null; lastReturnReady = false;
      socket.emit("guest:return-ready", false);
    }
    void updateReturn().catch(() => fail(state.id));
    render();
  });
  socket.on("connect", () => {
    if (role === "guest" && capture && guestEnteredWaiting) socket.emit("guest:media-ready", { entered: true });
    else if (role !== "guest" && audioUnlocked && (role === "screen" || productionAudio)) socket.emit("guest:media-ready");
    if (role === "screen" && eventMixer?.ready) { lastReturnReady = true; socket.emit("guest:return-ready", true); }
    render();
  });
  socket.on("disconnect", () => {
    clearGuestSlide();
    guestContent?.clear();
    fail();
    if (state.phase === "ended") return render();
    state = { ...state, id: null, phase: "waiting", guestConnected: false, guestInWaitingRoom: false };
    notice = "Reconectando con producción…";
    render();
  });
  socket.on("connect_error", () => {
    fail();
    stopStreams();
    notice = "Este enlace no está disponible. Solicita a producción un enlace nuevo.";
    render();
  });
  window.addEventListener("pagehide", () => { socket.disconnect(); fail(); stopStreams(); eventMixer?.stop(); guestZoom?.destroy(); });
  render();
})();
