(function () {
  const dialog = document.getElementById("slideOrganizer");
  const confirmDialog = document.getElementById("slideOrganizerConfirm");
  const grid = document.getElementById("slideOrganizerGrid");
  const scroll = document.getElementById("slideOrganizerScroll");
  const deckLabel = document.getElementById("slideOrganizerDeck");
  const title = document.getElementById("slideOrganizerTitle");
  const status = document.getElementById("slideOrganizerStatus");
  const closeButton = document.getElementById("slideOrganizerClose");
  const saveButton = document.getElementById("slideOrganizerSave");
  const addButton = document.getElementById("slideOrganizerAdd");
  const fileInput = document.getElementById("slideOrganizerFiles");
  const cardActions = document.getElementById("slideOrganizerCardActions");
  const replaceButton = cardActions.querySelector('[data-slide-action="replace"]');
  const deleteButton = cardActions.querySelector('[data-slide-action="delete"]');
  const translateButton = cardActions.querySelector('[data-slide-action="translate"]');
  const shareButton = cardActions.querySelector('[data-slide-action="share"]');
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const videoChannel = typeof BroadcastChannel === "function" ? new BroadcastChannel("immersa:deck-videos") : null;
  let draft = null;
  let drag = null;
  let frame = 0;
  let videoRequest = 0;
  let replacement = null;
  let activeCard = null;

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
    return draft && (draft.cards.length !== draft.originalIds.length
      || draft.cards.some((card, index) => card.file || card.englishEdit || card.id !== draft.originalIds[index]));
  }

  function numberCards() {
    draft.cards.forEach((card, index) => {
      const position = index + 1;
      card.number.textContent = position;
      card.handle.setAttribute("aria-label", "Slide " + position + (card.marker.hidden ? "" : " · contiene video") + (card.isNew ? " · nuevo" : ""));
      card.menuButton.setAttribute("aria-label", "Opciones del slide " + position);
    });
    saveButton.disabled = draft.saving || !dirty();
    addButton.disabled = draft.saving || !draft.loaded || draft.english;
  }

  function syncVideos(videos) {
    if (videos) draft.videoIds = new Set(videos.map(video => String(video.slide_id || "")));
    draft.cards.forEach(card => {
      card.marker.hidden = !card.embeddedVideo && !draft.videoIds.has(card.id);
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

  function makeCard(slide) {
    const node = document.createElement("li");
    node.className = "slide-organizer-card";
    node.dataset.slideId = slide.id;
    const handle = document.createElement("button");
    handle.type = "button";
    handle.className = "slide-organizer-slide";
    if (draft.english) handle.tabIndex = -1;
    else handle.title = "Arrastra o usa las flechas para mover este slide";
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

    const tag = document.createElement("span");
    tag.className = "slide-organizer-new";
    tag.textContent = "Nuevo";
    tag.hidden = true;
    const languageBadge = document.createElement("span");
    languageBadge.className = "slide-organizer-language";
    languageBadge.hidden = true;
    handle.append(fallback, number, marker, grip, tag, languageBadge);
    const menuButton = document.createElement("button");
    menuButton.type = "button";
    menuButton.className = "slide-organizer-more";
    menuButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8" fill="#1c274c"/><path fill="currentColor" fill-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM8 13C8.55228 13 9 12.5523 9 12C9 11.4477 8.55228 11 8 11C7.44772 11 7 11.4477 7 12C7 12.5523 7.44772 13 8 13ZM12 13C12.5523 13 13 12.5523 13 12C13 11.4477 12.5523 11 12 11C11.4477 11 11 11.4477 11 12C11 12.5523 11.4477 13 12 13ZM16 13C16.5523 13 17 12.5523 17 12C17 11.4477 16.5523 11 16 11C15.4477 11 15 11.4477 15 12C15 12.5523 15.4477 13 16 13Z"/></svg>';
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-controls", cardActions.id);
    node.append(handle, menuButton);
    const embeddedVideo = slide.type === "video" || /\.(?:mp4|mov|m4v|webm)(?:$|[?#])/i.test(slide.src || "");
    const card = { id: slide.id, slide, node, handle, number, marker, tag, menuButton, embeddedVideo, languageBadge };
    renderCardImage(card);
    return card;
  }

  function closeCardActions(restoreFocus = false) {
    if (!activeCard) return;
    const { node, menuButton } = activeCard;
    activeCard = null;
    node.classList.remove("has-open-actions");
    menuButton.setAttribute("aria-expanded", "false");
    cardActions.hidden = true;
    dialog.append(cardActions);
    if (restoreFocus) menuButton.focus({ preventScroll: true });
  }

  function toggleCardActions(card) {
    if (activeCard === card) return closeCardActions(true);
    closeCardActions();
    activeCard = card;
    card.menuButton.setAttribute("aria-expanded", "true");
    card.node.classList.add("has-open-actions");
    const position = draft.cards.indexOf(card) + 1;
    cardActions.setAttribute("aria-label", "Opciones del slide " + position);
    const showEnglish = draft.english || (draft.offerEnglish && card.isNew);
    replaceButton.hidden = draft.english;
    deleteButton.hidden = draft.english;
    deleteButton.disabled = draft.cards.length <= 1;
    translateButton.hidden = !showEnglish;
    shareButton.hidden = !showEnglish;
    card.node.append(cardActions);
    cardActions.hidden = false;

    positionCardActions();
    if (activeCard) (draft.english ? translateButton : replaceButton).focus({ preventScroll: true });
  }

  function positionCardActions() {
    if (!activeCard) return;
    const bounds = scroll.getBoundingClientRect();
    const button = activeCard.menuButton.getBoundingClientRect();
    if (button.bottom <= bounds.top || button.top >= bounds.bottom) {
      closeCardActions(cardActions.contains(document.activeElement));
      return;
    }
    const height = cardActions.offsetHeight;
    const below = button.bottom + 4;
    const above = button.top - height - 4;
    const target = below + height <= bounds.bottom ? below : Math.max(bounds.top, above);
    cardActions.style.top = (target - activeCard.node.getBoundingClientRect().top) + "px";
  }

  function setCardImage(handle, candidates) {
    handle.querySelector("img")?.remove();
    if (!candidates.length) {
      handle.classList.add("has-fallback");
      return;
    }
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.draggable = false;
    handle.prepend(image);
    attachImageWithFallback(image, handle, candidates);
  }

  function renderCardImage(card) {
    const spanish = card.previewUrl ? [card.previewUrl] : slideImageCandidates(draft.deck, card.slide, true);
    const mode = card.englishEdit?.mode || draft.englishModes.get(card.id);
    const preview = endpoint(draft.deck.deckId, "locales/en/slide-preview") + "?slideId=" + encodeURIComponent(card.id)
      + "&revision=" + encodeURIComponent(draft.englishRevision || "");
    let candidates = spanish;
    if (draft.english && mode !== "shared") candidates = mode ? [card.englishEdit?.previewUrl || preview] : [];
    card.handle.querySelector(".slide-organizer-fallback").textContent = draft.english && !mode ? "Falta en inglés" : "Miniatura no disponible";
    const showLanguage = mode && (draft.english || card.isNew);
    card.languageBadge.hidden = !showLanguage;
    card.languageBadge.textContent = mode === "shared" ? "Imagen compartida" : "EN";
    setCardImage(card.handle, candidates);
  }

  function revokePreview(card) {
    if (card.previewUrl) URL.revokeObjectURL(card.previewUrl);
    if (card.englishEdit?.previewUrl) URL.revokeObjectURL(card.englishEdit.previewUrl);
  }

  function setCardFile(card, file) {
    if (card.previewUrl) URL.revokeObjectURL(card.previewUrl);
    card.file = file;
    card.previewUrl = URL.createObjectURL(file);
    renderCardImage(card);
  }

  function setEnglishEdit(card, mode, file) {
    if (card.englishEdit?.previewUrl) URL.revokeObjectURL(card.englishEdit.previewUrl);
    card.englishEdit = { mode, file, previewUrl: file && URL.createObjectURL(file) };
    renderCardImage(card);
    if (draft.english) setStatus(englishProgress());
    else setStatus(mode === "shared" ? "Imagen compartida con inglés." : "Imagen en inglés lista para guardar.");
    numberCards();
  }

  function chooseImages(card = null, english = false) {
    if (!draft?.loaded || draft.saving || drag) return;
    replacement = { card, english };
    fileInput.multiple = !card;
    fileInput.value = "";
    fileInput.click();
  }

  function addOrReplace(files, { card, english } = {}) {
    if (files.some(file => !/\.(?:jpe?g|png|webp)$/i.test(file.name) || file.size > 10 * 1024 * 1024 || file.size === 0)) {
      return setStatus("Selecciona imágenes JPG, PNG o WebP de máximo 10 MB cada una.", true);
    }
    const stagedCount = draft.cards.reduce((total, item) => total
      + Number(Boolean(item.file && (english || item !== card)))
      + Number(Boolean(item.englishEdit?.file && (!english || item !== card))), 0);
    if (stagedCount + files.length > 40) return setStatus("Puedes guardar hasta 40 imágenes por vez.", true);
    if (english) return setEnglishEdit(card, "translated", files[0]);
    if (card) {
      setCardFile(card, files[0]);
      setStatus("Imagen de reemplazo lista para guardar.");
    } else {
      const added = files.map(file => {
        const id = "slide-" + crypto.randomUUID();
        const card = makeCard({ id });
        card.isNew = true;
        card.tag.hidden = false;
        setCardFile(card, file);
        return card;
      });
      draft.cards.push(...added);
      grid.append(...added.map(item => item.node));
      scroll.scrollTop = scroll.scrollHeight;
      setStatus(draft.offerEnglish
        ? "Asigna la imagen en inglés de cada slide nuevo desde su menú para tener la versión completa."
        : files.length === 1 ? "Imagen agregada al borrador." : files.length + " imágenes agregadas al borrador.");
    }
    numberCards();
  }

  function englishProgress() {
    const missing = draft.cards.filter(card => !card.englishEdit && !draft.englishModes.has(card.id)).length;
    if (missing === 1) return "Falta 1 slide en inglés.";
    if (missing > 1) return "Faltan " + missing + " slides en inglés.";
    return "Todos los slides tienen imagen en inglés.";
  }

  function deleteSlide(card) {
    if (draft.cards.length <= 1) return;
    const index = draft.cards.indexOf(card);
    if (!card.marker.hidden) {
      if (!window.confirm("El slide " + (index + 1) + " tiene un video vinculado. Si eliminas el slide, se quitará su vínculo y el archivo seguirá disponible. ¿Eliminar slide?")) return;
      draft.confirmedVideoDeletes.add(card.id);
    }
    draft.cards.splice(index, 1);
    revokePreview(card);
    card.node.remove();
    numberCards();
    draft.cards[Math.min(index, draft.cards.length - 1)].handle.focus();
    setStatus("Slide eliminado del borrador.");
  }

  async function open(deck, { language = "es" } = {}) {
    if (dialog.open) return;
    const current = { deck, english: language === "en", englishModes: new Map(), cards: [], originalIds: [],
      videoIds: new Set(), confirmedVideoDeletes: new Set(), loaded: false, saving: false };
    draft = current;
    dialog.classList.toggle("is-english", current.english);
    title.textContent = current.english ? "Slides en inglés" : "Organizar slides";
    addButton.hidden = current.english;
    deckLabel.textContent = niceTitle(deck.title || deck.deckId);
    grid.replaceChildren();
    scroll.scrollTop = 0;
    saveButton.disabled = true;
    addButton.disabled = true;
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
      current.englishRevision = order.englishRevision;
      current.englishModes = new Map((order.english || []).map(({ id, mode }) => [id, mode]));
      current.offerEnglish = Boolean(order.locales?.en && capabilityEnabled("multilanguage.manage"));
      current.originalIds = order.slides.map(slide => slide.id);
      current.cards = order.slides.map(makeCard);
      grid.append(...current.cards.map(card => card.node));
      current.loaded = true;
      if (videoRequest === request) syncVideos(interactions.videos || []);
      else syncVideos();
      const instructions = window.matchMedia("(any-pointer: coarse)").matches
        ? "Usa el asa de cada miniatura para arrastrar el slide."
        : "Arrastra los slides o usa las flechas para moverlos.";
      setStatus(current.english ? englishProgress() : current.cards.length ? instructions : "Este Deck todavía no tiene slides.");
    } catch (error) {
      if (draft === current) setStatus(error.message, true);
    }
  }

  function close() {
    closeCardActions();
    draft?.cards.forEach(revokePreview);
    draft = null;
    replacement = null;
    dialog.close();
    grid.replaceChildren();
  }

  function tryClose() {
    if (draft?.saving || confirmDialog.open) return;
    closeCardActions();
    if (drag) endDrag(true);
    if (dirty()) confirmDialog.showModal();
    else close();
  }

  async function save(closeAfter = false) {
    const current = draft;
    if (!current?.loaded || current.saving || drag || !dirty()) return;
    closeCardActions();
    current.saving = true;
    saveButton.disabled = true;
    addButton.disabled = true;
    closeButton.disabled = true;
    current.cards.forEach(card => { card.handle.disabled = card.menuButton.disabled = true; });
    setStatus("Guardando cambios…");
    try {
      const payload = {
        revision: current.revision,
        slideIds: current.cards.map(card => card.id),
        editImages: true,
        confirmedVideoDeletes: [...current.confirmedVideoDeletes]
      };
      const options = { method: "PUT" };
      const uploads = current.cards.filter(card => card.file);
      const englishEdits = current.cards.filter(card => card.englishEdit);
      if (englishEdits.length) {
        payload.englishRevision = current.englishRevision;
        payload.englishChanges = englishEdits.map(card => ({ id: card.id, mode: card.englishEdit.mode }));
      }
      const englishUploads = englishEdits.filter(card => card.englishEdit.file);
      if (uploads.length || englishUploads.length) {
        const form = new FormData();
        form.set("draft", JSON.stringify(payload));
        uploads.forEach(card => form.set(card.id, card.file));
        englishUploads.forEach(card => form.set("en:" + card.id, card.englishEdit.file));
        options.body = form;
      } else {
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(payload);
      }
      const result = await fetchJson(endpoint(current.deck.deckId, "slide-order"), options);
      current.revision = result.revision;
      current.englishRevision = result.englishRevision;
      current.englishModes = new Map((result.english || []).map(({ id, mode }) => [id, mode]));
      current.originalIds = result.slides.map(slide => slide.id);
      current.confirmedVideoDeletes.clear();
      document.dispatchEvent(new CustomEvent("immersa:slide-order-saved", {
        detail: { deckId: current.deck.deckId, slides: result.slides, locales: result.locales }
      }));
      if (closeAfter) close();
      else {
        const byId = new Map(result.slides.map(slide => [slide.id, slide]));
        for (const card of new Set([...uploads, ...englishEdits])) {
          card.slide = byId.get(card.id);
          revokePreview(card);
          delete card.previewUrl;
          delete card.file;
          delete card.englishEdit;
          card.isNew = false;
          card.tag.hidden = true;
          renderCardImage(card);
        }
        const correction = result.locales?.en?.requiresCorrection;
        if (current.english) setStatus("Cambios guardados. " + englishProgress());
        else setStatus(correction ? "Cambios guardados. Hay slides pendientes en inglés." : "Cambios guardados.");
      }
    } catch (error) {
      setStatus(error.message, true);
    } finally {
      closeButton.disabled = false;
      if (draft === current) {
        current.saving = false;
        current.cards.forEach(card => { card.handle.disabled = card.menuButton.disabled = false; });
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
    if (!draft?.loaded || draft.english || draft.saving || drag || draft.cards.length < 2 || !event.isPrimary || event.button !== 0) return;
    if (!event.target.closest(".slide-organizer-slide")) return;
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

  addButton.addEventListener("click", () => chooseImages());
  fileInput.addEventListener("change", () => {
    const files = [...fileInput.files];
    if (draft?.loaded && !draft.saving && files.length && (!replacement?.card || draft.cards.includes(replacement.card))) {
      addOrReplace(files, replacement || undefined);
    }
    replacement = null;
    fileInput.value = "";
  });
  grid.addEventListener("click", event => {
    if (!draft?.loaded || draft.saving || drag || !event.target.closest(".slide-organizer-more")) return;
    const card = draft.cards[cardIndex(event.target)];
    if (card) toggleCardActions(card);
  });
  cardActions.addEventListener("click", event => {
    const action = event.target.closest("[data-slide-action]")?.dataset.slideAction;
    if (!activeCard || !action) return;
    const card = activeCard;
    closeCardActions(true);
    if (action === "replace") chooseImages(card);
    else if (action === "delete") deleteSlide(card);
    else if (action === "translate") chooseImages(card, true);
    else if (action === "share") setEnglishEdit(card, "shared");
  });
  function closeActionsOutside(event) {
    if (activeCard && !activeCard.menuButton.contains(event.target) && !cardActions.contains(event.target)) closeCardActions();
  }
  dialog.addEventListener("pointerdown", closeActionsOutside);
  dialog.addEventListener("focusin", closeActionsOutside);
  scroll.addEventListener("scroll", positionCardActions);
  window.addEventListener("resize", positionCardActions);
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
    if (drag || !draft?.loaded || draft.english || draft.saving || draft.cards.length < 2 || !event.target.closest(".slide-organizer-slide")) return;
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
    if (activeCard) closeCardActions(true);
    else if (drag) endDrag(true);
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
