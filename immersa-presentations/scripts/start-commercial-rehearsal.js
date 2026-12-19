const { commercialRehearsalEnabled } = require("../commercial/catalog");
const { createMysqlPool, readMysqlConfig } = require("../db/mysql");
const { runMigrations } = require("../db/migrate");

async function main() {
  if (!commercialRehearsalEnabled()
    || process.env.RAILWAY_SERVICE_ID !== "06476046-5434-49a3-bcf6-d0e0c8de685a"
    || readMysqlConfig().host.toLowerCase() !== "mysql-q3h2.railway.internal") {
    throw Object.assign(new Error("The commercial rehearsal must use its own Railway service and private MySQL."), { code: "REHEARSAL_TARGET_MISMATCH" });
  }
  const pool = createMysqlPool();
  try {
    const { executed, total } = await runMigrations(pool);
    const { runAuthMigration } = await import("../auth/migrate-auth-v1.mjs");
    await runAuthMigration({ database: pool });
    console.log("[commercial rehearsal] MySQL schema ready (" + executed.length + " applied, " + total + " known).");
  } finally {
    await pool.end();
  }
  require("../server");
}

main().catch((error) => {
  console.error("[commercial rehearsal] Startup stopped:", error.code || error.name);
  process.exitCode = 1;
});
