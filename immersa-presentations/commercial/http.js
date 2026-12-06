const express = require("express");
const path = require("path");
const { availableDemos, CONDITION_FIELDS, DEMO_FEATURES } = require("./catalog");
const { validRoomProof } = require("./full-room");

function createCommercialRouter({ repository, businessBenefits, requireAccount, requirePage, requireAdmin, demoDeckAvailable,
  listWorkspaceDeckIds, prepareDeck, beforeFullSwitch, publishFullSwitch, fullRoomState, describeFullDeck }) {
  const router = express.Router();
  const run = (handler) => async (req, res) => {
    try {
      res.set("Cache-Control", "no-store");
      return await handler(req, res);
    } catch (error) {
      if (!error.statusCode) console.error("[commercial] Operación no disponible", error.code || error.name);
      return res.status(error.statusCode || 500).json({
        error: error.statusCode ? error.message : "No se pudo completar la operación comercial."
      });
    }
  };
  const admin = [requireAccount, requireAdmin];

  router.get("/admin/comercial", requirePage, requireAdmin, (_req, res) => {
    res.set("Cache-Control", "no-store");
    return res.sendFile(path.join(__dirname, "..", "views", "commercial.html"));
  });
  router.get("/api/admin/commercial", ...admin, run(async (_req, res) => {
    const current = await repository.readCatalog();
    return res.json({
      ...current, demoProducts: availableDemos(current.catalog), features: DEMO_FEATURES,
      conditions: CONDITION_FIELDS, revisions: await repository.revisions()
    });
  }));
  router.put("/api/admin/commercial", ...admin, run(async (req, res) => res.json(await repository.save({
    expectedRevision: req.body?.revision, input: req.body?.catalog, actor: req.accountContext.user.id
  }))));
  router.post("/api/admin/commercial/restore", ...admin, run(async (req, res) => {
    const restoredFrom = req.body?.restoreRevision;
    if (!Number.isSafeInteger(restoredFrom) || restoredFrom < 0) {
      return res.status(400).json({ error: "Selecciona una revisión válida." });
    }
    const { catalog } = await repository.readCatalog(restoredFrom);
    return res.json(await repository.save({
      expectedRevision: req.body?.revision, input: catalog, actor: req.accountContext.user.id, restoredFrom
    }));
  }));
  router.post("/api/admin/commercial/demo", ...admin, run(async (req, res) => {
    if (!await demoDeckAvailable()) return res.status(409).json({ error: "Publica el Deck Demo antes de crear una sesión." });
    return res.status(201).json(await repository.createDemo({
      product: req.body?.product, actor: req.accountContext.user.id
    }));
  }));
  if (businessBenefits) {
    const route = "/api/admin/commercial/business/:workspaceId";
    router.get(route, ...admin, run(async (req, res) => {
      const { workspaceId } = req.params;
      const terms = await businessBenefits.list(workspaceId);
      const decks = await listWorkspaceDeckIds(workspaceId);
      return res.json({ terms, decks: await Promise.all(decks.map(describeFullDeck)) });
    }));
    router.post(route, ...admin, run(async (req, res) => res.status(201).json(await businessBenefits.register({
      workspaceId: req.params.workspaceId, startsOn: req.body?.startsOn, licenseCount: req.body?.licenseCount,
      actor: req.accountContext.user.id
    }))));
    router.post(route + "/event", ...admin, run(async (req, res) => res.json(await businessBenefits.assign({
      workspaceId: req.params.workspaceId, startsOn: req.body?.startsOn, deckId: req.body?.deckId, deckIds: req.body?.deckIds,
      startsAt: req.body?.startsAt, endsAt: req.body?.endsAt, actor: req.accountContext.user.id, prepareDeck
    }))));
    const roomPath = "/full/:id/:role/:proof";
    router.get(roomPath, run(async (req, res) => {
      const { id, role, proof } = req.params;
      const row = await businessBenefits.fullRoom(id);
      if (!row || !validRoomProof(row, role, proof)) return res.sendStatus(404);
      res.set("Referrer-Policy", "no-referrer");
      return res.sendFile(path.join(__dirname, "..", "views", "full-room.html"));
    }));
    router.post("/api" + roomPath + "/deck", run(async (req, res) => {
      const { id, role, proof } = req.params;
      const { current, previous } = await businessBenefits.switchFullDeck({
        id, role, proof, revision: req.body?.revision, deckId: req.body?.deckId, prepareDeck, beforeSwitch: beforeFullSwitch
      });
      if (previous) publishFullSwitch(previous, current);
      return res.json(await fullRoomState(current, role));
    }));
  }
  return router;
}

module.exports = { createCommercialRouter };
