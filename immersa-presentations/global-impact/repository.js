const { createHash } = require('node:crypto');
const { formatDataDate } = require('../data-time');
const { sourcePage, sourceNames } = require('./sources');

const ACTIONS = ['reactions', 'questions', 'pollAnswers', 'triviaAnswers', 'assessmentAnswers', 'raffleEntries', 'sponsorClicks'];
const INTERVAL_MS = 5 * 60_000;
const OVERLAP_MS = 24 * 60 * 60_000;

function opaqueKey(environment, type, id) {
  return createHash('sha256').update(JSON.stringify([environment, type, id])).digest('hex');
}

function factsFor(environment, name, row) {
  const { id, at, plan, deck, ...values } = row;
  const day = formatDataDate(at).slice(0, 10);
  const sourceKey = opaqueKey(environment, name, id);
  const planKey = String(plan || '').toLowerCase().replaceAll('_', '-');
  // Keep the audience denominator where we have evidence of attendance collection.
  if (values.attendance > 0) values.measuredAudiences = 1;
  if (!values.measuredAudiences) values.attendance = null;
  const subject = deck ? opaqueKey(environment, 'deck-use', deck) : null;
  if (subject) values.deckUse = 1;
  return Object.entries(values)
    .filter(([metric, value]) => value != null && (Number(value) > 0 ||
      ['attendance', 'sessionPeak', 'presentationHours', 'verifiedAccounts'].includes(metric)))
    .map(([metric, value]) => [environment, metric, sourceKey, day, planKey, Number(value), metric === 'deckUse' ? subject : null]);
}

async function transaction(pool, work) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const result = await work(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback().catch(() => {});
    throw error;
  } finally {
    connection.release();
  }
}

class GlobalImpactRepository {
  constructor(pool, environment) {
    this.pool = pool;
    this.environment = environment;
  }

  async save(connection, name, rows) {
    const facts = rows.flatMap(row => factsFor(this.environment, name, row));
    if (!facts.length) return;
    const days = [...new Set(facts.map(fact => fact[3]))].sort();
    await connection.query('INSERT IGNORE INTO global_impact_dirty_days (environment, day) VALUES ?',
      [days.map(day => [this.environment, day])]);
    await connection.query(
      `INSERT INTO global_impact_facts (environment, metric, source_key, day, plan, value, subject_key)
       VALUES ? ON DUPLICATE KEY UPDATE
         plan = IF(plan = '', VALUES(plan), plan),
         value = GREATEST(value, VALUES(value))`, [facts]
    );
  }

  async capture(name, scope, connection = null) {
    let after;
    for (;;) {
      const rows = await sourcePage(connection || this.pool, name, { ...scope, after });
      if (connection) await this.save(connection, name, rows);
      else await transaction(this.pool, executor => this.save(executor, name, rows));
      if (rows.length < 100) break;
      after = rows.at(-1).id;
    }
  }

  async preserve(connection, kind, id) {
    if (kind === 'deck') {
      await this.capture('decks', { id }, connection);
      await this.capture('sessions', { deck: id }, connection);
    } else if (kind === 'sessionHistory') {
      await this.capture('sessions', { deck: id }, connection);
    } else if (kind === 'account') {
      await this.capture('accounts', { id }, connection);
      await this.capture('referrals', { id }, connection);
    }
  }

