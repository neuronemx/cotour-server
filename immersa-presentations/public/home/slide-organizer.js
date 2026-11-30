(function () {
  const dialog = document.getElementById("slideOrganizer");
  const confirmDialog = document.getElementById("slideOrganizerConfirm");
  const grid = document.getElementById("slideOrganizerGrid");
  const scroll = document.getElementById("slideOrganizerScroll");
  const deckLabel = document.getElementById("slideOrganizerDeck");
  const status = document.getElementById("slideOrganizerStatus");
  const closeButton = document.getElementById("slideOrganizerClose");
  const saveButton = document.getElementById("slideOrganizerSave");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const videoChannel = typeof BroadcastChannel === "function" ? new BroadcastChannel("immersa:deck-videos") : null;
  let draft = null;
  let drag = null;
  let frame = 0;
  let videoRequest = 0;

  function endpoint(deckId, resource) {
    return "/api/decks/" + encodeURIComponent(deckId) + "/" + resource;
  }

  async function fetchJson(url, options) {
    const response = await fetch(url, { cache: "no-store", ...options });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "No se pudo completar la operación.");
    return data;
  }

  function setStatus(message, error = false) {
    status.textContent = message;
    status.classList.toggle("is-error", error);
  }

  function dirty() {
    return draft?.cards.some((card, index) => card.id !== draft.originalIds[index]);
  }

  function numberCards() {
    draft.cards.forEach((card, index) => {
      const position = index + 1;
      card.number.textContent = position;
      card.handle.setAttribute("aria-label", "Slide " + position + (card.marker.hidden ? "" : " · contiene video"));
    });
    saveButton.disabled = draft.saving || !dirty();
  }

  function syncVideos(videos) {
    if (videos) draft.videoIds = new Set(videos.map(video => String(video.slide_id || "")));
    draft.cards.forEach(card => {
      card.marker.hidden = !draft.videoIds.has(card.id);
    });
    numberCards();
  }

  async function refreshVideos() {
    const current = draft;
    if (!current || !dialog.open) return;
    const request = ++videoRequest;
    try {
      const data = await fetchJson(endpoint(current.deck.deckId, "interactions"));
      if (draft === current && request === videoRequest) syncVideos(data.videos || []);
    } catch (error) {
      if (draft === current && request === videoRequest) setStatus("No se pudieron actualizar los vínculos de video.", true);
    }
  }

  function makeCard(deck, slide) {
    const node = document.createElement("li");
    node.className = "slide-organizer-card";
    node.dataset.slideId = slide.id;
    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "slide-organizer-slide";
    handle.title = "Arrastra o usa las flechas para mover este slide";
    const fallback = document.createElement("span");
    fallback.className = "slide-organizer-fallback";
    fallback.textContent = "Miniatura no disponible";
    const number = document.createElement("span");
    number.className = "slide-organizer-number";
    const marker = videoMarker();
    marker.hidden = true;
    const grip = document.createElement("span");
    grip.className = "slide-organizer-grip";
    grip.setAttribute("aria-hidden", "true");
    grip.innerHTML = '<svg viewBox="0 0 16 16"><path d="M5 3h1m4 0h1M5 8h1m4 0h1m-6 5h1m4 0h1"/></svg>';

    const candidates = slideImageCandidates(deck, slide, true);
    if (candidates.length) {
      const image = document.createElement("img");
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.draggable = false;
      handle.append(image);
      attachImageWithFallback(image, handle, candidates);
    } else {
      handle.classList.add("has-fallback");
    }
    handle.append(fallback, number, marker, grip);
    node.append(handle);
    return { id: slide.id, node, handle, number, marker };
  }

  async function open(deck) {
    if (dialog.open) return;
    const current = { deck, cards: [], originalIds: [], videoIds: new Set(), loaded: false, saving: false };
    draft = current;
    deckLabel.textContent = niceTitle(deck.title || deck.deckId);
    grid.replaceChildren();
    scroll.scrollTop = 0;
    saveButton.disabled = true;
    setStatus("Cargando slides…");
    dialog.showModal();
    const request = ++videoRequest;
    try {
      const [order, interactions] = await Promise.all([
        fetchJson(endpoint(deck.deckId, "slide-order")),
        fetchJson(endpoint(deck.deckId, "interactions"))
      ]);
      if (draft !== current) return;
      current.revision = order.revision;
      current.originalIds = order.slides.map(slide => slide.id);
      current.cards = order.slides.map(slide => makeCard(deck, slide));
      grid.append(...current.cards.map(card => card.node));
      current.loaded = true;
      if (videoRequest === request) syncVideos(interactions.videos || []);
      else syncVideos();
      const instructions = window.matchMedia("(any-pointer: coarse)").matches
        ? "Usa el asa de cada miniatura para arrastrar el slide."
        : "Arrastra los slides o usa las flechas para moverlos.";
      setStatus(current.cards.length ? instructions : "Este Deck todavía no tiene slides.");
    } catch (error) {
      if (draft === current) setStatus(error.message, true);
    }
  }

  function close() {
    draft = null;
    dialog.close();
    grid.replaceChildren();
  }

  function tryClose() {
    if (draft?.saving || confirmDialog.open) return;
    if (drag) endDrag(true);
    if (dirty()) confirmDialog.showModal();
    else close();
  }

  async function save(closeAfter = false) {
    const current = draft;
    if (!current?.loaded || current.saving || drag || !dirty()) return;
    current.saving = true;
    saveButton.disabled = true;
    closeButton.disabled = true;
    current.cards.forEach(card => { card.handle.disabled = true; });
    setStatus("Guardando cambios…");
    try {
      const result = await fetchJson(endpoint(current.deck.deckId, "slide-order"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revision: current.revision, slideIds: current.cards.map(card => card.id) })
      });
      current.revision = result.revision;
      current.originalIds = result.slides.map(slide => slide.id);
      document.dispatchEvent(new CustomEvent("immersa:slide-order-saved", {
        detail: { deckId: current.deck.deckId, slides: result.slides }
      }));
      if (closeAfter) close();
      else setStatus("Cambios guardados.");
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      closeButton.disabled = false;
      if (draft === current) {
        current.saving = false;
        current.cards.forEach(card => { card.handle.disabled = false; });
        numberCards();
        if (closeAfter) saveButton.focus();
      }
    }
  }

  function cardIndex(target) {
    const node = target.closest(".slide-organizer-card");
    return draft.cards.findIndex(card => card.node === node);
  }

  function columns() {
    const firstTop = draft.cards[0].node.offsetTop;
    const nextRow = draft.cards.findIndex(card => card.node.offsetTop !== firstTop);
    return nextRow < 0 ? draft.cards.length : nextRow;
  }

  function move(from, to) {
    if (from === to) return;
    const cards = draft.cards;
    const animate = !reduceMotion.matches && typeof grid.animate === "function";
    // Capture layout positions instead of transforms left by a previous move.
    const positions = animate ? new Map(cards.map(card => [card, [card.node.offsetLeft, card.node.offsetTop]])) : null;
    const [card] = cards.splice(from, 1);
    cards.splice(to, 0, card);
    grid.insertBefore(card.node, cards[to + 1]?.node || null);
    numberCards();
    if (positions) {
      cards.forEach(item => {
        item.animation?.cancel();
        const [left, top] = positions.get(item);
        const dx = left - item.node.offsetLeft;
        const dy = top - item.node.offsetTop;
        if ((dx || dy) && item !== drag?.card) {
          item.animation = item.node.animate([
            { transform: "translate(" + dx + "px, " + dy + "px)" },
            { transform: "translate(0, 0)" }
          ], { duration: 150, easing: "ease-out" });
        }
      });
    }
  }

  function announce(index) {
    setStatus("Slide movido a la posición " + (index + 1) + " de " + draft.cards.length + ".");
  }

  function startPointer(event) {
    if (!draft?.loaded || draft.saving || drag || draft.cards.length < 2 || !event.isPrimary || event.button !== 0) return;
    if (event.pointerType === "touch" && !event.target.closest(".slide-organizer-grip")) return;
    const index = cardIndex(event.target);
    if (index < 0) return;
    const card = draft.cards[index];
    drag = { pointer: event.pointerId, card, index, x: event.clientX, y: event.clientY };
    grid.setPointerCapture(event.pointerId);
  }

  function startDrag(event) {
    const box = drag.card.handle.getBoundingClientRect();
    drag.dx = drag.x - box.left;
    drag.dy = drag.y - box.top;
    drag.columns = columns();
    drag.ghost = drag.card.handle.cloneNode(true);
    drag.ghost.classList.add("slide-organizer-ghost");
    drag.ghost.setAttribute("aria-hidden", "true");
    drag.ghost.tabIndex = -1;
    drag.ghost.style.width = box.width + "px";
    dialog.append(drag.ghost);
    drag.card.node.classList.add("is-drag-target");
    drag.clientX = event.clientX;
    drag.clientY = event.clientY;
    frame = requestAnimationFrame(updateDrag);
  }

  function updateDrag() {
    if (!drag?.ghost) return;
    const { card, ghost, clientX: x, clientY: y } = drag;
    ghost.style.transform = "translate(" + (x - drag.dx) + "px, " + (y - drag.dy) + "px)";
    const bounds = scroll.getBoundingClientRect();
    const edge = Math.min(65, bounds.height / 4);
    const topDistance = y - bounds.top;
    const bottomDistance = bounds.bottom - y;
    if (topDistance < edge) scroll.scrollTop -= Math.min(26, (edge - topDistance) * .5);
    else if (bottomDistance < edge) scroll.scrollTop += Math.min(26, (edge - bottomDistance) * .5);

    const cards = draft.cards;
    const first = cards[0].node;
    const gridBox = grid.getBoundingClientRect();
    const stepX = drag.columns > 1 ? cards[1].node.offsetLeft - first.offsetLeft : first.offsetWidth;
    const nextRow = cards[drag.columns]?.node;
    const stepY = nextRow ? nextRow.offsetTop - first.offsetTop : first.offsetHeight;
    const col = Math.max(0, Math.min(drag.columns - 1, Math.round((x - gridBox.left - first.offsetLeft - first.offsetWidth / 2) / stepX)));
    const row = Math.max(0, Math.round((y - gridBox.top - first.offsetTop - first.offsetHeight / 2) / stepY));
    move(cards.indexOf(card), Math.min(cards.length - 1, row * drag.columns + col));
    frame = requestAnimationFrame(updateDrag);
  }

  function endDrag(cancel = false) {
    if (!drag) return;
    const { pointer, card, index, ghost } = drag;
    drag = null;
    cancelAnimationFrame(frame);
    if (grid.hasPointerCapture(pointer)) grid.releasePointerCapture(pointer);
    if (!ghost) return;
    ghost.remove();
    card.node.classList.remove("is-drag-target");
    const destination = draft.cards.indexOf(card);
    if (cancel) move(destination, index);
    else if (destination !== index) announce(destination);
    card.handle.focus({ preventScroll: true });
  }

  grid.addEventListener("pointerdown", startPointer);
  grid.addEventListener("pointermove", event => {
    if (drag?.pointer !== event.pointerId) return;
    if (!drag.ghost && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 6) return;
    if (!drag.ghost) startDrag(event);
    drag.clientX = event.clientX;
    drag.clientY = event.clientY;
    event.preventDefault();
  });
  grid.addEventListener("pointerup", event => {
    if (drag?.pointer === event.pointerId) {
      if (drag.ghost) {
        cancelAnimationFrame(frame);
        drag.clientX = event.clientX;
        drag.clientY = event.clientY;
        updateDrag();
      }
      endDrag();
    }
  });
  grid.addEventListener("lostpointercapture", event => {
    if (drag?.pointer === event.pointerId) endDrag(true);
  });
  grid.addEventListener("keydown", event => {
    if (drag || !draft?.loaded || draft.saving || draft.cards.length < 2) return;
    const directions = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns(), ArrowDown: columns() };
    const offset = directions[event.key];
    if (!Number.isInteger(offset)) return;
    const from = cardIndex(event.target);
    if (from < 0) return;
    event.preventDefault();
    const to = Math.max(0, Math.min(draft.cards.length - 1, from + offset));
    if (from === to) return;
    const { handle } = draft.cards[from];
    move(from, to);
    handle.focus({ preventScroll: true });
    handle.scrollIntoView({ block: "nearest", inline: "nearest" });
    announce(to);
  });

  dialog.addEventListener("cancel", event => {
    event.preventDefault();
    if (drag) endDrag(true);
    else tryClose();
  });
  closeButton.addEventListener("click", tryClose);
  saveButton.addEventListener("click", () => void save());
  document.getElementById("slideOrganizerContinue").onclick = () => confirmDialog.close();
  document.getElementById("slideOrganizerDiscard").onclick = () => { confirmDialog.close(); close(); };
  document.getElementById("slideOrganizerSaveAndClose").onclick = () => { confirmDialog.close(); void save(true); };

  function receiveVideos({ deckId, videos } = {}) {
    if (draft?.deck.deckId !== deckId || !Array.isArray(videos)) return;
    ++videoRequest;
    syncVideos(videos);
  }
  document.addEventListener("immersa:deck-videos-changed", event => {
    receiveVideos(event.detail);
    videoChannel?.postMessage(event.detail);
  });
  videoChannel?.addEventListener("message", event => receiveVideos(event.data));
  window.addEventListener("focus", refreshVideos);
  window.addEventListener("beforeunload", event => {
    if (!dirty()) return;
    event.preventDefault();
    event.returnValue = "";
  });

  window.ImmersaSlideOrganizer = { open, isOpen: () => dialog.open };
})();
