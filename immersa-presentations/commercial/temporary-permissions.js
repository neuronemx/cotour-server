const { randomUUID } = require("node:crypto");
const { catalogError, DEMO_FEATURES, FLOATING_VIDEO, FX } = require("./catalog");

const TEMPORARY_PERMISSION_FEATURES = Object.freeze({
  [FX]: DEMO_FEATURES[FX],
  [FLOATING_VIDEO]: DEMO_FEATURES[FLOATING_VIDEO]
});

function permissionView(row) {
  return {
    id: row.id, deckId: row.deck_id, capability: row.capability,
    expiresAt: row.expires_at, grantedAt: row.granted_at, revokedAt: row.revoked_at
  };
}

class TemporaryPermissions {
  constructor(pool) {
    this.pool = pool;
  }

  async list(workspaceId) {
    const [rows] = await this.pool.execute(
      `SELECT id, NULL AS deck_id, capability, expires_at, granted_at, revoked_at
       FROM commercial_account_permissions
       WHERE workspace_id = ?
       UNION ALL
       SELECT p.id, p.deck_id, p.capability, p.expires_at, p.granted_at, p.revoked_at
       FROM commercial_deck_permissions p
       JOIN decks d ON d.deck_id = p.deck_id AND d.workspace_id = p.workspace_id
       WHERE p.workspace_id = ? ORDER BY granted_at DESC, id`, [workspaceId, workspaceId]
    );
    return rows.map(permissionView);
  }

  async activeForDeck(deckId) {
    const [rows] = await this.pool.execute(
      `SELECT capability, MAX(expires_at) AS expires_at FROM (
         SELECT p.capability, p.expires_at FROM decks d
         JOIN commercial_account_permissions p ON p.workspace_id = d.workspace_id
         WHERE d.deck_id = ? AND p.revoked_at IS NULL AND p.expires_at > UTC_TIMESTAMP(3)
         UNION ALL
         SELECT p.capability, p.expires_at FROM decks d
         JOIN commercial_deck_permissions p ON p.deck_id = d.deck_id AND p.workspace_id = d.workspace_id
         WHERE d.deck_id = ? AND p.revoked_at IS NULL AND p.expires_at > UTC_TIMESTAMP(3)
       ) AS active_permissions GROUP BY capability`, [deckId, deckId]
    );
    return Object.fromEntries(rows.map(row => [row.capability, row.expires_at.getTime()]));
  }

  async activeUntil(deckId, capability) {
    return (await this.activeForDeck(deckId))[capability] ?? 0;
  }

  async grant({ workspaceId, capability, expiresAt, actor }) {
    if (typeof capability !== "string" || !Object.hasOwn(TEMPORARY_PERMISSION_FEATURES, capability)) {
      throw catalogError("Selecciona una función disponible.");
    }
    const expires = typeof expiresAt === "string" ? new Date(expiresAt) : new Date(NaN);
    if (!Number.isFinite(expires.getTime()) ||
      expires.toISOString() !== expiresAt || expires.getUTCFullYear() > 9999 || expires.getTime() <= Date.now()) {
      throw catalogError("Selecciona una fecha de vencimiento futura.");
    }
    const connection = await this.pool.getConnection();
    try {
      await connection.beginTransaction();
      const [workspaces] = await connection.execute(
        "SELECT id FROM workspaces WHERE id = ? FOR UPDATE", [workspaceId]
      );
      if (!workspaces.length) throw catalogError("No encontramos esa cuenta.", 404);
      if (expires.getTime() <= Date.now()) throw catalogError("Selecciona una fecha de vencimiento futura.");
      const [active] = await connection.execute(
        `SELECT expires_at FROM commercial_account_permissions
         WHERE workspace_id = ? AND capability = ? AND revoked_at IS NULL
           AND expires_at > UTC_TIMESTAMP(3) LIMIT 1 FOR UPDATE`, [workspaceId, capability]
      );
      if (active[0]) {
        if (active[0].expires_at.getTime() !== expires.getTime()) {
          throw catalogError("Esta cuenta ya tiene un permiso vigente para esa función.", 409);
        }
      } else {
        await connection.execute(
          `INSERT INTO commercial_account_permissions (id, workspace_id, capability, expires_at, granted_by_user_id)
           VALUES (?, ?, ?, ?, ?)`, [randomUUID(), workspaceId, capability, expires, actor]
        );
      }
      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async revoke({ workspaceId, id, actor }) {
    const [rows] = await this.pool.execute(
      `SELECT NULL AS deck_id, capability FROM commercial_account_permissions WHERE workspace_id = ? AND id = ?
       UNION ALL
       SELECT deck_id, capability FROM commercial_deck_permissions WHERE workspace_id = ? AND id = ?`,
      [workspaceId, id, workspaceId, id]
    );
    if (!rows[0]) throw catalogError("No encontramos ese permiso en la cuenta.", 404);
    const { deck_id: deckId, capability } = rows[0];
    const table = deckId === null ? "commercial_account_permissions" : "commercial_deck_permissions";
    const [result] = await this.pool.execute(
      `UPDATE ${table}
       SET revoked_at = UTC_TIMESTAMP(3), revoked_by_user_id = ?
       WHERE workspace_id = ? AND id = ? AND revoked_at IS NULL AND expires_at > UTC_TIMESTAMP(3)`,
      [actor, workspaceId, id]
    );
    return result.affectedRows ? { workspaceId, deckId, capability } : null;
  }
}

module.exports = { TemporaryPermissions, TEMPORARY_PERMISSION_FEATURES };
