const ExcelJS = require('exceljs');
const { sheet } = require('../session-export');
const { formatDataDate } = require('../data-time');
const { parseRange, buildReport } = require('./report');

const coverage = {
  partial: 'Cobertura parcial',
  unavailable: 'Sin datos registrados',
  pending: 'Pendiente de medición',
  integration: 'Pendiente de integración'
};
const units = { hours: 'Horas', minutes: 'Minutos' };

async function writeWorkbook(report, stream) {
  const book = new ExcelJS.stream.xlsx.WorkbookWriter({ stream, useStyles: true });
  const info = sheet(book, 'Consulta', [['Campo', 'name', 30], ['Valor', 'value', 52]]);
  const plan = report.plans.find(item => item.id === (report.range.plan || '__unknown'));
  for (const [name, value] of [
    ['Entorno', 'Beta'], ['Zona horaria', report.timeZone],
    ['Fecha inicial', report.range.from ?? 'Histórico completo'], ['Fecha final', report.range.to ?? 'Histórico completo'],
    ['Plan', report.range.plan === null ? 'Todos' : plan?.label ?? report.range.plan],
    ['Datos actualizados', formatDataDate(report.refreshedAt)]
  ]) info.addRow({ name, value }).commit();

  const summary = sheet(book, 'Indicadores', [
    ['Indicador', 'name', 37], ['Periodo', 'value'], ['Histórico', 'historical'], ['Unidad', 'unit', 16],
    ['Cobertura', 'coverage', 26], ['Primer registro', 'since', 20], ['Cómo se mide', 'note', 65]
  ]);
  const timeline = sheet(book, 'Evolución', [['Indicador', 'name', 37], ['Fecha', 'day', 18], ['Valor', 'value'], ['Unidad', 'unit', 16]]);
  for (const metric of report.metrics) {
    const unit = units[metric.unit] ?? '';
    summary.addRow({ ...metric, name: metric.label, unit, coverage: coverage[metric.state] }).commit();
    for (const row of metric.series) timeline.addRow({ ...row, name: metric.label, unit }).commit();
  }
  const best = sheet(book, 'Récords', [['Récord', 'label', 51], ['Valor', 'value'], ['Fecha', 'day', 18]]);
  for (const record of report.records) best.addRow(record).commit();
  for (const page of [info, summary, timeline, best]) page.commit();
  await book.commit();
}

function createGlobalImpactHandlers(repository, commercialRepository) {
  async function response(req, res, asWorkbook) {
    res.set('Cache-Control', 'no-store');
    try {
      const range = parseRange(req.query);
      const [data, commercial] = await Promise.all([repository.report(range), commercialRepository.readCatalog()]);
      if (!data.refreshedAt) return res.status(503).json({ error: 'El histórico de Beta se está preparando. Vuelve a consultar en unos minutos.' });
      const report = buildReport(data, range, commercial.catalog);
      if (!asWorkbook) return res.json(report);
      res.type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
      res.attachment('IMMERSA-Global-Impact-Beta.xlsx');
      await writeWorkbook(report, res);
    } catch (error) {
      if (!error.statusCode) console.error('[global-impact] report failed', error.code || error.name);
      if (res.headersSent) return res.destroy(error);
      res.status(error.statusCode || 500).json({ error: error.statusCode ? error.message : 'No se pudo cargar Global Impact.' });
    }
  }
  return { json: (req, res) => response(req, res, false), excel: (req, res) => response(req, res, true) };
}

module.exports = { createGlobalImpactHandlers, writeWorkbook };
