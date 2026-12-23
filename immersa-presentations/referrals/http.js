const { randomBytes } = require("node:crypto");
const express = require("express");
const QRCode = require("qrcode");
const { INTENT_DAYS, TOKEN, normalizeAlias } = require("./config");
const { ReferralError, publicProfile } = require("./repository");

const VISITOR_COOKIE = "immersa_referral_visitor";
const INTENT_COOKIE = "immersa_referral_signup";

function cookie(req, name) {
  const value = String(req.headers.cookie || "").split(/;\s*/).find(part => part.startsWith(name + "="))?.slice(name.length + 1);
  return TOKEN.test(value || "") ? value : "";
}

function setCookie(res, name, value, maxAge, secure) {
  res.cookie(name, value, { maxAge, httpOnly: true, secure, sameSite: "lax", path: "/" });
}

function createReferralHttp({ repository, proof, publicDir, baseURL, requireAccount, requirePage, requireAdmin, onProfileChange }) {
  const router = express.Router();
  const origin = new URL(baseURL).origin;
  const secure = origin.startsWith("https:");
  const page = (name) => (_req, res) => res.sendFile("referrals/" + name + ".html", { root: publicDir });
  const run = (action) => async (req, res, next) => {
    try {
      return await action(req, res, next);
    } catch (error) {
      if (error instanceof ReferralError) return res.status(error.status).json({ error: error.message });
      console.error("[referrals] request failed", error.code || error.name);
      return res.status(503).json({ error: "Referidos no está disponible en este momento." });
    }
  };

  function visitor(req, res) {
    const existing = cookie(req, VISITOR_COOKIE);
    if (existing) return existing;
    const created = randomBytes(32).toString("base64url");
    setCookie(res, VISITOR_COOKIE, created, 365 * 24 * 60 * 60 * 1000, secure);
    return created;
  }

  async function publicInvitation(alias) {
    const profile = await repository.forAlias(normalizeAlias(alias));
    if (!profile) throw new ReferralError(404, "Esta invitación ya no está disponible.");
    return profile;
  }

  async function sessionInvitation(value) {
    const receipt = proof.read(value);
    const profile = receipt && await repository.invitation(receipt.id);
    if (!profile) throw new ReferralError(404, "Esta invitación ya no está disponible.");
    return { profile, visitorId: receipt.visitorId };
  }

  function protect(req, res, next) {
    res.set({ "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
    if (req.method !== "GET" && req.method !== "HEAD") {
      const source = req.get("origin");
      const sameOrigin = req.get("sec-fetch-site") === "same-origin";
      if (source !== origin && !(sameOrigin && (!source || source === "null"))) return res.sendStatus(403);
    }
    next();
  }

  router.use(["/api/referidos", "/api/admin/referidos", "/referidos", "/r"], protect);
  router.get("/r/:alias", page("landing"));
  router.get("/referidos/mis-referidos", requirePage, run(requireReferrer), page("dashboard"));
  router.get("/referidos/bienvenida/:intent", (req, res, next) => {
    if (!TOKEN.test(req.params.intent)) return res.redirect("/home");
    return next();
  }, requirePage, page("welcome"));
  router.get("/referidos/beneficio", requirePage, page("welcome"));
  router.get("/admin/referidos", requirePage, requireAdmin, page("admin"));

  router.get("/api/referidos/externo/:alias", run(async (req, res) => {
    const profile = await publicInvitation(req.params.alias);
    await repository.track(profile, visitor(req, res), "visit");
    return res.json(publicProfile(profile));
  }));

  router.post("/api/referidos/sesion", run(async (req, res) => {
    const { profile, visitorId } = await sessionInvitation(req.body?.proof);
    const event = req.body?.event;
    if (event === "impression" || event === "reopen") await repository.track(profile, visitorId, event);
    return res.json(publicProfile(profile));
  }));

  router.post("/referidos/registro", express.urlencoded({ extended: false, limit: "4kb" }), run(async (req, res) => {
    const { profile, visitorId } = req.body?.proof
      ? await sessionInvitation(req.body.proof)
      : { profile: await publicInvitation(req.body?.alias), visitorId: visitor(req, res) };
    const token = await repository.startSignup(profile, cookie(req, INTENT_COOKIE));
    setCookie(res, INTENT_COOKIE, token, INTENT_DAYS * 24 * 60 * 60 * 1000, secure);
    await repository.track(profile, visitorId, "click");
    return res.redirect(303, "/auth?mode=signup&returnTo=" + encodeURIComponent("/referidos/bienvenida/" + token));
  }));

  router.get("/api/referidos/cuenta", requireAccount, run(async (req, res) => {
    const userId = req.accountContext.user.id;
    const [referrer, benefit] = await Promise.all([repository.activeForUser(userId), repository.benefit(userId)]);
    return res.json({ referrer: Boolean(referrer), benefit: benefit?.benefit || "" });
  }));

  router.post("/api/referidos/beneficio", requireAccount, run(async (req, res) => {
    const benefit = await repository.benefit(req.accountContext.user.id, true);
    if (!benefit) throw new ReferralError(404, "Aún no hay un beneficio disponible para esta cuenta.");
    return res.redirect(303, benefit.benefit_url);
  }));

  async function requireReferrer(req, res, next) {
    const referrer = await repository.activeForUser(req.accountContext.user.id);
    if (!referrer) throw new ReferralError(403, "Esta cuenta no tiene acceso a Referidos.");
    req.referrer = referrer;
    return next();
  }

  function shareLink(referrer) {
    return origin + "/r/" + referrer.alias;
  }

  router.get("/api/referidos/dashboard", requireAccount, run(requireReferrer), run(async (req, res) => {
    const { referrer } = req;
    return res.json({ ...await repository.dashboard(referrer.id), link: shareLink(referrer) });
  }));
  router.get("/api/referidos/qr.png", requireAccount, run(requireReferrer), run(async (req, res) => {
    const png = await QRCode.toBuffer(shareLink(req.referrer), { width: 1200, margin: 4, errorCorrectionLevel: "M" });
    return res.attachment("IMMERSA-" + req.referrer.alias + ".png").type("png").send(png);
  }));

  function refresh(id) {
    void onProfileChange?.(id).catch(error => console.error("[referrals] profile refresh", error.code || error.name));
  }

  router.get("/api/admin/referidos", requireAccount, requireAdmin, run(async (_req, res) => {
    return res.json({ profiles: await repository.adminProfiles() });
  }));
  router.post("/api/admin/referidos", requireAccount, requireAdmin, run(async (req, res) => {
    const id = await repository.saveProfile(null, req.body || {});
    refresh(id);
    return res.status(201).json({ id });
  }));
  router.put("/api/admin/referidos/:id", requireAccount, requireAdmin, run(async (req, res) => {
    const id = await repository.saveProfile(req.params.id, req.body || {});
    refresh(id);
    return res.json({ id });
  }));
  router.get("/api/admin/referidos/metricas", requireAccount, requireAdmin, run(async (req, res) => {
    const id = typeof req.query.id === "string" ? req.query.id : null;
    return res.json(await repository.dashboard(id, { includeAdmin: true }));
  }));

  router.put("/api/admin/referidos/comisiones/:subscriptionId", requireAccount, requireAdmin, run(async (req, res) => {
    const { subscriptionId } = req.params;
    const paid = req.body?.paid;
    if (!/^[A-Za-z0-9_-]{1,191}$/.test(subscriptionId) || typeof paid !== "boolean") {
      throw new ReferralError(400, "El estado de la comisión no es válido.");
    }
    await repository.setCommissionPaid(subscriptionId, paid, req.accountContext.user.id);
    return res.json({ paid });
  }));

  return router;
}

module.exports = { createReferralHttp };
