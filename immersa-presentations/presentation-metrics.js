const { createHash } = require("node:crypto");
const { officialSessionCondition } = require("./commercial/full-room");
const OPEN_POLL_MARKER = "__immersa_open_text__";
const openAnswerOptionId = (response) => "__immersa_text_" + response.revision;

function text(value) {
  return String(value || "").trim();
}

function date(value) {
  const parsed = value ? new Date(value) : new Date();
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function pollExecutionId(presentationSessionId, active) {
  const hex = createHash("sha256")
    .update([text(presentationSessionId), text(active?.id), date(active?.launchedAt).toISOString()].join("::"))
    .digest("hex");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

class PresentationMetricsRepository {
  constructor(pool, options = {}) {
    if (!pool?.execute) throw new Error("A MySQL pool is required for presentation metrics");
    this.pool = pool;
    this.createPollExecutionId = options.createPollExecutionId || pollExecutionId;
  }

  async activeLiveSession({ deckId, sourceSessionId, sessionId }) {
    const [rows] = await this.pool.execute(
      `SELECT id
       FROM presentation_sessions
       WHERE deck_id = ? AND source_session_id = ?
         AND recording_started_at IS NOT NULL AND ended_at IS NULL
       ORDER BY recording_started_at DESC, id DESC
       LIMIT 1`,
      [text(deckId), text(sourceSessionId || sessionId)]
    );
    return rows?.[0]?.id ? String(rows[0].id) : null;
  }

  async hasLiveDeckSession(deckId) {
    const [rows] = await this.pool.execute(
      `SELECT id FROM presentation_sessions
       WHERE deck_id = ? AND recording_started_at IS NOT NULL AND ended_at IS NULL
       LIMIT 1`,
      [text(deckId)]
    );
    return Boolean(rows?.length);
  }

  async recordAudienceSnapshot({ presentationSessionId, audience = [], connectedCount = 0 }) {
    const sessionId = text(presentationSessionId);
    if (!sessionId) return;
    const attendees = new Map((audience || []).map((item) => [text(item?.audienceId || item), item?.locale === 'en' ? 'en' : 'es']).filter(([id]) => id));
    if (attendees.size) {
      const placeholders = [...attendees].map(() => "(?, ?, ?)").join(", ");
      await this.pool.execute(
        `INSERT INTO presentation_session_attendance (presentation_session_id, audience_id, locale)
         VALUES ${placeholders}
         ON DUPLICATE KEY UPDATE locale = VALUES(locale)`,
        [...attendees].flatMap(([audienceId, locale]) => [sessionId, audienceId, locale])
      );
    }
    for (const attendee of audience || []) {
      if (!attendee?.audienceId || !attendee.name) continue;
      await this.pool.execute(
        `UPDATE presentation_session_attendance
         SET display_name = ?, email = COALESCE(NULLIF(?, ''), email), phone = COALESCE(NULLIF(?, ''), phone),
             company = COALESCE(NULLIF(?, ''), company), terms_url = COALESCE(?, terms_url),
             terms_accepted_at = COALESCE(?, terms_accepted_at)
         WHERE presentation_session_id = ? AND audience_id = ?`,
        [String(attendee.name).slice(0, 120), attendee.email || "", attendee.phone || "", attendee.company || "",
          attendee.termsUrl || null, attendee.termsAcceptedAt || null, sessionId, attendee.audienceId]
      );
    }
    await this.pool.execute(
      `UPDATE presentation_sessions
       SET audience_peak_count = GREATEST(audience_peak_count, ?),
           engagement_started_at = COALESCE(engagement_started_at, CURRENT_TIMESTAMP(3))
       WHERE id = ?`,
      [Math.max(Number(connectedCount) || 0, attendees.size), sessionId]
    );
  }

  async recordAudienceConnection(context, audience, connectedCount) {
    const presentationSessionId = await this.activeLiveSession(context);
    if (!presentationSessionId) return false;
    await this.recordAudienceSnapshot({ presentationSessionId, audience: [audience], connectedCount });
    return true;
  }

  async ensurePollExecution(presentationSessionId, active) {
    if (!presentationSessionId || !active?.id || !active?.launchedAt) return null;
    const executionId = this.createPollExecutionId(presentationSessionId, active);
    const launchedAt = date(active.launchedAt);
    await this.pool.execute(
      `INSERT INTO presentation_poll_executions
         (id, presentation_session_id, interaction_id, title, prompt, launched_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE title = VALUES(title), prompt = VALUES(prompt)`,
      [executionId, presentationSessionId, text(active.id), text(active.title) || "Encuesta", text(active.prompt) || "Encuesta", launchedAt]
    );
    return executionId;
  }

  async recordReactionSnapshot({ presentationSessionId, collectorId, counts }) {
    await this.pool.execute(
      `INSERT INTO presentation_reaction_counts (presentation_session_id, collector_id, emoji, reaction_count)
       VALUES (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE reaction_count = GREATEST(reaction_count, VALUES(reaction_count))`,
      ["❤️", "👏", "🔥"].flatMap((emoji) => [text(presentationSessionId), text(collectorId), emoji, Math.max(0, Number(counts[emoji]) || 0)])
    );
  }

  async recordAudienceReactions({ presentationSessionId, collectorId, audience }) {
    if (!audience.length) return;
    const values = audience.flatMap(([audienceId, counts]) => Object.entries(counts).map(([emoji, count]) =>
      [presentationSessionId, collectorId, audienceId, emoji, count]));
    for (let offset = 0; offset < values.length; offset += 300) {
      const batch = values.slice(offset, offset + 300);
      await this.pool.execute(
        `INSERT INTO presentation_audience_reactions
           (presentation_session_id, collector_id, audience_id, emoji, reaction_count)
         VALUES ${batch.map(() => "(?, ?, ?, ?, ?)").join(",")}
         ON DUPLICATE KEY UPDATE reaction_count = GREATEST(reaction_count, VALUES(reaction_count))`, batch.flat()
      );
    }
  }

  async recordBannerEvent(context, mention, kind, eventId) {
    const [sessions] = await this.pool.execute(
      `SELECT id FROM presentation_sessions WHERE deck_id = ? AND source_session_id = ?
       AND recording_started_at <= ? AND ended_at IS NULL ORDER BY recording_started_at DESC LIMIT 1`,
      [context.deckId, context.sessionId, new Date(mention.shown_at)]
    );
    const id = sessions[0]?.id;
    if (!id) return false;
    await this.pool.execute(
      `INSERT IGNORE INTO presentation_banner_views
       (presentation_session_id, display_id, audience_id, brand_id, brand_name, target_url)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, mention.display_id, context.audienceId, mention.id, mention.name, mention.target_url]
    );
    if (kind === "click") {
      await this.pool.execute(
        `INSERT IGNORE INTO presentation_banner_clicks
         (presentation_session_id, event_id, display_id, audience_id) VALUES (?, ?, ?, ?)`,
        [id, eventId, mention.display_id, context.audienceId]
      );
    }
    return true;
  }

  async recordPollSnapshot({ presentationSessionId, snapshot, closedAt = null }) {
    const active = snapshot?.active;
    if (!active) return false;
    const executionId = await this.ensurePollExecution(text(presentationSessionId), active);
    if (!executionId) return false;
    const open = active.responseFormat === "text";
    const responses = snapshot.responses || [];
    // Use the existing normalized answer values and retain the most recent choice per participant.
    const options = open
      ? [{ id: OPEN_POLL_MARKER, label: "Pregunta abierta" }, ...responses.map(response => ({ id: openAnswerOptionId(response), label: response.text }))]
      : active.options || [];
    for (const [index, option] of options.entries()) {
      if (!option?.id) continue;
      await this.pool.execute(
        `INSERT INTO presentation_poll_options (poll_execution_id, option_id, label, sort_order)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE label = VALUES(label), sort_order = VALUES(sort_order)`,
        [executionId, text(option.id), text(option.label), index]
      );
    }
    for (const response of responses) {
      const optionId = open ? openAnswerOptionId(response) : response?.optionId;
      if (!response?.audienceId || !optionId) continue;
      await this.pool.execute(
        `INSERT INTO presentation_poll_responses
           (poll_execution_id, audience_id, option_id, submitted_at)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           option_id = IF(VALUES(submitted_at) >= submitted_at, VALUES(option_id), option_id),
           submitted_at = GREATEST(VALUES(submitted_at), submitted_at)`,
        [executionId, text(response.audienceId), text(optionId), date(response.submittedAt)]
      );
    }
    if (closedAt) {
      await this.pool.execute(
        `UPDATE presentation_poll_executions
         SET closed_at = COALESCE(closed_at, ?)
         WHERE id = ?`,
        [date(closedAt), executionId]
      );
    }
    return true;
  }

  async recordPollForContext(context, snapshot, closedAt = null) {
    const presentationSessionId = await this.activeLiveSession(context);
    if (!presentationSessionId) return false;
    return this.recordPollSnapshot({ presentationSessionId, snapshot, closedAt });
  }

  async listDeckSessions(deckId, { includePulse = false, includeRehearsals = false } = {}) {
    const [sessionRows] = await this.pool.execute(
      `SELECT ps.id, ps.source_session_id, ps.recording_started_at, ps.ended_at,
              TIMESTAMPDIFF(SECOND, ps.recording_started_at, COALESCE(ps.ended_at, CURRENT_TIMESTAMP(3))) AS duration_seconds,
              ps.audience_peak_count,
              (SELECT COUNT(*)
               FROM presentation_session_attendance psa
               WHERE psa.presentation_session_id = ps.id) AS participant_count,
              (SELECT COUNT(*) FROM presentation_session_attendance psa
               WHERE psa.presentation_session_id = ps.id AND psa.locale = 'es') AS participant_count_es,
              (SELECT COUNT(*) FROM presentation_session_attendance psa
               WHERE psa.presentation_session_id = ps.id AND psa.locale = 'en') AS participant_count_en
              ${includePulse ? `, EXISTS (
                SELECT 1 FROM presentation_pulse_checkpoints pc WHERE pc.presentation_session_id = ps.id
              ) AS has_pulse` : ""}
       FROM presentation_sessions ps
       WHERE ps.deck_id = ? AND ps.recording_started_at IS NOT NULL
       ${includeRehearsals ? "" : "AND " + officialSessionCondition("ps")}
       ORDER BY ps.recording_started_at DESC, ps.id DESC
       LIMIT 100`,
      [text(deckId)]
    );
    if (!sessionRows.length) return [];
    const sessionIds = sessionRows.map((row) => String(row.id));
    const placeholders = sessionIds.map(() => "?").join(",");
    const [supplementRows] = await this.pool.execute(
      `SELECT presentation_session_id, details FROM presentation_session_supplements
       WHERE presentation_session_id IN (${placeholders})`, sessionIds
    );
    const supplements = new Map((supplementRows || []).map(row => [
      String(row.presentation_session_id), typeof row.details === "string" ? JSON.parse(row.details) : row.details
    ]));
    const [pollRows] = await this.pool.execute(
      `SELECT pe.id, pe.presentation_session_id, pe.interaction_id, pe.title, pe.prompt,
              pe.launched_at, pe.closed_at, po.option_id, po.label, po.sort_order,
              COUNT(pr.audience_id) AS response_count
       FROM presentation_poll_executions pe
       LEFT JOIN presentation_poll_options po ON po.poll_execution_id = pe.id
       LEFT JOIN presentation_poll_responses pr
         ON pr.poll_execution_id = po.poll_execution_id AND pr.option_id = po.option_id
       WHERE pe.presentation_session_id IN (${placeholders})
       GROUP BY pe.id, pe.presentation_session_id, pe.interaction_id, pe.title, pe.prompt,
                pe.launched_at, pe.closed_at, po.option_id, po.label, po.sort_order
       ORDER BY pe.launched_at, pe.id, po.sort_order`,
      sessionIds
    );
    const [qnaRows] = await this.pool.execute(
      `SELECT qr.presentation_session_id,
              COUNT(q.id) AS questions_received,
              COUNT(q.projected_at) AS questions_projected
       FROM qna_rounds qr
       LEFT JOIN qna_questions q ON q.qna_round_id = qr.id
       WHERE qr.presentation_session_id IN (${placeholders})
       GROUP BY qr.presentation_session_id`,
      sessionIds
    );
    const pollsBySession = new Map();
    const [reactionRows] = await this.pool.execute(
      `SELECT presentation_session_id, emoji, SUM(reaction_count) AS reaction_count
       FROM presentation_reaction_counts
       WHERE presentation_session_id IN (${placeholders})
       GROUP BY presentation_session_id, emoji`, sessionIds
    );
    const reactionsBySession = new Map();
    for (const row of reactionRows || []) {
      const id = String(row.presentation_session_id);
      if (!reactionsBySession.has(id)) reactionsBySession.set(id, { total: 0, byEmoji: {} });
      const reactions = reactionsBySession.get(id);
      const count = Number(row.reaction_count || 0);
      reactions.total += count;
      reactions.byEmoji[row.emoji] = count;
    }
    for (const row of pollRows || []) {
      const sessionId = String(row.presentation_session_id);
      if (!pollsBySession.has(sessionId)) pollsBySession.set(sessionId, new Map());
      const sessionPolls = pollsBySession.get(sessionId);
      const pollId = String(row.id);
      if (!sessionPolls.has(pollId)) sessionPolls.set(pollId, {
        id: pollId,
        interactionId: String(row.interaction_id),
        title: row.title,
        prompt: row.prompt,
        launchedAt: row.launched_at,
        closedAt: row.closed_at,
        totalResponses: 0,
        options: []
      });
      const poll = sessionPolls.get(pollId);
      const count = Number(row.response_count || 0);
      if (row.option_id === OPEN_POLL_MARKER) {
        poll.responseFormat = "text";
        poll.answers = [];
        continue;
      }
      poll.totalResponses += count;
      if (poll.responseFormat === "text") {
        if (count) poll.answers.push(row.label);
      } else if (row.option_id != null) poll.options.push({ id: String(row.option_id), label: row.label, count });
    }
    const qnaBySession = new Map((qnaRows || []).map((row) => [String(row.presentation_session_id), {
      received: Number(row.questions_received || 0),
      projected: Number(row.questions_projected || 0)
    }]));
    return sessionRows.map((row) => ({
      id: String(row.id),
      sourceSessionId: String(row.source_session_id),
      startedAt: row.recording_started_at,
      endedAt: row.ended_at,
      ...(includePulse ? { hasPulse: Number(row.has_pulse) === 1 } : {}),
      durationSeconds: Number(supplements.get(String(row.id))?.durationSeconds || row.duration_seconds || 0),
      recordedDurationSeconds: Number(row.duration_seconds || 0),
      supplement: supplements.get(String(row.id)) || null,
      participants: {
        connected: Number(row.participant_count || 0),
        peak: Number(row.audience_peak_count || 0),
        locales: { es: Number(row.participant_count_es || 0), en: Number(row.participant_count_en || 0) }
      },
      polls: Array.from(pollsBySession.get(String(row.id))?.values() || []).map((poll) => ({
        ...poll,
        options: poll.options.map((option) => ({
          ...option,
          percentage: poll.totalResponses ? Math.round((option.count / poll.totalResponses) * 100) : 0
        }))
      })),
      qna: qnaBySession.get(String(row.id)) || { received: 0, projected: 0 },
      reactions: reactionsBySession.get(String(row.id)) || { total: 0, byEmoji: {} }
    }));
  }
}

function createPresentationMetricsHandlers(repository, { includePulse = false } = {}) {
  return {
    async listDeckSessions(req, res) {
      try {
        res.set("Cache-Control", "no-store");
        res.json({ sessions: await repository.listDeckSessions(req.params.deckId, { includePulse }) });
      } catch (error) {
        console.error("Unable to load presentation metrics", error);
        res.status(500).json({ error: "No se pudieron cargar las métricas" });
      }
    }
  };
}

module.exports = { PresentationMetricsRepository, createPresentationMetricsHandlers };
