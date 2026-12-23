const { createHash, randomUUID } = require("node:crypto");

const PULSE = "pulse.measure";
const PULSE_CONFIG = Object.freeze({
  sampleMs: 5000,
  checkpointMs: 120000,
  localDelayMs: 15000,
  reactionMs: 30000,
  participationMs: 60000,
  activityMs: 60000,
  explorationMs: 90000,
  contributionMs: 90000,
  tutorialLeaseMs: 15000,
  tutorialActivityMs: 45000,
  tutorialBonus: 2,
  weights: Object.freeze({ reaction: 40, participation: 20, presence: 15, activity: 10, exploration: 10, contribution: 5 }),
  reactionCap: 5,
  reactionsPerAttendee: 3,
  reactionReach: 0.6,
  releaseMs: 18000
});

const EXPLORATION_POINTS = Object.freeze({
  profile: 2, resource: 2, link: 3, download: 5, share: 5, sponsor: 3,
  product: 2, cart: 4, coupon: 4, purchase: 5, demoPurchase: 5, referral: 5
});
const LOCAL_ACTIONS = new Set(["profile", "resource", "link", "download", "share", "product", "cart", "referral"]);
const EVENT_KINDS = {
  reaction: "reaction", poll: "activity", trivia: "activity", evaluation: "activity",
  raffle: "activity", game: "activity", question: "contribution", selfie: "contribution"
};

const clampUnit = value => Math.max(0, Math.min(1, value));
const rounded = value => Math.round(value * 10) / 10;
const newChunk = () => ({ samples: [], periods: new Map(), attendees: new Set(), markers: [] });

function reactionEnergy(reactions, reacting, audience, config) {
  const intensity = clampUnit(reactions / (audience * config.reactionsPerAttendee));
  const reach = clampUnit(reacting / (audience * config.reactionReach));
  if (intensity === 1 && reach === 1) return 1;
  return clampUnit((config.weights.reaction / PULSE_CONFIG.weights.reaction) * intensity * reach);
}

function pulseTarget(attendees, signals, now, config = PULSE_CONFIG, playback = null) {
  if (!attendees.size) return null;
  let reactions = 0, reacting = 0, participating = 0, activities = 0, questions = 0, exploration = 0;
  let playbackReactions = 0, playbackReacting = 0;
  for (const id of attendees.keys()) {
    const signal = signals.get(id);
    if (!signal) continue;
    const recentReactions = signal.reactions.filter(at => at > now - config.reactionMs).length;
    reactions += recentReactions;
    if (recentReactions) reacting += 1;
    if (playback && recentReactions) {
      const cutoff = Math.max(now - config.reactionMs, playback.startedAt);
      const duringPlayback = signal.reactions.filter(at => at > cutoff).length;
      playbackReactions += duringPlayback;
      if (duringPlayback) playbackReacting += 1;
    }
    if (signal.last > now - config.participationMs) participating += 1;
    if (signal.activity > now - config.activityMs) activities += 1;
    if (signal.contribution > now - config.contributionMs) questions += 1;
    let points = 0;
    for (const [action, at] of signal.exploration) {
      if (at > now - config.explorationMs) points += EXPLORATION_POINTS[action];
    }
    exploration += Math.min(1, points / 5);
  }
  const size = attendees.size;
  const weights = config.weights;
  const base = weights.presence;
  const otherEnergy = (
    weights.participation * participating + weights.activity * activities +
    weights.exploration * exploration + weights.contribution * questions
  ) / ((100 - weights.presence) * size);
  const energy = clampUnit(reactionEnergy(reactions, reacting, size, config) + otherEnergy);
  const target = base + (100 - base) * energy;
  if (!playback || !playbackReactions) return target;
  const heldBase = playback.base ?? base;
  const playbackEnergy = reactionEnergy(playbackReactions, playbackReacting, size, config);
  return Math.max(target, heldBase + (100 - heldBase) * playbackEnergy);
}

class PulseRuntime {
  constructor({ emit, now = Date.now, config = PULSE_CONFIG, activityFloor = () => 0 }) {
    this.emit = emit;
    this.now = now;
    this.config = config;
    this.activityFloor = activityFloor;
    this.attendees = new Map();
    this.finished = [];
    this.collector = null;
    this.reset(now());
  }

