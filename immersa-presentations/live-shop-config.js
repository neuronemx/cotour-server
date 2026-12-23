const { BETA_ENVIRONMENT_ID, betaDemoAccount } = require("./auth/commercial-capabilities");

function liveShopDemoEnabled(env = process.env) {
  return env.RAILWAY_ENVIRONMENT_ID !== BETA_ENVIRONMENT_ID
    && Boolean(env.IMMERSA_LIVE_SHOP_ENVIRONMENT_ID)
    && env.IMMERSA_LIVE_SHOP_ENVIRONMENT_ID === env.RAILWAY_ENVIRONMENT_ID;
}

function liveShopEnabled(env = process.env) {
  return liveShopDemoEnabled(env)
    || (env.RAILWAY_ENVIRONMENT_ID === BETA_ENVIRONMENT_ID && env.IMMERSA_LIVE_SHOP_BETA_ENABLED === "true");
}

function liveShopTester(user, env = process.env) {
  const email = String(user?.email || "").trim().toLowerCase();
  const allowed = String(env.IMMERSA_LIVE_SHOP_TEST_EMAILS || "").toLowerCase().split(/[,;\s]+/);
  return liveShopEnabled(env) && Boolean(user?.id && email) && (allowed.includes(email) || betaDemoAccount(user, env));
}

module.exports = { liveShopDemoEnabled, liveShopEnabled, liveShopTester };
