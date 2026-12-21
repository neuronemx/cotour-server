const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { once } = require('node:events');
const { createServer } = require('node:http');
const { setTimeout: delay } = require('node:timers/promises');
const test = require('node:test');
const express = require('express');
const { Server } = require('socket.io');
const { createMysqlPool } = require('../db/mysql');
const { EventDomainRepository } = require('../events-v2/domain-repository');
const { EventGrantRepository } = require('../events-v2/grant-repository');
const { createGrantAccessRouter } = require('../events-v2/grant-http');
const { createEventGrantSockets } = require('../events-v2/grant-sockets');
const { EventLiveRuntime } = require('../events-v2/live-runtime');
const { EventImpactPilot, eventPlanSnapshot } = require('../events-v2/impact-pilot');

const catalog = { revision: 8, catalog: { products: [
  { id: 'events', active: true, capabilities: { sponsors: true }, plans: [
    { id: 'events-5k', name: 'Eventos 5K', active: true, conditions: { impacts: 5000 } },
    { id: 'events-20k', name: 'Eventos 20K', active: true, conditions: { impacts: 20000 } },
    { id: 'events-50k', name: 'Eventos 50K', active: true, conditions: { impacts: 50000 } }
  ] }
] } };

test('all three annual plans inherit customizable White Label from Events', () => {
  for (const plan of catalog.catalog.products[0].plans) {
    const snapshot = eventPlanSnapshot(catalog, plan.id);
    assert.equal(snapshot.capabilities['white-label'], true);
    assert.equal(snapshot.conditions.impacts, plan.conditions.impacts);
    assert.equal(snapshot.revision, 8);
  }
  const configured = structuredClone(catalog);
  configured.catalog.products[0].plans[0].capabilities = { 'white-label': false };
  assert.equal(eventPlanSnapshot(configured, 'events-5k').capabilities['white-label'], false);
});

