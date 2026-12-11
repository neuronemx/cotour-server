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

  function draw(canvas, data, start, end) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(ratio, ratio);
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
    gradient.addColorStop(0, "#2684ed");
    gradient.addColorStop(0.36, "#15a678");
    gradient.addColorStop(0.64, "#be8415");
    gradient.addColorStop(1, "#d33457");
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
      if (!previous || sample.at - previous.at > 11000) {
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
      content.append(canvas, timeline);
      observer?.disconnect();
      if (window.ResizeObserver) {
        observer = new ResizeObserver(() => draw(canvas, data, start, end));
        observer.observe(canvas);
      }
      draw(canvas, data, start, end);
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
