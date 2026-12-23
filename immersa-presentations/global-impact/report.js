const { DEFAULT_TIME_ZONE, formatDataDate } = require('../data-time');

const groups = [
  { label: 'Alcance', metrics: ['accounts', 'decks', 'presentations', 'events', 'attendance'] },
  { label: 'Contenido y participantes', metrics: ['presentationHours', 'audienceHours', 'slidesShown', 'slideImpressions'] },
  { label: 'Participación', metrics: ['interactions', 'reactions', 'sponsorImpressions', 'streams'] },
  { label: 'Live Shopping', metrics: ['sales', 'gmv'] }
];

const details = [
  { label: 'Cuentas y crecimiento', metrics: ['newAccounts', 'verifiedAccounts', 'activeAccounts', 'recurringAccounts'] },
  { label: 'Presentaciones y participantes', metrics: ['usedDecks', 'averageDuration', 'averageAttendance', 'averagePermanence', 'storedSlides', 'downloads'] },
  { label: 'Interacciones registradas', metrics: ['questions', 'pollAnswers', 'triviaAnswers', 'assessmentAnswers', 'raffleEntries', 'sponsorClicks', 'referrals', 'pulseSessions'] },
  { label: 'Live Shopping', metrics: ['shopActivations', 'couponRedemptions', 'giftsDelivered', 'averageOrder', 'commissions'] }
];

function measured(label, note, unit = 'count') {
  return { label, note, unit, state: 'partial' };
}

function future(label, note = 'Requiere un nuevo registro en Beta.', state = 'pending') {
  return { label, note, state };
}

const payments = 'Disponible al conectar los pagos confirmados de Live Shopping.';
const metrics = {
  accounts: measured('Cuentas registradas', 'Altas conservadas en Beta y conteos preservados desde Global Impact.'),
  newAccounts: measured('Cuentas nuevas', 'Altas en el periodo seleccionado.'),
  verifiedAccounts: measured('Cuentas verificadas', 'Agrupadas por fecha de alta de la cuenta. La fuente conserva el estado de verificación.'),
  activeAccounts: future('Cuentas activas'),
  recurringAccounts: future('Cuentas recurrentes'),
  decks: measured('Decks creados', 'Altas conservadas en el catálogo y conteos preservados desde Global Impact.'),
  usedDecks: measured('Decks utilizados', 'Decks distintos con una presentación registrada en el rango. La gráfica muestra los Decks distintos de cada día.'),
  presentations: measured('Presentaciones realizadas', 'Sesiones con inicio de grabación en la fuente actual. Incluye pruebas y demos registradas.'),
  events: measured('Eventos realizados', 'Eventos de Event Hub con actividad iniciada. Se cuentan una vez, al inicio de su primera actividad.'),
  attendance: measured('Participantes acumulados', 'Cada persona cuenta una vez por sesión. Si participa en varias sesiones, cuenta una vez en cada una.'),
  presentationHours: measured('Horas de presentación', 'Tiempo entre el inicio de grabación y el cierre registrado. Incluye posibles pausas e inactividad.', 'hours'),
  averageDuration: measured('Duración promedio', 'Promedio entre las sesiones con grabación y cierre válido.', 'minutes'),
  averageAttendance: measured('Promedio de participantes', 'Promedio de participantes por sesión con registro de Público.', 'average'),
  averagePermanence: future('Permanencia promedio'),
  audienceHours: future('Horas-persona de conexión', 'Suma del tiempo de conexión de todos los participantes.'),
  slidesShown: future('Slides presentados'),
  slideImpressions: future('Impresiones de slides'),
  storedSlides: future('Slides almacenados', 'El inventario de slides requiere consolidar los manifiestos de los Decks.'),
  downloads: future('Slides descargados'),
  interactions: measured('Interacciones generadas', 'Reacciones, preguntas, respuestas, inscripciones a sorteos y clics en patrocinadores. Se atribuyen a la fecha de inicio de cada presentación.'),
  reactions: measured('Reacciones recibidas', 'Reacciones acumuladas por los colectores de cada sesión registrada.'),
  questions: measured('Preguntas recibidas', 'Preguntas vinculadas a sesiones registradas.'),
  pollAnswers: measured('Respuestas a encuestas', 'Respuestas registradas por participante y ejecución.'),
  triviaAnswers: measured('Respuestas a trivias', 'Preguntas contestadas en trivias registradas.'),
  assessmentAnswers: measured('Respuestas a evaluaciones', 'Preguntas contestadas en evaluaciones registradas.'),
  raffleEntries: measured('Participaciones en sorteos', 'Inscripciones registradas en cada sorteo.'),
  sponsorImpressions: measured('Impresiones de patrocinadores', 'Vistas registradas por participante y aparición de un banner.'),
  sponsorClicks: measured('Clics en patrocinadores', 'Clics registrados sobre un banner de patrocinador.'),
  referrals: measured('Altas por referidos', 'Cuentas con atribución registrada por Referidos.'),
  pulseSessions: measured('Sesiones con Pulse', 'Sesiones con registros persistidos de Pulse.'),
  streams: future('Live Streams realizados', 'Se medirá la salida efectiva de Speaker e Invitado a Pantalla.'),
  sales: future('Ventas de Live Shopping', payments, 'integration'),
  gmv: future('Monto total de ventas', payments, 'integration'),
  averageOrder: future('Ticket promedio', payments, 'integration'),
  commissions: future('Comisiones de IMMERSA', payments, 'integration'),
  shopActivations: future('Tiendas activadas'),
  couponRedemptions: future('Cupones sorpresa canjeados'),
  giftsDelivered: future('Regalos entregados')
};

