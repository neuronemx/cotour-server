(() => {
  const api = '/api/admin/global-impact';
  const overview = {
    presentations: null,
    attendance: 'Una vez por persona en cada sesión',
    interactions: 'Participación del público'
  };
  const reach = ['accounts', 'decks', 'events'];
  const preferredRecords = new Map([
    ['Mayor número de interacciones en una sesión', 'Interacciones en una sesión'],
    ['Mayor número de reacciones en una sesión', 'Reacciones en una sesión'],
    ['Mayor total de participantes acumulados en un día', 'Participantes acumulados en un día'],
    ['Mayor número de participantes en una sesión', 'Participantes en una sesión']
  ]);
  const $ = id => document.getElementById(id);
  const form = $('filters');
  const valueText = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 });
  const dateText = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeZone: 'UTC' });
  const timeText = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Mexico_City' });
  const statusText = { pending: 'Por medir', integration: 'Por integrar', unavailable: 'Sin registros' };
  const dayMs = 86_400_000;

  let pending;
  let expanded;
  let detailSlot;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function dayTime(day) {
    return Date.parse(day + 'T00:00:00Z');
  }

  function formatDay(day) {
    return dateText.format(new Date(dayTime(day)));
  }

  function display(metric, value) {
    if (value == null) return statusText[metric.state] || 'Sin registros';
    const unit = { hours: ' h', minutes: ' min' }[metric.unit] || '';
    return valueText.format(value) + unit;
  }

  function valueTable(metric) {
    const expandable = el('details', 'impact-data-table');
    expandable.append(el('summary', '', 'Ver valores por fecha'));
    const table = el('table');
    const head = table.createTHead().insertRow();
    for (const column of ['Fecha', 'Valor']) {
      const cell = el('th', '', column);
      cell.scope = 'col';
      head.append(cell);
    }
    const body = table.createTBody();
    for (const row of metric.series) {
      const entry = body.insertRow();
      entry.insertCell().textContent = formatDay(row.day);
      entry.insertCell().textContent = display(metric, row.value);
    }
    expandable.append(table);
    return expandable;
  }

  function chart(metric, range) {
    if (!metric.series.length) {
      return el('p', 'impact-empty impact-caption', 'Sin serie diaria para este indicador en el periodo seleccionado.');
    }
    const graph = el('div', 'impact-chart');
    graph.setAttribute('role', 'img');
    graph.setAttribute('aria-label', 'Evolución de ' + metric.label + ' por día');

    const firstDay = range.from || metric.series[0].day;
    const lastDay = range.to || metric.series.at(-1).day;
    const firstTime = dayTime(firstDay);
    const days = (dayTime(lastDay) - firstTime) / dayMs + 1;
    const maximum = metric.series.reduce((highest, row) => Math.max(highest, row.value), 1);
    graph.style.setProperty('--bar-width', 82 / days + '%');
    for (const row of metric.series) {
      const bar = el('div', 'impact-bar');
      const offset = (dayTime(row.day) - firstTime) / dayMs;
      bar.style.setProperty('--bar-position', (offset + .5) / days * 100 + '%');
      bar.style.setProperty('--bar-height', Math.max(.65, row.value / maximum * 84) + '%');
      bar.title = formatDay(row.day) + ' · ' + display(metric, row.value);
      if (days <= 31 && row.value > 0) bar.append(el('span', 'impact-bar-value', display(metric, row.value)));
      graph.append(bar);
    }
    const dates = el('div', 'impact-axis');
    dates.append(el('span', '', formatDay(firstDay)));
    if (firstDay !== lastDay) dates.append(el('span', '', formatDay(lastDay)));
    const view = el('div');
    view.append(graph, dates, valueTable(metric));
    return view;
  }

  function closeDetail(restoreFocus = false) {
    const previous = expanded;
    previous?.setAttribute('aria-expanded', 'false');
    previous?.removeAttribute('aria-controls');
    if (detailSlot) {
      detailSlot.hidden = true;
      detailSlot.replaceChildren();
    }
    expanded = null;
    detailSlot = null;
    if (restoreFocus) previous?.focus({ preventScroll: true });
  }

  function detail(metric, range) {
    const panel = el('section', 'impact-detail');
    panel.id = 'metric-detail';
    panel.setAttribute('aria-labelledby', 'metric-detail-title');
    const summary = el('div', 'impact-detail-head');
    const description = el('div');
    const title = el('h3', '', metric.label);
    title.id = 'metric-detail-title';
    title.tabIndex = -1;
    description.append(title, el('span', 'impact-caption', 'Periodo seleccionado'));
    const totals = el('div', 'impact-detail-total');
    const close = el('button', 'impact-detail-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Cerrar detalle');
    close.addEventListener('click', () => closeDetail(true));
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeDetail(true);
    });
    totals.append(el('strong', '', display(metric, metric.value)), close);
    summary.append(description, totals);

    panel.append(summary, chart(metric, range), el('p', 'impact-detail-note impact-caption', metric.note));
    if (metric.since) {
      const history = display(metric, metric.historical) + ' en el histórico del plan · Primer registro ' + formatDay(metric.since);
      panel.append(el('p', 'impact-detail-note impact-caption', history));
    }
    return { panel, title };
  }

  function activate(button, slot, metric, range) {
    const wasOpen = expanded === button;
    closeDetail();
    if (wasOpen) return;
    expanded = button;
    detailSlot = slot;
    const { panel, title } = detail(metric, range);
    expanded.setAttribute('aria-expanded', 'true');
    expanded.setAttribute('aria-controls', panel.id);
    slot.replaceChildren(panel);
    slot.hidden = false;
    title.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'nearest' });
  }

  function metricCard(metric, range, slot, subtitle) {
    const card = el('button', 'impact-card');
    card.type = 'button';
    card.setAttribute('aria-expanded', 'false');
    const title = el('span', 'impact-card-label', metric.label);
    const arrow = el('span', 'impact-card-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    const value = el('strong', metric.value == null ? 'impact-unavailable' : 'impact-value', display(metric, metric.value));
    if (subtitle) {
      const heading = el('span', 'impact-card-heading');
      heading.append(title, arrow);
      card.append(heading, value, el('span', 'impact-caption', subtitle));
      if (metric.id === 'interactions') card.classList.add('impact-card--accent');
    } else {
      card.append(title, value, arrow);
    }
    card.addEventListener('click', () => activate(card, slot, metric, range));
    return card;
  }

  function category(label, metrics, range, slot, heading = 'h2') {
    const section = el('section', 'impact-category');
    const grid = el('div', 'impact-rows');
    grid.append(...metrics.map(metric => metricCard(metric, range, slot)));
    section.append(el(heading, '', label), grid);
    return section;
  }

  function renderRecords(records) {
    const byLabel = new Map(records.map(record => [record.label, record]));
    const featured = Array.from(preferredRecords, ([label, shortLabel]) => {
      const record = byLabel.get(label);
      if (record?.value == null) return null;
      const card = el('div', 'impact-record');
      card.append(el('strong', 'impact-value', valueText.format(record.value)),
        el('span', '', shortLabel), el('span', 'impact-caption', formatDay(record.day)));
      return card;
    }).filter(Boolean);

    $('records').replaceChildren(...featured);
    $('records').hidden = featured.length === 0;
    $('minor-records').replaceChildren(...records.filter(record => !preferredRecords.has(record.label) || record.value == null).map(record => {
      const item = el('span', 'impact-caption');
      if (record.value == null) {
        item.textContent = record.label + ' · Sin registros';
      } else {
        item.append(el('strong', '', valueText.format(record.value)), ' ' + record.label, ' · ' + formatDay(record.day));
      }
      return item;
    }));
    $('minor-records').hidden = $('minor-records').childElementCount === 0;
  }

  function render(report) {
    closeDetail();
    const metrics = new Map(report.metrics.map(metric => [metric.id, metric]));
    const periodLabel = $('period').selectedOptions[0].textContent;
    const overviewCards = Object.entries(overview).map(([id, subtitle]) =>
      metricCard(metrics.get(id), report.range, $('overview-detail'), subtitle || periodLabel));
    $('overview').replaceChildren(...overviewCards);

    const order = [...reach, 'reactions', 'sponsorImpressions', 'presentationHours'];
    const supporting = [...new Set([...order, ...report.groups.flatMap(group => group.metrics)])]
      .filter(id => !Object.hasOwn(overview, id)).map(id => metrics.get(id));
    const isPending = metric => metric.state === 'pending' || metric.state === 'integration';
    const prepared = supporting.filter(metric => !isPending(metric));
    const groups = [
      ['Alcance', prepared.filter(metric => reach.includes(metric.id))],
      ['Participación', prepared.filter(metric => !reach.includes(metric.id))],
      ['En preparación', supporting.filter(isPending)]
    ];
    $('groups').replaceChildren(...groups.filter(([, items]) => items.length)
      .map(([label, items]) => category(label, items, report.range, $('groups-detail'))));
    $('more').replaceChildren(...report.details.map(group =>
      category(group.label, group.metrics.map(id => metrics.get(id)), report.range, $('more-detail'), 'h3')));
    renderRecords(report.records);

    const plan = $('plan');
    const previous = plan.value;
    plan.replaceChildren(new Option('Todos', ''), ...report.plans.map(item => new Option(item.label, item.id)));
    if ([...plan.options].some(option => option.value === previous)) plan.value = previous;
    $('dashboard').hidden = false;
    $('feedback').textContent = 'Actualizado ' + timeText.format(new Date(report.refreshedAt)) + ' (CDMX)';
    $('coverage').hidden = !report.metrics.some(metric => metric.state === 'partial');
  }

  function params() {
    const selected = new URLSearchParams(new FormData(form));
    if (!selected.get('plan')) selected.delete('plan');
    if (selected.get('period') !== 'custom') {
      selected.delete('from');
      selected.delete('to');
    }
    return selected;
  }

  async function load() {
    pending?.abort();
    const request = new AbortController();
    pending = request;
    const search = params().toString();
    $('dashboard').setAttribute('aria-busy', 'true');
    $('export').hidden = true;
    $('coverage').hidden = true;
    $('feedback').textContent = 'Cargando estadísticas de Beta…';
    try {
      const response = await fetch(api + '?' + search, { signal: request.signal });
      if (response.status === 401 || response.status === 403) throw new Error('Inicia sesión como administrador de IMMERSA para consultar estas estadísticas.');
      const report = await response.json();
      if (!response.ok) throw new Error(report.error || 'No se pudieron cargar las estadísticas.');
      render(report);
      $('export').href = api + '.xlsx?' + search;
      $('export').hidden = false;
    } catch (error) {
      if (error.name !== 'AbortError') {
        $('dashboard').hidden = true;
        $('feedback').textContent = error.message;
      }
    } finally {
      if (pending === request) $('dashboard').removeAttribute('aria-busy');
    }
  }

  function updatePeriod() {
    const custom = $('period').value === 'custom';
    $('dates').hidden = !custom;
    $('from').required = $('to').required = custom;
    if (custom) $('from').focus();
    else void load();
  }

  form.addEventListener('submit', event => { event.preventDefault(); void load(); });
  $('period').addEventListener('change', updatePeriod);
  $('plan').addEventListener('change', () => { if (form.checkValidity()) void load(); });
  void load();
})();
