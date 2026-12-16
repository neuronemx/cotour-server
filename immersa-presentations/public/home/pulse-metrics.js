(() => {
  const section = document.getElementById("pulseMetrics");
  if (!section) return;
  const content = section.querySelector("[data-pulse-content]");
  const status = section.querySelector("[role=status]");
  const number = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 1 });
  const heatScale = [
    [0, [38, 132, 237]], [36, [21, 166, 120]],
    [64, [190, 132, 21]], [100, [211, 52, 87]]
  ];
  const eventNames = {
    video: "Video", fx: "FX", live: "Stream LIVE", "live-speaker": "LIVE de Speaker", "live-guest": "Invitado en vivo",
    poll: "Encuesta", trivia: "Trivia", evaluation: "Evaluación", raffle: "Sorteo",
    shop: "Live Shopping", coupon: "Cupón sorpresa"
  };
  const maxSampleGap = 11000;
  let request;
  let stopRedrawing;
  let closeFullscreenChart;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function format(value, suffix = "") {
    return value === null || value === undefined ? "—" : number.format(value) + suffix;
  }

  function clock(ms) {
    const seconds = Math.max(0, Math.round(ms / 1000));
    const minutes = Math.floor(seconds / 60);
    return minutes + ":" + String(seconds % 60).padStart(2, "0");
  }

  function statGrid(rows) {
    const grid = element("dl", undefined, "pulse-stats");
    for (const [name, value, color] of rows) {
      const cell = element("div");
      if (color) {
        cell.className = "pulse-stat-temperature";
        cell.style.setProperty("--pulse-temperature", color);
      }
      cell.append(element("dt", name), element("dd", value));
      grid.append(cell);
    }
    return grid;
  }

  function rgb(channels) {
    return "rgb(" + channels.join(", ") + ")";
  }

  function temperatureColor(value) {
    const index = heatScale.findIndex(([limit]) => value <= limit);
    if (index <= 0) return rgb(heatScale[index === 0 ? 0 : heatScale.length - 1][1]);
    const [low, lowColor] = heatScale[index - 1];
    const [high, highColor] = heatScale[index];
    const fraction = (value - low) / (high - low);
    return rgb(lowColor.map((channel, i) => Math.round(channel + (highColor[i] - channel) * fraction)));
  }

  function prepareCanvas(canvas) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
    return { width, height, ctx };
  }

  function chartSides(width, expanded) {
    return { left: expanded ? 42 : 34, right: width - (expanded ? 28 : 18) };
  }

  function draw(canvas, data, start, end, expanded = false) {
    const viewport = prepareCanvas(canvas);
    if (!viewport) return;
    const { ctx, width, height } = viewport;
    ctx.font = (expanded ? 16 : 11) + "px Inter, sans-serif";
    const { left, right } = chartSides(width, expanded);
    const top = expanded ? 29 : 26;
    const bottom = height - (expanded ? 36 : 24);
    const span = Math.max(1, end - start);
    const x = at => left + (right - left) * (at - start) / span;
    const y = value => bottom - (bottom - top) * value / 100;
    ctx.textBaseline = "middle";
    for (const value of [0, 25, 50, 75, 100]) {
      ctx.fillStyle = "#555d77";
      ctx.textAlign = "right";
      ctx.fillText(String(value), left - 7, y(value));
      ctx.strokeStyle = "#e5e7f2";
      ctx.beginPath();
      ctx.moveTo(left, y(value));
      ctx.lineTo(right, y(value));
      ctx.stroke();
    }
    ctx.font = (expanded ? 13 : 10) + "px Inter, sans-serif";
    ctx.textAlign = "left";
    data.periods.forEach((period, index) => {
      const from = x(period.startedAt);
      const until = x(Math.min(period.endedAt, data.periods[index + 1]?.startedAt ?? end));
      ctx.fillStyle = "#ccd2e2";
      ctx.fillRect(from, top, 1, bottom - top);
      const label = "Slide " + period.slide;
      if (until - from < ctx.measureText(label).width + 12) return;
      ctx.fillStyle = "#555d77";
      ctx.fillText(label, from + 5, top - 11);
    });
    for (const marker of data.markers) {
      if (!Object.hasOwn(eventNames, marker.kind)) continue;
      ctx.fillStyle = marker.phase || ["video", "fx", "live"].includes(marker.kind) ? "#3859a7" : "#956325";
      ctx.beginPath();
      ctx.arc(x(marker.at), bottom, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    const gradient = ctx.createLinearGradient(0, bottom, 0, top);
    for (const [value, channels] of heatScale) gradient.addColorStop(value / 100, rgb(channels));
    ctx.strokeStyle = gradient;
    ctx.lineWidth = expanded ? 3 : 2.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    let previous;
    for (const sample of data.samples) {
      if (sample.value === null) {
        previous = undefined;
        continue;
      }
      if (!previous || sample.at - previous.at > maxSampleGap) {
        ctx.moveTo(x(sample.at), y(sample.value));
        ctx.lineTo(x(sample.at) + 0.5, y(sample.value));
      } else {
        ctx.lineTo(x(sample.at), y(sample.value));
      }
      previous = sample;
    }
    ctx.stroke();
    const ticks = width < 380 ? 3 : expanded && width > 800 ? 9 : 5;
    ctx.font = (expanded ? 16 : 11) + "px Inter, sans-serif";
    ctx.fillStyle = "#555d77";
    ctx.textAlign = "center";
    for (let i = 0; i < ticks; i += 1) {
      const at = start + span * i / (ticks - 1);
      ctx.fillText(clock(at - start), x(at), bottom + (expanded ? 22 : 15));
    }
  }

  function markerLabel(marker) {
    const kind = eventNames[marker.kind];
    const label = marker.label ? kind + " · " + marker.label : kind;
    return marker.phase === "end" ? "Fin de " + label : label;
  }

  function inspectChart(canvas, plot, readout, data, start, end) {
    const markers = data.markers.filter(marker => Object.hasOwn(eventNames, marker.kind));
    const span = Math.max(1, end - start);
    let selected = start;

    function select(at, snap = false) {
      const { left, right } = chartSides(canvas.clientWidth, true);
      if (right <= left) return;
      const proximity = Math.min(8000, span * 9 / (right - left));
      selected = Math.max(start, Math.min(end, at));
      if (snap) {
        const nearest = markers.reduce((best, marker) =>
          Math.abs(marker.at - selected) < Math.abs((best?.at ?? Infinity) - selected) ? marker : best, null);
        if (nearest && Math.abs(nearest.at - selected) <= proximity) selected = nearest.at;
      }
      const slide = data.periods.findLast(period => period.startedAt <= selected
        && (period.endedAt > selected || selected === end && period.endedAt === selected));
      const sample = data.samples.reduce((best, current) =>
        Math.abs(current.at - selected) < Math.abs((best?.at ?? Infinity) - selected) ? current : best, null);
      const currentMedia = new Map();
      for (const marker of markers) {
        if (marker.at > selected) break;
        if (marker.phase === "start") currentMedia.set(marker.kind, marker);
        if (marker.phase === "end") currentMedia.delete(marker.kind);
      }
      const moments = new Set(Array.from(currentMedia.values(), markerLabel));
      for (const marker of markers) {
        if (marker.phase === "start" || Math.abs(marker.at - selected) > proximity) continue;
        moments.add(markerLabel(marker));
      }
      const detail = [clock(selected - start)];
      if (slide) detail.push("Slide " + slide.slide);
      if (Number.isFinite(sample?.value) && Math.abs(sample.at - selected) <= maxSampleGap / 2) {
        detail.push("Temperatura " + format(sample.value));
      }
      readout.textContent = [...detail, ...moments].join("  ·  ");
      plot.style.setProperty("--pulse-cursor", (left + (right - left) * (selected - start) / span) + "px");
    }

    function fromPointer(event) {
      const bounds = canvas.getBoundingClientRect();
      const { left, right } = chartSides(bounds.width, true);
      if (right > left) select(start + (event.clientX - bounds.left - left) / (right - left) * span, true);
    }
    canvas.addEventListener("pointermove", event => { if (event.pointerType === "mouse") fromPointer(event); });
    canvas.addEventListener("click", fromPointer);
    canvas.addEventListener("keydown", event => {
      const step = { ArrowLeft: -5000, ArrowRight: 5000 }[event.key];
      if (!step) return;
      event.preventDefault();
      select(selected + step);
    });
    return () => select(selected);
  }

  function watchChart(canvas, redraw) {
    if (window.ResizeObserver) {
      const observer = new ResizeObserver(redraw);
      observer.observe(canvas);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", redraw);
    return () => window.removeEventListener("resize", redraw);
  }

  function expandChart(opener, data, start, end) {
    if (closeFullscreenChart) return;
    const dialog = element("dialog", undefined, "pulse-chart-dialog");
    dialog.setAttribute("aria-labelledby", "pulseFullscreenTitle");
    const pane = element("div", undefined, "pulse-chart-expanded");
    const toolbar = element("header");
    const title = element("h2", "PULSE");
    title.id = "pulseFullscreenTitle";
    const dismiss = element("button", "×", "pulse-chart-dismiss");
    dismiss.type = "button";
    dismiss.setAttribute("aria-label", "Cerrar gráfica ampliada");
    const canvas = element("canvas", undefined, "pulse-chart");
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Gráfica de PULSE. Usa las flechas para recorrer la sesión.");
    const readout = element("p", undefined, "pulse-chart-readout");
    readout.setAttribute("role", "status");
    const plot = element("div", undefined, "pulse-chart-plot");
    plot.append(canvas);
    toolbar.append(title, dismiss);
    pane.append(toolbar, readout, plot);
    dialog.append(pane);

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
    let wasFullscreen = false;
    const updateSelection = inspectChart(canvas, plot, readout, data, start, end);
    const redraw = () => {
      draw(canvas, data, start, end, true);
      updateSelection();
    };
    const stop = watchChart(canvas, redraw);
    const close = () => {
      if (closeFullscreenChart !== close) return;
      closeFullscreenChart = undefined;
      listeners.abort();
      stop();
      if (fullscreenElement() === pane) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) Promise.resolve(exit.call(document)).catch(() => {});
      }
      dialog.close();
      dialog.remove();
      if (opener.isConnected) opener.focus({ preventScroll: true });
    };
    closeFullscreenChart = close;
    dismiss.addEventListener("click", close, options);
    dialog.addEventListener("cancel", (event) => {
      event.preventDefault();
      close();
    }, options);
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      close();
    }, options);

    const syncFullscreen = () => {
      if (fullscreenElement() === pane) wasFullscreen = true;
      else if (wasFullscreen) close();
    };
    document.addEventListener("fullscreenchange", syncFullscreen, options);
    document.addEventListener("webkitfullscreenchange", syncFullscreen, options);
    document.body.append(dialog);
    dialog.showModal();
    dismiss.focus({ preventScroll: true });
    redraw();
    const requestFullscreen = pane.requestFullscreen || pane.webkitRequestFullscreen;
    try {
      if (requestFullscreen) Promise.resolve(requestFullscreen.call(pane)).catch(() => {});
    } catch {
      // The dialog already fills the browser viewport.
    }
  }

  function render(data) {
    const averageColor = Number.isFinite(data.average) ? temperatureColor(data.average) : undefined;
    const overview = statGrid([
      ["Temperatura promedio", format(data.average), averageColor], ["Temperatura máxima", format(data.peak)],
      ["Permanencia activa", format(data.active, "%")], ["Público que participó", format(data.participation, "%")]
    ]);
    content.replaceChildren(overview);
    if (!data.samples.length) return;

    const start = Math.min(data.samples[0].at, data.periods[0]?.startedAt ?? Infinity);
    const lastExposure = data.periods.reduce((latest, period) => Math.max(latest, period.endedAt), start);
    const end = Math.max(data.samples.at(-1).at, data.markers.at(-1)?.at || 0, lastExposure);
    const opener = element("button", undefined, "pulse-chart-frame");
    opener.type = "button";
    opener.setAttribute("aria-label", "Ver gráfica de PULSE en pantalla completa");
    opener.setAttribute("aria-haspopup", "dialog");
    const canvas = element("canvas", undefined, "pulse-chart");
    canvas.setAttribute("aria-hidden", "true");
    const expand = element("span", "Ampliar", "pulse-chart-expand-label");
    expand.setAttribute("aria-hidden", "true");
    opener.append(canvas, expand);
    opener.addEventListener("click", () => expandChart(opener, data, start, end));
    content.append(opener);
    const redraw = () => draw(canvas, data, start, end);
    stopRedrawing = watchChart(canvas, redraw);
    redraw();
  }

  function clear() {
    request?.abort();
    request = undefined;
    closeFullscreenChart?.();
    stopRedrawing?.();
    stopRedrawing = undefined;
    section.hidden = true;
    content.replaceChildren();
    status.textContent = "";
  }

  async function load(deckId, sessionId) {
    clear();
    if (!deckId || !sessionId) return;
    section.hidden = false;
    status.textContent = "Cargando PULSE…";
    const current = new AbortController();
    request = current;
    try {
      const url = "/api/decks/" + encodeURIComponent(deckId) + "/metrics/sessions/" + encodeURIComponent(sessionId) + "/pulse";
      const response = await fetch(url, { cache: "no-store", signal: current.signal });
      if (request !== current) return;
      if (response.status === 404) {
        clear();
        return;
      }
      if (!response.ok) throw new Error("PULSE no disponible");
      const data = await response.json();
      if (request !== current) return;
      status.textContent = "";
      render(data);
    } catch (error) {
      if (request === current) status.textContent = "No se pudieron cargar los datos de PULSE.";
    }
  }

  window.ImmersaPulseMetrics = { load, clear };
})();
