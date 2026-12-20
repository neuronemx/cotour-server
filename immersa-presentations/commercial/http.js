const express = require("express");
const multer = require("multer");
const { constants: { MAX_LOGO_BYTES } } = require("../brand-mentions-api");
const path = require("path");
const { availableDemos, availableFullPlans, catalogError, CONDITION_FIELDS, DEMO_FEATURES } = require("./catalog");
const { validRoomProof } = require("./full-room");
const { TEMPORARY_PERMISSION_FEATURES } = require("./temporary-permissions");

function createCommercialRouter({ repository, businessBenefits, betaFeatures = true, fullFeatures = betaFeatures, temporaryPermissions, requireAccount, requirePage, requireAdmin, demoDeckAvailable,
  listWorkspaceDeckIds, prepareDeck, beforeFullSwitch, publishFullSwitch, fullRoomState, describeFullDeck, onBusinessSeatChange,
  onTemporaryPermissionChange }) {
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
      ...current, betaFeatures, fullFeatures, demoProducts: betaFeatures ? availableDemos(current.catalog) : [], features: DEMO_FEATURES,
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
  if (betaFeatures) router.post("/api/admin/commercial/demo", ...admin, run(async (req, res) => {
    if (!await demoDeckAvailable()) return res.status(409).json({ error: "Publica el Deck Demo antes de crear una sesión." });
    return res.status(201).json(await repository.createDemo({
      product: req.body?.product, actor: req.accountContext.user.id
    }));
  }));
  if (businessBenefits) {
    const route = "/api/admin/commercial/business/:workspaceId";
    router.get(route, ...admin, run(async (req, res) => {
      const { workspaceId } = req.params;
      const [terms, seats, deckIds, fullEvents, { catalog }, permissions] = await Promise.all([
        businessBenefits.list(workspaceId), businessBenefits.listSeats(workspaceId), listWorkspaceDeckIds(workspaceId),
        fullFeatures ? businessBenefits.listFullEvents(workspaceId) : [], repository.readCatalog(), temporaryPermissions?.list(workspaceId)
      ]);
      const fullPlans = (fullFeatures ? availableFullPlans(catalog) : []).map(({ id, name, conditions }) => ({
        id, name, connections: conditions.connections, validityDays: conditions.validityDays
      }));
      return res.json({
        terms, seats, decks: await Promise.all(deckIds.map(describeFullDeck)), fullEvents, fullPlans,
        ...(temporaryPermissions ? { permissions, permissionFeatures: TEMPORARY_PERMISSION_FEATURES } : {})
      });
    }));
    if (temporaryPermissions) {
      const permissionsPath = route + "/temporary-permissions";
      router.post(permissionsPath, ...admin, run(async (req, res) => {
        const { workspaceId } = req.params;
        const { deckId, capability, expiresAt } = req.body || {};
        if (deckId !== undefined) {
          return res.status(400).json({ error: "Actualiza Comercial para otorgar el permiso a la cuenta." });
        }
        await temporaryPermissions.grant({ workspaceId, capability, expiresAt, actor: req.accountContext.user.id });
        await onTemporaryPermissionChange?.({ workspaceId, deckId: null, capability });
        return res.status(201).json({ permissions: await temporaryPermissions.list(workspaceId) });
      }));
      router.delete(permissionsPath + "/:id", ...admin, run(async (req, res) => {
        const { workspaceId, id } = req.params;
        const change = await temporaryPermissions.revoke({ workspaceId, id, actor: req.accountContext.user.id });
        if (change) await onTemporaryPermissionChange?.(change);
        return res.json({ permissions: await temporaryPermissions.list(workspaceId) });
      }));
    }
    const whiteLabelPath = route + "/white-label";
    const uploadLogo = multer({
      storage: multer.memoryStorage(), limits: { files: 1, fileSize: MAX_LOGO_BYTES, fields: 6, fieldSize: 1024 }
    }).single("logo");
    router.get(whiteLabelPath, ...admin, run(async (req, res) =>
      res.json(await businessBenefits.whiteLabelConfig(req.params.workspaceId))));
    router.put(whiteLabelPath, ...admin, (req, res, next) => uploadLogo(req, res, (error) => {
      if (!error) return next();
      res.status(error.code === "LIMIT_FILE_SIZE" ? 413 : 400).json({ error: "Selecciona un solo logo de hasta 5 MB." });
    }), run(async (req, res) => {
      const input = req.body || {};
      await businessBenefits.saveWhiteLabel({
        workspaceId: req.params.workspaceId, mode: input.mode,
        revision: typeof input.revision === "string" && /^\d+$/.test(input.revision) ? Number(input.revision) : input.revision,
        restoreRevision: input.restoreRevision, input, file: req.file, actor: req.accountContext.user.id
      });
      return res.json(await businessBenefits.whiteLabelConfig(req.params.workspaceId));
    }));
    router.get(route + "/decks", ...admin, run(async (req, res) => {
      const ids = await listWorkspaceDeckIds(req.params.workspaceId);
      return res.json({ decks: await Promise.all(ids.map(describeFullDeck)) });
    }));
    router.put(route + "/seat", ...admin, run(async (req, res) => {
      if (req.body?.deckIds !== undefined) {
        throw catalogError("Actualiza Comercial para asignar la licencia a la cuenta.");
      }
      const { seat, changedDecks } = await businessBenefits.assignSeat({
        workspaceId: req.params.workspaceId, startsOn: req.body?.startsOn, assigneeWorkspaceId: req.body?.assigneeWorkspaceId,
        actor: req.accountContext.user.id
      });
      onBusinessSeatChange(changedDecks);
      return res.json({ seat });
    }));
    router.delete(route + "/seat/:id", ...admin, run(async (req, res) => {
      const { changedDecks } = await businessBenefits.releaseSeat({
        workspaceId: req.params.workspaceId, id: req.params.id, actor: req.accountContext.user.id
      });
      onBusinessSeatChange(changedDecks);
      return res.sendStatus(204);
    }));
    router.post(route, ...admin, run(async (req, res) => res.status(201).json(await businessBenefits.register({
      workspaceId: req.params.workspaceId, startsOn: req.body?.startsOn, licenseCount: req.body?.licenseCount,
      actor: req.accountContext.user.id
    }))));
    if (!fullFeatures) return router;
    router.post(route + "/event", ...admin, run(async (req, res) => res.json(await businessBenefits.assign({
      workspaceId: req.params.workspaceId, startsOn: req.body?.startsOn, deckIds: req.body?.deckIds,
      schedule: req.body || {}, actor: req.accountContext.user.id, prepareDeck
    }))));
    const fullPath = "/api/admin/commercial/full/:workspaceId";
    router.post(fullPath, ...admin, run(async (req, res) =>
      res.status(201).json(await businessBenefits.registerFullEvent({
        workspaceId: req.params.workspaceId, name: req.body?.name, planId: req.body?.planId, deckIds: req.body?.deckIds,
        schedule: req.body || {}, actor: req.accountContext.user.id, prepareDeck
      }))));
    router.put(fullPath + "/:id/schedule", ...admin, run(async (req, res) => {
      const { startsAt, endsAt, eventDate, expectedStartsAt, expectedEndsAt } = req.body || {};
      const current = await businessBenefits.rescheduleFullRoom({
        ...req.params, startsAt, endsAt, eventDate, expectedStartsAt, expectedEndsAt
      });
      publishFullSwitch(null, current);
      if (current.rehearsalUpdate) publishFullSwitch(current.previousRehearsal, current.rehearsalUpdate);
      return res.json({
        startsAt: current.event_starts_at, endsAt: current.event_ends_at,
        ...(current.schedule ? { eventDate: current.schedule.event_date } : {})
      });
    }));
    const preparationPath = "/api/account/commercial/full";
    router.get(preparationPath, requireAccount, run(async (req, res) => {
      const workspaceId = req.accountContext.workspace.id;
      const events = await businessBenefits.listFullPreparations(workspaceId);
      const deckIds = events.length ? await listWorkspaceDeckIds(workspaceId) : [];
      const decks = await Promise.all(deckIds.map(describeFullDeck));
      return res.json({ events, decks: decks.filter((deck) => deck.ready) });
    }));
    router.put(preparationPath + "/:id/decks", requireAccount, run(async (req, res) => {
      const { current, preparation, rehearsal } = await businessBenefits.prepareFullRoom({
        workspaceId: req.accountContext.workspace.id, id: req.params.id, deckIds: req.body?.deckIds,
        initialDeckId: req.body?.initialDeckId, revision: req.body?.revision, prepareDeck
      });
      publishFullSwitch(null, current);
      if (rehearsal) publishFullSwitch(null, rehearsal);
      return res.json(preparation);
    }));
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
      const { current, previous, changed } = await businessBenefits.switchFullDeck({
        id, role, proof, revision: req.body?.revision, deckId: req.body?.deckId, prepareDeck, beforeSwitch: beforeFullSwitch
      });
      if (changed) publishFullSwitch(previous, current);
      return res.json(await fullRoomState(current, role));
    }));
  }
  return router;
}

module.exports = { createCommercialRouter };
