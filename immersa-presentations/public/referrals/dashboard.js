(() => {
  const type = document.body.dataset.dashboard;
  const target = document.querySelector("[data-results]");
  const status = document.querySelector("[data-dashboard-status]");
  const selection = document.querySelector("[data-metrics-profile]");
  const integer = new Intl.NumberFormat("es-MX");
  const date = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" });
  const fields = [
    ["impressions", "Visualizaciones en Público"],
    ["uniqueAudience", "Asistentes únicos por sesión"],
    ["reopens", "Reaperturas en Público"],
    ["publicVisits", "Visitas por enlace o QR"],
    ["uniquePublic", "Visitantes externos únicos"],
    ["clicks", "Clics para crear cuenta"],
    ["registered", "Cuentas registradas"],
    ["confirmed", "Cuentas confirmadas"],
    ["benefits", "Beneficios habilitados"],
    ["claimed", "Beneficios abiertos"],
    ["licenses", "Licencias contratadas"],
    ["conversion", "Conversión de clic a registro"]
  ];
  let generation = 0;

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function format(key, value) {
    return integer.format(value ?? 0) + (key === "conversion" ? "%" : "");
  }

  function summary(data) {
    const list = node("dl", "", "referral-metrics");
    const values = [...fields, ["activations", "Activaciones en Speaker"]];
    values.forEach(([key, label]) => {
      const metric = node("div");
      metric.append(node("dt", label), node("dd", format(key, key === "activations" ? data.activations : data.totals[key])));
      list.append(metric);
    });
    return list;
  }

  function chart(daily) {
    const panel = node("section", "", "referral-panel");
    panel.append(node("h2", "Evolución de registros"));
    if (!daily.length) {
      panel.append(node("p", "Los registros aparecerán aquí."));
      return panel;
    }
    const graph = node("ol", "", "referral-chart");
    const maximum = Math.max(...daily.map(item => item.total), 1);
    for (const item of daily.slice(-30)) {
      const bar = node("li");
      const label = date.format(new Date(item.day + "T12:00:00"));
      const value = node("span", String(item.total));
      const fill = node("span", "", "referral-bar");
      fill.style.setProperty("--bar-size", Math.max(5, item.total / maximum * 100) + "%");
      bar.append(value, fill, node("time", label));
      graph.append(bar);
    }
    panel.append(graph);
    return panel;
  }

  function table(data) {
    const panel = node("section", "", "referral-panel");
    panel.append(node("h2", "Resultados por presentación y sesión"));
    const scroll = node("div", "", "referral-table-wrap");
    const table = node("table");
    const head = table.createTHead().insertRow();
    const cols = ["impressions", "uniqueAudience", "reopens", "publicVisits", "clicks", "registered", "confirmed", "licenses", "conversion"];
    const headers = ["Presentación", "Sesión", ...cols.map(key => fields.find(field => field[0] === key)[1])];
    headers.forEach(label => head.append(node("th", label)));
    const body = table.createTBody();
    const groups = [{ title: "Enlace público y QR", metrics: data.public }, ...data.sessions];
    for (const session of groups) {
      const row = body.insertRow();
      const when = session.activatedAt ? date.format(new Date(session.activatedAt)) : "";
      row.insertCell().textContent = session.title;
      const cell = row.insertCell();
      cell.textContent = when;
      if (session.sessionId) cell.append(node("small", session.sessionId + " · " + session.id.slice(0, 8)));
      for (const key of cols) row.insertCell().textContent = format(key, session.metrics[key]);
    }
    scroll.append(table);
    panel.append(scroll);
    return panel;
  }

  async function load() {
    const run = ++generation;
    const path = type === "owner" ? "/api/referidos/dashboard" : "/api/admin/referidos/metricas";
    const query = selection?.value ? "?id=" + encodeURIComponent(selection.value) : "";
    status.textContent = "Cargando métricas…";
    try {
      const response = await fetch(path + query, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudieron cargar las métricas.");
      if (run !== generation) return;
      target.replaceChildren(summary(data), chart(data.daily), table(data));
      status.textContent = "";
      if (type === "owner") {
        const share = document.querySelector("[data-share]");
        const link = share.querySelector("[data-share-link]");
        link.href = link.textContent = data.link;
        share.hidden = false;
      }
    } catch (error) {
      if (run !== generation) return;
      target.replaceChildren();
      status.textContent = error.message;
    }
  }

  document.querySelector("[data-copy]")?.addEventListener("click", async () => {
    const link = document.querySelector("[data-share-link]");
    try {
      await navigator.clipboard.writeText(link.href);
      status.textContent = "Enlace copiado.";
    } catch (_error) {
      status.textContent = "Copia el enlace desde Mi enlace público.";
    }
  });
  selection?.addEventListener("change", load);
  void load();
})();
