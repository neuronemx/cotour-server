const { isId } = require('./grant-repository');
const { EventAccessError } = require('./authorization');
const { executionKey } = require('./live-runtime');
const COMMANDS = Object.freeze({ 'events:slide:next': 'next', 'events:slide:prev': 'prev', 'events:slide:go': 'go',
  'events:presentation:pause': 'pause', 'events:presentation:play': 'play' });
const POLL_COMMANDS = Object.freeze({ 'events:poll:launch': 'launch', 'events:poll:submit': 'submit', 'events:poll:show': 'show', 'events:poll:hide': 'hide', 'events:poll:close': 'close' });
const QNA_COMMANDS = Object.freeze({ 'events:qna:open': 'open', 'events:qna:set_open': 'set_open', 'events:qna:submit': 'submit', 'events:qna:select': 'select', 'events:qna:project': 'project', 'events:qna:delete': 'delete', 'events:qna:new_round': 'new_round', 'events:qna:panel_close': 'panel_close' });
const KNOWLEDGE_COMMANDS = Object.freeze(Object.fromEntries(['open', 'start', 'finalize', 'cancel', 'show_results', 'close', 'retry_processing', 'force_results', 'join', 'claim_tab', 'answer', 'submit'].map(command => [`events:knowledge:${command}`, command])));
const RAFFLE_COMMANDS = Object.freeze(Object.fromEntries(['configure_key', 'open', 'enter', 'submit_poll_response', 'close_entries', 'draw', 'reveal', 'close', 'reset_winners'].map(command => [`events:raffle:${command}`, command])));
const GAME_COMMANDS = Object.freeze(Object.fromEntries(['configure', 'start_queue', 'skip', 'end', 'start', 'pause', 'resume', 'team_names', 'join_team', 'input'].map(command => [`events:game:${command}`, command])));
const NAMES = ['events:live:join', 'events:live:snapshot', ...Object.keys(COMMANDS)];
function createLiveSocketAdapter({ namespace, grants, runtime, polls = null, qna = null, knowledge = null, raffles = null, games = null, time = null, av = null, slides = null, lifecycle = null, impacts = null, credentials, enabled, disconnect }) {
  const bindings = new WeakMap();
  function valid(payload, fields) {
    return payload && typeof payload === 'object' && !Array.isArray(payload)
      && Object.keys(payload).length === fields.length && fields.every(key => Object.hasOwn(payload, key));
  }
  function ackError(ack, code) { if (typeof ack === 'function') ack({ ok: false, code }); }
  async function deliver(socket, ack, projectionKind = 'live') {
    const liveId = bindings.get(socket);
    if (!socket.connected || !enabled() || !liveId) throw new Error('LIVE_ACCESS_DENIED');
    if (knowledge) await knowledge.operate(grants, credentials.get(socket), liveId, 'tick');
    if (raffles) await raffles.operate(grants, credentials.get(socket), liveId, 'tick');
    if (av) await av.operate(grants, credentials.get(socket), liveId, 'tick');
    return runtime.deliver(grants, credentials.get(socket), liveId, async (snapshot, context, db, prepared) => {
      if (!socket.connected || !enabled()) throw new Error('LIVE_ACCESS_DENIED');
      const questionState = qna ? await qna.projection(context, db, liveId, prepared) : null;
      const poll = polls ? await polls.projection(context, db, liveId, prepared) : null;
      const raffle = raffles ? await raffles.projection(context, db, liveId, prepared) : null;
      const game = games ? await games.projection(context, db, liveId, prepared) : null;
      const media = av ? await av.projection(context, db, liveId, prepared) : null;
      const timing = time ? await time.projection(context, db, liveId, prepared) : null;
      const activity = knowledge ? await knowledge.projection(context, db, liveId, prepared, socket.id) : null;
      if (!socket.connected || !enabled()) throw new Error('LIVE_ACCESS_DENIED');
      socket.emit('events:live:state', snapshot);
      if (poll) socket.emit('events:poll:state', poll);
      if (questionState) socket.emit('events:qna:state', questionState);
      if (activity) socket.emit('events:knowledge:state', activity);
      if (raffle) socket.emit('events:raffle:state', raffle);
      if (game) socket.emit('events:game:state', game);
      if (timing) socket.emit('events:time:state', timing);
      if (media) socket.emit('events:av:state', media);
      if (typeof ack === 'function') ack({ ok: true, snapshot: projectionKind === 'av' ? media : projectionKind === 'game' ? game : projectionKind === 'time' ? timing : projectionKind === 'raffle' ? raffle : projectionKind === 'knowledge' ? activity : projectionKind === 'qna' ? questionState : projectionKind === 'poll' ? poll : snapshot });
      return { context, activityId: prepared.activityId };
    });
  }
  async function review(socket) {
    if (bindings.has(socket)) await runtime.deliver(grants, credentials.get(socket), bindings.get(socket), async (_snapshot, context, db, prepared) => {
      if (polls) await polls.projection(context, db, bindings.get(socket), prepared);
      if (qna) await qna.projection(context, db, bindings.get(socket), prepared);
      if (knowledge) await knowledge.projection(context, db, bindings.get(socket), prepared);
      if (raffles) await raffles.projection(context, db, bindings.get(socket), prepared);
      if (games) await games.projection(context, db, bindings.get(socket), prepared);
      if (time) await time.projection(context, db, bindings.get(socket), prepared);
      if (av) await av.projection(context, db, bindings.get(socket), prepared);
    });
  }
  async function fanout(key) {
    await Promise.all([...namespace.sockets.values()].filter(socket => bindings.has(socket)
      && executionKey(socket.data.eventContext.eventId, bindings.get(socket)) === key).map(async socket => {
      try { await deliver(socket); } catch (_) { if (socket.connected) disconnect(socket); }
    }));
  }
  function attach(socket) {
    let queue = Promise.resolve();
    socket.on('disconnect', () => bindings.delete(socket));
    // Join and commands are ordered even when the client pipelines packets.
    function handler(name, operation) {
      socket.on(name, (payload = {}, ack) => {
        queue = queue.catch(() => {}).then(async () => {
          try {
            if (!socket.connected || !enabled()) throw new Error('LIVE_ACCESS_DENIED');
            await operation(payload, ack);
          } catch (error) {
            const code = ['CONTENT_NOT_PREPARED', 'CONTENT_VERSION_CHANGED', 'LIVE_COMMAND_DENIED', 'INVALID_COMMAND', 'POLL_CONTENT_NOT_PREPARED', 'POLL_COMMAND_DENIED', 'POLL_ALREADY_ACTIVE', 'POLL_NOT_FOUND', 'POLL_NOT_ACTIVE', 'POLL_DUPLICATE_RESPONSE', 'POLL_INVALID_OPTION', 'QNA_COMMAND_DENIED', 'QNA_SESSION_NOT_READY', 'QNA_STALE_ROUND', 'QNA_INVALID_INPUT', 'QNA_CLOSED', 'QNA_COOLDOWN', 'QNA_QUESTION_NOT_FOUND', 'QNA_ALREADY_PROJECTED', 'INTERACTION_BUSY', 'KNOWLEDGE_CONTENT_NOT_PREPARED', 'KNOWLEDGE_COMMAND_DENIED', 'KNOWLEDGE_INVALID_INPUT', 'KNOWLEDGE_STALE_EXECUTION', 'KNOWLEDGE_STALE_REVISION', 'KNOWLEDGE_DEFINITION_NOT_FOUND', 'KNOWLEDGE_NOT_ACTIVE'].includes(error.code) ? error.code : 'LIVE_ACCESS_DENIED';
            const knowledgeCode = name.startsWith('events:knowledge:') && ['INVALID_STATE', 'INVALID_NAME', 'NO_READY_PARTICIPANTS', 'PARTICIPANT_NOT_FOUND', 'TAB_NOT_ACTIVE', 'QUESTION_NOT_FOUND', 'OPTION_NOT_FOUND', 'DEADLINE_PASSED', 'DUPLICATE', 'NO_CONFIRMED_ANSWERS'].includes(error.code) ? `KNOWLEDGE_${error.code}` : code;
            const raffleCode = name.startsWith('events:raffle:') && error instanceof EventAccessError && error.code.startsWith('RAFFLE_')
              && error.code !== 'RAFFLE_STATE_INVALID' ? error.code : knowledgeCode;
            const familyCode = /^(events:game:|events:time:|events:av:|events:slides:)/.test(name) && error instanceof EventAccessError && /^(GAME_|TIME_|AV_|SLIDES_)/.test(error.code) ? error.code : raffleCode;
            const lifecycleCode = name.startsWith('events:lifecycle:') && error instanceof EventAccessError
              && ['LIFECYCLE_COMMAND_DENIED', 'LIFECYCLE_STATE_INVALID', 'STAGE_ALREADY_LIVE', 'RESOURCE_NOT_FOUND', 'INVALID_INPUT'].includes(error.code) ? error.code : familyCode;
            ackError(ack, lifecycleCode);
            if (lifecycleCode === 'LIVE_ACCESS_DENIED' && socket.connected) disconnect(socket);
          }
        });
      });
    }
    if (lifecycle) {
      handler('events:lifecycle:current', async (payload, ack) => {
        if (!valid(payload, [])) throw new EventAccessError('INVALID_INPUT', 400);
        const c = credentials.get(socket), result = await lifecycle.current(c, lifecycle.session(c));
        if (socket.connected && enabled() && typeof ack === 'function') ack({ ok: true, ...result });
      });
      handler('events:lifecycle:start', async (payload, ack) => {
        if (!valid(payload, ['activityId'])) throw new EventAccessError('INVALID_INPUT', 400);
        if (bindings.has(socket)) throw new EventAccessError('LIFECYCLE_COMMAND_DENIED');
        const c = credentials.get(socket), result = await lifecycle.start(c, payload.activityId, lifecycle.session(c));
        if (socket.connected && enabled() && typeof ack === 'function') ack({ ok: true, liveSession: result });
      });
      handler('events:lifecycle:finish', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new EventAccessError('LIFECYCLE_COMMAND_DENIED');
        const c = credentials.get(socket), result = await lifecycle.finish(c, bindings.get(socket), lifecycle.session(c));
        if (socket.connected && enabled() && typeof ack === 'function') ack({ ok: true, liveSession: result });
        finishLive(result.eventId, result.liveSessionId);
      });
    }
    handler('events:live:join', async (payload, ack) => {
      if (!valid(payload, ['liveSessionId']) || !isId(payload.liveSessionId)
        || (bindings.has(socket) && bindings.get(socket) !== payload.liveSessionId)) throw new Error('LIVE_ACCESS_DENIED');
      await runtime.operate(grants, credentials.get(socket), payload.liveSessionId);
      bindings.set(socket, payload.liveSessionId);
      const admission = await deliver(socket, ack);
      if (impacts && admission?.context.kind === 'PARTICIPANT') {
        void impacts.observe(admission.context, { activityId: admission.activityId });
      }
    });
    handler('events:live:snapshot', async (payload, ack) => {
      if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
      await deliver(socket, ack);
    });
    if (slides) handler('events:slides:snapshot', async (payload, ack) => {
      if (!valid(payload, ['language']) || !['es','en'].includes(payload.language) || !bindings.has(socket)) throw new EventAccessError('SLIDES_INVALID_INPUT', 400);
      // Personal read only: never changes operational language or Live state.
      await runtime.deliver(grants, credentials.get(socket), bindings.get(socket), async (_live, context, db, prepared) => {
        const snapshot = await slides.projection(context, db, bindings.get(socket), prepared, payload.language);
        if (!socket.connected || !enabled()) throw new Error('LIVE_ACCESS_DENIED');
        if (typeof ack === 'function') ack({ ok: true, snapshot });
      });
    });
    if (av) {
      handler('events:av:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await deliver(socket, ack, 'av');
      });
      for (const command of ['control', 'stop_all', 'fx_advance', 'audio_react', 'overlay', 'draw', 'clear_message', 'clear_screen', 'react', 'ended', 'playlist_advance']) handler(`events:av:${command}`, async (payload, ack) => {
        if (!bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const result = await av.operate(grants, credentials.get(socket), bindings.get(socket), command, payload);
        // Own echo remains tied to this socket's credential and revalidated
        // live binding. Other Público windows/participants receive no echo.
        if (result.own) await runtime.deliver(grants, credentials.get(socket), bindings.get(socket), async () => {
          if (!socket.connected || !enabled()) throw new Error('LIVE_ACCESS_DENIED');
          socket.emit('events:av:reaction', result.own);
        });
        await deliver(socket, ack, 'av'); await fanout(result.key);
      });
    }
    if (games) {
      handler('events:game:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await games.operate(grants, credentials.get(socket), bindings.get(socket), 'tick');
        await deliver(socket, ack, 'game');
      });
      for (const [name, command] of Object.entries(GAME_COMMANDS)) handler(name, async (payload, ack) => {
        const fields = command === 'configure' ? ['expectedRevision', 'selected'] : command === 'start_queue' ? ['expectedRevision']
          : ['skip', 'end'].includes(command) ? ['expectedRevision', 'queueRunId'] : command === 'team_names' ? ['gameRunId', 'left', 'right']
          : command === 'join_team' ? ['gameRunId', 'team'] : command === 'input' ? ['gameRunId', 'direction'] : ['gameRunId'];
        if (!valid(payload, fields) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const key = await games.operate(grants, credentials.get(socket), bindings.get(socket), command, payload);
        await deliver(socket, ack, 'game'); await fanout(key);
      });
    }
    if (time) {
      handler('events:time:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await deliver(socket, ack, 'time');
      });
      handler('events:time:control', async (payload, ack) => {
        if (!bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const key = await time.operate(grants, credentials.get(socket), bindings.get(socket), payload);
        await deliver(socket, ack, 'time'); await fanout(key);
      });
    }
    if (raffles) {
      handler('events:raffle:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await deliver(socket, ack, 'raffle');
      });
      for (const [name, command] of Object.entries(RAFFLE_COMMANDS)) handler(name, async (payload, ack) => {
        const fields = command === 'open' ? ['definitionId'] : command === 'configure_key' ? ['definitionId', 'optionId'] : ['raffleRunId'];
        const input = ['enter', 'submit_poll_response'].includes(command) ? [...fields,
          ...(Object.hasOwn(payload || {}, 'optionId') ? ['optionId'] : []), ...(Object.hasOwn(payload || {}, 'name') ? ['name'] : [])] : fields;
        if (!valid(payload, input) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const key = await raffles.operate(grants, credentials.get(socket), bindings.get(socket), command, payload);
        await deliver(socket, ack, 'raffle'); await fanout(key);
      });
    }
    if (knowledge) {
      handler('events:knowledge:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await deliver(socket, ack, 'knowledge');
      });
      for (const [name, command] of Object.entries(KNOWLEDGE_COMMANDS)) handler(name, async (payload, ack) => {
        const fields = command === 'open' ? ['definitionId'] : ['join', 'claim_tab'].includes(command) ? ['executionId']
          : command === 'answer' ? ['executionId', 'questionId', 'optionId', 'attemptId']
          : command === 'submit' ? ['executionId'] : ['executionId', 'expectedRevision'];
        const input = command === 'join' && Object.hasOwn(payload || {}, 'name') ? [...fields, 'name'] : fields;
        if (!valid(payload, input) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const key = await knowledge.operate(grants, credentials.get(socket), bindings.get(socket), command, { ...payload, tabId: socket.id });
        await deliver(socket, ack, 'knowledge'); await fanout(key);
      });
    }
    if (qna) {
      handler('events:qna:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await deliver(socket, ack, 'qna');
      });
      for (const [name, command] of Object.entries(QNA_COMMANDS)) handler(name, async (payload, ack) => {
        const fields = command === 'open' ? [] : command === 'submit' ? ['roundId', 'question', 'allowNameOnScreen']
          : command === 'set_open' ? ['roundId', 'open'] : ['select', 'project', 'delete'].includes(command) ? ['roundId', 'questionId'] : ['roundId'];
        const input = command === 'submit' && Object.hasOwn(payload || {}, 'name') ? [...fields, 'name'] : fields;
        if (!valid(payload, input) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const key = await qna.operate(grants, credentials.get(socket), bindings.get(socket), command, payload);
        await deliver(socket, ack, 'qna');
        await fanout(key);
      });
    }
    if (polls) {
      handler('events:poll:snapshot', async (payload, ack) => {
        if (!valid(payload, []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        await deliver(socket, ack, 'poll');
      });
      for (const [name, command] of Object.entries(POLL_COMMANDS)) handler(name, async (payload, ack) => {
        const fields = command === 'launch' ? ['interactionId'] : command === 'submit' ? ['pollRunId', 'optionId'] : ['pollRunId'];
        if (!valid(payload, fields) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
        const key = await polls.operate(grants, credentials.get(socket), bindings.get(socket), command, payload);
        await deliver(socket, ack, 'poll');
        await fanout(key);
      });
    }
    for (const [name, command] of Object.entries(COMMANDS)) handler(name, async (payload, ack) => {
      if (!valid(payload, command === 'go' ? ['slideIndex'] : []) || !bindings.has(socket)) throw new Error('LIVE_ACCESS_DENIED');
      const key = await runtime.operate(grants, credentials.get(socket), bindings.get(socket), command, payload);
      await deliver(socket, ack);
      await fanout(key);
    });
  }
  function finishLive(eventId, liveId) {
    for (const socket of namespace.sockets.values()) {
      const context = socket.data.eventContext;
      if (context?.eventId !== eventId || (bindings.get(socket) !== liveId && context.liveSessionId !== liveId)) continue;
      // Terminal metadata only, never cached private state. Other executions
      // and unbound Stage/Speaker/participant credentials remain usable.
      socket.emit('events:lifecycle:finished', { eventId, liveSessionId: liveId, status: 'FINISHED' });
      socket.disconnect(true);
    }
  }
  if (raffles || games) {
    const connected = async (db, context, liveId) => {
      const participants = new Set();
      // Presence is a fresh SQL-authorized view of fixed live bindings. Reuse
      // the drawing transaction so revoke/access changes cannot race selection.
      for (const peer of namespace.sockets.values()) {
        const credential = credentials.get(peer);
        if (!peer.connected || bindings.get(peer) !== liveId || credential?.eventId !== context.eventId) continue;
        try {
          const { context: current } = await grants.sessionOn(db, credential, context.organizationId);
          if (current.kind !== 'PARTICIPANT') continue;
          await runtime.resolve(current, db, liveId);
          if (peer.connected && enabled()) participants.add(current.participantId);
        } catch (error) { if (!(error instanceof EventAccessError)) throw error; }
      }
      if (!enabled()) throw new Error('LIVE_ACCESS_DENIED');
      return [...participants];
    };
    if (raffles) { raffles.connected = connected; raffles.notify = fanout; }
    if (games) { games.connected = connected; games.notify = fanout; }
  }
  if (knowledge) knowledge.notify = fanout;
  if (av) av.notify = fanout;
  return { attach, review, finishLive, names: [...NAMES, ...(slides ? ['events:slides:snapshot'] : []), ...(lifecycle ? ['events:lifecycle:current', 'events:lifecycle:start', 'events:lifecycle:finish'] : []), ...(polls ? ['events:poll:snapshot', ...Object.keys(POLL_COMMANDS)] : []), ...(qna ? ['events:qna:snapshot', ...Object.keys(QNA_COMMANDS)] : []), ...(knowledge ? ['events:knowledge:snapshot', ...Object.keys(KNOWLEDGE_COMMANDS)] : []), ...(raffles ? ['events:raffle:snapshot', ...Object.keys(RAFFLE_COMMANDS)] : []), ...(games ? ['events:game:snapshot', ...Object.keys(GAME_COMMANDS)] : []), ...(time ? ['events:time:snapshot', 'events:time:control'] : []), ...(av ? ['snapshot', 'control', 'stop_all', 'fx_advance', 'audio_react', 'overlay', 'draw', 'clear_message', 'clear_screen', 'react', 'ended', 'playlist_advance'].map(command => `events:av:${command}`) : [])] };
}
module.exports = { createLiveSocketAdapter };
