(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ImmersaSlideViewport = api;
})(typeof window === "undefined" ? globalThis : window, function () {
  const normal = { scale: 1, x: 0.5, y: 0.5 };
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function normalize(value) {
    if (!value || ![value.scale, value.x, value.y].every(Number.isFinite)) return null;
    const scale = clamp(value.scale, 1, 3);
    const half = 0.5 / scale;
    return { scale, x: clamp(value.x, half, 1 - half), y: clamp(value.y, half, 1 - half) };
  }

  function geometry(view, boxWidth, boxHeight, naturalWidth, naturalHeight, fillPortraitOnZoom = false) {
    const fit = Math.min(boxWidth / naturalWidth, boxHeight / naturalHeight);
    const width = fit * naturalWidth;
    const height = fit * naturalHeight;
    const left = (boxWidth - width) / 2;
    const top = (boxHeight - height) / 2;
    const fill = fillPortraitOnZoom && view.scale > 1 && naturalWidth < naturalHeight && left > 0;
    const scale = fill ? view.scale * boxWidth / width : view.scale;
    const halfX = 0.5 / view.scale;
    const halfY = fill ? boxHeight / (2 * height * scale) : halfX;
    // Keep the full vertical pan range when the output shows a shorter crop.
    const y = fill ? halfY + (view.y - halfX) * (1 - 2 * halfY) / (1 - 2 * halfX) : view.y;
    return {
      width, height, left, top,
      scale,
      clip: fill ? { x: 0, y: 0, width: boxWidth, height: boxHeight } : { x: left, y: top, width, height },
      dx: (0.5 - view.x) * width * scale,
      dy: (0.5 - y) * height * scale,
      insets: [
        top + (y - halfY) * height,
        left + (1 - view.x - halfX) * width,
        top + (1 - y - halfY) * height,
        left + (view.x - halfX) * width
      ]
    };
  }

  function create({ socket, image, getSlideIndex, onChange, onRemote, fillPortraitOnZoom = false } = {}) {
    let view = normal;
    let index;
    function frame() {
      const { clientWidth, clientHeight, naturalWidth, naturalHeight } = image;
      if (!clientWidth || !clientHeight || !naturalWidth || !naturalHeight) return null;
      return geometry(view, clientWidth, clientHeight, naturalWidth, naturalHeight, fillPortraitOnZoom);
    }
    function refresh() {
      const box = frame();
      if (view.scale > 1 && box) {
        image.style.transform = `translate(${box.dx}px, ${box.dy}px) scale(${box.scale})`;
        image.style.clipPath = `inset(${box.insets.map(inset => inset + "px").join(" ")})`;
      } else {
        image.style.removeProperty("transform");
        image.style.removeProperty("clip-path");
      }
      onChange?.(view);
    }
    function apply(next) {
      const nextIndex = getSlideIndex();
      if (nextIndex === index && next.scale === view.scale && next.x === view.x && next.y === view.y) return;
      index = nextIndex;
      view = next;
      refresh();
    }
    function showIfCurrent(payload) {
      apply(payload?.slideIndex === getSlideIndex() ? normalize(payload) || normal : normal);
    }
    socket.on("slide:viewport", payload => {
      onRemote?.(payload);
      showIfCurrent(payload);
    });
    image.addEventListener("load", refresh);
    if (typeof ResizeObserver === "function") new ResizeObserver(refresh).observe(image);
    return {
      get view() { return view; },
      frame,
      apply,
      sync: showIfCurrent,
      clipRect() {
        if (view.scale <= 1) return null;
        const clip = frame()?.clip;
        return clip && { ...clip, x: image.offsetLeft + clip.x, y: image.offsetTop + clip.y };
      }
    };
  }

  function attachControls({ surface, image, button, viewport, canShare, isDrawing, publish, beforeZoom }) {
    const pointers = new Map();
    let gesture;
    let pending;
    let sendTimer;

    function send() {
      clearTimeout(sendTimer);
      sendTimer = null;
      if (pending) publish(pending);
      pending = null;
    }

    function change(input, immediate = false) {
      const next = normalize(input);
      if (!next || !canShare()) return;
      viewport.apply(next);
      pending = next;
      if (immediate) send();
      else if (!sendTimer) sendTimer = setTimeout(send, 55);
    }

    function centerAndDistance() {
      const [a, b = a] = pointers.values();
      return a && { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) };
    }

    function startGesture() {
      const center = centerAndDistance();
      gesture = center && { ...center, view: viewport.view };
    }

    button.addEventListener("click", () => {
      if (!canShare()) return;
      beforeZoom?.();
      change(viewport.view.scale > 1 ? normal : { ...normal, scale: 2 }, true);
    });

    surface.addEventListener("pointerdown", event => {
      if (event.button !== 0 || (event.target !== image && event.target !== surface)
        || !canShare() || isDrawing() || viewport.view.scale === 1 || pointers.size >= 2) return;
      event.preventDefault();
      surface.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      startGesture();
    });
    surface.addEventListener("pointermove", event => {
      if (!pointers.has(event.pointerId) || !gesture || isDrawing()) return;
      const frame = viewport.frame();
      if (!frame) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const center = centerAndDistance();
      const scale = gesture.distance > 0 ? clamp(gesture.view.scale * center.distance / gesture.distance, 1, 3) : gesture.view.scale;
      change({
        scale,
        x: gesture.view.x - (center.x - gesture.x) / (frame.width * scale),
        y: gesture.view.y - (center.y - gesture.y) / (frame.height * scale)
      });
    });

    function endGesture(event) {
      if (!pointers.delete(event.pointerId)) return;
      startGesture();
      send();
    }
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) surface.addEventListener(event, endGesture);

    surface.addEventListener("wheel", event => {
      if (event.target !== image || !canShare() || isDrawing() || viewport.view.scale === 1) return;
      event.preventDefault();
      change({ ...viewport.view, scale: viewport.view.scale * Math.exp(-event.deltaY / 550) });
    }, { passive: false });

    return {
      clear() {
        pointers.clear();
        gesture = null;
        pending = null;
        clearTimeout(sendTimer);
        sendTimer = null;
      }
    };
  }

  return { normal, normalize, geometry, create, attachControls };
});
