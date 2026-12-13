const assert = require('node:assert/strict');
const { PassThrough } = require('node:stream');
const { test } = require('node:test');
const ExcelJS = require('exceljs');
const { factsFor } = require('../global-impact/repository');
const { parseRange, buildReport } = require('../global-impact/report');
const { writeWorkbook } = require('../global-impact/http');

const now = new Date('2026-12-13T03:00:00Z');
const row = (day, metric, total, highest = total) => ({ day, metric, total, highest });
const fixture = {
  daily: [
    row('2026-10-04', 'attendance', 90, 73),
    row('2026-10-04', 'measuredAudiences', 2),
    row('2026-12-12', 'attendance', 10, 8),
    row('2026-12-12', 'measuredAudiences', 2),
    row('2026-12-12', 'presentationHours', 5400, 3600),
    row('2026-12-12', 'closedPresentations', 2)
  ],
  plans: ['speaker-pro', ''],
  decks: { since: '2026-10-04', total: 2, selected: 1 },
  usedDecksDaily: [{ day: '2026-12-12', total: 1 }],
  refreshedAt: now
};

test('Impact reports use Mexico City days and reject invalid ranges and repeated filters', () => {
  assert.deepEqual(parseRange({ period: '7d', plan: '__unknown' }, now), {
    period: '7d', from: '2026-12-06', to: '2026-12-12', plan: ''
  });
  assert.throws(() => parseRange({ period: ['7d'] }, now), { statusCode: 400 });
  assert.throws(() => parseRange({ period: 'custom', from: '2026-11-31', to: '2026-12-10' }, now), { statusCode: 400 });
  assert.throws(() => parseRange({ period: 'today', plan: ['free', 'speaker'] }, now), { statusCode: 400 });
});

test('Impact facts require measured evidence and retain stable opaque keys per environment', () => {
  const source = { id: '4001', deck: 'demo', plan: 'SPEAKER_PRO', at: now, attendance: 0, measuredAudiences: 0, presentations: 1 };
  const first = factsFor('cloud-beta', 'sessions', source);
  assert.deepEqual(first.map(fact => fact[1]), ['presentations', 'deckUse']);
  assert.equal(first[0][3], '2026-12-12');
  assert.equal(first[0][4], 'speaker-pro');
  assert.notEqual(first[0][2], source.id);
  assert.equal(first[0][2], factsFor('cloud-beta', 'sessions', { ...source })[0][2]);
  assert.notEqual(first[0][2], factsFor('main', 'sessions', source)[0][2]);
  assert.equal(factsFor('cloud-beta', 'sessions', { ...source, attendance: 3 }).find(fact => fact[1] === 'measuredAudiences')[5], 1);
});

test('Impact keeps historical records with filters and exports numeric values and payment status', async () => {
  const report = buildReport(fixture, parseRange({ period: 'today' }, now));
  const value = id => report.metrics.find(metric => metric.id === id);
  assert.equal(value('attendance').label, 'Participantes acumulados');
  assert.equal(value('averageAttendance').label, 'Promedio de participantes');
  assert.equal(value('attendance').historical, 100);
  assert.equal(value('attendance').value, 10);
  assert.equal(value('averageAttendance').historical, 25);
  assert.equal(value('averageAttendance').value, 5);
  assert.equal(value('presentationHours').value, 1.5);
  assert.equal(value('averageDuration').value, 45);
  assert.equal(value('sales').state, 'integration');
  assert.equal(value('sales').value, null);
  assert.deepEqual(report.records[0], { label: 'Mayor número de participantes en una sesión', value: 73, day: '2026-10-04' });
  assert.deepEqual(report.records.at(-1), { label: 'Mayor total de participantes acumulados en un día', value: 90, day: '2026-10-04' });

  const stream = new PassThrough();
  const chunks = [];
  stream.on('data', chunk => chunks.push(chunk));
  await writeWorkbook(report, stream);
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(Buffer.concat(chunks));
  const rows = workbook.getWorksheet('Indicadores').getSheetValues();
  const participation = rows.find(cells => cells?.[1] === 'Participantes acumulados');
  const sales = rows.find(cells => cells?.[1] === 'Ventas de Live Shopping');
  assert.equal(participation[2], 10);
  assert.equal(participation[3], 100);
  assert.equal(sales[2], undefined);
  assert.equal(sales[5], 'Pendiente de integración');
});
