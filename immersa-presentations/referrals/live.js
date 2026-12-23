const { publicProfile } = require("./repository");

function createReferralLive({ io, repository, proof, getRoleRoomKey, getRoomKey, coordinator, recheckSpeaker }) {
  function audienceRoom(context) {
    return getRoleRoomKey(context.roomKey, "referrals");
  }

  coordinator.subscribeActivity(({ sessionId, active }) => {
    io.to("referrals:activity:" + sessionId).emit("referrals:priority", active);
  });

  function matchesLink(link, context) {
    return link?.deck?.deckId === context.deckId && link.accessLink.session_id === context.sessionId;
  }

  function attach(socket, getContext) {
    let joined = null;
    const log = error => console.error("[referrals] live update failed", error.code || error.name);

    async function syncAudience(context) {
      const row = await repository.openInvitation(context.deckId, context.sessionId);
      if (joined !== context || !socket.connected) return;
      if (!row) return socket.emit("referrals:invitation", null);
      const receipt = proof.issue(row.invitation_id, context.audienceId);
      if (receipt) socket.emit("referrals:invitation", { id: row.invitation_id, proof: receipt, profile: publicProfile(row) });
    }

    socket.on("referrals:refresh", () => {
      if (joined?.role === "audience") void syncAudience(joined).catch(log);
    });

    async function setInvitationActive(active) {
      if (typeof active !== "boolean") return;
      const context = joined;
      if (context?.role !== "presenter") return;
      try {
        const account = await recheckSpeaker(socket);
        if (!account?.id || getContext().roomKey !== context.roomKey) return socket.emit("referrals:speaker", { available: false });
        const profile = await repository.speakerProfile(account.id, context.deckId, context.sessionId);
        if (!profile) return socket.emit("referrals:speaker", { available: false });
        await coordinator.withSessionLock(context.sessionId, async () => {
          if (!socket.connected || joined !== context) return;
          if (active) {
            const row = await repository.activate(context, profile.id);
            if (row?.id !== profile.id) return socket.emit("referrals:speaker", { available: false });
          } else {
            await repository.pause(context, profile.id);
          }
          io.to(getRoleRoomKey(context.roomKey, "presenter")).emit("referrals:refresh-speaker");
          io.to(audienceRoom(context)).emit("referrals:refresh-invitation");
        });
      } catch (error) {
        log(error);
        socket.emit("referrals:error", "No se pudo cambiar el estado de la invitación. Intenta nuevamente.");
      }
    }

    socket.on("referrals:set-active", setInvitationActive);
    socket.on("referrals:activate", () => setInvitationActive(true));

    async function syncSpeaker(context) {
      const userId = socket.data.accountSession?.user?.id;
      const profile = userId && await repository.speakerProfile(userId, context.deckId, context.sessionId);
      const row = profile && await repository.openInvitation(context.deckId, context.sessionId);
      if (joined !== context || !socket.connected) return;
      socket.emit("referrals:speaker", { available: Boolean(profile), active: Boolean(row) });
    }

    socket.on("referrals:speaker-state", () => {
      if (joined?.role === "presenter") void syncSpeaker(joined).catch(log);
    });

    return async (context, accessLink) => {
      if (joined?.role === "presenter") socket.leave("referrals:speakers");
      if (joined?.role === "audience") {
        socket.leave(audienceRoom(joined));
        socket.leave("referrals:activity:" + joined.sessionId);
      }
      joined = null;
      const current = getContext();
      if (!matchesLink(accessLink, context) || !socket.connected || current.roomKey !== context.roomKey || current.role !== context.role) return;
      joined = { ...context, presentationTitle: String(accessLink.deck.title || context.deckId).slice(0, 255) };
      if (joined.role === "presenter") {
        if (socket.data.accountSession?.user?.id) socket.join("referrals:speakers");
        return syncSpeaker(joined);
      }
      if (joined.role !== "audience") return;
      socket.join(audienceRoom(joined));
      socket.join("referrals:activity:" + joined.sessionId);
      socket.emit("referrals:priority", coordinator.hasAnyActive(joined.sessionId));
      return syncAudience(joined);
    };
  }

  async function end(context) {
    await coordinator.withSessionLock(context.sessionId, () => repository.end(context.deckId, context.sessionId));
  }

  async function refreshProfile(id) {
    io.to("referrals:speakers").emit("referrals:refresh-speaker");
    for (const room of await repository.openRooms(id)) {
      const roomKey = getRoomKey(room.session_id, room.deck_id);
      io.to(audienceRoom({ roomKey })).emit("referrals:refresh-invitation");
    }
  }

  return { attach, end, refreshProfile };
}

module.exports = { createReferralLive };
