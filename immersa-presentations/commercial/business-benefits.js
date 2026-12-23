const { randomBytes, randomUUID } = require("node:crypto");
const { availableFullPlans, catalogError, PING } = require("./catalog");
const { prepareBrand, publicBrand } = require("./white-label");
const { isSystemDemoDeckId } = require("../system-demo-deck");
const { ROOM_ID, FULL_ACCESS_TOKEN, FULL_PUBLIC_ID, fullRoomPaths, resolveFullRole, validRoomProof } = require("./full-room");
const { fullSchedule } = require("./full-schedule");

const DAY_MS = 86_400_000;
const DEFAULT_FULL_VALIDITY_DAYS = 30;
const WORKSPACE_ID = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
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

function fullValidityEnd(starts, validityDays, contractEnd) {
  const planEnd = starts.getTime() + (validityDays || DEFAULT_FULL_VALIDITY_DAYS) * DAY_MS;
  return new Date(Math.min(planEnd, contractEnd?.getTime() ?? Infinity));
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
    event: row.assigned_at ? {
      deckId: row.event_deck_id, startsAt: row.event_starts_at, endsAt: row.event_ends_at,
      ...(row.event_room_id ? { id: row.event_room_id, deckIds: fromJson(row.event_deck_ids), links: fullRoomPaths(row) } : {}),
      ...scheduleView(row.schedule)
    } : null
  };
}

function fullEventView(row) {
  const plan = fromJson(row.event_plan);
  return {
    id: row.event_room_id, name: row.event_name, plan: plan.name, connections: plan.conditions.connections,
    startsAt: row.event_starts_at, endsAt: row.event_ends_at,
    deckIds: fromJson(row.event_deck_ids), links: fullRoomPaths(row), ...scheduleView(row.schedule)
  };
}

function scheduleView(schedule) {
  return schedule ? {
    eventDate: schedule.event_date, eventDays: schedule.event_days, timeZone: schedule.time_zone, preparesAt: schedule.prepares_at
  } : {};
}

function rehearsalRoom(official, rehearsal) {
  return {
    ...official, ...rehearsal, rehearsal: true,
    event_starts_at: rehearsal.prepares_at,
    event_deck_ids: fromJson(official.event_deck_ids),
    event_plan: official.event_plan ? fromJson(official.event_plan) : null
  };
}

function roomPreparationView(row, now = Date.now()) {
  const practice = row.schedule && row.schedule.prepares_at.getTime() <= now ? rehearsalRoom(row, row.schedule) : null;
  return {
    id: row.event_room_id, name: row.event_name || "Full anual Business",
    startsAt: row.event_starts_at, endsAt: row.event_ends_at,
    started: row.event_starts_at.getTime() <= now,
    deckIds: fromJson(row.event_deck_ids), deckId: row.event_deck_id,
    revision: row.event_deck_list_revision, links: fullRoomPaths(row), ...scheduleView(row.schedule),
    ...(practice ? { rehearsalLinks: fullRoomPaths(practice), rehearsalDeckId: practice.event_deck_id } : {})
  };
}

function roomTable(row) {
  if (row.rehearsal) return "commercial_full_rehearsals";
  return row.event_plan ? "commercial_full_events" : "commercial_business_terms";
}

function includesDeck(row, deckIds) {
  const saved = row.event_deck_ids ? fromJson(row.event_deck_ids) : [row.event_deck_id];
  return saved.some((id) => deckIds.includes(id));
}

function seatView(row) {
  return {
    id: row.id, startsOn: row.contract_starts_at.toISOString().slice(0, 10),
    assigneeWorkspaceId: row.assignee_workspace_id, deckIds: fromJson(row.deck_ids)
  };
}

function validateDeckIds(value, { allowEmpty = false } = {}) {
  if (!Array.isArray(value) || (!allowEmpty && !value.length) || new Set(value).size !== value.length
    || value.some((id) => typeof id !== "string" || !/^[a-z0-9][a-z0-9-]{0,190}$/i.test(id) || isSystemDemoDeckId(id))) {
    throw catalogError("Selecciona los Decks de esta cuenta para el evento.");
  }
  return value;
}

