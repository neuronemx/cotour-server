const params = new URLSearchParams(location.search);
const roleOpenContext = window.IMMERSA_ROLE_OPEN || {};
const sessionId = params.get("session") || roleOpenContext.session || roleOpenContext.session_id || "demo01";
const deckId = params.get("deck") || roleOpenContext.deck || roleOpenContext.deckId || "demo";
const socket = io();
window.ImmersaCrowdLab?.screen(socket, document.getElementById("screen"));
window.ImmersaLiveShopScreen?.(socket);
window.ImmersaPresentationCompletion?.create({ socket, role: "screen", context: roleOpenContext });
let knowledgeActivityScreen = null;
try {
  knowledgeActivityScreen = window.ImmersaKnowledgeActivities?.createScreen({
    socket,
    root: document.getElementById("knowledgeActivityScreen"),
    getLocale: () => operationalLocale
  }) || null;
} catch (error) {
  console.error("Unable to initialize Screen knowledge activities", error);
}
let manifest = null;
let baseManifest = null;
let englishManifest = null;
let operationalLocale = 'es';
let pendingPresentationState = null;
let manifestRetryTimer = null;
const screenRoot = document.getElementById("screen");
const fullscreenToggle = document.getElementById("fullscreenToggle");
const localLibraryPicker = document.getElementById("localLibraryPicker");
const localLibraryStatus = document.getElementById("localLibraryStatus");
const timeOverlay = document.getElementById("timeOverlay");
const timeDisplay = document.getElementById("timeDisplay");
let immersaTimeState = null;
let immersaTimeTick = null;
let screenUiTimer = null;
const slide = document.getElementById("slide");
const qr = document.getElementById("qr");
const message = document.getElementById("message");
const qnaOverlay = document.getElementById("qnaOverlay");
const qnaQuestion = document.getElementById("qnaQuestion");
const qnaName = document.getElementById("qnaName");
const audienceUrl = roleOpenContext.public_url || "";
let activeAudienceUrl = audienceUrl;
let overlays = normalizeOverlayState();
let currentSlideIndex = 0;
let drawingOverlay = null;
const slideViewport = window.ImmersaSlideViewport?.create({
  socket, image: slide, getSlideIndex: () => currentSlideIndex,
  fillPortraitOnZoom: true,
  onRemote: payload => { if (pendingPresentationState) pendingPresentationState.slideViewport = payload; },
  onChange: () => drawingOverlay?.refresh()
});
let interactionOverlay = null;
let lastInteractionResults = null;
let audiovisualState = { audio: { resource: null, status: "stopped" }, video: { resource: null, status: "stopped" } };
let audiovisualLayer = null;
let audiovisualMedia = null;
let audiovisualAudioFade = null;
let audiovisualVideoFade = null;
let activeVideoSlot = 0;
let videoTransitionToken = 0;
let videoPlaylistAdvanceTimer = null;
const audiovisualFxMonitors = new WeakMap();
const localLibrary = { directoryHandle: null, resources: [], files: new Map(), objectUrls: new Map(), logoUrl: "", scanning: false };
const localVideoExtensions = new Set(["mp4", "webm", "mov", "m4v", "ogv"]);
const localAudioExtensions = new Set(["mp3", "wav", "m4a", "aac", "ogg", "flac"]);
function localResourceId(relativePath, file, type) {
  const key = [type, relativePath, file.size, file.lastModified].join("|");
  let hash = 2166136261;
  for (let index = 0; index < key.length; index += 1) { hash ^= key.charCodeAt(index); hash = Math.imul(hash, 16777619); }
  return "local:" + type + ":" + (hash >>> 0).toString(36);
}
function setLocalLibraryStatus(text) {
  if (localLibraryStatus) localLibraryStatus.textContent = text || "";
  if (localLibraryPicker) localLibraryPicker.classList.toggle("is-linked", Boolean(localLibrary.directoryHandle));
}
async function makeLocalVideoThumbnail(file) {
  const source = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true; video.playsInline = true; video.preload = "metadata";
  try {
    await new Promise((resolve, reject) => { video.onloadedmetadata = resolve; video.onerror = () => reject(new Error("No se pudo leer el video")); video.src = source; });
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.min(Math.max(video.duration * 0.1, 0.12), 2);
      await new Promise((resolve) => { video.onseeked = resolve; video.onerror = resolve; });
    }
    const width = 320, height = 180;
    const canvas = document.createElement("canvas"); canvas.width = width; canvas.height = height;
    const context = canvas.getContext("2d");
    const scale = Math.max(width / Math.max(video.videoWidth || width, 1), height / Math.max(video.videoHeight || height, 1));
    const drawWidth = (video.videoWidth || width) * scale, drawHeight = (video.videoHeight || height) * scale;
    context.fillStyle = "#111827"; context.fillRect(0, 0, width, height);
    context.drawImage(video, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
    return { thumbnail: canvas.toDataURL("image/webp", 0.72), duration: Number.isFinite(video.duration) ? video.duration : 0 };
  } catch (error) {
    console.warn("Unable to generate local video thumbnail", file.name, error);
    return { thumbnail: "", duration: 0 };
  } finally {
    video.removeAttribute("src"); video.load(); URL.revokeObjectURL(source);
  }
}
async function readLocalAudioDuration(file) {
  const source = URL.createObjectURL(file);
  const audio = document.createElement("audio");
  audio.preload = "metadata";
  try {
    await new Promise((resolve, reject) => { audio.onloadedmetadata = resolve; audio.onerror = () => reject(new Error("No se pudo leer el audio")); audio.src = source; });
    return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
  } catch (error) {
    console.warn("Unable to read local audio duration", file.name, error);
    return 0;
  } finally {
    audio.removeAttribute("src"); audio.load(); URL.revokeObjectURL(source);
  }
}
function localPlaylistId(folder, type) {
  const key = ["playlist", type, folder].join("|");
  let hash = 2166136261;
  for (let index = 0; index < key.length; index += 1) { hash ^= key.charCodeAt(index); hash = Math.imul(hash, 16777619); }
  return "local-playlist:" + type + ":" + (hash >>> 0).toString(36);
}
async function findLocalReactionLogo(handle) {
  let selectedEntry = null;
  let selectedPriority = Number.POSITIVE_INFINITY;
  for await (const [name, entry] of handle.entries()) {
    if (entry.kind !== "file") continue;
    const normalizedName = String(name).trim().toLowerCase();
    const priority = normalizedName === "logo.svg" ? 0 : normalizedName === "logo.png" ? 1 : -1;
    if (priority >= 0 && priority < selectedPriority) {
      selectedEntry = entry;
      selectedPriority = priority;
    }
  }
  return selectedEntry ? selectedEntry.getFile() : null;
}
function setLocalReactionLogo(file) {
  if (localLibrary.logoUrl) URL.revokeObjectURL(localLibrary.logoUrl);
  localLibrary.logoUrl = file ? URL.createObjectURL(file) : "";
  window.ImmersaAudioReact?.setLocalLogo(localLibrary.logoUrl || "");
}
async function collectLocalFiles(handle, prefix = "", issues = [], fxFolder = String(handle.name || "").toLowerCase() === "fx") {
  const entries = [];
  const children = [];
  for await (const child of handle.entries()) children.push(child);
  for (const [name, entry] of children) {
    if (entry.kind === "directory") entries.push(...await collectLocalFiles(entry, prefix + name + "/", issues, fxFolder || name.toLowerCase() === "fx"));
    else if (entry.kind === "file") {
      const extension = String(name).split(".").pop().toLowerCase();
      if (fxFolder && extension !== "webm") continue;
      const type = localVideoExtensions.has(extension) ? "video" : localAudioExtensions.has(extension) ? "audio" : "";
      if (type) {
        const relativePath = prefix + name;
        const folder = prefix.replace(/\/$/, "");
        let fx = null;
        if (fxFolder) {
          try {
            const txtName = name.replace(/\.webm$/i, ".txt").toLowerCase();
            const candidates = children.filter(([childName, child]) => child.kind === "file" && childName.toLowerCase() === txtName);
            if (candidates.length !== 1) throw new Error("falta un TXT con el mismo nombre");
            const txt = await candidates[0][1].getFile();
            if (txt.size > 1024) throw new Error("TXT demasiado grande");
            fx = window.ImmersaAudiovisualFx.parseCue(await txt.text());
          } catch (error) {
            issues.push(relativePath + ": " + error.message);
            continue;
          }
        }
        entries.push({ file: await entry.getFile(), type, relativePath, folder, fx });
      }
    }
  }
  return entries;
}
function clearLocalObjectUrls() {
  localLibrary.objectUrls.forEach((url) => URL.revokeObjectURL(url));
  localLibrary.objectUrls.clear();
  if (localLibrary.logoUrl) URL.revokeObjectURL(localLibrary.logoUrl);
  localLibrary.logoUrl = "";
}
function resolveLocalMediaUrl(resource) {
  const file = localLibrary.files.get(String(resource?.id || ""));
  if (!file) return "";
  const existing = localLibrary.objectUrls.get(String(resource.id));
  if (existing) return existing;
  const url = URL.createObjectURL(file);
  localLibrary.objectUrls.set(String(resource.id), url);
  return url;
}
function resolveAudiovisualMediaUrl(resource) {
  return resource?.source === "local" ? resolveLocalMediaUrl(resource) : resource?.media_url || "";
}
function isWebMAudiovisualResource(resource) {
  const file = resource?.source === "local" ? localLibrary.files.get(String(resource.id || "")) : null;
  const path = String(resource?.media_url || "").split(/[?#]/, 1)[0];
  return file
    ? /\.webm$/i.test(file.name || "") || /^video\/webm(?:;|$)/i.test(file.type || "")
    : /\.webm$/i.test(path);
}
async function scanAndPublishLocalLibrary() {
  if (!localLibrary.directoryHandle || localLibrary.scanning) return;
  localLibrary.scanning = true; setLocalLibraryStatus("Actualizando Librería local…");
  try {
    const logoFile = await findLocalReactionLogo(localLibrary.directoryHandle);
    const issues = [];
    const files = (await collectLocalFiles(localLibrary.directoryHandle, "", issues)).sort((a, b) => (a.type === b.type ? a.relativePath.localeCompare(b.relativePath, "es", { numeric: true, sensitivity: "base" }) : a.type === "video" ? -1 : 1)).slice(0, 100);
    const playlistIndexes = new Map();
    clearLocalObjectUrls(); localLibrary.files.clear();
    setLocalReactionLogo(logoFile);
    const resources = [];
    for (const entry of files) {
      const id = localResourceId(entry.relativePath, entry.file, entry.type);
      const playlistKey = entry.folder && !entry.fx ? entry.type + "|" + entry.folder : "";
      const playlistIndex = playlistKey ? (playlistIndexes.get(playlistKey) || 0) : 0;
      if (playlistKey) playlistIndexes.set(playlistKey, playlistIndex + 1);
      const playlist = playlistKey ? {
        id: localPlaylistId(entry.folder, entry.type),
        name: entry.folder.split("/").filter(Boolean).pop() || entry.folder,
        order: playlistIndex
      } : null;
      const mediaDetails = entry.type === "video"
        ? await makeLocalVideoThumbnail(entry.file)
        : { thumbnail: "", duration: await readLocalAudioDuration(entry.file) };
      if (entry.fx && (!mediaDetails.duration || entry.fx.seconds >= mediaDetails.duration)) {
        issues.push(entry.relativePath + ": la marca debe estar antes del final del WebM");
        continue;
      }
      localLibrary.files.set(id, entry.file);
      const category = entry.type === "video"
        ? (entry.fx ? "fx" : isWebMAudiovisualResource({ id, source: "local" }) ? "floating-video" : "video")
        : "";
      resources.push({
        id, type: entry.type, source: "local", name: entry.file.name.replace(/\.[^.]+$/, ""),
        thumbnail_url: mediaDetails.thumbnail, duration: mediaDetails.duration, playlist,
        ...(category ? { category } : {}), ...(entry.fx ? { fx: entry.fx } : {})
      });
    }
    localLibrary.resources = resources;
    socket.emit("local-library:publish", { resources });
    setLocalLibraryStatus((resources.length ? "Librería local · " + resources.length + " recursos" : "Librería local vacía") + (issues.length ? " · " + issues.length + " FX por corregir (TXT o duración)" : ""));
    if (localLibraryStatus) localLibraryStatus.title = issues.join("\n");
  } catch (error) {
    console.error("Unable to scan local library", error);
    setLocalLibraryStatus("No se pudo actualizar la carpeta");
  } finally { localLibrary.scanning = false; }
}
async function chooseLocalLibraryFolder() {
  if (!window.showDirectoryPicker) { setLocalLibraryStatus("Usa Chrome o Edge para vincular una carpeta"); return; }
  try {
    localLibrary.directoryHandle = await window.showDirectoryPicker({ mode: "read" });
    await scanAndPublishLocalLibrary();
  } catch (error) {
    if (error?.name !== "AbortError") { console.error("Unable to choose local media folder", error); setLocalLibraryStatus("No se pudo vincular la carpeta"); }
  }
}
let audioFadeToken = 0;
function emptyAudiovisualChannel() { return { resource: null, status: "stopped", loop: false, volume: 1, position: 0 }; }
function normalizeAudiovisualChannels(next = {}) {
  if (next.audio || next.video) return {
    audio: { ...audiovisualState.audio, ...(next.audio || {}) },
    video: { ...audiovisualState.video, ...(next.video || {}) }
  };
  const type = next.resource?.type;
  if (type === "audio" || type === "video") return { ...audiovisualState, [type]: { ...audiovisualState[type], ...next } };
  return audiovisualState;
}
function clearVideoPlaylistAdvance() {
  clearTimeout(videoPlaylistAdvanceTimer);
  videoPlaylistAdvanceTimer = null;
}
function scheduleVideoPlaylistAdvance(media) {
  clearVideoPlaylistAdvance();
  const state = audiovisualState.video;
  const resource = state?.resource;
  if (!resource?.playlist || state.status !== "playing" || !Number.isFinite(media.duration) || media.duration <= .7) return;
  const resourceId = String(resource.id || "");
  const delay = Math.max(0, (media.duration - media.currentTime - .5) * 1000);
  videoPlaylistAdvanceTimer = window.setTimeout(() => {
    if (audiovisualState.video?.status !== "playing" || String(audiovisualState.video?.resource?.id || "") !== resourceId || media !== audiovisualMedia.video[activeVideoSlot]) return;
    socket.emit("audiovisual:playlist-advance", { resourceId, type: "video" });
  }, delay);
}
function bindAudiovisualMediaEvents(type, media) {
  if (type === "video") audiovisualFxMonitors.set(media, window.ImmersaAudiovisualFx.createCueMonitor({
    media,
    getPlayback: () => media === audiovisualMedia?.video?.[activeVideoSlot] ? audiovisualState.video : null,
    onCue: (payload) => {
      if (!socket.connected) return false;
      socket.emit("audiovisual:fx-cue", payload);
      return true;
    }
  }));
  media.addEventListener("loadedmetadata", () => {
    if (media.dataset.resourceId && Number.isFinite(media.duration)) socket.emit("audiovisual:metadata", { resourceId: media.dataset.resourceId, type, duration: media.duration });
  });
  media.addEventListener("ended", () => {
    if (type === "video" && media === audiovisualMedia?.video?.[activeVideoSlot]) {
      clearVideoPlaylistAdvance();
      const resource = audiovisualState.video?.resource;
      if (resource && media.dataset.resourceId === String(resource.id) && !resource.playlist && !window.ImmersaAudiovisualFx.isFx(resource)) {
        audiovisualLayer.classList.remove("is-video");
        screenRoot.classList.remove("has-audiovisual-video");
      }
    }
    socket.emit("audiovisual:ended", { resourceId: media.dataset.resourceId, type, playbackId: media.dataset.fxPlaybackId });
  });
}
function ensureAudiovisualLayer() {
  if (audiovisualLayer) return;
  audiovisualLayer = document.createElement("div");
  audiovisualLayer.className = "audiovisual-screen-layer";
  audiovisualLayer.innerHTML = '<video class="audiovisual-video-slot" playsinline preload="auto"></video><video class="audiovisual-video-slot" playsinline preload="auto"></video><audio preload="auto" crossorigin="anonymous"></audio>';
  audiovisualMedia = {
    video: Array.from(audiovisualLayer.querySelectorAll("video")),
    audio: audiovisualLayer.querySelector("audio")
  };
  audiovisualAudioFade = window.ImmersaAudiovisualFade.create({ getState: () => audiovisualState.audio, getMedia: () => [audiovisualMedia.audio] });
  audiovisualVideoFade = window.ImmersaAudiovisualFade.create({ getState: () => audiovisualState.video, getMedia: () => audiovisualMedia.video, video: true });
  audiovisualMedia.video.forEach((media) => bindAudiovisualMediaEvents("video", media));
  bindAudiovisualMediaEvents("audio", audiovisualMedia.audio);
  audiovisualMedia.audio.addEventListener("error", () => {
    const media = audiovisualMedia.audio;
    const resource = audiovisualState.audio?.resource;
    const id = String(resource?.id || "");
    if (!id || media.dataset.resourceId !== id || resource?.source === "local" || media.crossOrigin !== "anonymous" || media.dataset.corsFallback === id) return;
    // CORS errors must not prevent a remote MP3 from playing normally.
    media.dataset.corsFallback = id;
    media.removeAttribute("crossorigin");
    const url = resolveAudiovisualMediaUrl(resource);
    if (url) {
      media.src = url;
      media.load();
      if (audiovisualState.audio.status === "playing") playAudiovisual(media);
    }
  });
  screenRoot.appendChild(audiovisualLayer);
  try {
    window.ImmersaAudioReact?.init({ root: screenRoot });
    window.ImmersaAudioReact?.setAudioElement(audiovisualMedia.audio);
    window.ImmersaAudioReact?.setLocalLogo(localLibrary.logoUrl || "");
  } catch (error) {
    console.warn("Audio React could not initialize; media playback continues.", error);
  }
}
function stopVideoSlots() {
  videoTransitionToken += 1;
  clearVideoPlaylistAdvance();
  (audiovisualMedia?.video || []).forEach((media) => {
    audiovisualFxMonitors.get(media)?.stop();
    media.pause();
    media.currentTime = 0;
    media.classList.remove("is-visible");
    media.classList.remove("is-swap-base");
    media.classList.remove("is-swap-top");
  });
}
function finishAudiovisualVideoSwap(outgoing, token) {
  let timer = null, finished = false;
  const finish = () => {
    if (finished) return;
    if (token !== videoTransitionToken) { dispose(); return; }
    const opacity = Number(window.getComputedStyle?.(outgoing)?.opacity ?? 0);
    if (opacity > .001) { timer = window.setTimeout(finish, 50); return; }
    dispose();
    outgoing.classList.remove("is-visible");
    void outgoing.offsetWidth;
    outgoing.classList.remove("is-swap-base");
    outgoing.pause();
    outgoing.currentTime = 0;
    outgoing.removeAttribute("src");
    outgoing.load();
  };
  const onEnd = (event) => { if (event.propertyName === "opacity") finish(); };
  function dispose() {
    finished = true;
    if (timer !== null) window.clearTimeout?.(timer);
    outgoing.removeEventListener?.("transitionend", onEnd);
  }
  outgoing.addEventListener("transitionend", onEnd);
  timer = window.setTimeout(finish, 550);
}
function playAudiovisual(media) {
  media.play().catch((error) => {
    if (error.name !== "NotAllowedError") return;
    const control = document.getElementById("screenMediaUnlock");
    if (control) control.hidden = false;
  });
}
function revealVideoOnFirstFrame(media, reveal) {
  if (typeof media.requestVideoFrameCallback === "function") media.requestVideoFrameCallback(reveal);
  else media.addEventListener("playing", () => requestAnimationFrame(reveal), { once: true });
  playAudiovisual(media);
}
function applyVideoState(state) {
  const resource = state?.resource;
  const slots = audiovisualMedia.video;
  if (state.status === "fading" && state.fadeOut) {
    videoTransitionToken += 1;
    clearVideoPlaylistAdvance();
    slots.forEach((media) => audiovisualFxMonitors.get(media)?.stop());
    audiovisualVideoFade?.apply();
    return;
  }
  audiovisualVideoFade?.cancel();
  if (!resource || state.status === "stopped") {
    stopVideoSlots();
    return;
  }
  const current = slots[activeVideoSlot];
  const currentId = String(current.dataset.resourceId || "");
  const nextId = String(resource.id || "");
  const isFx = window.ImmersaAudiovisualFx.isFx(resource);
  const nextPlaybackId = isFx ? String(state.fxPlayback?.id || "") : "";
  const volume = Math.max(0, Math.min(1, Number(state.volume ?? 1)));
  if (state.status === "paused" && currentId !== nextId) {
    videoTransitionToken += 1;
    clearVideoPlaylistAdvance();
    slots.forEach((media) => media.pause());
    return;
  }
  if (currentId !== nextId) {
    clearVideoPlaylistAdvance();
    const incomingIndex = 1 - activeVideoSlot;
    const incoming = slots[incomingIndex];
    const mediaUrl = resolveAudiovisualMediaUrl(resource);
    if (!mediaUrl) { console.warn("Local media is not available on this Screen", resource.id); return; }
    const token = ++videoTransitionToken;
    const hasCurrentVideo = Boolean(currentId && current.classList.contains("is-visible"));
    if (hasCurrentVideo) {
      // Commit the current picture before reusing the other slot on rapid selections.
      current.classList.remove("is-swap-top");
      current.classList.add("is-swap-base");
      void current.offsetWidth;
    }
    incoming.pause();
    incoming.classList.remove("is-visible");
    incoming.classList.remove("is-swap-base");
    incoming.classList.remove("is-swap-top");
    void incoming.offsetWidth;
    incoming.classList.add(hasCurrentVideo ? "is-swap-base" : "is-swap-top");
    // Blob URLs have no extension; inspect the original local file for WebM alpha.
    incoming.classList.toggle("is-webm", resource.category !== "video" && isWebMAudiovisualResource(resource));
    incoming.dataset.resourceId = nextId;
    incoming.dataset.fxPlaybackId = nextPlaybackId;
    incoming.src = mediaUrl;
    incoming.currentTime = 0;
    incoming.loop = Boolean(state.loop && !resource?.playlist && !isFx);
    incoming.volume = volume;
    incoming.classList.remove("is-visible");
    const isCurrentSelection = () => token === videoTransitionToken && incoming.dataset.resourceId === nextId && String(audiovisualState.video?.resource?.id || "") === nextId && audiovisualState.video?.status === "playing";
    const reveal = () => {
      if (!isCurrentSelection()) return;
      if (hasCurrentVideo) {
        current.classList.remove("is-swap-base");
        current.classList.add("is-swap-top");
        void current.offsetWidth;
      }
      void incoming.offsetWidth;
      incoming.classList.add("is-visible");
      if (!hasCurrentVideo) {
        current.classList.remove("is-visible");
        activeVideoSlot = incomingIndex;
        scheduleVideoPlaylistAdvance(incoming);
        audiovisualFxMonitors.get(incoming)?.refresh();
        return;
      }
      current.classList.remove("is-visible");
      activeVideoSlot = incomingIndex;
      scheduleVideoPlaylistAdvance(incoming);
      audiovisualFxMonitors.get(incoming)?.refresh();
      finishAudiovisualVideoSwap(current, token);
    };
    const begin = () => {
      if (isCurrentSelection()) revealVideoOnFirstFrame(incoming, reveal);
    };
    incoming.addEventListener("canplay", begin, { once: true });
    incoming.load();
    return;
  }
  const freshFxPlayback = isFx && current.dataset.fxPlaybackId !== nextPlaybackId;
  current.dataset.fxPlaybackId = nextPlaybackId;
  if (freshFxPlayback) current.currentTime = 0;
  current.loop = Boolean(state.loop && !resource?.playlist && !isFx);
  current.volume = volume;
  const shouldSynchronizePosition = state.lastAction === "seek" || state.lastAction === "play" || state.lastAction === "pause";
  if (shouldSynchronizePosition && Number.isFinite(Number(state.position)) && Math.abs(current.currentTime - Number(state.position)) > 1.2) current.currentTime = Number(state.position);
  if (state.status === "playing") {
    const onPlaying = () => {
      current.classList.add("is-visible");
      scheduleVideoPlaylistAdvance(current);
      audiovisualFxMonitors.get(current)?.refresh();
    };
    if (current.classList.contains("is-visible")) {
      playAudiovisual(current);
      onPlaying();
    } else {
      const token = ++videoTransitionToken;
      revealVideoOnFirstFrame(current, () => {
        if (token === videoTransitionToken && audiovisualState.video?.status === "playing") onPlaying();
      });
    }
  } else {
    clearVideoPlaylistAdvance();
    current.pause();
    audiovisualFxMonitors.get(current)?.refresh();
  }
}
function applyAudioState(state) {
  const media = audiovisualMedia.audio;
  const resource = state?.resource;
  if (state.status === "fading" && state.fadeOut) {
    audioFadeToken += 1;
    audiovisualAudioFade?.apply();
    return;
  }
  audiovisualAudioFade?.cancel();
  if (!resource || state.status === "stopped") {
    media.pause(); media.currentTime = 0;
    return;
  }
  if (media.dataset.resourceId !== String(resource.id)) {
    const mediaUrl = resolveAudiovisualMediaUrl(resource);
    if (!mediaUrl) { console.warn("Local media is not available on this Screen", resource.id); return; }
    media.dataset.resourceId = String(resource.id);
    delete media.dataset.corsFallback;
    media.crossOrigin = "anonymous";
    media.src = mediaUrl;
    media.currentTime = 0;
  }
  media.loop = Boolean(state.loop && !resource?.playlist);
  if (state.status === "fading") {
    const token = ++audioFadeToken;
    const startVolume = media.volume || Math.max(0, Math.min(1, Number(state.volume ?? 1)));
    const started = performance.now();
    const fade = () => {
      if (token !== audioFadeToken || audiovisualState.audio.status !== "fading") return;
      const ratio = Math.max(0, 1 - ((performance.now() - started) / 1000));
      media.volume = startVolume * ratio;
      if (ratio > 0) requestAnimationFrame(fade);
    };
    requestAnimationFrame(fade);
    return;
  }
  audioFadeToken += 1;
  media.volume = Math.max(0, Math.min(1, Number(state.volume ?? 1)));
  const shouldSynchronizePosition = state.lastAction === "seek" || state.lastAction === "play" || state.lastAction === "pause";
  if (shouldSynchronizePosition && Number.isFinite(Number(state.position)) && Math.abs(media.currentTime - Number(state.position)) > 1.2) media.currentTime = Number(state.position);
  if (state.status === "playing") playAudiovisual(media); else media.pause();
}
function applyAudiovisualState(next = {}) {
  audiovisualState = normalizeAudiovisualChannels(next);
  ensureAudiovisualLayer();
  applyAudioState(audiovisualState.audio || emptyAudiovisualChannel());
  applyVideoState(audiovisualState.video || emptyAudiovisualChannel());
  const videoState = audiovisualState.video || emptyAudiovisualChannel();
  const hasVideo = Boolean(videoState.resource && videoState.status !== "stopped");
  audiovisualLayer.classList.toggle("is-video", hasVideo);
  audiovisualLayer.classList.toggle("is-fx", hasVideo && window.ImmersaAudiovisualFx.isFx(videoState.resource));
  screenRoot.classList.toggle("has-audiovisual-video", Boolean(videoState.resource && ["playing", "fading"].includes(videoState.status)));
}
function clearImmersaTimeTick() {
  if (immersaTimeTick) clearTimeout(immersaTimeTick);
  immersaTimeTick = null;
}
function renderImmersaTime() {
  clearImmersaTimeTick();
  if (!timeOverlay || !timeDisplay || !immersaTimeState || !window.ImmersaTime) return;
  const timer = immersaTimeState.screen || {};
  const visible = Boolean(timer.visible && timer.mode);
  timeOverlay.classList.toggle("hidden", !visible);
  if (!visible) return;
  let value = "";
  let shouldTick = false;
  if (timer.mode === "stopwatch") {
    value = window.ImmersaTime.duration(window.ImmersaTime.elapsed(timer, immersaTimeState));
    shouldTick = Boolean(timer.running);
  } else if (timer.mode === "countdown") {
    const remaining = window.ImmersaTime.remaining(timer, immersaTimeState);
    value = window.ImmersaTime.duration(remaining);
    shouldTick = Boolean(timer.running && remaining > 0);
  } else if (timer.mode === "clock") {
    value = window.ImmersaTime.clock(immersaTimeState);
    shouldTick = true;
  }
  timeDisplay.textContent = value;
  if (shouldTick) immersaTimeTick = setTimeout(renderImmersaTime, 200);
}
function applyImmersaTime(next = {}) {
  if (!window.ImmersaTime) return;
  immersaTimeState = window.ImmersaTime.normalize(next);
  renderImmersaTime();
}
document.getElementById("audienceUrl").textContent = activeAudienceUrl;
function normalizeOverlayState(next = {}) { const showReactions = next.showReactions ?? next.reactionsOnScreen ?? true; const showAudienceQr = next.showAudienceQr ?? next.qrVisible ?? false; return { ...next, showReactions, reactionsOnScreen: showReactions, showAudienceQr, qrVisible: showAudienceQr, audienceUrl: next.audienceUrl || activeAudienceUrl || audienceUrl, messageVisible: Boolean(next.messageVisible), messageText: next.messageText || "" }; }

const fullScreenViewport = window.ImmersaFullViewport;
const screenFullscreenDocument = fullScreenViewport?.ownerDocument || document;
function getFullscreenElement() { return screenFullscreenDocument.fullscreenElement || screenFullscreenDocument.webkitFullscreenElement || null; }
function updateFullscreenButton() {
  const active = Boolean(getFullscreenElement());
  if (!fullscreenToggle) return;
  fullscreenToggle.classList.toggle("is-active", active);
  fullscreenToggle.setAttribute("aria-pressed", String(active));
  fullscreenToggle.title = window.ImmersaI18n?.t(active ? 'audience.fullscreen.exit' : 'live.fullscreen') || (active ? 'Salir de pantalla completa' : 'Pantalla completa');
  fullscreenToggle.setAttribute("aria-label", fullscreenToggle.title);
}
function showScreenUi() {
  screenRoot.classList.add("ui-visible");
  clearTimeout(screenUiTimer);
  screenUiTimer = setTimeout(() => {
    screenRoot.classList.remove("ui-visible");
    if (fullscreenToggle) fullscreenToggle.blur();
  }, 2200);
}
async function toggleFullscreen() {
  const target = fullScreenViewport || screenRoot;
  try {
    if (getFullscreenElement()) {
      if (screenFullscreenDocument.exitFullscreen) await screenFullscreenDocument.exitFullscreen();
      else if (screenFullscreenDocument.webkitExitFullscreen) await screenFullscreenDocument.webkitExitFullscreen();
    } else if (target.requestFullscreen) {
      await target.requestFullscreen();
    } else if (target.webkitRequestFullscreen) {
      await target.webkitRequestFullscreen();
    }
  } catch (error) {
    console.warn("Fullscreen request failed", error);
  } finally {
    updateFullscreenButton();
    if (fullscreenToggle) fullscreenToggle.blur();
    showScreenUi();
  }
}

function makeQrPattern(text) { const grid = document.getElementById("qrPattern"); grid.innerHTML = ""; grid.classList.remove("qr-fallback"); document.getElementById("audienceUrl").textContent = text; if (!text) return; if (window.QRCode) { new window.QRCode(grid, { text, width: 376, height: 376, colorDark: "#111111", colorLight: "#ffffff", correctLevel: window.QRCode.CorrectLevel.M }); return; } grid.textContent = text; grid.classList.add("qr-fallback"); }
async function loadDeck() {
  const res = await fetch("/decks/" + encodeURIComponent(deckId) + "/manifest.json", { cache: "no-store" });
  if (!res.ok) throw new Error("Screen manifest unavailable (" + res.status + ")");
  const nextManifest = await res.json();
  if (!Array.isArray(nextManifest?.slides) || !nextManifest.slides.length) {
    throw new Error("Screen manifest has no slides");
  }
  baseManifest = nextManifest;
  manifest = baseManifest;
  if (baseManifest.locales?.en?.active) {
    const englishResponse = await fetch('/decks/' + encodeURIComponent(deckId) + '/locales/en/manifest.json', { cache: 'no-store' }).catch(() => null);
    if (englishResponse?.ok) {
      const candidate = await englishResponse.json();
      if (candidate.slides?.length === baseManifest.slides.length) englishManifest = candidate;
    }
  }
  if (pendingPresentationState) render(pendingPresentationState);
  return manifest;
}
function loadDeckWithRetry(attempt = 0) {
  loadDeck().then((currentManifest) => {
    if (currentManifest.slideRevision && socket.connected) {
      socket.emit("join_presentation", getPresentationJoinPayload());
      if (localLibrary.resources.length) socket.emit("local-library:publish", { resources: localLibrary.resources });
    }
  }).catch((error) => {
    if (attempt >= 3) {
      console.error("Unable to load Screen deck", error);
      return;
    }
    clearTimeout(manifestRetryTimer);
    manifestRetryTimer = setTimeout(() => loadDeckWithRetry(attempt + 1), 350 * (attempt + 1));
  });
}
function applySlideOrientation(item, src) { const portrait = item?.orientation === "portrait"; screenRoot.classList.toggle("portrait-slide", portrait); screenRoot.style.setProperty("--slide-bg", "url('" + src.replace(/'/g, "%27") + "')"); }
function syncScreenFocus() {
  const messageVisible = Boolean(overlays.messageVisible && overlays.messageText);
  const resultsVisible = Boolean(interactionOverlay && !interactionOverlay.classList.contains("interaction-hidden"));
  screenRoot.classList.toggle("has-focus-overlay", messageVisible || resultsVisible);
}
function renderLiveMessage() {
  const text = String(overlays.messageText || "");
  const visible = Boolean(overlays.messageVisible && text);
  message.replaceChildren();
  if (!visible) {
    message.classList.add("hidden");
    return;
  }
  const copy = document.createElement("span");
  copy.className = "message-copy";
  copy.textContent = text;
  message.appendChild(copy);
  message.classList.remove("hidden");
}
function applyOverlays(next) { overlays = normalizeOverlayState({ ...overlays, ...next }); if (overlays.audienceUrl !== activeAudienceUrl) { activeAudienceUrl = overlays.audienceUrl || ""; makeQrPattern(activeAudienceUrl); } qr.classList.toggle("hidden", !overlays.showAudienceQr || !activeAudienceUrl); renderLiveMessage(); syncScreenFocus(); }
function render(state) {
  pendingPresentationState = state;
  applyOverlays(state?.overlays || {});
  const nextLocale = state?.operationalLocale === 'en' && englishManifest ? 'en' : 'es';
  if (nextLocale !== operationalLocale) {
    operationalLocale = nextLocale;
    window.ImmersaI18n?.setLocale(operationalLocale);
    updateFullscreenButton();
    manifest = operationalLocale === 'en' ? { ...baseManifest, slides: englishManifest.slides } : baseManifest;
    knowledgeActivityScreen?.render?.();
    if (lastInteractionResults) showInteractionResults(lastInteractionResults);
  }
  if (!manifest?.slides?.length) return;
  const index = state?.liveSlideIndex ?? state?.slideIndex ?? 0;
  const item = manifest.slides[index];
  if (!item?.src) return;
  const previousIndex = currentSlideIndex;
  const changed = index !== previousIndex;
  currentSlideIndex = index;
  slideViewport?.sync(state.slideViewport);
  const src = "/decks/" + encodeURIComponent(deckId) + "/" + (operationalLocale === 'en' ? 'locales/en/' : '') + String(window.ImmersaSlideSteps.asset(item, state.liveStepIndex).src).replace(/^\/+/, "");
  slide.dataset.presentationSlideIndex = String(index);
  slide.dataset.presentationSlideSource = src;
  if (changed && window.ImmersaSlideTransitions?.swap) window.ImmersaSlideTransitions.swap(slide, src, manifest.slideTransition, index - previousIndex);
  else slide.src = src;
  window.ImmersaSlideTransitions?.preload([index - 1, index + 1].filter((slideIndex) => manifest.slides[slideIndex]).map((slideIndex) => "/decks/" + encodeURIComponent(deckId) + "/" + (operationalLocale === 'en' ? 'locales/en/' : '') + String(manifest.slides[slideIndex].src).replace(/^\/+/, "")));
  applySlideOrientation(item, src);
  window.ImmersaDemoPlanBadge?.update(screenRoot, item, manifest);
  drawingOverlay?.refresh();
}
function popReaction(emoji) {
  const reactions = document.getElementById("reactions");
  if (!overlays.showReactions || !reactions || reactions.childElementCount >= 40) return;
  const node = document.createElement("span");
  node.className = "reaction";
  node.textContent = emoji;
  node.style.left = Math.round(18 + Math.random() * 64) + "vw";
  node.style.setProperty("--x", Math.round(Math.random() * 220 - 110) + "px");
  reactions.appendChild(node);
  setTimeout(() => node.remove(), 3100);
}
function initDrawingOverlay() { if (drawingOverlay || !window.ImmersaDrawingOverlay) return; drawingOverlay = window.ImmersaDrawingOverlay.create({ root: screenRoot, slide, getSlideIndex: () => currentSlideIndex, getClipRect: () => slideViewport?.clipRect(), zIndex: 2 }); }
function ensureInteractionOverlay() { if (interactionOverlay) return interactionOverlay; interactionOverlay = document.createElement("section"); interactionOverlay.className = "interaction-results-overlay interaction-hidden"; interactionOverlay.setAttribute("aria-label", "Resultados de interacción"); screenRoot.appendChild(interactionOverlay); return interactionOverlay; }
function renderResultRows(results) { return '<div class="interaction-results-list">' + results.options.map((option) => '<div class="interaction-result-row"><div class="interaction-result-label"><span>' + option.label + '</span><strong>' + option.percentage + '%</strong></div><div class="interaction-result-bar"><span style="width:' + option.percentage + '%"></span></div></div>').join("") + '</div>'; }
function showInteractionResults(results) { if (!results) return; lastInteractionResults = results;
  if (results.responseFormat === "text") {
    const overlay = ensureInteractionOverlay();
    window.ImmersaOpenPoll.renderScreen(overlay, results, operationalLocale);
    overlay.classList.remove("interaction-hidden");
    syncScreenFocus();
    return;
  }
  const labels = results.en?.options || {}; const translated = operationalLocale === 'en' && results.en?.prompt?.trim() && results.options?.every((option) => String(labels[option.id] || '').trim()); const display = translated ? { ...results, title: 'Poll', prompt: results.en.prompt, options: results.options.map((option) => ({ ...option, label: labels[option.id] })) } : results; const overlay = ensureInteractionOverlay(); overlay.classList.remove("interaction-hidden"); overlay.innerHTML = '<h2>' + (display.title || 'Resultados') + '</h2><p>' + (display.prompt || '') + '</p>' + renderResultRows(display); syncScreenFocus(); }
function hideInteractionResults() { lastInteractionResults = null; ensureInteractionOverlay().classList.add("interaction-hidden"); syncScreenFocus(); }
function renderQnaScreen(payload = {}) {
  const question = payload.visible ? payload.question : null;
  const text = String(question?.text || "").trim();
  if (!question || !text) {
    qnaOverlay.hidden = true;
    qnaQuestion.textContent = "";
    qnaName.textContent = "";
    qnaName.hidden = true;
    return;
  }
  const name = String(question.name || "").trim();
  qnaQuestion.textContent = text;
  qnaName.textContent = name;
  qnaName.hidden = !name;
  qnaOverlay.hidden = false;
}

if (fullscreenToggle) fullscreenToggle.addEventListener("click", toggleFullscreen);
if (localLibraryPicker) localLibraryPicker.addEventListener("click", chooseLocalLibraryFolder);
document.addEventListener("fullscreenchange", updateFullscreenButton);
document.addEventListener("webkitfullscreenchange", updateFullscreenButton);
if (fullScreenViewport) {
  window.addEventListener("message", (event) => {
    if (event.origin === location.origin && event.source === window.parent
      && event.data === "immersa:full-fullscreen-change") updateFullscreenButton();
  });
  updateFullscreenButton();
}
document.addEventListener("keydown", (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
  const tagName = String(event.target?.tagName || "").toLowerCase();
  if (tagName === "input" || tagName === "textarea" || tagName === "select" || event.target?.isContentEditable) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    if (socket.connected !== false) (socket.volatile || socket).emit("slide_next");
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    if (socket.connected !== false) (socket.volatile || socket).emit("slide_prev");
  }
});
["mousemove", "mousedown", "touchstart", "pointermove"].forEach((eventName) => {
  screenRoot.addEventListener(eventName, showScreenUi, { passive: true });
});
showScreenUi();

socket.on("presentation_state", render);
socket.on("audiovisual:state", applyAudiovisualState);
document.addEventListener("immersa:media-unlocked", () => {
  if (!audiovisualMedia) return;
  if (audiovisualState.audio.status === "playing" && audiovisualMedia.audio.paused) applyAudioState(audiovisualState.audio);
  if (audiovisualState.video.status === "playing" && audiovisualMedia.video[activeVideoSlot]?.paused) applyVideoState(audiovisualState.video);
});
socket.on("audio-react:state", (next) => { try { window.ImmersaAudioReact?.setState(next || {}); } catch (error) { console.warn("Audio React unavailable.", error); } });
socket.on("time:state", applyImmersaTime);
socket.on("overlay_update", applyOverlays);
socket.on("clear_overlays", () => applyOverlays({ qrVisible: false, showAudienceQr: false, messageVisible: false, messageText: "" }));
socket.on("reaction", ({ emoji, target }) => { if (target === "screen") popReaction(emoji); });
socket.on("drawing_stroke", (stroke) => drawingOverlay?.addStroke(stroke));
socket.on("interaction:show_results", showInteractionResults);
socket.on("interaction:hide_results", hideInteractionResults);
socket.on("interaction:closed", hideInteractionResults);
socket.on("qna:screen", renderQnaScreen);
makeQrPattern(activeAudienceUrl);
socket.on("deck:commercial_access_changed", () => window.location.reload());
socket.on("deck:slide_order_changed", ({ slideRevision } = {}) => {
  if (baseManifest && baseManifest.slideRevision !== slideRevision) window.location.reload();
});
function getPresentationJoinPayload() {
  return { session: sessionId, deck: deckId, role: "screen", liveShopToken: roleOpenContext.access_token, slideRevision: baseManifest?.slideRevision };
}
socket.on("connect", () => {
  socket.emit("join_presentation", getPresentationJoinPayload());
  if (localLibrary.resources.length) socket.emit("local-library:publish", { resources: localLibrary.resources });
});
if (socket.connected) socket.emit("join_presentation", getPresentationJoinPayload());
loadDeckWithRetry();
initDrawingOverlay();
