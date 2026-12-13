(() => {
  const api = '/api/admin/global-impact';
  const overview = { label: 'En resumen', metrics: ['presentations', 'attendance', 'interactions'] };
  const $ = id => document.getElementById(id);
  const form = $('filters');
  const valueText = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 });
  const dateText = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeZone: 'UTC' });
  const timeText = new Intl.DateTimeFormat('es-MX', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Mexico_City' });
  const labels = {
    pending: 'Pendiente de medición',
    integration: 'Pendiente de integración',
    unavailable: 'Sin datos registrados',
    partial: 'Cobertura parcial'
  };

  let pending;
  let chartObserver;
  let expanded;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function formattedDate(day) {
    return dateText.format(new Date(day + 'T12:00:00Z'));
  }

  function display(metric, value) {
    if (value == null) return '—';
    const unit = { hours: ' h', minutes: ' min' }[metric.unit] || '';
    return valueText.format(value) + unit;
  }

  function plot(canvas, series) {
    const ratio = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = 204;
    if (!width) return;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
    const left = 46;
    const right = width - 12;
    const top = 20;
    const bottom = 157;
    const maximum = Math.max(1, ...series.map(row => row.value));
    ctx.font = '11px system-ui';
    ctx.fillStyle = '#5c5770';
    ctx.strokeStyle = '#e7e1ef';
    for (let i = 0; i <= 4; i++) {
      const y = bottom - (bottom - top) * i / 4;
      ctx.beginPath();
      ctx.moveTo(left, y);
      ctx.lineTo(right, y);
      ctx.stroke();
      ctx.fillText(valueText.format(maximum * i / 4), 0, y + 4, left - 7);
    }
    const points = series.map(row => ({
      day: Number(new Date(row.day + 'T00:00:00Z')),
      y: bottom - (bottom - top) * row.value / maximum
    }));
    const span = points.at(-1).day - points[0].day;
    const x = point => span ? left + (right - left) * (point.day - points[0].day) / span : (left + right) / 2;
    ctx.beginPath();
    points.forEach((point, i) => i ? ctx.lineTo(x(point), point.y) : ctx.moveTo(x(point), point.y));
    ctx.strokeStyle = '#7837c6';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (points.length < 24) {
      ctx.fillStyle = '#7837c6';
      for (const point of points) {
        ctx.beginPath();
        ctx.arc(x(point), point.y, 3, 0, 2 * Math.PI);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#5c5770';
    ctx.fillText(formattedDate(series[0].day), left, 184);
    if (span && width > 250) {
      ctx.textAlign = 'right';
      ctx.fillText(formattedDate(series.at(-1).day), right, 184);
    }
  }

  function detail(metric) {
    const panel = el('div', 'impact-detail');
    panel.id = 'metric-detail';
    const summary = el('div', 'impact-detail-summary');
    const description = el('div');
    description.append(el('h3', '', metric.label), el('p', '', metric.note));
    const totals = el('div');
    totals.append(el('strong', '', display(metric, metric.historical)), el('span', '', 'Histórico del filtro de plan'));
    summary.append(description, totals);
    panel.append(summary);
    if (metric.since) panel.append(el('p', 'impact-caption', 'Primer registro: ' + formattedDate(metric.since)));
    if (metric.series.length) {
      const chart = el('canvas', 'impact-chart');
      chart.setAttribute('role', 'img');
      chart.setAttribute('aria-label', 'Evolución de ' + metric.label);
      panel.append(chart);
      chartObserver = new ResizeObserver(() => plot(chart, metric.series));
      chartObserver.observe(chart);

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
        entry.insertCell().textContent = formattedDate(row.day);
        entry.insertCell().textContent = display(metric, row.value);
      }
      expandable.append(table);
      panel.append(expandable);
    } else if (metric.state === 'partial') {
      panel.append(el('p', 'impact-caption', 'Sin registros en el periodo seleccionado.'));
    }
    return panel;
  }

  function activate(button, section, metric) {
    const wasOpen = expanded === button;
    expanded?.setAttribute('aria-expanded', 'false');
    expanded?.removeAttribute('aria-controls');
    chartObserver?.disconnect();
    $('metric-detail')?.remove();
    expanded = wasOpen ? null : button;
    if (expanded) {
      expanded.setAttribute('aria-expanded', 'true');
      expanded.setAttribute('aria-controls', 'metric-detail');
      section.append(detail(metric));
    }
  }

  function metricGroup(group, metrics, style = 'standard') {
    const section = el('section', 'impact-section impact-section--' + style);
    section.append(el(style === 'compact' ? 'h3' : 'h2', '', group.label));
    const grid = el('div', 'impact-grid');
    for (const id of group.metrics) {
      const metric = metrics.get(id);
      const card = el('button', 'impact-card');
      card.type = 'button';
      card.dataset.state = metric.state;
      card.setAttribute('aria-expanded', 'false');
      const title = el('span', 'impact-card-heading');
      const arrow = el('span', 'impact-card-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      title.append(el('span', 'impact-card-label', metric.label), arrow);
      card.append(title);
      if (metric.state === 'partial') {
        card.append(el('strong', 'impact-value', display(metric, metric.value)));
        card.append(el('span', 'impact-caption', labels.partial));
      } else {
        card.append(el('span', 'impact-unavailable', labels[metric.state]));
      }
      card.addEventListener('click', () => activate(card, section, metric));
      grid.append(card);
    }
    section.append(grid);
    return section;
  }

  function render(report) {
    chartObserver?.disconnect();
    expanded = null;
    const metrics = new Map(report.metrics.map(metric => [metric.id, metric]));
    $('overview').replaceChildren(metricGroup(overview, metrics, 'overview'));
    $('groups').replaceChildren(...report.groups.map(group => metricGroup({
      ...group,
      metrics: group.metrics.filter(id => !overview.metrics.includes(id))
    }, metrics)));
    $('more').replaceChildren(...report.details.map(group => metricGroup(group, metrics, 'compact')));
    $('records').replaceChildren(...report.records.map(record => {
      const card = el('div', 'impact-record');
      card.append(el('span', 'impact-card-label', record.label));
      card.append(record.value === null
        ? el('span', 'impact-unavailable', 'Sin registros disponibles')
        : el('strong', 'impact-value', valueText.format(record.value)));
      if (record.day) card.append(el('span', 'impact-caption', formattedDate(record.day)));
      return card;
    }));
    const plan = $('plan');
    const previous = plan.value;
    plan.replaceChildren(new Option('Todos', ''), ...report.plans.map(item => new Option(item.label, item.id)));
    if ([...plan.options].some(option => option.value === previous)) plan.value = previous;
    $('dashboard').hidden = false;
    $('feedback').textContent = 'Datos actualizados ' + timeText.format(new Date(report.refreshedAt)) + ' · Hora de Ciudad de México';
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