  reset(at) {
    this.exposures = [];
    this.exposure = null;
    this.score = null;
    this.scoreBeforeTutorial = null;
    this.tutorialViewers = new Map();
    this.playback = null;
    this.media = {};
    this.lastSampleAt = at;
    this.lastIntegratedAt = at;
    this.visible = 0;
    for (const foreground of this.attendees.values()) if (foreground) this.visible += 1;
    this.signals = new Map();
  }

  setPresence(id, visible, at = this.now()) {
    const previous = this.attendees.get(id);
    if (previous === visible) return;
    const wasEmpty = this.attendees.size === 0;
    this.integrate(at);
    if (previous) this.visible -= 1;
    if (visible === null) this.attendees.delete(id);
    else this.attendees.set(id, visible);
    if (visible !== true) this.tutorialViewers.delete(id);
    if (visible === true) this.visible += 1;
    if (visible !== null && this.collector) {
      const key = this.key(id);
      this.collector.chunk.attendees.add(key);
      if (this.exposure && previous === undefined) this.period(this.exposure).attendees.add(key);
    }
    if (wasEmpty !== (this.attendees.size === 0)) this.sample(at);
  }

  setPlayback(active, at = this.now()) {
    if (active === Boolean(this.playback)) return;
    this.playback = active ? { startedAt: at, base: this.scoreBeforeTutorial } : null;
    this.lastSampleAt = at;
  }

  setTutorial(id, open, at = this.now()) {
    if (open && this.attendees.get(id) === true) this.tutorialViewers.set(id, at + this.config.tutorialLeaseMs);
    else this.tutorialViewers.delete(id);
  }

  integrate(at) {
    const duration = Math.max(0, at - this.lastIntegratedAt);
    if (this.collector && this.exposure && duration) {
      const row = this.period(this.exposure);
      row.duration += duration;
      if (this.score !== null) {
        row.measuredMs += duration;
        row.temperatureMs += this.score * duration;
      }
      row.connectedMs += this.attendees.size * duration;
      row.visibleMs += this.visible * duration;
      row.endedAt = this.lastIntegratedAt + duration;
    }
    this.lastIntegratedAt = Math.max(at, this.lastIntegratedAt);
  }

  setSlide(slide, at = this.now()) {
    if (this.exposure?.slide.id === slide?.id) return;
    this.integrate(at);
    if (this.exposure) {
      this.exposure.endedAt = at;
      this.saveScore(this.exposure, at);
    }
    this.exposure = slide ? { id: randomUUID(), slide, startedAt: at } : null;
    if (this.exposure) {
      this.exposures.push(this.exposure);
      this.exposures = this.exposures.filter(item => !item.endedAt || item.endedAt >= at - this.config.localDelayMs);
      this.saveScore(this.exposure, at);
      if (this.collector) {
        const row = this.period(this.exposure);
        for (const id of this.attendees.keys()) row.attendees.add(this.key(id));
      }
    }
  }

  period(exposure, collector = this.collector) {
    const periods = collector.chunk.periods;
    if (!periods.has(exposure.id)) {
      periods.set(exposure.id, {
        id: exposure.id, slide: exposure.slide, startedAt: exposure.startedAt, endedAt: exposure.startedAt,
        duration: 0, measuredMs: 0, temperatureMs: 0, connectedMs: 0, visibleMs: 0, peak: null,
        first: null, last: null, counts: {}, participants: new Set(), attendees: new Set()
      });
    }
    return periods.get(exposure.id);
  }

  key(id, collector = this.collector) {
    const cache = collector.keys;
    if (!cache.has(id)) {
      const key = createHash("sha256").update(collector.sessionId).update("\0").update(id).digest("base64url").slice(0, 16);
      cache.set(id, key);
    }
    return cache.get(id);
  }

  start(sessionId, slide, at = this.now()) {
    if (this.collector?.sessionId === sessionId) return;
    this.exposures = [];
    this.exposure = null;
    this.lastIntegratedAt = at;
    this.collector = {
      id: randomUUID(), sessionId, keys: new Map(), chunk: newChunk(),
      sequence: 0, pending: null, saving: null, checkpointAt: at + this.config.checkpointMs
    };
    for (const id of this.attendees.keys()) this.collector.chunk.attendees.add(this.key(id));
    this.setSlide(slide, at);
    this.sample(at);
    for (const current of Object.values(this.media)) {
      if (current) this.marker(current.kind, at, { label: current.label, phase: "start" });
    }
  }

