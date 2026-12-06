const { catalogError } = require("./catalog");
const { isSystemDemoDeckId } = require("../system-demo-deck");

const DAY_MS = 86_400_000;
const fromJson = (value) => typeof value === "string" ? JSON.parse(value) : value;

function annualPeriod(value) {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(value)) {
    throw catalogError("Indica el primer día del contrato anual.");
  }
  const starts = new Date(value + "T00:00:00.000Z");
  if (!Number.isFinite(starts.getTime()) || starts.toISOString().slice(0, 10) !== value) {
    throw catalogError("La fecha de inicio del contrato no es válida.");
  }
  const ends = new Date(starts);
  ends.setUTCFullYear(ends.getUTCFullYear() + 1);
  if (starts.getUTCMonth() !== ends.getUTCMonth()) ends.setUTCDate(0);
  return { starts, ends };
}

function eventTime(value) {
  if (typeof value !== "string" || !/^20\d{2}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) {
    throw catalogError("Indica el inicio y el final del evento.");
  }
  const date = new Date(value);
  if (!Number.isFinite(date.getTime()) || date.toISOString() !== value) {
    throw catalogError("La fecha y hora del evento no son válidas.");
  }
  return date;
}

function activePlan(catalog, productId, planId) {
  const product = catalog.products.find((item) => item.id === productId && item.active);
  const plan = product?.plans.find((item) => item.id === planId && item.active);
  if (!plan || !plan.conditions.connections) {
    throw catalogError("Configura un plan activo con conexiones simultáneas antes de registrar el contrato.", 409);
  }
  return {
    product: product.id, id: plan.id, name: plan.name,
    conditions: plan.conditions,
    capabilities: { ...product.capabilities, ...plan.capabilities }
  };
}

function termView(row) {
  const snapshot = fromJson(row.contract_snapshot);
  return {
    startsOn: row.starts_at.toISOString().slice(0, 10), endsOn: row.ends_at.toISOString().slice(0, 10),
    licenseCount: row.license_count, revision: snapshot.revision,
    connectionsPerLicense: snapshot.business.conditions.connections,
    whiteLabel: snapshot.whiteLabel,
    annualPlan: snapshot.annual && { name: snapshot.annual.name, connections: snapshot.annual.conditions.connections },
    event: row.assigned_at ? { deckId: row.event_deck_id, startsAt: row.event_starts_at, endsAt: row.event_ends_at } : null
  };
}

class BusinessBenefits {
  constructor(pool, catalog) {
    this.pool = pool;
    this.catalog = catalog;
  }

  async list(workspaceId) {
    const [rows] = await this.pool.execute(
      "SELECT * FROM commercial_business_terms WHERE workspace_id = ? ORDER BY starts_at DESC",
      [workspaceId]
    );
    return rows.map(termView);
  }

