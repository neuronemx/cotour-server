// Speaker LIVE and guest LIVE share one program output for each Deck session.
function createLiveProjection({ onAirChanged } = {}) {
  const projections = new Map();
  const key = (sessionId, deckId) => JSON.stringify([sessionId, deckId]);
  return {
    acquire(sessionId, deckId, owner) {
      const room = key(sessionId, deckId);
      const current = projections.get(room);
      if (current) return current.owner === owner;
      projections.set(room, { owner, onAir: false });
      return true;
    },
    markOnAir(sessionId, deckId, owner, kind = "live") {
      const current = projections.get(key(sessionId, deckId));
      if (!current || current.owner !== owner || current.onAir) return;
      current.onAir = true;
      current.kind = kind;
      onAirChanged?.(sessionId, deckId);
    },
    isOnAir(sessionId, deckId) {
      return projections.get(key(sessionId, deckId))?.onAir === true;
    },
    onAirKind(sessionId, deckId) {
      const current = projections.get(key(sessionId, deckId));
      return current?.onAir ? current.kind : null;
    },
    release(sessionId, deckId, owner) {
      const room = key(sessionId, deckId);
      const current = projections.get(room);
      if (!current || current.owner !== owner) return;
      projections.delete(room);
      if (current.onAir) onAirChanged?.(sessionId, deckId);
    }
  };
}
module.exports = { createLiveProjection };