  finish(at = this.now()) {
    const collector = this.collector;
    if (collector) {
      this.sample(at);
      this.setSlide(null, at);
      this.expireFinished(at);
      collector.closedAt = at;
      collector.lateSignals = this.signals;
      this.finished.push({ collector, exposures: this.exposures });
      this.collector = null;
    }
    this.reset(at);
    if (collector) return collector;
  }

  expireFinished(at) {
    this.finished = this.finished.filter(record => record.collector.closedAt + this.config.localDelayMs > at);
  }

  capture(id, at = this.now()) {
    if (!this.attendees.has(id)) return null;
    return { id, at, exposure: this.exposure, collector: this.collector };
  }

  record(kind, captured) {
    if (!captured) return;
    const { id, at, exposure, collector } = captured;
    const signals = collector === this.collector ? this.signals : collector?.lateSignals;
    if (!signals || (collector?.closedAt && this.now() > collector.closedAt + this.config.localDelayMs)) return;
    const group = kind === "tutorial" ? "tutorial" : Object.hasOwn(EVENT_KINDS, kind) ? EVENT_KINDS[kind]
      : Object.hasOwn(EXPLORATION_POINTS, kind) && "exploration";
    if (!group) return;
    const signal = signals.get(id) || { reactions: [], exploration: new Map(), last: -Infinity, activity: -Infinity, contribution: -Infinity };
    if (group === "reaction") {
      signal.reactions.push(at);
      if (signal.reactions.length > this.config.reactionCap) signal.reactions.shift();
    } else if (group === "exploration") {
      const previous = signal.exploration.get(kind) ?? -Infinity;
      if (at - previous < 10000) return;
      signal.exploration.set(kind, at);
    } else if (group === "tutorial") {
      if (at - (signal.tutorial ?? -Infinity) < 10000) return;
      signal.tutorial = at;
    } else {
      if (kind === "game" && at - (signal.lastGame ?? -Infinity) < 10000) return;
      if (kind === "game") signal.lastGame = at;
      signal[group] = Math.max(signal[group], at);
    }
    if (group !== "tutorial") signal.last = Math.max(signal.last, at);
    signals.set(id, signal);
    if (collector && exposure) {
      const row = this.period(exposure, collector);
      row.counts[kind] = (row.counts[kind] || 0) + 1;
      const key = this.key(id, collector);
      row.participants.add(key);
      row.attendees.add(key);
      collector.chunk.attendees.add(key);
    }
  }

  local(id, actions, now = this.now(), allowTutorial = false) {
    if (!this.attendees.has(id) || !Array.isArray(actions) || actions.length > 16) return;
    for (const action of actions) {
      const allowed = LOCAL_ACTIONS.has(action?.kind) || allowTutorial && action?.kind === "tutorial";
      if (!allowed || !Number.isFinite(action.age) || action.age < 0 || action.age > this.config.localDelayMs) continue;
      const estimatedAt = Number.isFinite(action.at) && Math.abs(now - action.age - action.at) <= 2000 ? action.at : now - action.age;
      const at = Math.min(now, Math.max(now - this.config.localDelayMs, estimatedAt));
      const finished = this.finished.find(record => at < record.collector.closedAt &&
        record.exposures.some(period => period.startedAt <= at));
      const exposures = finished?.exposures || this.exposures;
      const exposure = exposures.find(period => period.startedAt <= at && (period.endedAt === undefined || period.endedAt > at));
      if (exposure) this.record(action.kind, { id, at, exposure, collector: finished?.collector || this.collector });
    }
  }

  setMedia(video, live, at = this.now()) {
    for (const [channel, next] of [["video", video], ["live", live]]) {
      const previous = this.media[channel];
      if (previous?.kind === next?.kind && previous?.label === next?.label) continue;
      if (previous) this.marker(previous.kind, at, { label: previous.label, phase: "end" });
      if (next) this.marker(next.kind, at, { label: next.label, phase: "start" });
      this.media[channel] = next;
    }
  }