const records = [
  { label: 'Mayor número de participantes en una sesión', metric: 'attendance', field: 'highest' },
  { label: 'Mayor número de conexiones simultáneas globales' },
  { label: 'Mayor pico simultáneo en una sesión', metric: 'sessionPeak', field: 'highest' },
  { label: 'Mayor número de reacciones en una sesión', metric: 'reactions', field: 'highest' },
  { label: 'Mayor número de interacciones en una sesión', metric: 'interactions', field: 'highest' },
  { label: 'Mayor número de presentaciones en un día', metric: 'presentations', field: 'total' },
  { label: 'Mayor total de participantes acumulados en un día', metric: 'attendance', field: 'total' }
];

function validDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function shiftDay(day, amount) {
  const date = new Date(day + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + amount);
  return date.toISOString().slice(0, 10);
}

function parseRange(query, now = new Date()) {
  const period = query.period ?? 'all';
  const today = formatDataDate(now).slice(0, 10);
  const plans = query.plan;
  if (plans !== undefined && (typeof plans !== 'string' || !/^(__unknown|[a-z0-9][a-z0-9-]{0,63})$/.test(plans))) {
    throw Object.assign(new Error('El plan seleccionado no es válido.'), { statusCode: 400 });
  }
  const plan = plans === '__unknown' ? '' : plans ?? null;
  const starts = { today, '7d': shiftDay(today, -6), '30d': shiftDay(today, -29), year: today.slice(0, 4) + '-01-01' };
  if (period === 'all') return { period, from: null, to: null, plan };
  if (typeof period === 'string' && Object.hasOwn(starts, period)) return { period, from: starts[period], to: today, plan };
  if (period === 'custom' && validDay(query.from) && validDay(query.to) && query.from <= query.to && query.to <= today) {
    return { period, from: query.from, to: query.to, plan };
  }
  throw Object.assign(new Error('Revisa las fechas del periodo.'), { statusCode: 400 });
}

function aggregate(rows, selector, field = 'total') {
  return rows.reduce((sum, row) => sum + Number(row[field]) * Number(selector(row)), 0);
}

function periodIncludes(range, day) {
  return !range.from || day >= range.from && day <= range.to;
}

function describe(rows, selected, range, input, id, definition) {
  if (definition.state !== 'partial') return { id, ...definition, since: null, value: null, historical: null, series: [] };
  const ratio = { averageDuration: ['presentationHours', 'closedPresentations', 60],
    averageAttendance: ['attendance', 'measuredAudiences', 1] }[id];
  const numerator = ratio?.[0] ?? id;
  const daily = selected.filter(row => row.metric === numerator);
  const history = rows.filter(row => row.metric === numerator);
  let since = history[0]?.day ?? null;
  let historical = since ? aggregate(history, () => true) : null;
  let value = since && (!range.to || range.to >= since) ? aggregate(daily, () => true) : null;
  let series = daily.map(row => ({ day: row.day, value: Number(row.total) }));
  if (ratio && since) {
    const denominators = rows.filter(row => row.metric === ratio[1]);
    const total = aggregate(denominators, () => true);
    const selectedTotal = aggregate(denominators, row => periodIncludes(range, row.day));
    historical = total ? historical / total / ratio[2] : null;
    value = selectedTotal ? value / selectedTotal / ratio[2] : null;
    const byDay = new Map(denominators.map(row => [row.day, Number(row.total)]));
    series = series.filter(row => byDay.get(row.day)).map(row => ({
      day: row.day, value: row.value / byDay.get(row.day) / ratio[2]
    }));
  }
  if (id === 'presentationHours') {
    historical = historical === null ? null : historical / 3600;
    value = value === null ? null : value / 3600;
    series = series.map(row => ({ day: row.day, value: row.value / 3600 }));
  }
  if (id === 'usedDecks') {
    since = input.decks.since;
    historical = since ? Number(input.decks.total) : null;
    value = since && (!range.to || range.to >= since) ? Number(input.decks.selected) : null;
    series = input.usedDecksDaily.map(row => ({ day: row.day, value: Number(row.total) }));
  }
  const state = since ? 'partial' : 'unavailable';
  return { id, ...definition, state, since, value, historical, series };
}

function bestRecord(daily, definition) {
  let best = null;
  for (const row of daily) {
    if (row.metric !== definition.metric) continue;
    const value = Number(row[definition.field]);
    if (!best || value > best.value) best = { value, day: row.day };
  }
  return { label: definition.label, value: best?.value ?? null, day: best?.day ?? null };
}

function buildReport(input, range, catalog) {
  const selected = input.daily.filter(row => periodIncludes(range, row.day));
  const labels = new Map([['', 'Sin dato'], ['events', 'Eventos'], ['demo-beta', 'Demo Beta']]);
  for (const product of catalog?.products ?? []) {
    labels.set(product.id, product.name);
    labels.set(`demo-${product.id}`, `Demo ${product.name}`);
    for (const plan of product.plans) labels.set(plan.id, plan.name);
  }
  return {
    range, timeZone: DEFAULT_TIME_ZONE, refreshedAt: input.refreshedAt, groups, details,
    plans: input.plans.map(key => ({ id: key || '__unknown', label: labels.get(key) ?? key })),
    metrics: Object.entries(metrics).map(([id, definition]) => describe(input.daily, selected, range, input, id, definition)),
    records: records.map(definition => bestRecord(input.daily, definition))
  };
}

module.exports = { buildReport, parseRange };
