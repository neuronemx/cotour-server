const { randomInt, randomUUID } = require("node:crypto");
const { productsForClient } = require("./live-shop-catalog");

const milestones = [10, 50, 100];
const maxQuantity = 99;
const queueLimit = 8;
const purchaseIdPattern = /^[a-f0-9-]{36}$/i;
const shopRoom = (roomKey, role) => roomKey + "::live-shop:" + role;
const couponRoom = (roomKey, audienceId) => shopRoom(roomKey, "coupon:" + audienceId);
const couponWaveGap = 5000;
const couponDuration = 10000;

function couponSchedule(audienceIds, now) {
  const shuffled = [...audienceIds];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return new Map(shuffled.map((id, i) => {
    const startsAt = now + (i % 3) * couponWaveGap;
    return [id, { startsAt, expiresAt: startsAt + couponDuration, opened: false }];
  }));
}

function createLiveShopRuntime({ io, enabled, store, getSession, authorize, touch, capturePulseAction, pulseMarker, onSimulation, celebrationGap = 450 }) {
  const couponGrants = new Map();

  function stateFor(session) {
    return session.liveShop ||= {
      instance: randomUUID(),
      active: false,
      revision: -1,
      catalog: null,
      products: [],
      couponProducts: [],
      coupon: null,
      couponUnlocks: new Map(),
      couponTokens: new Map(),
      count: 0,
      celebrations: true,
      sound: false,
      purchases: new Map(),
      viewers: new Map(),
      queue: [],
      timer: null,
      toggleVersion: 0
    };
  }

  function snapshot(state, role) {
    if (role === "audience") {
      return { instance: state.instance, active: state.active, products: state.active ? state.products : [] };
    }
    const settings = { active: state.active, count: state.count, celebrations: state.celebrations, sound: state.sound };
    if (role === "presenter") {
      settings.couponProducts = state.couponProducts;
      settings.couponRunning = Boolean(state.coupon && Date.now() < state.coupon.endsAt);
    }
    return settings;
  }

  function publish(roomKey, state, roles) {
    for (const role of roles) {
      io.to(shopRoom(roomKey, role)).emit("live-shop:state", snapshot(state, role));
    }
  }

  function applyCatalog(state, deckId, catalog) {
    if (catalog.revision < state.revision) return;
    state.revision = catalog.revision;
    state.catalog = catalog;
    state.products = productsForClient(deckId, catalog);
    state.couponProducts = catalog.products.filter(product => product.couponOnly).map(({ id, name }) => ({ id, name }));
    const secretIds = new Set(state.couponProducts.map(product => product.id));
    for (const [id, token] of state.couponTokens) {
      if (secretIds.has(id)) continue;
      couponGrants.delete(token);
      state.couponTokens.delete(id);
      for (const ids of state.couponUnlocks.values()) ids.delete(id);
    }
  }

  function changeCatalog(roomKey, session, catalog) {
    const state = session.liveShop;
    if (!state) return;
    applyCatalog(state, session.deckId, catalog);
    if (state.coupon && !state.couponProducts.some(product => product.id === state.coupon.productId)) clearCoupon(roomKey, state);
    if (state.active) {
      publish(roomKey, state, ["audience", "presenter"]);
      publishUnlocked(roomKey, state, session.deckId);
    }
  }

  function secretProduct(state, deckId, id, token) {
    return productsForClient(deckId, state.catalog, { couponProductId: id, couponToken: token })
      .find(product => product.id === id && product.couponOnly);
  }

  function unlockedProducts(state, deckId, audienceId) {
    if (!state.active) return [];
    return [...(state.couponUnlocks.get(audienceId) || [])].map(id =>
      secretProduct(state, deckId, id, state.couponTokens.get(id))
    ).filter(Boolean);
  }

  function publishUnlocked(roomKey, state, deckId) {
    for (const audienceId of state.couponUnlocks.keys()) {
      io.to(couponRoom(roomKey, audienceId)).emit("live-shop:unlocked", unlockedProducts(state, deckId, audienceId));
    }
  }

  function activeOffer(state, audienceId, allowOpened = false) {
    const coupon = state.coupon;
    const offer = state.active && coupon?.offers.get(audienceId);
    const now = Date.now();
    if (!offer || (offer.opened && !allowOpened) || now < offer.startsAt || now >= offer.expiresAt) return null;
    return { id: coupon.id, remainingMs: offer.expiresAt - now };
  }

  function clearCoupon(roomKey, state) {
    if (!state.coupon) return;
    state.coupon.timers.forEach(timer => clearTimeout(timer));
    state.coupon = null;
    io.to(shopRoom(roomKey, "audience")).emit("live-shop:coupon", null);
  }

  function launchCoupon(roomKey, session, state, productId) {
    if (!state.active || !state.couponProducts.some(product => product.id === productId)
      || (state.coupon && Date.now() < state.coupon.endsAt) || !session.audience.size) return false;
    clearCoupon(roomKey, state);
    const now = Date.now();
    const offers = couponSchedule(session.audience.keys(), now);
    const endsAt = now + (Math.min(offers.size, 3) - 1) * couponWaveGap + couponDuration;
    const coupon = { id: randomUUID(), productId, offers, endsAt, timers: [] };
    state.coupon = coupon;
    const schedule = (at, callback) => {
      const timer = setTimeout(callback, at - now);
      timer.unref?.();
      coupon.timers.push(timer);
    };
    for (const startsAt of new Set([...offers.values()].map(offer => offer.startsAt))) {
      schedule(startsAt, () => {
        for (const [audienceId, offer] of offers) {
          const active = offer.startsAt === startsAt && activeOffer(state, audienceId);
          if (active) io.to(couponRoom(roomKey, audienceId)).emit("live-shop:coupon", active);
        }
      });
    }
    schedule(endsAt, () => {
      clearCoupon(roomKey, state);
      publish(roomKey, state, ["presenter"]);
    });
    publish(roomKey, state, ["presenter"]);
    return true;
  }

  function clearCelebrations(roomKey, state) {
    clearTimeout(state.timer);
    state.timer = null;
    state.queue.length = 0;
    io.to(shopRoom(roomKey, "screen")).emit("live-shop:clear");
  }

  function showNext(roomKey, state) {
    if (state.timer || !state.queue.length) return;
    const item = state.queue.shift();
    io.to(shopRoom(roomKey, "screen")).emit("live-shop:celebration", { ...item, sound: state.sound });
    state.timer = setTimeout(() => {
      state.timer = null;
      showNext(roomKey, state);
    }, item.duration + celebrationGap);
    state.timer.unref?.();
  }

  function celebrate(roomKey, state, name) {
    state.count++;
    publish(roomKey, state, ["presenter", "screen"]);
    if (!state.celebrations) return;
    const milestone = milestones.includes(state.count) ? state.count : null;
    if (state.queue.length >= queueLimit) {
      if (!milestone) return;
      const replace = state.queue.findIndex(item => !item.milestone);
      if (replace >= 0) state.queue.splice(replace, 1);
    }
    state.queue.push({ name, milestone, duration: milestone ? 4200 : 2800 });
    showNext(roomKey, state);
  }

  function resetSession({ roomKey }) {
    const session = getSession(roomKey);
    if (!session?.liveShop) return;
    for (const token of session.liveShop.couponTokens.values()) couponGrants.delete(token);
    clearCoupon(roomKey, session.liveShop);
    clearCelebrations(roomKey, session.liveShop);
    session.liveShop = null;
    publish(roomKey, stateFor(session), ["audience", "presenter", "screen"]);
  }

  function attach(socket, getContext) {
    let binding = null;
    let pending = 0;

    function stopViewing() {
      if (binding?.role !== "audience") return;
      const viewers = getSession(binding.roomKey)?.liveShop?.viewers;
      if (viewers?.get(binding.audienceId) === socket.id) viewers.delete(binding.audienceId);
    }

    function sendSnapshot(state, role) {
      const current = snapshot(state, role);
      if (role === "audience") current.unlocked = unlockedProducts(state, binding.deckId, binding.audienceId);
      socket.emit("live-shop:state", current);
      if (role === "presenter") socket.emit("live-shop:authorized");
      if (role === "audience") socket.emit("live-shop:coupon", activeOffer(state, binding.audienceId));
    }

    async function join(context, token) {
      if (!enabled()) return;
      const attempt = ++pending;
      if (binding && (binding.roomKey !== context.roomKey || binding.role !== context.role || binding.token !== token
        || binding.audienceId !== context.audienceId)) {
        stopViewing();
        socket.leave(shopRoom(binding.roomKey, binding.role));
        if (binding.role === "audience") socket.leave(couponRoom(binding.roomKey, binding.audienceId));
        binding = null;
      }
      if (!["presenter", "audience", "screen"].includes(context.role)) return;
      if (!await authorize(socket, context, token)) return;
      const latest = getContext();
      if (attempt !== pending || !socket.connected || latest.roomKey !== context.roomKey || latest.role !== context.role) return;
      const session = getSession(context.roomKey);
      if (!session) return;
      binding = {
        roomKey: context.roomKey, deckId: context.deckId, role: context.role, token,
        audienceId: context.audienceId, audienceName: context.audienceName || ""
      };
      await socket.join(shopRoom(context.roomKey, context.role));
      if (context.role === "audience") await socket.join(couponRoom(context.roomKey, context.audienceId));
      sendSnapshot(stateFor(session), context.role);
    }

    function contextFor(role) {
      const context = getContext();
      if (!binding || binding.role !== role || context.role !== role || context.roomKey !== binding.roomKey) return null;
      const session = getSession(context.roomKey);
      if (!session?.liveShop || session.inactivityShutdownAt) return null;
      return { ...context, session, state: session.liveShop };
    }

    socket.on("live-shop:sync", () => {
      const context = binding && contextFor(binding.role);
      if (context) sendSnapshot(context.state, context.role);
    });

    socket.on("live-shop:viewing", (payload) => {
      const context = contextFor("audience");
      if (!context?.state.active || payload?.instance !== context.state.instance || typeof payload.open !== "boolean") return;
      const { audienceId, session, state } = context;
      if (audienceId !== binding.audienceId || session.audience.get(audienceId)?.socketId !== socket.id) return;
      if (payload.open) state.viewers.set(audienceId, socket.id);
      else stopViewing();
    });
    socket.on("disconnect", stopViewing);

    socket.on("live-shop:coupon-open", (id, ack) => {
      if (typeof ack !== "function") return;
      const context = contextFor("audience");
      const expired = { ok: false, message: "Este cupón ya no está disponible." };
      if (!context || context.audienceId !== binding.audienceId) return ack(expired);
      const { audienceId, deckId, state } = context;
      const coupon = state.coupon;
      if (!coupon || coupon.id !== id || !activeOffer(state, audienceId, true)) return ack(expired);
      const token = state.couponTokens.get(coupon.productId) || randomUUID();
      const product = secretProduct(state, deckId, coupon.productId, token);
      if (!product) return ack(expired);
      coupon.offers.get(audienceId).opened = true;
      if (!state.couponUnlocks.has(audienceId)) state.couponUnlocks.set(audienceId, new Set());
      state.couponUnlocks.get(audienceId).add(product.id);
      state.couponTokens.set(product.id, token);
      couponGrants.set(token, { deckId, productId: product.id, state });
      capturePulseAction?.(context, socket)?.("coupon");
      return ack({ ok: true, product });
    });

    socket.on("live-shop:control", async (payload, ack) => {
      if (typeof ack !== "function") return;
      const context = contextFor("presenter");
      if (!context || !payload) return ack({ ok: false, message: "Control de LIVE SHOP no autorizado." });
      const { roomKey, session, deckId, state } = context;
      const { action, value } = payload;
      try {
        if (action === "toggle" && typeof value === "boolean") {
          const version = ++state.toggleVersion;
          if (value) {
            const catalog = await store.read(deckId);
            if (session.liveShop !== state || version !== state.toggleVersion || !contextFor("presenter")) {
              return ack({ ok: false, message: "El estado de LIVE SHOP cambió. Intenta de nuevo." });
            }
            applyCatalog(state, deckId, catalog);
          }
          if (value && !state.active) pulseMarker?.(context, "shop");
          state.active = value;
          if (!value) {
            clearCoupon(roomKey, state);
            state.viewers.clear();
          }
          publish(roomKey, state, ["audience", "presenter", "screen"]);
          if (value) publishUnlocked(roomKey, state, deckId);
        } else if (action === "coupon") {
          if (!launchCoupon(roomKey, session, state, value)) {
            return ack({ ok: false, message: "Activa Shop, elige un producto secreto y espera a que haya público conectado." });
          }
          pulseMarker?.(context, "coupon");
        } else if (["celebrations", "sound"].includes(action) && typeof value === "boolean") {
          state[action] = value;
          if (action === "celebrations" && !value) clearCelebrations(roomKey, state);
          publish(roomKey, state, ["presenter", "screen"]);
        } else if (action === "reset") {
          state.count = 0;
          clearCelebrations(roomKey, state);
          publish(roomKey, state, ["presenter", "screen"]);
        } else if (action === "test") {
          celebrate(roomKey, state, "");
        } else if (action === "milestone" && milestones.includes(value) && value > state.count) {
          state.count = value - 1;
          celebrate(roomKey, state, "");
        } else {
          return ack({ ok: false, message: "Acción de prueba no disponible." });
        }
        touch(roomKey);
        return ack({ ok: true });
      } catch (error) {
        console.error("Live Shop control failed", error);
        return ack({ ok: false, message: "No se pudo actualizar LIVE SHOP." });
      }
    });

    socket.on("live-shop:purchase", async (payload, ack) => {
      if (typeof ack !== "function") return;
      const context = contextFor("audience");
      if (!context?.audienceId || context.audienceId !== binding.audienceId || !payload) {
        return ack({ ok: false, message: "Vuelve a conectarte para simular la compra." });
      }
      const { roomKey, state, audienceId } = context;
      const { requestId, instance, lines } = payload;
      if (typeof requestId !== "string" || !purchaseIdPattern.test(requestId) || instance !== state.instance) {
        return ack({ ok: false, message: "La sesión cambió. Revisa tu carrito." });
      }
      const receiptKey = JSON.stringify([audienceId, requestId]);
      if (state.purchases.has(receiptKey)) return ack(await state.purchases.get(receiptKey));
      if (!state.active) return ack({ ok: false, message: "Shop está desactivado." });
      const visible = new Set(state.products.map(product => product.id));
      for (const productId of state.couponUnlocks.get(audienceId) || []) visible.add(productId);
      if (!Array.isArray(lines) || !lines.length || lines.length > visible.size
        || new Set(lines.map(line => line?.id)).size !== lines.length
        || lines.some(line => !visible.has(line?.id) || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > maxQuantity)) {
        return ack({ ok: false, message: "El catálogo cambió. Revisa los productos de tu carrito." });
      }
      const prices = new Map(state.catalog.products.map(product => [product.id, product.priceCents]));
      const units = lines.reduce((total, line) => total + line.quantity, 0);
      const amountCents = lines.reduce((total, line) => total + prices.get(line.id) * line.quantity, 0);
      if (!Number.isSafeInteger(amountCents)) return ack({ ok: false, message: "Revisa los productos de tu carrito." });
      const recordPulse = capturePulseAction?.(context, socket);
      const audienceName = binding.audienceName.trim();
      const purchase = Promise.resolve().then(async () => {
        await onSimulation?.(context, { receiptKey, units, amountCents });
        recordPulse?.("demoPurchase");
        if (getSession(roomKey)?.liveShop === state) {
          celebrate(roomKey, state, audienceName);
          touch(roomKey);
        }
        return { ok: true };
      }).catch(error => {
        state.purchases.delete(receiptKey);
        console.error("Live Shop simulation could not be recorded", error.code || error.name);
        return { ok: false, message: "No se pudo registrar la simulación. Intenta de nuevo." };
      });
      state.purchases.set(receiptKey, purchase);
      return ack(await purchase);
    });

    return { join };
  }

  function couponImageProduct(deckId, grant) {
    const access = typeof grant === "string" && couponGrants.get(grant);
    return access?.deckId === deckId && access.state.active ? access.productId : undefined;
  }

  return { attach, changeCatalog, resetSession, couponImageProduct };
}

module.exports = { createLiveShopRuntime };
