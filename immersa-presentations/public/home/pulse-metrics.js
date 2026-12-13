(() => {
  const section = document.getElementById("pulseMetrics");
  if (!section) return;
  const content = section.querySelector("[data-pulse-content]");
  const status = section.querySelector("[role=status]");
  const number = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 1 });
  const activityNames = {
    poll: "Encuesta", trivia: "Trivia", evaluation: "Evaluación", raffle: "Sorteo",
    video: "Video", live: "LIVE", fx: "FX"
  };
  const interactionNames = {
    poll: "Respuestas a encuestas", trivia: "Respuestas a trivias", evaluation: "Respuestas a evaluaciones",
    raffle: "Participaciones en sorteos", game: "Participaciones en juegos", resource: "Recursos consultados",
    link: "Enlaces abiertos", sponsor: "Clics en patrocinadores", product: "Exploración de producto",
    cart: "Productos agregados al carrito", coupon: "Cupones reclamados", purchase: "Compras confirmadas",
    demoPurchase: "Compras simuladas", referral: "Invitaciones de referido aceptadas"
  };
  const heatScale = [
    [0, [38, 132, 237]], [36, [21, 166, 120]],
    [64, [190, 132, 21]], [100, [211, 52, 87]]
  ];
  const sampleInterval = 5000;
  const maxSampleGap = 11000;
  let request;
  let observer;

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
    for (const [name, value] of rows) {
      const cell = element("div");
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

  function renderHeatmap(data, start, end) {
    const section = element("section", undefined, "pulse-heatmap");
    section.setAttribute("aria-labelledby", "pulseHeatmapTitle");
    const heading = element("div", undefined, "pulse-heatmap-heading");
    const title = element("h5", "Mapa de calor");
    title.id = "pulseHeatmapTitle";
    const legend = element("div", undefined, "pulse-heatmap-legend");
    const scale = element("span", undefined, "pulse-heatmap-scale");
    const stops = heatScale.map(([value, channels]) => rgb(channels) + " " + value + "%");
    scale.style.backgroundImage = "linear-gradient(90deg, " + stops.join(", ") + ")";
    legend.append(element("span", "Baja"), scale, element("span", "Alta"), element("span", "Sin datos", "pulse-heatmap-no-data"));
    heading.append(title, legend);
    const canvas = element("canvas", undefined, "pulse-heatmap-track");
    canvas.setAttribute("aria-hidden", "true");
    const detail = element("div", undefined, "pulse-heatmap-detail");
    const label = element("label", "Exposición");
    label.htmlFor = "pulseHeatmapPeriod";
    const select = element("select");
    select.id = label.htmlFor;
    for (const [index, period] of data.periods.entries()) {
      const at = clock(period.startedAt - start) + "–" + clock(period.endedAt - start);
      select.add(new Option("Slide " + period.slide + " · " + at, String(index)));
    }
    const stats = element("div");
    stats.setAttribute("aria-live", "polite");
    detail.append(label, select, stats);
    section.append(heading, canvas, detail);

    function drawTrack() {
      const viewport = prepareCanvas(canvas);
      if (!viewport) return;
      const { ctx, width, height } = viewport;
      const x = at => Math.round(width * (at - start) / (end - start));
      data.samples.forEach((sample, index) => {
        if (!Number.isFinite(sample.value)) return;
        const next = data.samples[index + 1]?.at ?? end;
        const until = Math.min(end, next - sample.at > maxSampleGap ? sample.at + sampleInterval : next);
        const from = x(sample.at);
        const span = x(until) - from;
        if (span <= 0) return;
        ctx.fillStyle = temperatureColor(sample.value);
        ctx.fillRect(from, 0, span, height);
      });
      ctx.fillStyle = "#ffffffb3";
      for (const period of data.periods) {
        const from = x(period.startedAt);
        const to = x(period.endedAt);
        if (from > 0) ctx.fillRect(from, 0, 1, height);
        if (to < width) ctx.fillRect(to, 0, 1, height);
      }
      const selected = data.periods[select.selectedIndex];
      const from = Math.min(width - 2, x(selected.startedAt));
      const to = x(selected.endedAt);
      const span = Math.max(2, to - from);
      ctx.strokeStyle = "#171a35";
      ctx.lineWidth = 2;
      ctx.strokeRect(from + 1, 1, span - 2, height - 2);
    }

    function showPeriod() {
      const period = data.periods[select.selectedIndex];
      stats.replaceChildren(statGrid([
        ["Promedio", format(period.average)],
        ["Pico", format(period.peak)],
        ["Reacciones", format(period.reactions)]
      ]));
      drawTrack();
    }

    canvas.addEventListener("click", event => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width) return;
      const fraction = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
      const at = start + fraction * (end - start);
      const index = data.periods.findIndex(period => at >= period.startedAt && (at < period.endedAt || at === end && period.endedAt === end));
      if (index < 0 || index === select.selectedIndex) return;
      select.selectedIndex = index;
      showPeriod();
    });
    select.addEventListener("change", showPeriod);
    showPeriod();
    return { section, drawTrack };
  }

  function draw(canvas, data, start, end) {
    const viewport = prepareCanvas(canvas);
    if (!viewport) return;
    const { ctx, width, height } = viewport;
    ctx.font = "11px Inter, sans-serif";
    const left = 34, right = width - 16, top = 21, bottom = height - 26;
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
    data.periods.forEach((period, index) => {
      const from = x(period.startedAt), to = x(period.endedAt);
      ctx.fillStyle = index % 2 ? "#f3f0fe" : "#eef5ff";
      ctx.globalAlpha = 0.65;
      ctx.fillRect(from, top, Math.max(1, to - from), bottom - top);
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#5c6180";
      ctx.fillRect(from, top, 1, bottom - top);
      if (to - from > 45) {
        ctx.textAlign = "left";
        ctx.fillText("Slide " + period.slide, from + 4, top - 9);
      }
    });
    ctx.fillStyle = "#a86621";
    for (const marker of data.markers) {
      ctx.beginPath();
      ctx.arc(x(marker.at), bottom + 3, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    const gradient = ctx.createLinearGradient(0, bottom, 0, top);
    for (const [value, channels] of heatScale) gradient.addColorStop(value / 100, rgb(channels));
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2.5;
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
    const ticks = width < 380 ? 3 : 5;
    ctx.fillStyle = "#555d77";
    ctx.textAlign = "center";
    for (let i = 0; i < ticks; i += 1) {
      const at = start + span * i / (ticks - 1);
      ctx.fillText(clock(at - start), x(at), bottom + 16);
    }
  }

  function render(data) {
    const overview = statGrid([
      ["Temperatura promedio", format(data.average)], ["Temperatura máxima", format(data.peak)],
      ["Permanencia activa", format(data.active, "%")], ["Público que participó", format(data.participation, "%")],
      ["Slide con mayor promedio", data.bestAverage === null ? "—" : "Slide " + data.bestAverage],
      ["Slide con mayor pico", data.bestPeak === null ? "—" : "Slide " + data.bestPeak]
    ]);
    content.replaceChildren(overview);
    if (data.samples.length) {
      const start = Math.min(data.samples[0].at, data.periods[0]?.startedAt ?? Infinity);
      const lastExposure = data.periods.reduce((latest, period) => Math.max(latest, period.endedAt), start);
      const end = Math.max(data.samples.at(-1).at, data.markers.at(-1)?.at || 0, lastExposure);
      const canvas = element("canvas", undefined, "pulse-chart");
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", "Evolución de la temperatura de 0 a 100 a lo largo de la sesión");
      const timeline = element("details", undefined, "pulse-timeline");
      timeline.append(element("summary", "Periodos de exposición y actividades"));
      const events = [
        ...data.periods.map(period => ({ at: period.startedAt, label: "Slide " + period.slide + " · " + clock(period.endedAt - period.startedAt) + " de exposición" })),
        ...data.markers.map(mark => ({ at: mark.at, label: activityNames[mark.kind] || mark.kind }))
      ].sort((a, b) => a.at - b.at);
      const list = element("ol");
      for (const event of events) list.append(element("li", clock(event.at - start) + " · " + event.label));
      timeline.append(list);
      const heatmap = data.periods.length && end > start ? renderHeatmap(data, start, end) : null;
      content.append(canvas);
      if (heatmap) content.append(heatmap.section);
      content.append(timeline);
      const redraw = () => {
        draw(canvas, data, start, end);
        heatmap?.drawTrack();
      };
      observer?.disconnect();
      if (window.ResizeObserver) {
        observer = new ResizeObserver(redraw);
        observer.observe(canvas);
      }
      redraw();
    }
    if (!data.slides.length) return;
    const slides = element("div", undefined, "pulse-slides");
    slides.append(element("h5", "PULSE por slide"));
    for (const slide of data.slides) {
      const details = element("details", undefined, "pulse-slide");
      const summary = element("summary", undefined, "pulse-slide-header");
      if (slide.thumbnail) {
        const image = element("img");
        image.src = slide.thumbnail;
        image.alt = "";
        image.loading = "lazy";
        image.addEventListener("error", () => image.remove());
        summary.append(image);
      }
      const heading = element("div");
      heading.append(
        element("strong", "Slide " + slide.number),
        element("span", clock(slide.duration) + " de exposición"),
        element("small", "Promedio " + format(slide.average) + " · Máxima " + format(slide.peak))
      );
      summary.append(heading);
      const counts = slide.counts || {};
      const activities = ["poll", "trivia", "evaluation", "raffle", "game"].reduce((total, kind) => total + (counts[kind] || 0), 0);
      const otherCounts = Object.entries(interactionNames).filter(([kind]) => counts[kind]).map(([kind, label]) => [label, format(counts[kind])]);
      const grid = statGrid([
        ["Entrada", format(slide.entry)], ["Salida", format(slide.exit)], ["Permanencia activa", format(slide.active, "%")],
        ["Participantes", format(slide.participants) + (slide.participation === null ? "" : " · " + format(slide.participation, "%"))],
        ["Reacciones", format(counts.reaction || 0)], ["Participación en actividades", format(activities)],
        ["Consultas al perfil", format(counts.profile || 0)], ["Descargas de slides", format(counts.download || 0)],
        ["QR abiertos para compartir", format(counts.share || 0)],
        ["Preguntas y aportaciones", format((counts.question || 0) + (counts.selfie || 0))],
        ...otherCounts
      ]);
      details.append(summary, grid);
      slides.append(details);
    }
    content.append(slides);
  }

  function clear() {
    request?.abort();
    request = undefined;
    observer?.disconnect();
    observer = undefined;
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
        status.textContent = "Esta sesión todavía no tiene registros de PULSE.";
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
