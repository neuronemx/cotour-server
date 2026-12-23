const { officialSessionCondition } = require("../commercial/full-room");

const planAt = (workspace, time) => `COALESCE(
  (SELECT c.next_plan FROM workspace_plan_changes c WHERE c.workspace_id = ${workspace}.id
    AND c.created_at <= ${time} ORDER BY c.created_at DESC, c.id DESC LIMIT 1),
  (SELECT c.previous_plan FROM workspace_plan_changes c WHERE c.workspace_id = ${workspace}.id
    AND c.created_at > ${time} ORDER BY c.created_at, c.id LIMIT 1),
  ${workspace}.plan, '')`;

const sources = {
  accounts: {
    id: 'u.id',
    changes: '(u.createdAt >= ? OR u.updatedAt >= ?)',
    sql: `SELECT u.id AS id, u.createdAt AS at, ${planAt('w', 'u.createdAt')} AS plan,
      1 AS accounts, 1 AS newAccounts, (u.emailVerified = 1) AS verifiedAccounts
      FROM \`user\` u LEFT JOIN workspaces w ON w.personal_owner_user_id = u.id
      WHERE 1 = 1`
  },
  decks: {
    id: 'd.deck_id',
    changes: 'd.created_at >= ?',
    sql: `SELECT d.deck_id AS id, d.created_at AS at, ${planAt('w', 'd.created_at')} AS plan, 1 AS decks
      FROM decks d LEFT JOIN workspaces w ON w.id = d.workspace_id WHERE 1 = 1`
  },
  sessions: {
    id: 'p.id',
    deck: 'p.deck_id',
    changes: '(p.recording_started_at >= ? OR p.ended_at >= ? OR p.ended_at IS NULL)',
    sql: `SELECT p.id, p.recording_started_at AS at, p.deck_id AS deck,
      COALESCE(CONCAT('demo-', JSON_UNQUOTE(JSON_EXTRACT(cd.product_snapshot, '$.id'))),
        ${planAt('w', 'p.recording_started_at')}) AS plan,
      1 AS presentations,
      IF(p.ended_at >= p.recording_started_at, TIMESTAMPDIFF(SECOND, p.recording_started_at, p.ended_at), NULL) AS presentationHours,
      IF(p.ended_at >= p.recording_started_at, 1, NULL) AS closedPresentations,
      IF(p.engagement_started_at IS NOT NULL, 1, NULL) AS measuredAudiences,
      IF(p.audience_peak_count > 0 OR p.engagement_started_at IS NOT NULL, p.audience_peak_count, NULL) AS sessionPeak,
      (SELECT COUNT(*) FROM presentation_session_attendance a WHERE a.presentation_session_id = p.id) AS attendance,
      (SELECT SUM(r.reaction_count) FROM presentation_reaction_counts r WHERE r.presentation_session_id = p.id) AS reactions,
      (SELECT COUNT(q.id) FROM qna_rounds r JOIN qna_questions q ON q.qna_round_id = r.id
        WHERE r.presentation_session_id = p.id) AS questions,
      (SELECT COUNT(*) FROM presentation_poll_executions e JOIN presentation_poll_responses r ON r.poll_execution_id = e.id
        WHERE e.presentation_session_id = p.id) AS pollAnswers,
      (SELECT COUNT(*) FROM knowledge_activity_executions e JOIN knowledge_activity_answers a ON a.execution_id = e.id
        WHERE e.presentation_session_id = p.id AND e.category = 'contest') AS triviaAnswers,
      (SELECT COUNT(*) FROM knowledge_activity_executions e JOIN knowledge_activity_answers a ON a.execution_id = e.id
        WHERE e.presentation_session_id = p.id AND e.category = 'assessment') AS assessmentAnswers,
      (SELECT SUM(JSON_LENGTH(JSON_EXTRACT(r.snapshot_json, '$.entries'))) FROM presentation_raffles r
        WHERE r.presentation_session_id = p.id) AS raffleEntries,
      (SELECT COUNT(*) FROM presentation_banner_views b WHERE b.presentation_session_id = p.id) AS sponsorImpressions,
      (SELECT COUNT(*) FROM presentation_banner_clicks b WHERE b.presentation_session_id = p.id) AS sponsorClicks,
      IF(EXISTS(SELECT 1 FROM presentation_pulse_checkpoints c WHERE c.presentation_session_id = p.id), 1, NULL) AS pulseSessions
      FROM presentation_sessions p LEFT JOIN decks d ON d.deck_id = p.deck_id
      LEFT JOIN workspaces w ON w.id = d.workspace_id
      LEFT JOIN commercial_demo_sessions cd ON p.source_session_id = CONCAT('commercial_', cd.id)
      WHERE p.recording_started_at IS NOT NULL AND ${officialSessionCondition("p")}`
  },
  events: {
    id: 'h.workspace_id',
    changes: `EXISTS (SELECT 1 FROM event_live_sessions delta WHERE delta.event_workspace_id = h.workspace_id
      AND delta.started_at >= ?)`,
    sql: `SELECT h.workspace_id AS id, MIN(e.started_at) AS at, 'events' AS plan, 1 AS events
      FROM event_hubs h JOIN event_live_sessions e ON e.event_workspace_id = h.workspace_id
      WHERE e.status IN ('LIVE', 'FINISHED')`,
    group: ' GROUP BY h.workspace_id'
  },
  referrals: {
    id: 'a.user_id',
    changes: 'a.created_at >= ?',
    sql: `SELECT a.user_id AS id, a.created_at AS at, ${planAt('w', 'a.created_at')} AS plan, 1 AS referrals
      FROM referral_attributions a LEFT JOIN workspaces w ON w.personal_owner_user_id = a.user_id WHERE 1 = 1`
  }
};

async function sourcePage(executor, name, { cutoff, after, id, deck } = {}) {
  const { sql, group = '', ...source } = sources[name];
  const where = [];
  const parameters = [];
  if (cutoff) {
    where.push(source.changes);
    parameters.push(...Array(source.changes.split('?').length - 1).fill(cutoff));
  }
  if (after) { where.push(`${source.id} > ?`); parameters.push(after); }
  if (id) { where.push(`${source.id} = ?`); parameters.push(id); }
  if (deck) { where.push(`${source.deck} = ?`); parameters.push(deck); }
  const whereSql = where.length ? ' AND ' + where.join(' AND ') : '';
  const [rows] = await executor.execute(`${sql}${whereSql}${group} ORDER BY ${source.id} LIMIT 100`, parameters);
  return rows;
}

module.exports = { sourcePage, sourceNames: Object.keys(sources) };