  async workspaceTransaction(workspaceId, operation) {
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      const [workspaces] = await connection.execute("SELECT id FROM workspaces WHERE id = ? FOR UPDATE", [workspaceId]);
      if (!workspaces.length) throw catalogError("La cuenta no existe.", 404);
      const result = await operation(connection);
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async register({ workspaceId, startsOn, licenseCount, actor }) {
    const { starts, ends } = annualPeriod(startsOn);
    if (!Number.isSafeInteger(licenseCount) || licenseCount < 1 || licenseCount > 4_294_967_295) {
      throw catalogError("Indica cuántas licencias Business se contrataron.");
    }
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const [overlaps] = await connection.execute(
        "SELECT * FROM commercial_business_terms WHERE workspace_id = ? AND starts_at < ? AND ends_at > ?",
        [workspaceId, ends, starts]
      );
      const existing = overlaps[0];
      if (existing) {
        if (existing.starts_at.getTime() === starts.getTime() && existing.license_count === licenseCount) return termView(existing);
        throw catalogError("La cuenta ya tiene un contrato Business en esa vigencia.", 409);
      }
      const { revision, catalog } = await this.catalog.readCatalog(null, connection);
      const business = activePlan(catalog, "business", "business");
      const benefit = catalog.products.find((item) => item.id === business.product).benefit;
      const qualified = benefit && licenseCount >= benefit.minimumLicenses;
      const snapshot = {
        revision, business, whiteLabel: Boolean(qualified && benefit.whiteLabel),
        annual: qualified ? activePlan(catalog, benefit.annualProduct, benefit.annualPlan) : null
      };
      await connection.execute(
        `INSERT INTO commercial_business_terms
           (workspace_id, starts_at, ends_at, license_count, contract_snapshot, created_by_user_id)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [workspaceId, starts, ends, licenseCount, JSON.stringify(snapshot), actor]
      );
      return termView({ starts_at: starts, ends_at: ends, license_count: licenseCount, contract_snapshot: snapshot });
    });
  }

  async assign({ workspaceId, startsOn, deckId, startsAt, endsAt, actor, prepareDeck }) {
    const { starts } = annualPeriod(startsOn);
    const eventStarts = eventTime(startsAt);
    const eventEnds = eventTime(endsAt);
    if (typeof deckId !== "string" || !/^[a-z0-9][a-z0-9-]{0,190}$/i.test(deckId) || isSystemDemoDeckId(deckId)) {
      throw catalogError("Selecciona un Deck de esta cuenta.");
    }
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const [rows] = await connection.execute(
        "SELECT * FROM commercial_business_terms WHERE workspace_id = ? AND starts_at = ? FOR UPDATE", [workspaceId, starts]
      );
      const term = rows[0];
      if (!term) throw catalogError("No existe ese contrato Business.", 404);
      const current = termView(term);
      if (current.event) {
        if (current.event.deckId === deckId && current.event.startsAt.getTime() === eventStarts.getTime()
          && current.event.endsAt.getTime() === eventEnds.getTime()) return current;
        throw catalogError("Este contrato ya tiene asignado su evento anual.", 409);
      }
      if (!current.annualPlan) throw catalogError("El contrato no alcanza el mínimo de licencias del beneficio anual.", 409);
      const snapshot = fromJson(term.contract_snapshot);
      const maxDays = snapshot.annual.conditions.validityDays;
      if (eventEnds <= eventStarts || eventEnds <= new Date() || eventStarts < term.starts_at || eventEnds > term.ends_at
        || (maxDays && eventEnds - eventStarts > maxDays * DAY_MS)) {
        throw catalogError("El evento debe quedar dentro de la vigencia del contrato y del plazo del plan incluido.");
      }
      const [decks] = await connection.execute(
        "SELECT deck_id FROM decks WHERE deck_id = ? AND workspace_id = ? FOR UPDATE", [deckId, workspaceId]
      );
      if (!decks.length) throw catalogError("El Deck no pertenece a esta cuenta.", 404);
      const [activities] = await connection.execute(
        `SELECT id FROM event_activities WHERE COALESCE(deck_id, pending_deck_id) = ?
         AND status IN ('SCHEDULED', 'LIVE') LIMIT 1`,
        [decks[0].deck_id]
      );
      if (activities.length) throw catalogError("Selecciona un Deck independiente del programa de Eventos.", 409);
      await prepareDeck(decks[0].deck_id);
      await connection.execute(
        `UPDATE commercial_business_terms
         SET event_deck_id = ?, event_starts_at = ?, event_ends_at = ?, assigned_by_user_id = ?, assigned_at = UTC_TIMESTAMP(3)
         WHERE workspace_id = ? AND starts_at = ?`,
        [decks[0].deck_id, eventStarts, eventEnds, actor, workspaceId, starts]
      );
      return { ...current, event: { deckId: decks[0].deck_id, startsAt: eventStarts, endsAt: eventEnds } };
    });
  }

  async activeEvent(deckId) {
    if (isSystemDemoDeckId(deckId)) return null;
    const [rows] = await this.pool.execute(
      `SELECT b.contract_snapshot, b.event_ends_at
       FROM commercial_business_terms b
       INNER JOIN decks d ON d.deck_id = b.event_deck_id AND d.workspace_id = b.workspace_id
       WHERE b.event_deck_id = ? AND b.event_starts_at <= UTC_TIMESTAMP(3) AND b.event_ends_at > UTC_TIMESTAMP(3)
         AND NOT EXISTS (
           SELECT 1 FROM event_activities a WHERE COALESCE(a.deck_id, a.pending_deck_id) = d.deck_id
             AND a.status IN ('SCHEDULED', 'LIVE')
         )
       LIMIT 1`,
      [deckId]
    );
    if (!rows.length) return null;
    const { contract_snapshot: stored, event_ends_at: endsAt } = rows[0];
    const snapshot = fromJson(stored);
    return { ...snapshot.annual, endsAt: endsAt.getTime() };
  }
}

module.exports = { annualPeriod, BusinessBenefits };
