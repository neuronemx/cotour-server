const test=require("node:test"),assert=require("node:assert/strict");
const {ActiveInteractionCoordinator}=require("../active-interaction-coordinator");
const {createCrowdLabRuntime}=require("../crowd-lab-runtime");
function setup(){
  let ts=10000,screen=true,other=false;
  const messages=[],ticks=new Set(),timeouts=new Map(),members=new Map(),pulse=[];
  const coordinator=new ActiveInteractionCoordinator({interactionStore:{getSession:()=>({active:other})},raffleStore:null});
  const runtime=createCrowdLabRuntime({io:{to:room=>({
    emit:(event,payload)=>messages.push({room,event,payload,volatile:false}),
    volatile:{emit:(event,payload)=>messages.push({room,event,payload,volatile:true})}
  })},coordinator,getRoleRoomKey:(r,k)=>r+"::"+k,getAudienceCount:()=>members.size,
    isCurrentAudience:(c,id)=>members.get(c.audienceId)===id,hasScreen:()=>screen,
    capturePulseAction:c=>kind=>pulse.push([c.audienceId,kind]),
    now:()=>ts,setIntervalFn:fn=>{ticks.add(fn);return fn;},clearIntervalFn:fn=>ticks.delete(fn),
    setTimeoutFn:(fn,delay)=>{timeouts.set(fn,ts+delay);return fn;},clearTimeoutFn:fn=>timeouts.delete(fn)});
  coordinator.registerGame("crowd-lab",runtime);
  function socket(role,audienceId,allowed=true,roomKey="room",sessionId="session"){
    const handlers=new Map(),direct=[],id=role+":"+audienceId+":"+Math.random();
    const context={roomKey,sessionId,role,audienceId,allowed};
    const sock={id,on:(key,fn)=>handlers.set(key,fn),emit:(event,payload)=>direct.push({event,payload})};
    if(role==="audience")members.set(audienceId,id);
    runtime.attach(sock,()=>context);
    return {context,sock,direct,fire:(key,payload)=>handlers.get(key)?.(payload)};
  }
  const steer=()=>messages.filter(m=>m.event==="crowd:steer").at(-1);
  const state=()=>messages.filter(m=>m.event==="crowd:state").at(-1)?.payload;
  const tick=ms=>{ts+=ms;for(const [fn,due] of [...timeouts])if(ts>=due){timeouts.delete(fn);fn();}for(const fn of [...ticks])fn();};
  return {runtime,coordinator,socket,steer,state,tick,messages,pulse,members,ticks,timeouts,screen:v=>screen=v,other:v=>other=v};
}
test("Speaker availability returns a real boolean for authorized session IDs",()=>{
  const h=setup(),speaker=h.socket("presenter"),locked=h.socket("presenter",null,false),audience=h.socket("audience","p");
  for(const client of [speaker,locked,audience])h.runtime.sendCurrentState(client.sock,client.context);
  assert.deepEqual(speaker.direct.find(m=>m.event==="crowd:availability").payload,{enabled:true});
  assert.deepEqual(locked.direct.find(m=>m.event==="crowd:availability").payload,{enabled:false});
  assert.equal(audience.direct.some(m=>m.event==="crowd:availability"),false);
});
test("only authorized Speaker starts a race; conflicts and missing Screen rejected",async()=>{
  const h=setup(),audience=h.socket("audience","a"),wrong=h.socket("presenter",null,false),speaker=h.socket("presenter");
  await audience.fire("crowd:start");await wrong.fire("crowd:start");
  assert.equal(h.runtime.hasActive("session"),false);
  h.screen(false);await speaker.fire("crowd:start");assert.equal(speaker.direct.at(-1).payload.reason,"screen_required");
  h.screen(true);h.other(true);await speaker.fire("crowd:start");assert.equal(speaker.direct.at(-1).payload.reason,"active_interaction_exists");
  h.other(false);await speaker.fire("crowd:start");
  assert.equal(h.state().status,"training");assert.equal(h.coordinator.hasAnyActive("session"),true);
  assert.equal(h.coordinator.getRegisteredGameTypes("prepare").includes("crowd-lab"),false);
  await speaker.fire("crowd:start");assert.equal(h.ticks.size,1);
  await speaker.fire("crowd:close");assert.equal(h.state().status,"idle");assert.equal(h.ticks.size,0);
});
test("only current authenticated audience controls; sample is Screen-only, TTL and release work",async()=>{
  const h=setup(),speaker=h.socket("presenter"),one=h.socket("audience","one"),two=h.socket("audience","two");
  await speaker.fire("crowd:start");const id=h.state().id;
  const initial=h.messages.length;
  one.fire("crowd:dir",{id,value:1,seq:1});two.fire("crowd:dir",{id,value:-1,seq:1});
  speaker.fire("crowd:dir",{id,value:1,seq:1});
  assert.equal(h.messages.length,initial);h.tick(50);
  assert.equal(h.steer().payload.value,0);assert.equal(h.steer().payload.total,2);assert.equal(h.steer().room,"room::screen");assert.equal(h.steer().volatile,true);
  one.fire("crowd:dir",{id,value:1,seq:0});two.fire("crowd:dir",{id,value:0,seq:2});h.tick(50);
  assert.equal(h.steer().payload.value,1);
  one.fire("crowd:dir",{id,value:1,seq:2});assert.equal(h.pulse.length,2);
  h.tick(2500);assert.equal(h.steer().payload.value,0);
  one.fire("crowd:dir",{id:"old",value:1,seq:3});h.tick(50);assert.equal(h.steer().payload.value,0);
  const replacement=h.socket("audience","one");one.fire("crowd:dir",{id,value:-1,seq:4});replacement.fire("crowd:dir",{id,value:1,seq:1});
  one.fire("disconnecting");h.tick(50);assert.equal(h.steer().payload.value,1);
  replacement.fire("disconnecting");h.tick(50);assert.equal(h.steer().payload.value,0);
});
test("training has no time limit; only Speaker starts after Screen ready; countdown, pause, checkpoint finish",async()=>{
  const h=setup(),speaker=h.socket("presenter"),player=h.socket("audience","p"),screen=h.socket("screen"),other=h.socket("screen");
  await speaker.fire("crowd:start");const id=h.state().id;
  player.fire("crowd:dir",{id,value:1,seq:1});h.tick(50);assert.equal(h.steer().payload.value,1);
  h.tick(120000);assert.equal(h.state().status,"training");assert.equal(h.state().hit,0);
  player.fire("crowd:begin");speaker.fire("crowd:begin");assert.equal(speaker.direct.at(-1).payload.reason,"screen_loading");
  player.fire("crowd:ready",{id});assert.equal(h.state().ready,false);
  screen.fire("crowd:ready",{id});assert.equal(h.state().ready,true);
  other.fire("crowd:ready",{id});
  speaker.fire("crowd:begin");assert.equal(h.state().status,"countdown");h.tick(2950);assert.equal(h.state().status,"countdown");
  h.tick(50);assert.equal(h.state().status,"running");
  speaker.fire("crowd:pause");assert.equal(h.state().status,"paused");assert.equal(h.ticks.size,0);
  speaker.fire("crowd:resume");assert.equal(h.state().status,"running");
  other.fire("crowd:progress",{id,level:1,hit:1,miss:0});assert.equal(h.state().hit,0);
  player.fire("crowd:progress",{id,level:1,hit:1,miss:0});assert.equal(h.state().hit,0);
  screen.fire("crowd:progress",{id,level:1,hit:10,miss:0});assert.equal(h.state().hit,0);
  for(let hit=1;hit<=10;hit++){h.tick(3200);screen.fire("crowd:progress",{id,level:1,hit,miss:0});assert.equal(h.state().hit,hit);}
  assert.equal(h.state().status,"level_complete");assert.equal(h.ticks.size,0);
  h.tick(5999);assert.equal(h.state().status,"level_complete");h.tick(1);assert.equal(h.state().status,"level_loading");assert.equal(h.state().level,2);assert.equal(h.state().id,id);assert.equal(h.state().hit,0);
  other.fire("crowd:level-ready",{id,level:2});assert.equal(h.state().status,"level_loading");
  screen.fire("crowd:level-ready",{id,level:2});assert.equal(h.state().status,"countdown");h.tick(3000);assert.equal(h.state().status,"running");
  screen.fire("crowd:progress",{id,level:1,hit:1,miss:0});assert.equal(h.state().hit,0);
  for(let hit=1;hit<=10;hit++){h.tick(2600);screen.fire("crowd:progress",{id,level:2,hit,miss:0});}
  assert.equal(h.state().status,"level_complete");assert.equal(h.ticks.size,0);
  h.tick(6000);assert.equal(h.state().status,"level_loading");assert.equal(h.state().level,3);assert.equal(h.state().id,id);
  other.fire("crowd:level-ready",{id,level:3});assert.equal(h.state().status,"level_loading");
  screen.fire("crowd:level-ready",{id,level:2});assert.equal(h.state().status,"level_loading");
  screen.fire("crowd:level-ready",{id,level:3});h.tick(3000);
  screen.fire("crowd:progress",{id,level:2,hit:1,miss:0});assert.equal(h.state().hit,0);
  for(let hit=1;hit<=10;hit++){h.tick(2600);screen.fire("crowd:progress",{id,level:3,hit,miss:0});}
  assert.equal(h.state().status,"finished");assert.equal(h.ticks.size,0);
  await speaker.fire("crowd:close");assert.equal(h.state().status,"idle");
});
test("race clock excludes training, countdown and pauses; finish time is frozen and replay resets",async()=>{
  const h=setup(),speaker=h.socket("presenter"),screen=h.socket("screen"),player=h.socket("audience","p");
  await speaker.fire("crowd:start");const id=h.state().id;
  screen.fire("crowd:ready",{id});h.tick(45000);assert.equal(h.state().elapsedMs,0);
  speaker.fire("crowd:begin");h.tick(2000);assert.equal(h.state().elapsedMs,0);h.tick(1000);assert.equal(h.state().elapsedMs,0);
  h.tick(3200);screen.fire("crowd:progress",{id,level:1,hit:0,miss:1});assert.equal(h.state().elapsedMs,3200);
  h.tick(800);speaker.fire("crowd:pause");assert.equal(h.state().elapsedMs,4000);
  h.tick(30000);speaker.fire("crowd:resume");assert.equal(h.state().elapsedMs,4000);
  for(let hit=1;hit<=10;hit++){h.tick(3200);screen.fire("crowd:progress",{id,level:1,hit,miss:1});}
  assert.equal(h.state().status,"level_complete");assert.equal(h.state().elapsedMs,36000);
  h.tick(6000);h.tick(5000);assert.equal(h.state().status,"level_loading");assert.equal(h.state().elapsedMs,36000);
  screen.fire("crowd:level-ready",{id,level:2});h.tick(3000);assert.equal(h.state().elapsedMs,36000);
  for(let hit=1;hit<=10;hit++){h.tick(2600);screen.fire("crowd:progress",{id,level:2,hit,miss:0});}
  assert.equal(h.state().status,"level_complete");assert.equal(h.state().elapsedMs,62000);
  h.tick(6000);h.tick(5000);assert.equal(h.state().status,"level_loading");assert.equal(h.state().elapsedMs,62000);
  screen.fire("crowd:level-ready",{id,level:3});h.tick(3000);assert.equal(h.state().elapsedMs,62000);
  for(let hit=1;hit<=10;hit++){h.tick(2600);screen.fire("crowd:progress",{id,level:3,hit,miss:0});}
  assert.equal(h.state().status,"finished");assert.equal(h.state().elapsedMs,88000);
  h.tick(10000);h.runtime.sendCurrentState(player.sock,player.context);assert.equal(player.direct.at(-1).payload.elapsedMs,88000);
  player.fire("crowd:retry");assert.equal(h.state().id,id);
  speaker.fire("crowd:retry");assert.equal(h.state().status,"training");assert.notEqual(h.state().id,id);assert.equal(h.state().elapsedMs,0);assert.equal(h.state().hit,0);assert.equal(h.state().level,1);
});
test("primary Screen reconnect resets to training, old input and checkpoints rejected",async()=>{
  const h=setup(),speaker=h.socket("presenter"),screen=h.socket("screen"),player=h.socket("audience","p");
  await speaker.fire("crowd:start");const id=h.state().id;screen.fire("crowd:ready",{id});speaker.fire("crowd:begin");h.tick(3000);
  screen.fire("disconnecting");const next=h.state();assert.notEqual(next.id,id);assert.equal(next.status,"training");assert.equal(next.ready,false);
  player.fire("crowd:dir",{id,value:1,seq:1});screen.fire("crowd:progress",{id,level:1,hit:1,miss:0});h.tick(50);
  assert.equal(h.steer().payload.value,0);assert.equal(h.state().hit,0);
});
test("separate rooms and reset do not cross streams",async()=>{
  const h=setup(),first=h.socket("presenter"),second=h.socket("presenter",null,true,"room2","session2");
  await first.fire("crowd:start");await second.fire("crowd:start");
  assert.equal(h.ticks.size,2);h.runtime.resetSession(first.context);assert.equal(h.runtime.hasActive("session2"),true);
  assert.equal(h.ticks.size,1);h.runtime.resetSession(second.context);assert.equal(h.ticks.size,0);
});

