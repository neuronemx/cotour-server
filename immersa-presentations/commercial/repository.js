const { createHmac, randomBytes, timingSafeEqual } = require("node:crypto");
const { applyBusinessQuotaDefaults, baseCatalog, catalogError, demoSnapshot, validateCatalog } = require("./catalog");
const { DEMO_PUBLISHED_DECK_ID } = require("../system-demo-deck");

const DEMO_ACCESS_TOKEN = /^a_cd([a-f0-9]{32})([spba])([a-f0-9]{32})$/;
const DEMO_PUBLIC_ID = /^p_cd([a-f0-9]{32})([a-f0-9]{32})$/;
const DEMO_SESSION_ID = /^commercial_[a-f0-9]{32}$/;
const ROLE_CODES = Object.freeze({ speaker: "s", screen: "p", stage: "b", audience: "a" });
const ROLES = Object.keys(ROLE_CODES);
const DEMO_TTL_HOURS = 8;

function fromJson(value) {
  return typeof value === "string" ? JSON.parse(value) : value;
}

function signature({ id, signing_key: secret }, purpose) {
  return createHmac("sha256", Buffer.from(secret, "hex")).update(id + "/" + purpose).digest("hex").slice(0, 32);
}

function serverLinks(row) {
  const sessionId = "commercial_" + row.id;
  const snapshot = {
    ...fromJson(row.product_snapshot),
    expiresAt: new Date(row.expires_at).getTime()
  };
  return Object.fromEntries(ROLES.map((role) => [role, {
    session_id: sessionId, deck_id: DEMO_PUBLISHED_DECK_ID, role, active: true,
    access_token: "a_cd" + row.id + ROLE_CODES[role] + signature(row, role),
    ...(role === "audience" ? { public_id: "p_cd" + row.id + signature(row, "public") } : {}),
    commercialDemo: snapshot
  }]));
}

class CommercialRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async readCatalog(revision = null, executor = this.pool) {
    const [rows] = revision === null
      ? await executor.execute("SELECT revision, catalog FROM commercial_catalog_revisions ORDER BY revision DESC LIMIT 1")
      : await executor.execute("SELECT revision, catalog FROM commercial_catalog_revisions WHERE revision = ?", [revision]);
    if (!rows[0]) {
      if (revision !== null && revision !== 0) throw catalogError("No existe esa revisión.", 404);
      return { revision: 0, catalog: baseCatalog };
    }
    const catalog = fromJson(rows[0].catalog);
    return { revision: rows[0].revision, catalog: revision === null ? applyBusinessQuotaDefaults(catalog) : catalog };
  }

  async revisions() {
    const [rows] = await this.pool.execute(
      "SELECT revision, created_at, restored_from FROM commercial_catalog_revisions ORDER BY revision DESC LIMIT 25"
    );
    return rows;
  }

  async save({ expectedRevision, input, actor, restoredFrom = null }) {
    const current = await this.readCatalog();
    const { revision } = current;
    const conflict = () => catalogError("Otra persona actualizó el catálogo. Recarga antes de guardar.", 409);
    if (revision !== expectedRevision) throw conflict();
    const catalog = validateCatalog(input);
    if (revision === 0) {
      await this.pool.execute(
        "INSERT IGNORE INTO commercial_catalog_revisions (revision, catalog, changed_by_user_id) VALUES (0, ?, 'system')",
        [JSON.stringify(current.catalog)]
      );
    }
    try {
      await this.pool.execute(
        "INSERT INTO commercial_catalog_revisions (revision, catalog, changed_by_user_id, restored_from) VALUES (?, ?, ?, ?)",
        [revision + 1, JSON.stringify(catalog), actor, restoredFrom]
      );
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY") throw conflict();
      throw error;
    }
    return { revision: revision + 1, catalog };
  }

  async createDemo({ product, actor }) {
    const { revision, catalog } = await this.readCatalog();
    const snapshot = { ...demoSnapshot(catalog, product), revision };
    const row = {
      id: randomBytes(16).toString("hex"),
      signing_key: randomBytes(32).toString("hex"),
      product_snapshot: snapshot,
      expires_at: new Date(Date.now() + DEMO_TTL_HOURS * 60 * 60 * 1000)
    };
    await this.pool.execute(
      "INSERT INTO commercial_demo_sessions (id, signing_key, product_snapshot, created_by_user_id, expires_at) VALUES (?, ?, ?, ?, ?)",
      [row.id, row.signing_key, JSON.stringify(snapshot), actor, row.expires_at]
    );
    const links = serverLinks(row);
    return {
      product: { id: snapshot.id, name: snapshot.name },
      expiresAt: row.expires_at,
      links: {
        speaker: "/speaker/" + links.speaker.access_token,
        stage: "/stage/" + links.stage.access_token,
        screen: "/screen/" + links.screen.access_token,
        audience: "/" + links.audience.public_id
      }
    };
  }

  async resolveDemo(token) {
    const access = DEMO_ACCESS_TOKEN.exec(token);
    const match = access || DEMO_PUBLIC_ID.exec(token);
    if (!match) return null;
    const [rows] = await this.pool.execute(
      "SELECT id, signing_key, product_snapshot, expires_at FROM commercial_demo_sessions WHERE id = ? AND expires_at > CURRENT_TIMESTAMP(3)",
      [match[1]]
    );
    if (!rows[0]) return null;
    const role = access ? ROLES.find((item) => ROLE_CODES[item] === match[2]) : "audience";
    const links = serverLinks(rows[0]);
    const link = links[role];
    const expected = access ? link.access_token : link.public_id;
    if (!timingSafeEqual(Buffer.from(expected), Buffer.from(token))) return null;
    return { accessLink: link, relatedLinks: links };
  }
}

module.exports = { CommercialRepository, DEMO_ACCESS_TOKEN, DEMO_PUBLIC_ID, DEMO_SESSION_ID };
