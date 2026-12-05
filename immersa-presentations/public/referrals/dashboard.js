(() => {
  const type = document.body.dataset.dashboard;
  const target = document.querySelector("[data-results]");
  const status = document.querySelector("[data-dashboard-status]");
  const selection = document.querySelector("[data-metrics-profile]");
  const integer = new Intl.NumberFormat("es-MX");
  const date = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium" });
  const summaryFields = [
    ["uniqueAudience", "Asistentes que vieron la invitación"],
    ["uniquePublic", "Visitantes externos únicos"],
    ["clicks", "Clics para crear cuenta"],
    ["confirmed", "Cuentas confirmadas"],
    ["licenses", "Licencias contratadas"]
  ];
  const planNames = { SPEAKER: "Speaker", SPEAKER_PRO: "Speaker Pro" };
  const intervalNames = { monthly: "Mensual", annual: "Anual" };
  let generation = 0;

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function number(value) {
    return integer.format(value ?? 0);
  }

  function summary(data) {
    const list = node("dl", "", "referral-metrics");
    for (const [key, label] of summaryFields) {
      const metric = node("div");
      metric.append(node("dt", label), node("dd", number(data.totals[key])));
      list.append(metric);
    }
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
    const cols = [
      ["clicks", "Clics"], ["registered", "Cuentas registradas"], ["confirmed", "Confirmadas"],
      ["licenses", "Licencias"], ...(data.hasBenefit ? [["claimed", "Regalos abiertos"]] : [])
    ];
    const headers = ["Presentación u origen", "Sesión", "Alcance único", ...cols.map(([, label]) => label), "Registros desde clic"];
    headers.forEach(label => head.append(node("th", label)));
    const body = table.createTBody();
    const groups = [{ title: "Enlace público y QR", metrics: data.public }, ...data.sessions];
    for (const session of groups) {
      const row = body.insertRow();
      row.insertCell().textContent = session.title;
      const sessionCell = row.insertCell();
      if (session.activatedAt) sessionCell.textContent = date.format(new Date(session.activatedAt));
      if (session.sessionId) sessionCell.append(node("small", session.id.slice(0, 8)));
      const metrics = session.metrics;
      row.insertCell().textContent = number(session.id ? metrics.uniqueAudience : metrics.uniquePublic);
      for (const [key] of cols) row.insertCell().textContent = number(metrics[key]);
      row.insertCell().textContent = metrics.uniqueClicks
        ? number(metrics.registered) + " de " + number(metrics.uniqueClicks)
        : "—";
    }
    scroll.append(table);
    panel.append(scroll);
    return panel;
  }

  function commissions(rows) {
    const panel = node("section", "", "referral-panel");
    const heading = node("div", "", "referral-heading");
    heading.append(node("h2", "Comisiones"));
    panel.append(heading);
    if (!rows.length) {
      panel.append(node("p", "Las comisiones aparecerán aquí cuando se contrate una licencia referida."));
      return panel;
    }

    const paidCount = rows.filter(row => row.paidAt).length;
    const totals = node("div", "", "referral-commission-totals");
    totals.append(
      node("span", "Por pagar " + number(rows.length - paidCount), "referral-commission-state"),
      node("span", "Pagadas " + number(paidCount), "referral-commission-state is-paid")
    );
    heading.append(totals);

    const isAdmin = type === "admin";
    const scroll = node("div", "", "referral-table-wrap");
    const table = node("table");
    const header = table.createTHead().insertRow();
    const labels = [
      ...(isAdmin ? ["Referidor"] : []), "Referencia", "Plan contratado", "Contratación", "Comisión",
      ...(isAdmin ? ["Acción"] : [])
    ];
    labels.forEach(label => header.append(node("th", label)));
    const body = table.createTBody();
    for (const item of rows) {
      const row = body.insertRow();
      if (isAdmin) row.insertCell().textContent = item.referrer;
      row.insertCell().textContent = item.reference;
      const plan = row.insertCell();
      plan.textContent = planNames[item.plan] || item.plan || "Plan no registrado";
      if (intervalNames[item.interval]) plan.append(node("small", intervalNames[item.interval]));
      row.insertCell().textContent = date.format(new Date(item.contractedAt));
      const cell = row.insertCell();
      const paid = Boolean(item.paidAt);
      cell.append(node("span", paid ? "Pagada" : "Por pagar", "referral-commission-state" + (paid ? " is-paid" : "")));
      if (paid) cell.append(node("small", date.format(new Date(item.paidAt))));
      if (isAdmin) {
        const button = node("button", paid ? "Marcar por pagar" : "Marcar como pagada", "referral-secondary");
        button.type = "button";
        button.addEventListener("click", () => updateCommission(item, !paid, button));
        row.insertCell().append(button);
      }
    }
    scroll.append(table);
    panel.append(scroll);
    return panel;
  }

  async function updateCommission(item, paid, button) {
    button.disabled = true;
    const current = generation;
    try {
      const response = await fetch("/api/admin/referidos/comisiones/" + encodeURIComponent(item.subscriptionId), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paid })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "No se pudo actualizar la comisión.");
      if (current === generation) await load(paid ? "Comisión marcada como pagada." : "Comisión marcada por pagar.");
    } catch (error) {
      if (current === generation) status.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  async function load(message = "") {
    const run = ++generation;
    const path = type === "owner" ? "/api/referidos/dashboard" : "/api/admin/referidos/metricas";
    const query = selection?.value ? "?id=" + encodeURIComponent(selection.value) : "";
    status.textContent = "Cargando métricas…";
    try {
      const response = await fetch(path + query, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "No se pudieron cargar las métricas.");
      if (run !== generation) return;
      target.replaceChildren(summary(data), commissions(data.commissions || []), chart(data.daily), table(data));
      status.textContent = message;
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
  selection?.addEventListener("change", () => load());
  void load();
})();
