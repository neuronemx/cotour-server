const { randomBytes, randomUUID } = require("node:crypto");
const { digest, INTENT_DAYS, PUBLIC_SOURCE, TOKEN, normalizeAlias, validAlias } = require("./config");

class ReferralError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const columns = {
  publicName: ["public_name", 120],
  photoUrl: ["photo_url", 2048],
  title: ["title", 160],
  message: ["message", 1500],
  imageUrl: ["image_url", 2048],
  benefit: ["benefit", 500],
  buttonText: ["button_text", 80],
  benefitUrl: ["benefit_url", 2048]
};
const measurements = { impression: "impressions", reopen: "reopens", click: "clicks", visit: "public_visits" };

function profileInput(input) {
  const alias = normalizeAlias(input.alias);
  if (!validAlias(alias)) throw new ReferralError(400, "Usa un alias de hasta 64 caracteres con letras, números y guiones.");
  const values = Object.fromEntries(Object.entries(columns).map(([key, [column, max]]) => {
    const value = typeof input[key] === "string" ? input[key].trim() : "";
    if (value.length > max) throw new ReferralError(400, "Revisa la longitud de los campos.");
    if (key.endsWith("Url") && value) {
      let url;
      try { url = new URL(value); } catch (_error) {}
      if (!url || url.protocol !== "https:" || url.username || url.password) {
        throw new ReferralError(400, "Los enlaces deben usar HTTPS y estar libres de credenciales.");
      }
    }
    return [column, value];
  }));
  if (!values.public_name || !values.title || !values.message || !values.button_text) {
    throw new ReferralError(400, "Completa el nombre, título, mensaje y texto del botón.");
  }
  if (values.benefit_url && !values.benefit) throw new ReferralError(400, "Describe el beneficio antes de agregar su enlace.");
  return { alias, ...values, active: input.active === true ? 1 : 0 };
}

function publicProfile(row) {
  return Object.fromEntries([
    ["alias", row.alias],
    ...Object.entries(columns).filter(([key]) => key !== "benefitUrl").map(([key, [column]]) => [key, row[column]])
  ]);
}

function emptyMetrics() {
  return { impressions: 0, uniqueAudience: 0, reopens: 0, clicks: 0, uniqueClicks: 0, publicVisits: 0, uniquePublic: 0, registered: 0, confirmed: 0, benefits: 0, claimed: 0, licenses: 0, conversion: 0 };
}

function addMetrics(target, row) {
  for (const key of Object.keys(target)) {
    if (row[key] != null) target[key] += Number(row[key]);
  }
  target.conversion = target.uniqueClicks ? Math.round(1000 * target.registered / target.uniqueClicks) / 10 : 0;
  return target;
}

class ReferralRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async rows(sql, args = [], executor = this.pool) {
    const [rows] = await executor.execute(sql, args);
    return rows;
  }

  async first(sql, args, executor) {
    return (await this.rows(sql, args, executor))[0] || null;
  }

  async transaction(work) {
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      const result = await work(connection);
      await connection.commit();
      return result;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async adminProfiles() {
    // Account IDs are opaque. Compare their bytes across the Auth and referral schemas.
    const rows = await this.rows(`SELECT p.*, u.email FROM referral_profiles p
      LEFT JOIN \`user\` u ON CAST(u.id AS BINARY) = CAST(p.user_id AS BINARY)
      ORDER BY p.public_name`);
    return rows.map(row => ({ ...publicProfile(row), id: row.id, email: row.email, active: Boolean(row.active), benefitUrl: row.benefit_url }));
  }

  async saveProfile(id, input) {
    const profile = profileInput(input);
    try {
      return await this.transaction(async connection => {
        const previous = id && await this.first("SELECT id FROM referral_profiles WHERE id = ? FOR UPDATE", [id], connection);
        if (id && !previous) throw new ReferralError(404, "Referidor no encontrado.");
        const profileId = id || randomUUID();
        const properties = Object.keys(profile);
        const values = Object.values(profile);
        if (previous) {
          await this.rows(`UPDATE referral_profiles SET ${properties.map(key => key + " = ?").join(", ")} WHERE id = ?`, [...values, id], connection);
        } else {
          const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
          const user = email && await this.first("SELECT id FROM `user` WHERE email = ? LIMIT 1", [email], connection);
          if (!user) throw new ReferralError(404, "El correo debe pertenecer a una cuenta de IMMERSA.");
          await this.rows(`INSERT INTO referral_profiles (id, user_id, ${properties.join(", ")}) VALUES (?, ?, ${properties.map(() => "?").join(", ")})`, [profileId, user.id, ...values], connection);
        }
        const existingAlias = await this.first("SELECT referrer_id FROM referral_aliases WHERE alias = ? FOR UPDATE", [profile.alias], connection);
        if (existingAlias && existingAlias.referrer_id !== profileId) throw new ReferralError(409, "Ese alias ya está reservado.");
        if (!existingAlias) await this.rows("INSERT INTO referral_aliases (alias, referrer_id) VALUES (?, ?)", [profile.alias, profileId], connection);
        return profileId;
      });
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY") throw new ReferralError(409, "El alias o la cuenta ya está vinculado a un referidor.");
      throw error;
    }
  }

  async activeForUser(userId) {
    return this.first("SELECT id, alias FROM referral_profiles WHERE user_id = ? AND active = 1", [userId]);
  }

  async speakerProfile(userId, deckId, sessionId) {
    return this.first(`SELECT p.id
      FROM referral_profiles p
      JOIN decks d ON d.deck_id = ? AND d.session_id = ?
      JOIN workspaces w ON w.id = d.workspace_id AND w.personal_owner_user_id = p.user_id
      WHERE p.user_id = ? AND p.active = 1`, [deckId, sessionId, userId]);
  }

  async forAlias(alias) {
    if (!validAlias(alias)) return null;
    return this.first(`SELECT p.* FROM referral_aliases a JOIN referral_profiles p ON p.id = a.referrer_id
      WHERE a.alias = ? AND p.active = 1`, [alias]);
  }

  async openInvitation(deckId, sessionId) {
    return this.first(`SELECT p.*, i.id AS invitation_id
      FROM referral_invitations i JOIN referral_profiles p ON p.id = i.referrer_id
      WHERE i.deck_id = ? AND i.session_id = ? AND i.active_slot = 1 AND i.paused_at IS NULL AND p.active = 1`, [deckId, sessionId]);
  }

  async invitation(id) {
    return this.first(`SELECT p.*, i.id AS invitation_id, i.ended_at
      FROM referral_invitations i JOIN referral_profiles p ON p.id = i.referrer_id
      WHERE i.id = ? AND i.paused_at IS NULL AND p.active = 1`, [id]);
  }

  async activate({ deckId, sessionId, presentationTitle }, referrerId) {
    await this.rows(`INSERT INTO referral_invitations (id, referrer_id, deck_id, session_id, presentation_title)
      SELECT ?, id, ?, ?, ? FROM referral_profiles WHERE id = ? AND active = 1
      ON DUPLICATE KEY UPDATE paused_at = IF(referral_invitations.referrer_id = VALUES(referrer_id), NULL, referral_invitations.paused_at)`, [randomUUID(), deckId, sessionId, presentationTitle, referrerId]);
    return this.openInvitation(deckId, sessionId);
  }

  async pause({ deckId, sessionId }, referrerId) {
    await this.rows(`UPDATE referral_invitations SET paused_at = CURRENT_TIMESTAMP(3)
      WHERE deck_id = ? AND session_id = ? AND referrer_id = ? AND active_slot = 1 AND paused_at IS NULL`,
    [deckId, sessionId, referrerId]);
  }

  async openRooms(referrerId) {
    return this.rows("SELECT deck_id, session_id FROM referral_invitations WHERE referrer_id = ? AND active_slot = 1", [referrerId]);
  }

  async end(deckId, sessionId) {
    return this.rows(`UPDATE referral_invitations SET active_slot = NULL, ended_at = CURRENT_TIMESTAMP(3)
      WHERE deck_id = ? AND session_id = ? AND active_slot = 1`, [deckId, sessionId]);
  }

  async track(profile, visitorId, event) {
    const column = measurements[event];
    if (!column) throw new ReferralError(400, "Evento de referido inválido.");
    await this.rows(`INSERT INTO referral_visits (referrer_id, source_id, visitor_hash, ${column})
      VALUES (?, ?, ?, 1) ON DUPLICATE KEY UPDATE ${column} = ${column} + 1`,
    [profile.id, profile.invitation_id || PUBLIC_SOURCE, digest(visitorId)]);
  }

  async startSignup(profile, earlierToken) {
    if (TOKEN.test(earlierToken || "")) {
      const earlier = await this.first(`SELECT r.token_hash FROM referral_signup_intents r JOIN referral_profiles p ON p.id = r.referrer_id
        WHERE r.token_hash = ? AND r.consumed_at IS NULL AND r.expires_at > CURRENT_TIMESTAMP(3) AND p.active = 1`, [digest(earlierToken)]);
      if (earlier) return earlierToken;
    }
    const token = randomBytes(32).toString("base64url");
    await this.rows(`INSERT INTO referral_signup_intents (token_hash, referrer_id, source_id, benefit, benefit_url, expires_at)
      VALUES (?, ?, ?, ?, ?, DATE_ADD(CURRENT_TIMESTAMP(3), INTERVAL ${INTENT_DAYS} DAY))`,
    [digest(token), profile.id, profile.invitation_id || PUBLIC_SOURCE, profile.benefit, profile.benefit_url]);
    return token;
  }

  async attributeNewUser(user, token) {
    if (!token || !user?.id) return;
    return this.transaction(async connection => {
      const intent = await this.first(`SELECT r.*, p.user_id AS referrer_user_id, p.active
        FROM referral_signup_intents r JOIN referral_profiles p ON p.id = r.referrer_id
        WHERE r.token_hash = ? AND r.consumed_at IS NULL AND r.expires_at > CURRENT_TIMESTAMP(3) FOR UPDATE`,
      [digest(token)], connection);
      if (!intent?.active || intent.referrer_user_id === user.id) return;
      await this.rows(`INSERT INTO referral_attributions (user_id, referrer_id, source_id, confirmed_at, benefit, benefit_url)
        VALUES (?, ?, ?, IF(?, CURRENT_TIMESTAMP(3), NULL), ?, ?)
        ON DUPLICATE KEY UPDATE user_id = referral_attributions.user_id`,
      [user.id, intent.referrer_id, intent.source_id, Boolean(user.emailVerified), intent.benefit, intent.benefit_url], connection);
      await this.rows("UPDATE referral_signup_intents SET consumed_at = CURRENT_TIMESTAMP(3) WHERE token_hash = ?", [digest(token)], connection);
    });
  }

  async confirm(userId) {
    await this.rows(`UPDATE referral_attributions SET confirmed_at = CURRENT_TIMESTAMP(3)
      WHERE user_id = ? AND confirmed_at IS NULL
      AND EXISTS (SELECT 1 FROM \`user\` WHERE id = ? AND emailVerified = 1)`, [userId, userId]);
  }

  async benefit(userId, claim = false) {
    const row = await this.first(`SELECT a.benefit, a.benefit_url
      FROM referral_attributions a
      WHERE a.user_id = ? AND a.benefit_url <> ''
      AND EXISTS (SELECT 1 FROM \`user\` WHERE id = ? AND emailVerified = 1)`, [userId, userId]);
    if (!row) return null;
    await this.confirm(userId);
    if (claim) {
      await this.rows("UPDATE referral_attributions SET benefit_claimed_at = COALESCE(benefit_claimed_at, CURRENT_TIMESTAMP(3)) WHERE user_id = ?", [userId]);
    }
    return row;
  }

  async recordContract({ workspaceId, subscriptionId, contractedAt, plan = null, interval = null }) {
    if (!workspaceId || !subscriptionId || !contractedAt) return;
    await this.rows(`INSERT INTO referral_license_contracts (subscription_id, user_id, contracted_at, plan, billing_interval)
      SELECT ?, a.user_id, ?, ?, ? FROM workspaces w JOIN referral_attributions a ON a.user_id = w.personal_owner_user_id
      WHERE w.id = ? AND a.created_at < DATE_ADD(?, INTERVAL 1 SECOND)
      ON DUPLICATE KEY UPDATE subscription_id = referral_license_contracts.subscription_id`,
    [subscriptionId, contractedAt, plan, interval, workspaceId, contractedAt]);
  }

  async setCommissionPaid(subscriptionId, paid, adminId) {
    return this.transaction(async connection => {
      const row = await this.first(
        "SELECT commission_paid_at FROM referral_license_contracts WHERE subscription_id = ? FOR UPDATE",
        [subscriptionId], connection
      );
      if (!row) throw new ReferralError(404, "No se encontró la contratación referida.");
      if (Boolean(row.commission_paid_at) === paid) return;
      await this.rows(`UPDATE referral_license_contracts SET
        commission_paid_at = IF(?, CURRENT_TIMESTAMP(3), NULL), commission_paid_by = ?
        WHERE subscription_id = ?`, [paid, paid ? adminId : null, subscriptionId], connection);
    });
  }

  async commissionRows(referrerId, includeAdmin) {
    const rows = await this.rows(`SELECT c.subscription_id, c.contracted_at AS contractedAt,
        COALESCE(c.plan, b.requested_plan) AS plan, COALESCE(c.billing_interval, b.billing_interval) AS \`interval\`,
        c.commission_paid_at AS paidAt, p.public_name AS referrer
      FROM referral_license_contracts c
      JOIN referral_attributions a ON a.user_id = c.user_id
      JOIN referral_profiles p ON p.id = a.referrer_id
      LEFT JOIN billing_checkout_attempts b ON c.plan IS NULL AND b.id = (
        SELECT attempt.id FROM billing_checkout_attempts attempt
        WHERE attempt.provider_subscription_id = c.subscription_id AND attempt.status = 'completed'
        ORDER BY attempt.created_at, attempt.id LIMIT 1
      )
      ${referrerId ? "WHERE a.referrer_id = ?" : ""}
      ORDER BY c.contracted_at DESC, c.subscription_id`, referrerId ? [referrerId] : []);
    return rows.map(({ subscription_id: subscriptionId, ...row }) => ({
      ...row,
      reference: digest(subscriptionId).toString("hex").slice(0, 10).toUpperCase(),
      ...(includeAdmin ? { subscriptionId } : {})
    }));
  }

  async dashboard(referrerId = null, { includeAdmin = false } = {}) {
    const where = (table) => referrerId ? `WHERE ${table}.referrer_id = ?` : "";
    const args = referrerId ? [referrerId] : [];
    const [visits, accounts, contracts, dates, sessions, commissions, gift] = await Promise.all([
      this.rows(`SELECT v.source_id,
        SUM(v.impressions) AS impressions, COUNT(IF(v.impressions > 0, 1, NULL)) AS uniqueAudience,
        SUM(v.reopens) AS reopens, SUM(v.clicks) AS clicks, COUNT(IF(v.clicks > 0, 1, NULL)) AS uniqueClicks,
        SUM(v.public_visits) AS publicVisits, COUNT(IF(v.public_visits > 0, 1, NULL)) AS uniquePublic
        FROM referral_visits v ${where("v")} GROUP BY v.source_id`, args),
      this.rows(`SELECT a.source_id, COUNT(*) AS registered,
        SUM(a.confirmed_at IS NOT NULL OR COALESCE(u.emailVerified, 0) = 1) AS confirmed,
        SUM((a.confirmed_at IS NOT NULL OR COALESCE(u.emailVerified, 0) = 1) AND a.benefit_url <> '') AS benefits,
        COUNT(a.benefit_claimed_at) AS claimed
        FROM referral_attributions a
        LEFT JOIN \`user\` u ON CAST(u.id AS BINARY) = CAST(a.user_id AS BINARY)
        ${where("a")} GROUP BY a.source_id`, args),
      this.rows(`SELECT a.source_id, COUNT(*) AS licenses FROM referral_license_contracts c
        JOIN referral_attributions a ON a.user_id = c.user_id ${where("a")} GROUP BY a.source_id`, args),
      this.rows(`SELECT DATE_FORMAT(a.created_at, '%Y-%m-%d') AS day, COUNT(*) AS total
        FROM referral_attributions a ${where("a")} GROUP BY day ORDER BY day`, args),
      this.rows(`SELECT i.id, i.deck_id AS deckId, i.session_id AS sessionId, i.presentation_title AS title,
        i.activated_at AS activatedAt, i.ended_at AS endedAt
        FROM referral_invitations i ${where("i")} ORDER BY i.activated_at DESC`, args),
      this.commissionRows(referrerId, includeAdmin),
      this.first(`SELECT 1 FROM referral_profiles WHERE benefit_url <> '' ${referrerId ? "AND id = ?" : ""} LIMIT 1`, args)
    ]);
    const totals = emptyMetrics();
    const bySource = new Map();
    for (const row of [...visits, ...accounts, ...contracts]) {
      addMetrics(totals, row);
      const metrics = bySource.get(row.source_id) || emptyMetrics();
      bySource.set(row.source_id, addMetrics(metrics, row));
    }
    return {
      totals,
      activations: sessions.length,
      commissions,
      hasBenefit: Boolean(gift) || totals.benefits > 0,
      daily: dates.map(day => ({ day: day.day, total: Number(day.total) })),
      public: bySource.get(PUBLIC_SOURCE) || emptyMetrics(),
      sessions: sessions.map(session => ({ ...session, metrics: bySource.get(session.id) || emptyMetrics() }))
    };
  }
}

module.exports = { ReferralRepository, ReferralError, publicProfile, profileInput };
