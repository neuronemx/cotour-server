const { randomUUID } = require("node:crypto");
const { catalogError, FX } = require("./catalog");
const { isSystemDemoDeckId } = require("../system-demo-deck");

const DECK_PERMISSION_FEATURES = Object.freeze({ [FX]: "FX" });

function permissionView(row) {
  return {
    id: row.id, deckId: row.deck_id, capability: row.capability,
    expiresAt: row.expires_at, grantedAt: row.granted_at, revokedAt: row.revoked_at
  };
}

class DeckPermissions {
  constructor(pool) {
    this.pool = pool;
  }

  async list(workspaceId) {
    const [rows] = await this.pool.execute(
      `SELECT p.* FROM commercial_deck_permissions p
       JOIN decks d ON d.deck_id = p.deck_id AND d.workspace_id = p.workspace_id
       WHERE p.workspace_id = ? ORDER BY p.granted_at DESC, p.id`, [workspaceId]
    );
    return rows.map(permissionView);
  }

  async activeUntil(deckId, capability) {
    const [rows] = await this.pool.execute(
      `SELECT p.expires_at FROM commercial_deck_permissions p
       JOIN decks d ON d.deck_id = p.deck_id AND d.workspace_id = p.workspace_id
       WHERE p.deck_id = ? AND p.capability = ? AND p.revoked_at IS NULL AND p.expires_at > UTC_TIMESTAMP(3)
       ORDER BY p.expires_at DESC LIMIT 1`, [deckId, capability]
    );
    return rows[0]?.expires_at.getTime() ?? 0;
  }

  async grant({ workspaceId, deckId, capability, expiresAt, actor }) {
    if (typeof deckId !== "string" || !/^[a-z0-9][a-z0-9-]{0,190}$/i.test(deckId) || isSystemDemoDeckId(deckId)) {
      throw catalogError("Selecciona un Deck de la cuenta.");
    }
    if (typeof capability !== "string" || !Object.hasOwn(DECK_PERMISSION_FEATURES, capability)) {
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
      const [decks] = await connection.execute(
        "SELECT deck_id FROM decks WHERE deck_id = ? AND workspace_id = ? FOR UPDATE", [deckId, workspaceId]
      );
      if (decks[0]?.deck_id !== deckId) throw catalogError("El Deck no pertenece a esta cuenta.", 404);
      if (expires.getTime() <= Date.now()) throw catalogError("Selecciona una fecha de vencimiento futura.");
      const [active] = await connection.execute(
        `SELECT id, expires_at FROM commercial_deck_permissions
         WHERE workspace_id = ? AND deck_id = ? AND capability = ? AND revoked_at IS NULL
           AND expires_at > UTC_TIMESTAMP(3) LIMIT 1 FOR UPDATE`, [workspaceId, deckId, capability]
      );
      if (active[0]) {
        if (active[0].expires_at.getTime() !== expires.getTime()) {
          throw catalogError("Este Deck ya tiene un permiso vigente para esa función.", 409);
        }
      } else {
        await connection.execute(
          `INSERT INTO commercial_deck_permissions (id, workspace_id, deck_id, capability, expires_at, granted_by_user_id)
           VALUES (?, ?, ?, ?, ?, ?)`, [randomUUID(), workspaceId, deckId, capability, expires, actor]
        );
      }
      await connection.commit();
      return deckId;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  async revoke({ workspaceId, id, actor }) {
    const [result] = await this.pool.execute(
      `UPDATE commercial_deck_permissions
       SET revoked_at = UTC_TIMESTAMP(3), revoked_by_user_id = ?
       WHERE workspace_id = ? AND id = ? AND revoked_at IS NULL AND expires_at > UTC_TIMESTAMP(3)`,
      [actor, workspaceId, id]
    );
    const [rows] = await this.pool.execute(
      "SELECT deck_id FROM commercial_deck_permissions WHERE workspace_id = ? AND id = ?", [workspaceId, id]
    );
    if (!rows[0]) throw catalogError("No encontramos ese permiso en la cuenta.", 404);
    return result.affectedRows ? rows[0].deck_id : null;
  }
}

module.exports = { DeckPermissions, DECK_PERMISSION_FEATURES };