  marker(kind, at = this.now(), { label, phase } = {}) {
    if (!this.collector || this.collector.chunk.markers.length >= 120) return;
    this.collector.chunk.markers.push({
      kind, at,
      ...(typeof label === "string" && label.trim() ? { label: label.trim().slice(0, 100) } : {}),
      ...(phase ? { phase } : {})
    });
  }

  saveScore(exposure, at) {
    if (!this.collector || !exposure) return;
    const value = this.score;
    const row = this.period(exposure);
    const sample = { at, value };
    row.first ||= sample;
    row.last = sample;
    if (value !== null) row.peak = Math.max(row.peak ?? 0, value);
  }

  sample(at = this.now()) {
    this.integrate(at);
    for (const [id, expiresAt] of this.tutorialViewers) {
      if (expiresAt <= at) this.tutorialViewers.delete(id);
    }
    const hold = this.playback || this.tutorialViewers.size > 0;
    const base = pulseTarget(this.attendees, this.signals, at, this.config, this.playback);
    const target = base === null ? null : Math.max(base, this.activityFloor(this.attendees, at));
    if (target === null || this.scoreBeforeTutorial === null || target >= this.scoreBeforeTutorial) {
      this.scoreBeforeTutorial = target;
    } else if (!hold) {
      this.scoreBeforeTutorial = target + (this.scoreBeforeTutorial - target) * Math.exp(-(at - this.lastSampleAt) / this.config.releaseMs);
      if (this.scoreBeforeTutorial - target < 0.1) this.scoreBeforeTutorial = target;
    }
    if (target === null) this.score = null;
    else {
      let tutorialParticipants = 0;
      for (const id of this.attendees.keys()) {
        if (this.signals.get(id)?.tutorial > at - this.config.tutorialActivityMs) tutorialParticipants += 1;
      }
      const bonus = this.config.tutorialBonus * tutorialParticipants / this.attendees.size;
      const score = Math.min(100, this.scoreBeforeTutorial + bonus);
      this.score = hold ? Math.max(this.score ?? 0, score) : score;
    }
    if (target === null && this.playback) this.playback.base = null;
    this.lastSampleAt = at;
    for (const [id, signal] of this.signals) {
      if (!(signal.tutorial > at - this.config.tutorialActivityMs) &&
        signal.last < at - Math.max(this.config.explorationMs, this.config.contributionMs, this.config.activityMs, this.config.reactionMs, this.config.participationMs)) {
        this.signals.delete(id);
      }
    }
    const value = this.score === null ? null : rounded(this.score);
    if (this.collector) {
      this.collector.chunk.samples.push({ at, value });
      this.saveScore(this.exposure, at);
    }
    this.emit(value);
    return value;
  }
}

class PulseRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async flush(collector, { final = false, at = Date.now() } = {}) {
    if (collector.saving && !final) return;
    if (collector.saving) await collector.saving;
    collector.checkpointAt = at + PULSE_CONFIG.checkpointMs;
    const { chunk } = collector;
    const periods = [...chunk.periods.values()].map(row => ({ ...row, participants: [...row.participants], attendees: [...row.attendees] }));
    if (chunk.samples.length || periods.length || chunk.attendees.size || chunk.markers.length) {
      const payload = { samples: chunk.samples, periods, attendees: [...chunk.attendees], markers: chunk.markers };
      collector.pending ||= [];
      collector.pending.push({ sequence: collector.sequence++, payload: JSON.stringify(payload) });
      collector.chunk = newChunk();
    }
    if (!collector.pending?.length) return;
    const write = async () => {
      while (collector.pending.length) {
        const next = collector.pending[0];
        await this.pool.execute(
          `INSERT INTO presentation_pulse_checkpoints (presentation_session_id, collector_id, sequence_number, pulse_json)
           VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE pulse_json = VALUES(pulse_json)`,
          [collector.sessionId, collector.id, next.sequence, next.payload]
        );
        collector.pending.shift();
      }
    };
    collector.saving = write().finally(() => { collector.saving = null; });
    return collector.saving;
  }

  async details(deckId, id) {
    const [rows] = await this.pool.execute(
      `SELECT c.pulse_json FROM presentation_pulse_checkpoints c
       JOIN presentation_sessions s ON s.id = c.presentation_session_id
       WHERE s.id = ? AND s.deck_id = ? AND s.recording_started_at IS NOT NULL
       ORDER BY c.created_at, c.collector_id, c.sequence_number`, [id, deckId]
    );
    if (!rows.length) return null;
    return summarizePulse(rows.map(row => typeof row.pulse_json === "string" ? JSON.parse(row.pulse_json) : row.pulse_json));
  }
}

