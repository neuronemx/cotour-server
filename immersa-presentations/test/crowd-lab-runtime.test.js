const test=require("node:test"),assert=require("node:assert/strict");
const {ActiveInteractionCoordinator}=require("../active-interaction-coordinator");
const {createCrowdLabRuntime}=require("../crowd-lab-runtime");
function setup(){
  let ts=10000,screen=true,other=false;
  const messages=[],ticks=new Set(),timeouts=new Set(),members=new Map(),pulse=[];
  const coordinator=new ActiveInteractionCoordinator({interactionStore:{getSession:()=>({active:other})},raffleStore:null});
  const runtime=createCrowdLabRuntime({io:{to:room=>({
    emit:(event,payload)=>messages.push({room,event,payload,volatile:false}),
    volatile:{emit:(event,payload)=>messages.push({room,event,payload,volatile:true})}
  })},coordinator,getRoleRoomKey:(r,k)=>r+"::"+k,getAudienceCount:()=>members.size,
    isCurrentAudience:(c,id)=>members.get(c.audienceId)===id,hasScreen:()=>screen,
    capturePulseAction:c=>kind=>pulse.push([c.audienceId,kind]),
    now:()=>ts,setIntervalFn:fn=>{ticks.add(fn);return fn;},clearIntervalFn:fn=>ticks.delete(fn),
    setTimeoutFn:fn=>{timeouts.add(fn);return fn;},clearTimeoutFn:fn=>timeouts.delete(fn)});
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
  const tick=ms=>{ts+=ms;for(const fn of [...ticks])fn();};
  return {runtime,coordinator,socket,steer,state,tick,messages,pulse,members,ticks,timeouts,screen:v=>screen=v,other:v=>other=v};
}
test("only authorized Speaker starts a race; conflicts and missing Screen rejected",async()=>{
  const h=setup(),audience=h.socket("audience","a"),wrong=h.socket("presenter",null,false),speaker=h.socket("presenter");
  await audience.fire("crowd:start");await wrong.fire("crowd:start");
  assert.equal(h.runtime.hasActive("session"),false);
  h.screen(false);await speaker.fire("crowd:start");assert.equal(speaker.direct.at(-1).payload.reason,"screen_required");
  h.screen(true);h.other(true);await speaker.fire("crowd:start");assert.equal(speaker.direct.at(-1).payload.reason,"active_interaction_exists");
  h.other(false);await speaker.fire("crowd:start");
  assert.equal(h.state().status,"running");assert.equal(h.coordinator.hasAnyActive("session"),true);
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
test("paused races emit no samples; resume and finish safely close",async()=>{
  const h=setup(),speaker=h.socket("presenter"),player=h.socket("audience","p");
  await speaker.fire("crowd:start");const id=h.state().id;player.fire("crowd:dir",{id,value:1,seq:1});
  h.tick(1000);h.screen(false);h.tick(50);assert.equal(h.state().status,"paused");assert.equal(h.ticks.size,0);
  await speaker.fire("crowd:resume");assert.equal(speaker.direct.at(-1).payload.reason,"screen_required");
  h.screen(true);await speaker.fire("crowd:resume");assert.equal(h.state().status,"running");assert.equal(h.steer().payload.value,0);
  h.tick(60000);assert.equal(h.state().status,"finished");assert.equal(h.ticks.size,0);
  for(const fn of [...h.timeouts])fn();
  assert.equal(h.state().status,"idle");assert.equal(h.runtime.hasActive("session"),false);
});
test("separate rooms and reset do not cross streams",async()=>{
  const h=setup(),first=h.socket("presenter"),second=h.socket("presenter",null,true,"room2","session2");
  await first.fire("crowd:start");await second.fire("crowd:start");
  assert.equal(h.ticks.size,2);h.runtime.resetSession(first.context);assert.equal(h.runtime.hasActive("session2"),true);
  assert.equal(h.ticks.size,1);h.runtime.resetSession(second.context);assert.equal(h.ticks.size,0);
});