test("300 participants stay in one room across levels; transition has no steering broadcast",async()=>{
  const h=setup(),speaker=h.socket("presenter"),screen=h.socket("screen");
  const players=Array.from({length:300},(_,i)=>h.socket("audience","p"+i));
  await speaker.fire("crowd:start");const id=h.state().id;
  for(const p of players)p.fire("crowd:dir",{id,level:1,value:1,seq:1});
  h.tick(50);assert.equal(h.steer().payload.total,300);assert.equal(h.steer().room,"room::screen");assert.equal(h.steer().payload.value,1);
  screen.fire("crowd:ready",{id});speaker.fire("crowd:begin");h.tick(3000);
  for(let hit=1;hit<=10;hit++){h.tick(3200);screen.fire("crowd:progress",{id,level:1,hit,miss:0});}
  const count=h.messages.filter(m=>m.event==="crowd:steer").length;
  h.tick(6000);assert.equal(h.messages.filter(m=>m.event==="crowd:steer").length,count);
  assert.equal(h.state().id,id);screen.fire("crowd:level-ready",{id,level:2});
  players[0].fire("crowd:dir",{id,level:1,value:1,seq:2});h.tick(50);assert.equal(h.steer().payload.value,0);
  for(const p of players)p.fire("crowd:dir",{id,level:2,value:-1,seq:3});
  h.tick(50);assert.equal(h.steer().payload.total,300);assert.equal(h.steer().payload.value,-1);
  h.tick(3000);for(let hit=1;hit<=10;hit++){h.tick(2600);screen.fire("crowd:progress",{id,level:2,hit,miss:0});}
  const count2=h.messages.filter(m=>m.event==="crowd:steer").length;
  h.tick(6000);assert.equal(h.messages.filter(m=>m.event==="crowd:steer").length,count2);
  assert.equal(h.state().id,id);assert.equal(h.state().level,3);screen.fire("crowd:level-ready",{id,level:3});
  for(const p of players)p.fire("crowd:dir",{id,level:3,value:1,seq:4});h.tick(50);
  assert.equal(h.steer().payload.total,300);assert.equal(h.steer().payload.value,1);
  speaker.fire("crowd:close");assert.equal(h.timeouts.size,0);assert.equal(h.ticks.size,0);
});
test("Safari exploration shares control aggregation but never accepts RUSH checkpoint progress",async()=>{
  const h=setup(),speaker=h.socket("presenter"),screen=h.socket("screen");
  await speaker.fire("crowd:start",{game:"bad"});assert.equal(speaker.direct.at(-1).payload.reason,"invalid_game");
  await speaker.fire("crowd:start",{game:"safari"});const id=h.state().id;
  assert.equal(h.state().game,"safari");assert.equal(h.state().status,"training");
  const audience=Array.from({length:300},(_,i)=>h.socket("audience",String(i)));
  for(const p of audience)p.fire("crowd:dir",{id,value:1,seq:1});
  h.tick(50);assert.equal(h.steer().payload.total,300);assert.equal(h.steer().payload.value,1);assert.equal(h.steer().room,"room::screen");
  speaker.fire("crowd:begin");assert.equal(speaker.direct.at(-1).payload.reason,"screen_loading");
  screen.fire("crowd:ready",{id});assert.equal(h.state().status,"countdown","Safari begins as soon as Screen is ready");
  assert.equal(h.state().countdownMs,3000);h.tick(1000);speaker.fire("crowd:begin");assert.equal(h.steer().payload.countdownMs,2000,"manual begin cannot reset the countdown");h.tick(2000);assert.equal(h.state().status,"running");
  for(let i=1;i<=10;i++){h.tick(2000);screen.fire("crowd:progress",{id,level:1,hit:i,miss:0});}
  assert.equal(h.state().hit,0);assert.equal(h.state().status,"running");assert.equal(h.state().level,1);
  await speaker.fire("crowd:start",{game:"rush"});assert.equal(speaker.direct.at(-1).payload.reason,"active_interaction_exists");
  speaker.fire("crowd:pause");assert.equal(h.state().status,"paused");assert.equal(h.ticks.size,0);
  speaker.fire("crowd:resume");assert.equal(h.state().status,"running");
  screen.fire("disconnecting");assert.equal(h.state().game,"safari");assert.equal(h.state().status,"training");assert.notEqual(h.state().id,id);
  speaker.fire("crowd:close");assert.equal(h.state().status,"idle");assert.equal(h.ticks.size,0);
  await speaker.fire("crowd:start");assert.equal(h.state().game,"rush","legacy launch still starts RUSH");
});