function totals() {
  return { duration: 0, measuredMs: 0, temperatureMs: 0, connectedMs: 0, visibleMs: 0, peak: null, counts: {}, participants: new Set(), attendees: new Set() };
}

function combine(total, row) {
  for (const field of ["duration", "temperatureMs", "connectedMs", "visibleMs"]) total[field] += row[field];
  total.measuredMs += row.measuredMs ?? row.duration;
  if (row.peak !== null) total.peak = Math.max(total.peak ?? 0, row.peak);
  for (const [kind, count] of Object.entries(row.counts)) total.counts[kind] = (total.counts[kind] || 0) + count;
  for (const attendee of row.participants) total.participants.add(attendee);
  for (const attendee of row.attendees || []) total.attendees.add(attendee);
}

function describe(total, audience) {
  return {
    duration: total.duration,
    average: total.measuredMs ? rounded(total.temperatureMs / total.measuredMs) : null,
    peak: total.peak === null ? null : rounded(total.peak),
    active: total.connectedMs ? rounded(100 * total.visibleMs / total.connectedMs) : null,
    participants: total.participants.size,
    participation: audience ? rounded(100 * total.participants.size / audience) : null,
    counts: total.counts
  };
}

function summarizePulse(chunks) {
  const attendees = new Set(), periods = new Map(), slides = new Map();
  const samples = [], markers = [];
  for (const chunk of chunks) {
    samples.push(...chunk.samples);
    markers.push(...chunk.markers);
    for (const id of chunk.attendees) attendees.add(id);
    for (const row of chunk.periods) {
      if (!periods.has(row.id)) periods.set(row.id, { ...totals(), id: row.id, slide: row.slide, startedAt: row.startedAt, endedAt: row.startedAt });
      const period = periods.get(row.id);
      period.endedAt = Math.max(period.endedAt, row.endedAt);
      if (row.first && (!period.first || row.first.at < period.first.at)) period.first = row.first;
      if (row.last && (!period.last || row.last.at >= period.last.at)) period.last = row.last;
      combine(period, row);
    }
  }
  const session = totals();
  const series = [...periods.values()].sort((a, b) => a.startedAt - b.startedAt);
  for (const row of series) {
    if (!slides.has(row.slide.id)) slides.set(row.slide.id, { ...totals(), ...row.slide, first: row.first });
    const slide = slides.get(row.slide.id);
    slide.last = row.last || slide.last;
    combine(slide, row);
    combine(session, row);
  }
  const slideMetrics = [...slides.values()].sort((a, b) => a.number - b.number).map(slide => ({
    id: slide.id, number: slide.number, thumbnail: slide.thumbnail,
    ...describe(slide, slide.attendees.size), entry: slide.first?.value ?? null, exit: slide.last?.value ?? null
  }));
  const best = metric => slideMetrics.reduce((winner, slide) =>
    slide[metric] !== null && (!winner || slide[metric] > winner[metric]) ? slide : winner, null);
  return {
    ...describe(session, attendees.size),
    audience: attendees.size,
    bestAverage: best("average")?.number ?? null,
    bestPeak: best("peak")?.number ?? null,
    samples: samples.sort((a, b) => a.at - b.at),
    markers: markers.sort((a, b) => a.at - b.at),
    periods: series.map(period => {
      const { id, slide, startedAt, endedAt } = period;
      const { average, peak, counts } = describe(period, period.attendees.size);
      return { id, slide: slide.number, startedAt, endedAt, average, peak, reactions: counts.reaction || 0 };
    }),
    slides: slideMetrics
  };
}

module.exports = { PULSE, PULSE_CONFIG, PulseRuntime, PulseRepository, pulseTarget, summarizePulse };
