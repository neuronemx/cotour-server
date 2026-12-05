const { createHash, createHmac, timingSafeEqual } = require("node:crypto");

const BETA_ENVIRONMENT_ID = "9ae7d5ba-2954-4c96-818a-ee918310e20d";
const BETA_URL = "https://beta.immersalive.com";
const PUBLIC_SOURCE = "public";
const INTENT_DAYS = 30;
const ALIAS = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TOKEN = /^[A-Za-z0-9_-]{43}$/;
const ID = /^[a-f0-9-]{36}$/;
const VISITOR = /^[a-z0-9_-]{8,191}$/i;

function referralsEnabled(env = process.env) {
  if (env.RAILWAY_ENVIRONMENT_ID) return env.RAILWAY_ENVIRONMENT_ID === BETA_ENVIRONMENT_ID && env.IMMERSA_REFERRALS_ENABLED !== "false";
  return env.NODE_ENV !== "production" && env.IMMERSA_REFERRALS_ENABLED === "true";
}

function digest(value) {
  return createHash("sha256").update(value).digest();
}

function createSessionProof(secret) {
  if (!secret) throw new Error("El programa de referidos requiere el secreto de autenticación existente");
  function sign(payload) {
    return createHmac("sha256", secret).update("immersa-referrals/").update(payload).digest();
  }
  return {
    issue(id, audienceId) {
      if (!ID.test(id) || !VISITOR.test(audienceId)) return "";
      const payload = Buffer.from(JSON.stringify([id, audienceId])).toString("base64url");
      return payload + "." + sign(payload).toString("base64url");
    },
    read(proof) {
      if (typeof proof !== "string" || proof.length > 400) return null;
      const [payload, mac, extra] = proof.split(".");
      if (extra !== undefined || !payload || !TOKEN.test(mac || "")) return null;
      if (!timingSafeEqual(Buffer.from(mac, "base64url"), sign(payload))) return null;
      try {
        const [id, visitorId] = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
        return ID.test(id) && VISITOR.test(visitorId) ? { id, visitorId } : null;
      } catch (_error) {
        return null;
      }
    }
  };
}

function normalizeAlias(value) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function validAlias(value) {
  return value.length <= 64 && ALIAS.test(value);
}

function signupIntent(callbackURL, baseURL) {
  if (typeof callbackURL !== "string") return "";
  try {
    const origin = new URL(baseURL).origin;
    const url = new URL(callbackURL, origin);
    if (url.origin !== origin) return "";
    const token = /^\/referidos\/bienvenida\/([\w-]{43})$/.exec(url.pathname)?.[1];
    return TOKEN.test(token || "") ? token : "";
  } catch (_error) {
    return "";
  }
}

module.exports = { BETA_URL, PUBLIC_SOURCE, INTENT_DAYS, TOKEN, digest, createSessionProof, referralsEnabled, normalizeAlias, validAlias, signupIntent };