async function requireEventDeck(connection, workspaceId, deckId, prepareDeck) {
  const [decks] = await connection.execute(
    "SELECT deck_id FROM decks WHERE deck_id = ? AND workspace_id = ? FOR UPDATE", [deckId, workspaceId]
  );
  if (decks[0]?.deck_id !== deckId) throw catalogError("El Deck no pertenece a esta cuenta.", 404);
  const [activities] = await connection.execute(
    `SELECT id FROM event_activities WHERE COALESCE(deck_id, pending_deck_id) = ?
     AND status IN ('SCHEDULED', 'LIVE') LIMIT 1`,
    [deckId]
  );
  if (activities.length) throw catalogError("Selecciona un Deck independiente del programa de Eventos.", 409);
  await prepareDeck(deckId);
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
    return Promise.all(rows.map(async (row) => termView(await this.withSchedule(row))));
  }

  async listSeats(workspaceId) {
    const [rows] = await this.pool.execute(
      `SELECT id, contract_starts_at, assignee_workspace_id, deck_ids FROM commercial_business_seats
       WHERE contract_workspace_id = ? AND released_at IS NULL ORDER BY assigned_at`,
      [workspaceId]
    );
    return rows.map(seatView);
  }

  async workspaceTransaction(workspaceId, operation, assigneeWorkspaceId = workspaceId) {
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      for (const id of [...new Set([workspaceId, assigneeWorkspaceId])].sort()) {
        const [workspaces] = await connection.execute("SELECT id FROM workspaces WHERE id = ? FOR UPDATE", [id]);
        if (!workspaces.length) throw catalogError("La cuenta no existe.", 404);
      }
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

  async canConfigureWhiteLabel(workspaceId, executor = this.pool) {
    const [terms] = await executor.execute(
      `SELECT 1 FROM commercial_business_terms WHERE workspace_id = ? AND ends_at > UTC_TIMESTAMP(3)
       AND JSON_UNQUOTE(JSON_EXTRACT(contract_snapshot, '$.whiteLabel')) = 'true' LIMIT 1`, [workspaceId]
    );
    return terms.length > 0;
  }

  async whiteLabelRow(workspaceId, revision, executor = this.pool) {
    const [rows] = await executor.execute(
      `SELECT * FROM commercial_white_label_revisions WHERE workspace_id = ?
       ${revision === undefined ? "ORDER BY revision DESC LIMIT 1" : "AND revision = ?"}`,
      revision === undefined ? [workspaceId] : [workspaceId, revision]
    );
    return rows[0];
  }

  async whiteLabelConfig(workspaceId) {
    if (!await this.canConfigureWhiteLabel(workspaceId)) throw catalogError("El contrato no incluye White Label.", 403);
    const [revisions] = await this.pool.execute(
      `SELECT revision, brand_name AS name, created_at AS createdAt FROM commercial_white_label_revisions
       WHERE workspace_id = ? ORDER BY revision DESC`, [workspaceId]
    );
    const revision = revisions[0]?.revision || 0;
    const brand = revision ? publicBrand(await this.whiteLabelRow(workspaceId, revision)) : null;
    return { revision, brand, revisions };
  }

  async whiteLabelForDeckAccess(workspaceId) {
    return workspaceId ? publicBrand(await this.whiteLabelRow(workspaceId)) : null;
  }

  async saveWhiteLabel({ workspaceId, revision, mode, input, file, restoreRevision, actor }) {
    if (!Number.isSafeInteger(revision) || revision < 0 || !["save", "disable", "restore"].includes(mode)) {
      throw catalogError("La configuración de White Label no es válida.");
    }
    if (!await this.canConfigureWhiteLabel(workspaceId)) throw catalogError("El contrato no incluye White Label.", 403);
    const prepared = mode === "save" ? await prepareBrand(input, file) : null;
    return this.workspaceTransaction(workspaceId, async (connection) => {
      if (!await this.canConfigureWhiteLabel(workspaceId, connection)) throw catalogError("El contrato no incluye White Label.", 403);
      const current = await this.whiteLabelRow(workspaceId, undefined, connection);
      if (revision !== (current?.revision || 0)) throw catalogError("La marca cambió. Recarga la configuración y vuelve a intentar.", 409);
      let brand = null;
      if (prepared) {
        brand = { ...prepared, logo: prepared.logo || current?.logo };
        if (!brand.logo) throw catalogError("Selecciona el archivo del logo.");
      } else if (mode === "restore") {
        if (!Number.isSafeInteger(restoreRevision) || restoreRevision < 1) throw catalogError("Selecciona una revisión válida.");
        const previous = await this.whiteLabelRow(workspaceId, restoreRevision, connection);
        if (!previous) throw catalogError("La revisión no existe.", 404);
        brand = previous.brand_name ? {
          name: previous.brand_name, primary: previous.primary_color, accent: previous.accent_color, logo: previous.logo
        } : null;
      }
      if ((!brand && !current?.brand_name) || (brand && current?.brand_name === brand.name
        && current.primary_color === brand.primary && current.accent_color === brand.accent && brand.logo.equals(current.logo))) return;
      await connection.execute(
        `INSERT INTO commercial_white_label_revisions
           (workspace_id, revision, brand_name, primary_color, accent_color, logo, created_by_user_id)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [workspaceId, revision + 1, brand?.name ?? null, brand?.primary ?? null, brand?.accent ?? null, brand?.logo ?? null, actor]
      );
    });
  }

  async seatDecks(connection, workspaceId) {
    const [rows] = await connection.execute("SELECT deck_id FROM decks WHERE workspace_id = ? ORDER BY deck_id", [workspaceId]);
    return rows.map((row) => row.deck_id);
  }

  async assignSeat({ workspaceId, startsOn, assigneeWorkspaceId, actor }) {
    const { starts } = annualPeriod(startsOn);
    if (typeof assigneeWorkspaceId !== "string" || !WORKSPACE_ID.test(assigneeWorkspaceId)) {
      throw catalogError("Selecciona una cuenta IMMERSA existente.");
    }
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const [terms] = await connection.execute(
        "SELECT ends_at, license_count FROM commercial_business_terms WHERE workspace_id = ? AND starts_at = ? FOR UPDATE",
        [workspaceId, starts]
      );
      const term = terms[0];
      if (!term || term.ends_at <= new Date()) throw catalogError("Selecciona un contrato Business vigente o programado.", 409);
      const [seats] = await connection.execute(
        `SELECT * FROM commercial_business_seats
         WHERE contract_workspace_id = ? AND contract_starts_at = ? AND released_at IS NULL FOR UPDATE`,
        [workspaceId, starts]
      );
      const existing = seats.find((seat) => seat.assignee_workspace_id === assigneeWorkspaceId);
      if (existing) return { seat: seatView(existing), changedDecks: [] };
      if (seats.length >= term.license_count) throw catalogError("El contrato ya tiene todas sus licencias asignadas.", 409);
      // The assignee workspace lock serializes assignments across different companies.
      const [overlaps] = await connection.execute(
        `SELECT 1 FROM commercial_business_seats s
         JOIN commercial_business_terms b ON b.workspace_id = s.contract_workspace_id AND b.starts_at = s.contract_starts_at
         WHERE s.assignee_workspace_id = ? AND s.released_at IS NULL AND b.starts_at < ? AND b.ends_at > ?
         LIMIT 1`, [assigneeWorkspaceId, term.ends_at, starts]
      );
      if (overlaps.length) {
        throw catalogError("Esta cuenta ya tiene una licencia Business en esa vigencia.", 409);
      }
      const id = randomUUID();
      await connection.execute(
        `INSERT INTO commercial_business_seats
           (id, contract_workspace_id, contract_starts_at, assignee_workspace_id, deck_ids, assigned_by_user_id)
         VALUES (?, ?, ?, ?, JSON_ARRAY(), ?)`, [id, workspaceId, starts, assigneeWorkspaceId, actor]
      );
      const changedDecks = starts <= new Date() ? await this.seatDecks(connection, assigneeWorkspaceId) : [];
      return { seat: { id, startsOn, assigneeWorkspaceId, deckIds: [] }, changedDecks };
    }, assigneeWorkspaceId);
  }

  async releaseSeatRow(connection, id, actor) {
    await connection.execute(
      "UPDATE commercial_business_seats SET released_at = UTC_TIMESTAMP(3), released_by_user_id = ? WHERE id = ?",
      [actor, id]
    );
  }

  async releaseSeat({ workspaceId, id, actor }) {
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const [rows] = await connection.execute(
        `SELECT s.*, b.ends_at FROM commercial_business_seats s
         JOIN commercial_business_terms b ON b.workspace_id = s.contract_workspace_id AND b.starts_at = s.contract_starts_at
         WHERE s.id = ? AND s.contract_workspace_id = ? FOR UPDATE`, [id, workspaceId]
      );
      const seat = rows[0];
      if (!seat) throw catalogError("No existe esa asignación.", 404);
      if (seat.released_at) return { changedDecks: [] };
      await this.releaseSeatRow(connection, id, actor);
      const now = new Date();
      const changedDecks = seat.contract_starts_at <= now && seat.ends_at > now
        ? await this.seatDecks(connection, seat.assignee_workspace_id) : [];
      return { changedDecks };
    });
  }

  async activeSeatForWorkspace(workspaceId, executor = this.pool) {
    const [rows] = await executor.execute(
      `SELECT b.contract_snapshot
       FROM commercial_business_seats s
       JOIN commercial_business_terms b ON b.workspace_id = s.contract_workspace_id AND b.starts_at = s.contract_starts_at
       WHERE s.assignee_workspace_id = ? AND s.released_at IS NULL
         AND b.starts_at <= UTC_TIMESTAMP(3) AND b.ends_at > UTC_TIMESTAMP(3)
       LIMIT 2`, [workspaceId]
    );
    if (rows.length !== 1) return null;
    const { business } = fromJson(rows[0].contract_snapshot);
    const businessAccess = { plan: business.name, connections: business.conditions.connections };
    const { decks, storageMiB } = business.conditions;
    let configured;
    if (!decks || !storageMiB) {
      const { catalog } = await this.catalog.readCatalog(null, executor);
      const product = catalog.products.find((item) => item.id === business.product);
      configured = product?.plans.find((item) => item.id === business.id)?.conditions;
    }
    if (decks || configured?.decks) businessAccess.decks = decks || configured.decks;
    if (storageMiB || configured?.storageMiB) businessAccess.storageMiB = storageMiB || configured.storageMiB;
    return businessAccess;
  }

  async activeSeat(deckId) {
    if (!deckId || isSystemDemoDeckId(deckId)) return null;
    const [rows] = await this.pool.execute(
      `SELECT s.id AS seat_id, s.deck_ids, b.workspace_id, b.contract_snapshot, b.ends_at
       FROM decks d
       JOIN commercial_business_seats s ON s.assignee_workspace_id = d.workspace_id
       JOIN commercial_business_terms b ON b.workspace_id = s.contract_workspace_id AND b.starts_at = s.contract_starts_at
       WHERE d.deck_id = ? AND s.released_at IS NULL
         AND b.starts_at <= UTC_TIMESTAMP(3) AND b.ends_at > UTC_TIMESTAMP(3)
         AND NOT EXISTS (
           SELECT 1 FROM event_activities a WHERE COALESCE(a.deck_id, a.pending_deck_id) = d.deck_id
             AND a.status IN ('SCHEDULED', 'LIVE')
         )`, [deckId]
    );
    // If old contracts overlap, retain their previous Deck selections until only one remains.
    const row = rows.length === 1 ? rows[0] : rows.find((seat) => fromJson(seat.deck_ids).includes(deckId));
    if (!row) return null;
    const snapshot = fromJson(row.contract_snapshot);
    const { business } = snapshot;
    const capabilities = { ...business.capabilities };
    if (capabilities[PING] !== true) {
      // A catalog grant also reaches current licenses while honoring any contracted access.
      const { catalog } = await this.catalog.readCatalog();
      const product = catalog.products.find((item) => item.id === business.product && item.active);
      const plan = product?.plans.find((item) => item.id === business.id && item.active);
      if (plan && (plan.capabilities[PING] ?? product.capabilities[PING]) === true) capabilities[PING] = true;
    }
    return {
      ...business, capabilities, seatId: row.seat_id, endsAt: row.ends_at.getTime(),
      whiteLabelWorkspaceId: snapshot.whiteLabel === true ? row.workspace_id : null
    };
  }

  async listFullEvents(workspaceId) {
    const [rows] = await this.pool.execute(
      "SELECT * FROM commercial_full_events WHERE workspace_id = ? ORDER BY event_starts_at DESC", [workspaceId]
    );
    return Promise.all(rows.map(async (row) => fullEventView(await this.withSchedule(row))));
  }

  async withSchedule(row, executor = this.pool, lock = false) {
    if (!row.event_room_id) return row;
    const [rows] = await executor.execute(
      "SELECT * FROM commercial_full_rehearsals WHERE official_room_id = ?" + (lock ? " FOR UPDATE" : ""),
      [row.event_room_id]
    );
    return { ...row, schedule: rows[0] };
  }

  async createRehearsal(connection, officialId, schedule) {
    if (!schedule) return null;
    const row = {
      official_room_id: officialId,
      event_room_id: randomBytes(16).toString("hex"),
      event_room_secret: randomBytes(32).toString("hex"),
      prepares_at: schedule.preparesAt, event_date: schedule.eventDate,
      event_days: schedule.eventDays, time_zone: schedule.timeZone,
      event_room_revision: 0, event_deck_id: null, event_registration_deck_id: null
    };
    await connection.execute(
      `INSERT INTO commercial_full_rehearsals
        (official_room_id, event_room_id, event_room_secret, prepares_at, event_date, event_days, time_zone)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [officialId, row.event_room_id, row.event_room_secret, row.prepares_at, row.event_date, row.event_days, row.time_zone]
    );
    return row;
  }

  async standaloneFullInPeriod(connection, workspaceId, starts, ends) {
    const [rows] = await connection.execute(
      `SELECT * FROM commercial_full_events WHERE workspace_id = ?
       AND event_starts_at < ? AND event_ends_at > ?`, [workspaceId, ends, starts]
    );
    return rows;
  }

  async requireFullDecksAvailable(connection, workspaceId, starts, ends, deckIds, roomId) {
    if (!deckIds.length) return;
    const standalone = await this.standaloneFullInPeriod(connection, workspaceId, starts, ends);
    const [annual] = await connection.execute(
      `SELECT event_room_id, event_deck_id, event_deck_ids FROM commercial_business_terms WHERE workspace_id = ?
       AND event_starts_at < ? AND event_ends_at > ?`, [workspaceId, ends, starts]
    );
    if ([...standalone, ...annual].some((event) => event.event_room_id !== roomId && includesDeck(event, deckIds))) {
      throw catalogError("Algún Deck ya está reservado para un evento Full en ese horario.", 409);
    }
  }

  async registerFullEvent({ workspaceId, name, planId, deckIds = [], startsAt, endsAt, schedule, actor, prepareDeck }) {
    const eventName = typeof name === "string" ? name.trim() : "";
    if (!eventName || eventName.length > 100) throw catalogError("Escribe un nombre para el evento.");
    const selected = validateDeckIds(deckIds, { allowEmpty: true });
    const dates = schedule ? fullSchedule(schedule) : null;
    const starts = dates?.starts ?? eventTime(startsAt);
    const requestedEnd = dates?.ends ?? (endsAt === undefined ? null : eventTime(endsAt));
    if (requestedEnd && (requestedEnd <= starts || requestedEnd <= new Date())) {
      throw catalogError("Indica una hora de fin posterior al inicio y a la hora actual.");
    }
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const [bookings] = await connection.execute(
        `SELECT * FROM commercial_full_events WHERE workspace_id = ? AND event_starts_at = ? AND event_name = ?
         AND event_ends_at > UTC_TIMESTAMP(3)`, [workspaceId, starts, eventName]
      );
      const existing = (await Promise.all(bookings.map((row) => this.withSchedule(row, connection)))).find((row) => {
        const plan = fromJson(row.event_plan);
        const ends = requestedEnd ?? fullValidityEnd(starts, plan.conditions.validityDays);
        return Boolean(row.schedule) === Boolean(dates) && row.event_name === eventName
          && plan.id === planId && row.event_ends_at.getTime() === ends.getTime()
          && (!selected.length || JSON.stringify(fromJson(row.event_deck_ids)) === JSON.stringify(selected));
      });
      if (existing) return fullEventView(existing);
      const { revision, catalog } = await this.catalog.readCatalog(null, connection);
      if (!availableFullPlans(catalog).some((plan) => plan.id === planId)) {
        throw catalogError("Selecciona un plan Full activo con capacidad y vigencia configuradas.", 409);
      }
      const plan = activePlan(catalog, "full", planId);
      const ends = requestedEnd ?? fullValidityEnd(starts, plan.conditions.validityDays);
      if (ends <= new Date()) throw catalogError("Elige una fecha de inicio cuya vigencia todavía esté activa.");
      if (!dates && ends - starts > plan.conditions.validityDays * DAY_MS) {
        throw catalogError("El evento supera la vigencia de " + plan.conditions.validityDays + " días del plan Full.");
      }
      await this.requireFullDecksAvailable(connection, workspaceId, starts, ends, selected);
      for (const id of selected) await requireEventDeck(connection, workspaceId, id, prepareDeck);
      const roomId = randomBytes(16).toString("hex");
      const roomSecret = randomBytes(32).toString("hex");
      await connection.execute(
        `INSERT INTO commercial_full_events
           (event_room_id, event_room_secret, workspace_id, event_name, event_plan, catalog_revision,
            event_starts_at, event_ends_at, event_deck_id, event_deck_ids, created_by_user_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [roomId, roomSecret, workspaceId, eventName, JSON.stringify(plan), revision, starts, ends, selected[0] ?? null, JSON.stringify(selected), actor]
      );
      const rehearsal = await this.createRehearsal(connection, roomId, dates);
      return fullEventView({
        event_room_id: roomId, event_room_secret: roomSecret, event_name: eventName, event_plan: plan,
        event_starts_at: starts, event_ends_at: ends, event_deck_ids: selected, schedule: rehearsal
      });
    });
  }

  async assign({ workspaceId, startsOn, deckId, deckIds, startsAt, endsAt, schedule, actor, prepareDeck }) {
    const { starts } = annualPeriod(startsOn);
    const dates = schedule ? fullSchedule(schedule, { annual: true }) : null;
    const eventStarts = dates?.starts ?? eventTime(startsAt);
    const requestedEnd = dates?.ends ?? (endsAt === undefined ? null : eventTime(endsAt));
    const legacy = !dates && deckIds === undefined && deckId !== undefined;
    const selected = validateDeckIds(legacy ? [deckId] : (deckIds ?? []), { allowEmpty: !legacy });
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const [rows] = await connection.execute(
        "SELECT * FROM commercial_business_terms WHERE workspace_id = ? AND starts_at = ? FOR UPDATE", [workspaceId, starts]
      );
      const term = rows[0];
      if (!term) throw catalogError("No existe ese contrato Business.", 404);
      const current = termView(await this.withSchedule(term, connection));
      if (!current.annualPlan) throw catalogError("El contrato no alcanza el mínimo de licencias del beneficio anual.", 409);
      const snapshot = fromJson(term.contract_snapshot);
      const maxDays = snapshot.annual.conditions.validityDays;
      const eventEnds = requestedEnd ?? fullValidityEnd(eventStarts, maxDays, term.ends_at);
      if (current.event) {
        if (JSON.stringify(current.event.deckIds ?? [current.event.deckId]) === JSON.stringify(selected)
          && current.event.startsAt.getTime() === eventStarts.getTime()
          && current.event.endsAt.getTime() === eventEnds.getTime()) return current;
        throw catalogError("Este contrato ya tiene asignado su evento anual.", 409);
      }
      if (eventEnds <= eventStarts || eventEnds <= new Date() || eventStarts < term.starts_at || eventEnds > term.ends_at
        || (!dates && maxDays && eventEnds - eventStarts > maxDays * DAY_MS)) {
        throw catalogError("El evento debe quedar dentro de la vigencia del contrato y del plazo del plan incluido.");
      }
      const standalone = await this.standaloneFullInPeriod(connection, workspaceId, eventStarts, eventEnds);
      if (standalone.some((row) => includesDeck(row, selected))) {
        throw catalogError("Algún Deck ya está reservado para un evento Full en ese horario.", 409);
      }
      for (const id of selected) await requireEventDeck(connection, workspaceId, id, prepareDeck);
      const roomId = legacy ? null : randomBytes(16).toString("hex");
      const roomSecret = roomId ? randomBytes(32).toString("hex") : null;
      await connection.execute(
        `UPDATE commercial_business_terms
         SET event_deck_id = ?, event_starts_at = ?, event_ends_at = ?, assigned_by_user_id = ?, assigned_at = UTC_TIMESTAMP(3),
             event_deck_ids = ?, event_room_id = ?, event_room_secret = ?
         WHERE workspace_id = ? AND starts_at = ?`,
        [selected[0] ?? null, eventStarts, eventEnds, actor, roomId ? JSON.stringify(selected) : null, roomId, roomSecret, workspaceId, starts]
      );
      const rehearsal = roomId ? await this.createRehearsal(connection, roomId, dates) : null;
      return termView({
        ...term, assigned_at: new Date(), event_deck_id: selected[0] ?? null, event_starts_at: eventStarts, event_ends_at: eventEnds,
        event_deck_ids: selected, event_room_id: roomId, event_room_secret: roomSecret, schedule: rehearsal
      });
    });
  }

  async activeEvent(deckId, { legacyOnly = false } = {}) {
    if (isSystemDemoDeckId(deckId)) return null;
    const [rows] = await this.pool.execute(
      `SELECT b.contract_snapshot, b.event_ends_at
       FROM commercial_business_terms b
       LEFT JOIN commercial_full_rehearsals r ON r.official_room_id = b.event_room_id
       INNER JOIN decks d ON d.deck_id = ? AND d.workspace_id = b.workspace_id
       WHERE (b.event_room_id IS NULL AND b.event_deck_id = d.deck_id
              OR NOT ? AND JSON_CONTAINS(b.event_deck_ids, JSON_QUOTE(d.deck_id)))
         AND COALESCE(r.prepares_at, b.event_starts_at) <= UTC_TIMESTAMP(3) AND b.event_ends_at > UTC_TIMESTAMP(3)
         AND NOT EXISTS (
           SELECT 1 FROM event_activities a WHERE COALESCE(a.deck_id, a.pending_deck_id) = d.deck_id
             AND a.status IN ('SCHEDULED', 'LIVE')
         )
       LIMIT 1`,
      [deckId, legacyOnly]
    );
    if (rows.length) {
      const { contract_snapshot: stored, event_ends_at: endsAt } = rows[0];
      return { ...fromJson(stored).annual, endsAt: endsAt.getTime() };
    }
    if (legacyOnly) return null;
    const [events] = await this.pool.execute(
      `SELECT f.event_plan, f.event_ends_at FROM commercial_full_events f
       LEFT JOIN commercial_full_rehearsals r ON r.official_room_id = f.event_room_id
       INNER JOIN decks d ON d.deck_id = ? AND d.workspace_id = f.workspace_id
       WHERE JSON_CONTAINS(f.event_deck_ids, JSON_QUOTE(d.deck_id))
         AND COALESCE(r.prepares_at, f.event_starts_at) <= UTC_TIMESTAMP(3) AND f.event_ends_at > UTC_TIMESTAMP(3)
         AND NOT EXISTS (
           SELECT 1 FROM event_activities a WHERE COALESCE(a.deck_id, a.pending_deck_id) = d.deck_id
             AND a.status IN ('SCHEDULED', 'LIVE')
         )
       LIMIT 1`, [deckId]
    );
    const event = events[0];
    return event ? { ...fromJson(event.event_plan), endsAt: event.event_ends_at.getTime() } : null;
  }

  async fullRoom(id, executor = this.pool, lock = false, workspaceId = null) {
    if (typeof id !== "string" || !ROOM_ID.test(id)) return null;
    const where = " WHERE event_room_id = ?" + (workspaceId ? " AND workspace_id = ?" : "") + (lock ? " FOR UPDATE" : "");
    const values = workspaceId ? [id, workspaceId] : [id];
    const [rows] = await executor.execute("SELECT * FROM commercial_business_terms" + where, values);
    const annual = rows[0];
    if (annual) return { ...annual, event_deck_ids: fromJson(annual.event_deck_ids) };
    const [events] = await executor.execute("SELECT * FROM commercial_full_events" + where, values);
    const event = events[0];
    if (event) return { ...event, event_deck_ids: fromJson(event.event_deck_ids), event_plan: fromJson(event.event_plan) };
    if (workspaceId) return null;
    const [rehearsals] = await executor.execute(
      "SELECT * FROM commercial_full_rehearsals WHERE event_room_id = ?" + (lock ? " FOR UPDATE" : ""), [id]
    );
    const rehearsal = rehearsals[0];
    if (!rehearsal) return null;
    const official = await this.fullRoom(rehearsal.official_room_id, executor);
    return official && !official.rehearsal ? rehearsalRoom(official, rehearsal) : null;
  }

  async resolveFull(token) {
    const match = FULL_ACCESS_TOKEN.exec(token) || FULL_PUBLIC_ID.exec(token);
    if (!match) return null;
    const room = await this.fullRoom(match[1]);
    const now = Date.now();
    if (!room?.event_deck_id || now < room.event_starts_at.getTime() || now >= room.event_ends_at.getTime()) return null;
    const [eligible] = await this.pool.execute(
      `SELECT d.deck_id FROM decks d WHERE d.deck_id = ? AND d.workspace_id = ?
       AND NOT EXISTS (SELECT 1 FROM event_activities a WHERE COALESCE(a.deck_id, a.pending_deck_id) = d.deck_id
                      AND a.status IN ('SCHEDULED', 'LIVE'))`,
      [room.event_deck_id, room.workspace_id]
    );
    return eligible.length ? resolveFullRole(room, token) : null;
  }

  async listFullPreparations(workspaceId) {
    const [direct, annual] = await Promise.all([
      this.pool.execute(
        "SELECT * FROM commercial_full_events WHERE workspace_id = ? AND event_ends_at > UTC_TIMESTAMP(3)", [workspaceId]
      ),
      this.pool.execute(
        `SELECT * FROM commercial_business_terms WHERE workspace_id = ? AND event_room_id IS NOT NULL
         AND event_ends_at > UTC_TIMESTAMP(3)`, [workspaceId]
      )
    ]);
    const now = Date.now();
    const rows = await Promise.all([...direct[0], ...annual[0]].map((row) => this.withSchedule(row)));
    return rows
      .sort((a, b) => a.event_starts_at - b.event_starts_at)
      .map((row) => roomPreparationView(row, now));
  }

  async rescheduleFullRoom({ workspaceId, id, startsAt, endsAt, eventDate, expectedStartsAt, expectedEndsAt }) {
    const expectedStart = eventTime(expectedStartsAt);
    const expectedEnd = eventTime(expectedEndsAt);
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const current = await this.fullRoom(id, connection, true, workspaceId);
      if (!current) throw catalogError("No encontramos el evento en esta cuenta.", 404);
      const room = await this.withSchedule(current, connection, true);
      const schedule = room.schedule;
      const dates = schedule ? fullSchedule({
        eventDate, eventDays: schedule.event_days, timeZone: schedule.time_zone
      }, { annual: !room.event_plan }) : null;
      const starts = dates?.starts ?? eventTime(startsAt);
      const requestedEnd = dates?.ends ?? (endsAt === undefined ? null : eventTime(endsAt));
      const now = Date.now();
      if (room.event_starts_at.getTime() <= now) throw catalogError("El evento ya inició y su horario no se puede cambiar.", 409);
      if (starts.getTime() <= now) throw catalogError("Elige una fecha de inicio futura.");
      if (expectedStart.getTime() !== room.event_starts_at.getTime() || expectedEnd.getTime() !== room.event_ends_at.getTime()) {
        throw catalogError("El horario cambió. Recarga Comercial antes de guardar.", 409);
      }
      if (starts.getTime() === expectedStart.getTime() && (!requestedEnd || requestedEnd.getTime() === expectedEnd.getTime())) return room;
      const plan = room.event_plan || fromJson(room.contract_snapshot).annual;
      const maxDays = plan.conditions.validityDays;
      const contractEnd = room.event_plan ? null : room.ends_at;
      const ends = requestedEnd ?? fullValidityEnd(starts, maxDays, contractEnd);
      if (contractEnd && (starts < room.starts_at || starts >= contractEnd || ends > contractEnd)) {
        throw catalogError("El evento debe quedar dentro de la vigencia del contrato Business.");
      }
      if (ends <= starts) throw catalogError("El fin del evento debe ser posterior al inicio.");
      if (!dates && maxDays && ends - starts > maxDays * DAY_MS) {
        throw catalogError("El evento supera la vigencia de " + maxDays + " días del plan Full.");
      }
      await this.requireFullDecksAvailable(connection, workspaceId, starts, ends, room.event_deck_ids, id);
      const [result] = await connection.execute(
        `UPDATE ${roomTable(room)} SET event_starts_at = ?, event_ends_at = ? WHERE event_room_id = ?
         AND event_starts_at > UTC_TIMESTAMP(3) AND ? > UTC_TIMESTAMP(3)`,
        [starts, ends, id, starts]
      );
      if (!result.affectedRows) throw catalogError("El horario de inicio ya pasó. Recarga Comercial y revisa las fechas.", 409);
      const next = { ...room, event_starts_at: starts, event_ends_at: ends };
      if (schedule) {
        const restartRehearsal = Boolean(schedule.event_deck_id);
        await connection.execute(
          `UPDATE commercial_full_rehearsals
           SET prepares_at = ?, event_date = ?, event_room_revision = event_room_revision + ?
           WHERE official_room_id = ?`,
          [dates.preparesAt, dates.eventDate, Number(restartRehearsal), id]
        );
        next.schedule = {
          ...schedule, prepares_at: dates.preparesAt, event_date: dates.eventDate,
          event_room_revision: schedule.event_room_revision + Number(restartRehearsal)
        };
        next.rehearsalUpdate = rehearsalRoom(next, next.schedule);
        if (restartRehearsal) next.previousRehearsal = rehearsalRoom(room, schedule);
      }
      return next;
    });
  }

  async prepareFullRoom({ workspaceId, id, deckIds, initialDeckId, revision, prepareDeck }) {
    const selected = [...validateDeckIds(deckIds, { allowEmpty: true })];
    return this.workspaceTransaction(workspaceId, async (connection) => {
      const current = await this.fullRoom(id, connection, true, workspaceId);
      if (!current) throw catalogError("No encontramos el evento en tu cuenta.", 404);
      const room = await this.withSchedule(current, connection, true);
      const now = Date.now();
      if (now >= room.event_ends_at.getTime()) throw catalogError("El evento ya terminó.", 409);
      if (room.schedule?.prepares_at.getTime() > now) throw catalogError("La preparación aún no comienza.", 409);
      if (revision !== room.event_deck_list_revision) throw catalogError("La lista de Decks cambió. Recarga Home antes de guardar.", 409);
      if (room.schedule?.event_deck_id && !selected.includes(room.schedule.event_deck_id)) {
        throw catalogError("Conserva el Deck activo del ensayo en la lista.", 409);
      }

      const started = now >= room.event_starts_at.getTime();
      const deckId = started ? room.event_deck_id : (initialDeckId ?? null);
      if (deckId !== null && !selected.includes(deckId)) {
        throw catalogError(started ? "Conserva el Deck activo en la lista." : "El Deck inicial debe estar incluido en el evento.", 409);
      }
      if (!started && deckId !== null) {
        selected.splice(selected.indexOf(deckId), 1);
        selected.unshift(deckId);
      }

      const { event_starts_at: starts, event_ends_at: ends } = room;
      await this.requireFullDecksAvailable(connection, workspaceId, starts, ends, selected, id);
      for (const candidate of selected) await requireEventDeck(connection, workspaceId, candidate, prepareDeck);

      const registrationDeckId = started && room.event_deck_id
        ? (room.event_registration_deck_id || room.event_deck_ids[0] || room.event_deck_id) : null;
      const next = {
        ...room, event_deck_id: deckId, event_deck_ids: selected, event_registration_deck_id: registrationDeckId,
        event_deck_list_revision: revision + 1
      };
      await connection.execute(
        `UPDATE ${roomTable(room)} SET event_deck_id = ?, event_deck_ids = ?, event_registration_deck_id = ?,
         event_deck_list_revision = ? WHERE event_room_id = ?`,
        [deckId, JSON.stringify(selected), registrationDeckId, next.event_deck_list_revision, id]
      );
      return {
        current: next, preparation: roomPreparationView(next, now),
        rehearsal: next.schedule ? rehearsalRoom(next, next.schedule) : null
      };
    });
  }

  async switchFullDeck({ id, role, proof, revision, deckId, prepareDeck, beforeSwitch }) {
    const room = await this.fullRoom(id);
    const allowed = (row) => row && (role === "speaker" || role === "stage") && validRoomProof(row, role, proof);
    if (!allowed(room)) throw catalogError("El enlace no permite cambiar el Deck.", 403);
    return this.workspaceTransaction(room.workspace_id, async (connection) => {
      const current = await this.fullRoom(id, connection, true);
      if (!allowed(current)) throw catalogError("El enlace no permite cambiar el Deck.", 403);
      const now = Date.now();
      if (now < current.event_starts_at.getTime() || now >= current.event_ends_at.getTime()) {
        throw catalogError("El evento está fuera de horario.", 409);
      }
      if (!current.event_deck_ids.includes(deckId)) throw catalogError("El Deck no está incluido en este evento.", 400);
      if (deckId === current.event_deck_id) return { current, previous: null, changed: false };
      if (revision !== current.event_room_revision) throw catalogError("El Deck activo cambió. Vuelve a seleccionar.", 409);
      await requireEventDeck(connection, current.workspace_id, deckId, prepareDeck);
      if (current.event_deck_id) beforeSwitch(current);
      const registrationDeckId = current.event_registration_deck_id
        || (current.event_deck_id ? current.event_deck_ids[0] : deckId);
      await connection.execute(
        `UPDATE ${roomTable(current)} SET event_deck_id = ?, event_registration_deck_id = ?,
         event_room_revision = event_room_revision + 1 WHERE event_room_id = ?`,
        [deckId, registrationDeckId, id]
      );
      return {
        previous: current.event_deck_id ? current : null, changed: true,
        current: { ...current, event_deck_id: deckId, event_registration_deck_id: registrationDeckId,
          event_room_revision: current.event_room_revision + 1 }
      };
    });
  }
}

module.exports = { annualPeriod, BusinessBenefits };
