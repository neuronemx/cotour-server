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

  function draw(canvas, samples, start, end, expanded = false) {
    const viewport = prepareCanvas(canvas);
    if (!viewport) return;
    const { ctx, width, height } = viewport;
    ctx.font = (expanded ? 16 : 11) + "px Inter, sans-serif";
    const left = expanded ? 42 : 34;
    const right = width - (expanded ? 28 : 18);
    const top = expanded ? 18 : 26;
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
    const gradient = ctx.createLinearGradient(0, bottom, 0, top);
    for (const [value, channels] of heatScale) gradient.addColorStop(value / 100, rgb(channels));
    ctx.strokeStyle = gradient;
    ctx.lineWidth = expanded ? 3 : 2.5;
    ctx.lineJoin = "round";
    ctx.beginPath();
    let previous;
    for (const sample of samples) {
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
    ctx.fillStyle = "#555d77";
    ctx.textAlign = "center";
    for (let i = 0; i < ticks; i += 1) {
      const at = start + span * i / (ticks - 1);
      ctx.fillText(clock(at - start), x(at), bottom + (expanded ? 22 : 15));
    }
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

  function expandChart(opener, renderChart) {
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
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Evolución de la temperatura de la audiencia durante la sesión");
    toolbar.append(title, dismiss);
    pane.append(toolbar, canvas);
    dialog.append(pane);

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;
    let wasFullscreen = false;
    const redraw = () => renderChart(canvas, true);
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
    const redraw = (canvas, expanded) => draw(canvas, data.samples, start, end, expanded);
    const opener = element("button", undefined, "pulse-chart-frame");
    opener.type = "button";
    opener.setAttribute("aria-label", "Ver gráfica de PULSE en pantalla completa");
    opener.setAttribute("aria-haspopup", "dialog");
    const canvas = element("canvas", undefined, "pulse-chart");
    canvas.setAttribute("aria-hidden", "true");
    const expand = element("span", "Ampliar", "pulse-chart-expand-label");
    expand.setAttribute("aria-hidden", "true");
    opener.append(canvas, expand);
    opener.addEventListener("click", () => expandChart(opener, redraw));
    content.append(opener);
    stopRedrawing = watchChart(canvas, () => redraw(canvas));
    redraw(canvas);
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