  async rollup() {
    for (;;) {
      const advanced = await transaction(this.pool, async connection => {
        const [[row]] = await connection.execute(
          'SELECT day FROM global_impact_dirty_days WHERE environment = ? ORDER BY day LIMIT 1 FOR UPDATE',
          [this.environment]
        );
        if (!row) return false;
        const scope = [this.environment, row.day];
        // Collect the measurement before the write so rollups don't take read locks on fact rows.
        const [daily] = await connection.execute(
          `SELECT day, plan, metric, SUM(value) AS total, MAX(value) AS highest
           FROM global_impact_facts WHERE environment = ? AND day = ? AND metric <> 'deckUse'
           GROUP BY day, plan, metric
           UNION ALL
           SELECT day, plan, 'interactions', SUM(actions), MAX(actions)
           FROM (
             SELECT day, plan, source_key, SUM(value) AS actions FROM global_impact_facts
             WHERE environment = ? AND day = ? AND metric IN (${ACTIONS.map(() => '?').join(',')})
             GROUP BY day, plan, source_key
           ) activity GROUP BY day, plan`, [...scope, ...scope, ...ACTIONS]
        );
        await connection.execute('DELETE FROM global_impact_daily WHERE environment = ? AND day = ?', scope);
        if (daily.length) await connection.query(
          'INSERT INTO global_impact_daily (environment, day, plan, metric, total, highest) VALUES ?',
          [daily.map(item => [this.environment, item.day, item.plan, item.metric, item.total, item.highest])]
        );
        await connection.execute('DELETE FROM global_impact_dirty_days WHERE environment = ? AND day = ?', scope);
        return true;
      });
      if (!advanced) return;
    }
  }

  async refresh(now = new Date()) {
    const [state] = await this.pool.execute('SELECT refreshed_at FROM global_impact_imports WHERE environment = ?', [this.environment]);
    const cutoff = state[0] ? new Date(new Date(state[0].refreshed_at).getTime() - OVERLAP_MS) : null;
    for (const name of sourceNames) await this.capture(name, { cutoff });
    await this.rollup();
    await this.pool.execute(
      `INSERT INTO global_impact_imports (environment, refreshed_at) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE refreshed_at = GREATEST(refreshed_at, VALUES(refreshed_at))`,
      [this.environment, now]
    );
  }

  start() {
    let running = false;
    const refresh = async () => {
      if (running) return;
      running = true;
      try { await this.refresh(); }
      catch (error) { console.error('[global-impact] refresh failed', error.code || error.name); }
      finally { running = false; }
    };
    setTimeout(refresh, 5000).unref();
    setInterval(refresh, INTERVAL_MS).unref();
  }

  async report(range) {
    return transaction(this.pool, async connection => {
      const planScope = range.plan == null ? '' : ' AND plan = ?';
      const scope = range.plan == null ? [this.environment] : [this.environment, range.plan];
      const [daily] = await connection.execute(
        `SELECT day, metric, SUM(total) AS total, MAX(highest) AS highest
         FROM global_impact_daily WHERE environment = ?${planScope}
         GROUP BY day, metric ORDER BY day`, scope
      );
      const [plans] = await connection.execute(
        'SELECT DISTINCT plan FROM global_impact_daily WHERE environment = ? ORDER BY plan', [this.environment]
      );
      const rangeFilter = range.from ? ' AND day BETWEEN ? AND ?' : '';
      const period = range.from ? [range.from, range.to] : [];
      const [[decks]] = await connection.execute(
        `SELECT COUNT(DISTINCT subject_key) AS total,
           COUNT(DISTINCT ${range.from ? 'IF(day BETWEEN ? AND ?, subject_key, NULL)' : 'subject_key'}) AS selected,
           MIN(day) AS since
         FROM global_impact_facts WHERE environment = ? AND metric = 'deckUse'${planScope}`, [...period, ...scope]
      );
      const [usedDecksDaily] = await connection.execute(
        `SELECT day, COUNT(DISTINCT subject_key) AS total
         FROM global_impact_facts WHERE environment = ? AND metric = 'deckUse'${planScope}${rangeFilter}
         GROUP BY day ORDER BY day`, [...scope, ...period]
      );
      const [[state]] = await connection.execute('SELECT refreshed_at FROM global_impact_imports WHERE environment = ?', [this.environment]);
      return { daily, decks, usedDecksDaily, plans: plans.map(row => row.plan), refreshedAt: state?.refreshed_at ?? null };
    });
  }
}

module.exports = { GlobalImpactRepository, factsFor };