test('two Events share one annual balance across rooms and reconnects', {
  skip: process.env.IMMERSA_TEST_EVENT_IMPACTS !== '1',
  timeout: 25_000
}, async t => {
  const { io: connect } = require('socket.io-client');
  const pool = createMysqlPool();
  const domain = new EventDomainRepository(pool);
  const grants = new EventGrantRepository(domain);
  const failures = [];
  const impacts = new EventImpactPilot({ domain, now: () => new Date('2027-04-23T12:00:00Z'),
    logger: { error: (...details) => failures.push(details) } });
  const runtime = new EventLiveRuntime({
    readPreparation: async scope => ({ ...scope, versionId: scope.liveSessionId, slideCount: 2 })
  });
  const app = express();
  const server = createServer(app);
  const io = new Server(server);
  const sockets = createEventGrantSockets({ io, grants, runtime, impacts, enabled: () => true });
  app.use(express.json());
  app.use(createGrantAccessRouter({ grants, impacts, enabled: () => true }));
  const clients = [];
  t.after(async () => {
    for (const client of clients) client.close();
    sockets.close();
    await io.close();
    await pool.end();
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  const actor = 'pilot-admin-' + randomUUID();
  const organizationId = randomUUID();
  await pool.execute('INSERT INTO event_organizations (id,name,created_by_user_id) VALUES (?,?,?)',
    [organizationId, 'Productora de ensayo', actor]);
  await pool.execute("INSERT INTO event_organization_memberships (organization_id,user_id,role) VALUES (?,?,'ADMIN')",
    [organizationId, actor]);
  const newContract = { actor, organizationId, startsOn: '2027-04-01', planId: 'events-5k', catalog };
  const contract = await impacts.assign(newContract);
  assert.equal(await impacts.assign(newContract), contract);
  await assert.rejects(impacts.assign({ ...newContract, startsOn: '2027-05-01' }), { code: 'IMPACT_CONTRACT_OVERLAP' });

  async function event(title) {
    const id = randomUUID();
    const publicId = 'p_evt_' + randomUUID().replaceAll('-', '');
    await pool.execute("INSERT INTO workspaces (id,kind,plan) VALUES (?,'event','FREE')", [id]);
    await pool.execute("INSERT INTO event_hubs (workspace_id,slug,title,created_by_user_id) VALUES (?,?,?,?)",
      [id, 'pilot-' + id, title, actor]);
    await pool.execute('INSERT INTO event_v2_contexts (event_id,organization_id) VALUES (?,?)', [id, organizationId]);
    await pool.execute('INSERT INTO event_operational_windows (event_id,ends_at) VALUES (?,?)', [id, new Date(Date.now() + 3600000)]);
    await pool.execute("INSERT INTO event_public_qrs (id,event_workspace_id,public_id,audience_level) VALUES (?,?,?,'FREE')",
      [randomUUID(), id, publicId]);
    return { id, publicId };
  }

  async function activity(eventId, title) {
    const stageId = randomUUID(), activityId = randomUUID(), liveId = randomUUID();
    await pool.execute('INSERT INTO event_stages (id,event_workspace_id,name) VALUES (?,?,?)', [stageId, eventId, title]);
    await pool.execute("INSERT INTO event_activities (id,event_workspace_id,event_stage_id,title,access_level,status) VALUES (?,?,?,?,'FREE','LIVE')",
      [activityId, eventId, stageId, title]);
    await pool.execute('INSERT INTO event_live_sessions (id,event_workspace_id,event_activity_id,event_stage_id,deck_id) VALUES (?,?,?,?,?)',
      [liveId, eventId, activityId, stageId, 'deck-' + activityId]);
    return { activityId, stageId, liveId };
  }

  async function post(route, body = {}, cookie = '') {
    return fetch(base + route, { method: 'POST', headers: { origin: base, cookie, 'content-type': 'application/json' },
      body: JSON.stringify(body) });
  }

  async function participant({ publicId }) {
    const response = await post('/public/' + publicId + '/participants', { name: 'Público de prueba' });
    assert.equal(response.status, 201, await response.clone().text());
    return { session: await response.json(), cookie: response.headers.get('set-cookie').split(';')[0] };
  }

  async function program({ session, cookie }) {
    const { eventId, grantId } = session.context;
    const response = await post('/access/' + eventId + '/' + grantId + '/program', {}, cookie);
    assert.equal(response.status, 200, await response.clone().text());
    return response.json();
  }

  async function join({ session }, liveId, repeats = 1) {
    const client = connect(base + '/events-v2', {
      autoConnect: false, transports: ['websocket'], reconnection: false, forceNew: true, extraHeaders: { origin: base },
      auth: { eventId: session.context.eventId, grantId: session.context.grantId, sessionToken: session.sessionToken }
    });
    clients.push(client);
    const connected = once(client, 'connect', { signal: AbortSignal.timeout(5000) });
    client.connect();
    await connected;
    for (let i = 0; i < repeats; i++) {
      const response = await client.timeout(5000).emitWithAck('events:live:join', { liveSessionId: liveId });
      assert.equal(response.ok, true, JSON.stringify(response));
    }
    client.close();
  }

  const first = await event('Evento uno');
  const second = await event('Evento dos');
  const firstRoom = await activity(first.id, 'Sala uno');
  const secondRoom = await activity(first.id, 'Sala dos simultánea');
  const thirdRoom = await activity(second.id, 'Sala del segundo evento');
  const [a, b] = await Promise.all([participant(first), participant(second)]);
  assert.equal((await impacts.balance(actor, organizationId)).used, 0);
  const [publicProgram] = await Promise.all([program(a), program(a), program(b)]);
  assert.equal(publicProgram.activities.length, 2);
  await Promise.all([join(a, firstRoom.liveId, 2), join(a, secondRoom.liveId), join(b, thirdRoom.liveId)]);
  await join(a, firstRoom.liveId);
  await pool.execute("UPDATE event_live_sessions SET status='FINISHED',ended_at=UTC_TIMESTAMP(3) WHERE id=?", [firstRoom.liveId]);
  const resumedLiveId = randomUUID();
  await pool.execute('INSERT INTO event_live_sessions (id,event_workspace_id,event_activity_id,event_stage_id,deck_id) VALUES (?,?,?,?,?)',
    [resumedLiveId, first.id, firstRoom.activityId, firstRoom.stageId, 'deck-' + firstRoom.activityId]);
  await join(a, resumedLiveId);
  await impacts.observe({ ...a.session.context, kind: 'SPEAKER', purpose: 'rehearsal' }, {});
  let balance;
  for (let attempt = 0; attempt < 30; attempt++) {
    balance = await impacts.balance(actor, organizationId);
    if (balance.used === 5) break;
    await delay(50);
  }
  assert.deepEqual(failures, []);
  assert.equal(balance.used, 5);
  assert.equal(balance.available, 4995);
  assert.equal(balance.snapshot.capabilities['white-label'], true);
  assert.equal(balance.endsAt.toISOString(), '2028-04-01T00:00:00.000Z');
  assert.deepEqual(balance.events.find(x => x.eventId === first.id), { eventId: first.id, program: 1, activities: 2 });
  assert.deepEqual(balance.events.find(x => x.eventId === second.id), { eventId: second.id, program: 1, activities: 1 });
  await assert.rejects(impacts.balance('another-account', organizationId), { statusCode: 404 });
});
