const { randomUUID } = require('node:crypto');
const { EventAccessError } = require('./authorization');
const { isId } = require('./grant-repository');

function eventPlanSnapshot({ revision, catalog }, id) {
  const product = catalog?.products?.find(item => item.id === 'events' && item.active);
  const plan = product?.plans.find(item => item.id === id && item.active);
  if (!plan || !Number.isSafeInteger(revision) || revision < 0 || !Number.isSafeInteger(plan.conditions.impacts)
      || plan.conditions.impacts < 1 || plan.conditions.impacts > 4_294_967_295) {
    throw new EventAccessError('IMPACT_PLAN_UNAVAILABLE', 400);
  }
  return {
    revision, planId: plan.id, name: plan.name, conditions: plan.conditions,
    capabilities: { 'white-label': true, ...product.capabilities, ...plan.capabilities }
  };
}

function annualPeriod(day) {
  if (typeof day !== 'string' || !/^20\d{2}-\d{2}-\d{2}$/.test(day)) {
    throw new EventAccessError('INVALID_IMPACT_CONTRACT_DATE', 400);
  }
  const starts = new Date(day + 'T00:00:00.000Z');
  if (!Number.isFinite(starts.getTime()) || starts.toISOString().slice(0, 10) !== day) {
    throw new EventAccessError('INVALID_IMPACT_CONTRACT_DATE', 400);
  }
  const ends = new Date(starts);
  ends.setUTCFullYear(ends.getUTCFullYear() + 1);
  if (ends.getUTCMonth() !== starts.getUTCMonth()) ends.setUTCDate(0);
  return { starts, ends };
}

function isPublicParticipant(context) {
  return context?.kind === 'PARTICIPANT' && context.purpose === 'public'
    && isId(context.organizationId) && isId(context.eventId) && isId(context.participantId);
}

class EventImpactPilot {
  constructor({ domain, now = () => new Date(), logger = console }) {
    this.domain = domain;
    this.now = now;
    this.logger = logger;
  }

  // Trusted provisioning entry point. The catalog revision comes from Comercial.
  async assign({ actor, organizationId, startsOn, planId, catalog }) {
    const { starts, ends } = annualPeriod(startsOn);
    const snapshot = eventPlanSnapshot(catalog, planId);
    return this.domain.transaction(actor, 'impacts.contract.assign', async db => {
      const [org] = await this.domain.rows(db, 'SELECT id FROM event_organizations WHERE id = ? FOR UPDATE', [organizationId]);
      if (!org) throw new EventAccessError('RESOURCE_NOT_FOUND', 404);
      const [existing] = await this.domain.rows(db, `SELECT id, starts_at, catalog_snapshot FROM event_impact_contracts
        WHERE organization_id = ? AND starts_at < ? AND ends_at > ?`, [organizationId, ends, starts]);
      if (existing) {
        const saved = typeof existing.catalog_snapshot === 'string' ? JSON.parse(existing.catalog_snapshot) : existing.catalog_snapshot;
        if (existing.starts_at.getTime() === starts.getTime() && saved.planId === planId) return existing.id;
        throw new EventAccessError('IMPACT_CONTRACT_OVERLAP', 409);
      }
      const id = randomUUID();
      await db.execute(`INSERT INTO event_impact_contracts
        (id, organization_id, starts_at, ends_at, catalog_snapshot, impact_limit) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, organizationId, starts, ends, JSON.stringify(snapshot), snapshot.conditions.impacts]);
      await this.domain.audit(db, actor, 'impacts.contract.assign', organizationId, null, id);
      return id;
    });
  }

  async observe(context, { activityId = null } = {}, admittedAt = this.now()) {
    if (!isPublicParticipant(context) || (activityId !== null && !isId(activityId))) return;
    const { eventId, organizationId, participantId } = context;
    const activity = activityId !== null;
    try {
      await this.domain.pool.execute(
        `INSERT INTO event_impact_movements
          (organization_id, contract_id, event_id, participant_id, resource_kind, resource_id, recorded_at)
         SELECT e.organization_id, c.id, e.event_id, p.id, ?, ?, ?
         FROM event_v2_contexts e
         JOIN event_participants p ON p.id = ? AND p.event_workspace_id = e.event_id
         JOIN event_impact_contracts c ON c.organization_id = e.organization_id AND c.starts_at <= ? AND c.ends_at > ?
         WHERE e.event_id = ? AND e.organization_id = ? AND e.enabled = 1
           AND (? IS NULL OR EXISTS (SELECT 1 FROM event_activities a WHERE a.id = ? AND a.event_workspace_id = e.event_id))
         ON DUPLICATE KEY UPDATE recorded_at = event_impact_movements.recorded_at`,
        [activity ? 'ACTIVITY' : 'PROGRAM', activityId ?? eventId, admittedAt, participantId,
          admittedAt, admittedAt, eventId, organizationId, activityId, activityId]);
    } catch (error) {
      // Observation never stops the program or a live admission.
      this.logger.error('[events-impacts] Observation could not be stored', error.code || error.name);
    }
  }

  async program(grants, credentials) {
    const admittedAt = this.now();
    const { context, activities } = await grants.withBrowser(credentials, async (context, db) => {
      if (!isPublicParticipant(context)) throw new EventAccessError('EVENT_ACCESS_DENIED');
      const activities = await this.domain.rows(db, `SELECT id, title, scheduled_starts_at AS startsAt,
        scheduled_ends_at AS endsAt, status FROM event_activities
        WHERE event_workspace_id = ? AND status IN ('SCHEDULED', 'LIVE', 'FINISHED')
          AND (access_level = 'FREE' OR (? = 'PAID' AND access_level = 'PAID'))
        ORDER BY scheduled_starts_at, id LIMIT 501`, [context.eventId, context.audienceLevel]);
      if (activities.length > 500) throw new EventAccessError('CONSOLE_TARGET_LIMIT', 409);
      return { context, activities };
    });
    void this.observe(context, {}, admittedAt);
    return { eventId: context.eventId, activities };
  }

  async balance(actor, organizationId) {
    return this.domain.transaction(actor, 'impacts.balance.read', async db => {
      await this.domain.organization(db, organizationId, actor, true);
      const now = this.now();
      const [contract] = await this.domain.rows(db, `SELECT id, starts_at AS startsAt, ends_at AS endsAt,
        catalog_snapshot AS snapshot, impact_limit AS contracted FROM event_impact_contracts
        WHERE organization_id = ? AND starts_at <= ? AND ends_at > ?`, [organizationId, now, now]);
      if (!contract) return null;
      const rows = await this.domain.rows(db, `SELECT event_id AS eventId, resource_kind AS kind, COUNT(*) AS total
        FROM event_impact_movements WHERE contract_id = ? GROUP BY event_id, resource_kind ORDER BY event_id, resource_kind`,
      [contract.id]);
      const byEvent = new Map();
      for (const row of rows) {
        const usage = byEvent.get(row.eventId) || { eventId: row.eventId, program: 0, activities: 0 };
        usage[row.kind === 'PROGRAM' ? 'program' : 'activities'] = Number(row.total);
        byEvent.set(row.eventId, usage);
      }
      const events = [...byEvent.values()];
      const used = events.reduce((sum, event) => sum + event.program + event.activities, 0);
      return {
        ...contract, used, available: Math.max(0, contract.contracted - used),
        overage: Math.max(0, used - contract.contracted), events
      };
    });
  }
}

module.exports = { EventImpactPilot, eventPlanSnapshot };
