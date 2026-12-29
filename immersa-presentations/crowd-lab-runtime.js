"use strict";
const { randomUUID } = require("node:crypto");

const TICK_MS = 50;
const DURATION_MS = 60_000;
const INPUT_TTL_MS = 2500;
const RATE = 24;

// Independent, ephemeral input aggregation. No persistence or per-input broadcast.
function createCrowdLabRuntime({ io, coordinator, getRoleRoomKey, getAudienceCount, isCurrentAudience,
  hasScreen, capturePulseAction, pulseMarker, now = Date.now, setIntervalFn = setInterval,
  clearIntervalFn = clearInterval, setTimeoutFn = setTimeout, clearTimeoutFn = clearTimeout }) {
  const games = new Map();
  const controller = c => c?.role === "presenter" && c.allowed === true && c.roomKey && c.sessionId;
  const find = c => { const g=games.get(c?.sessionId); return g?.roomKey === c?.roomKey ? g : null; };
  const state = g => g ? { id:g.id, status:g.status, remainingMs:g.status==="running" ? Math.max(0,g.endAt-now()) : g.remaining } : { id:null,status:"idle",remainingMs:DURATION_MS };
  const broadcast = g => io.to(g.roomKey).emit("crowd:state",state(g));
  function stopTimer(g) {
    if(g.tick!==null)clearIntervalFn(g.tick);
    if(g.closeTimer!==null)clearTimeoutFn(g.closeTimer);
    g.tick=g.closeTimer=null;
  }
  function setDirection(g,p,d,at) {
    if(p.value!==d) {
      if(p.value===-1)g.left--;
      if(p.value===1)g.right--;
      if(d===-1)g.left++;
      if(d===1)g.right++;
      p.value=d;
    }
    if(d){g.active.add(p);p.until=at+INPUT_TTL_MS;}else{g.active.delete(p);p.until=0;}
  }
  function clearDirections(g) { for(const p of g.active)setDirection(g,p,0,0); }
  function sample(g) {
    const at=now();
    for(const p of g.active)if(p.until<=at)setDirection(g,p,0,at);
    const total=Math.max(0,getAudienceCount(g.roomKey)||0), izq=g.left, der=g.right;
    const value=(der-izq)/Math.max(izq+der,Math.ceil(total*.15),1);
    // Only the authenticated Screen role receives high-frequency updates.
    io.to(getRoleRoomKey(g.roomKey,"screen")).volatile.emit("crowd:steer",{
      id:g.id,value,izq,der,total,remainingMs:Math.max(0,g.endAt-at)
    });
  }
  function close(context) {
    const g=find(context);if(!g)return {ok:true};
    stopTimer(g);clearDirections(g);games.delete(g.sessionId);
    io.to(g.roomKey).emit("crowd:state",state(null));
    coordinator?.notifyActivityChange?.(g.sessionId);
    return {ok:true};
  }
  function pause(g) {
    if(g.status!=="running")return;
    g.remaining=Math.max(0,g.endAt-now());g.status="paused";
    stopTimer(g);clearDirections(g);broadcast(g);
  }
  function finish(g) {
    stopTimer(g);clearDirections(g);g.status="finished";g.remaining=0;broadcast(g);
    g.closeTimer=setTimeoutFn(()=>close(g),4000);g.closeTimer?.unref?.();
  }
  function run(g) {
    g.status="running";g.endAt=now()+g.remaining;
    broadcast(g);sample(g);
    g.tick=setIntervalFn(()=>{
      if(!hasScreen(g.roomKey)){pause(g);return;}
      if(now()>=g.endAt){finish(g);return;}
      sample(g);
    },TICK_MS);g.tick?.unref?.();
  }
  async function start(context) {
    return coordinator.withSessionLock(context.sessionId,()=>{
      if(games.has(context.sessionId)||coordinator.hasAnyActive(context.sessionId,"crowd-lab"))return {ok:false,reason:"active_interaction_exists"};
      if(!hasScreen(context.roomKey))return {ok:false,reason:"screen_required"};
      const g={id:randomUUID(),roomKey:context.roomKey,sessionId:context.sessionId,status:"running",
        remaining:DURATION_MS,endAt:0,players:new Map(),active:new Set(),left:0,right:0,tick:null,closeTimer:null};
      games.set(g.sessionId,g);run(g);pulseMarker?.(context,"game","Circuito colectivo");
      return {ok:true};
    });
  }
  function input(socket,context,payload) {
    if(context?.role!=="audience"||!context.audienceId||!isCurrentAudience(context,socket.id))return;
    const g=find(context);
    if(g?.status!=="running"||!payload||payload.id!==g.id||![-1,0,1].includes(payload.value)||!Number.isSafeInteger(payload.seq)||payload.seq<0)return;
    const at=now();let p=g.players.get(context.audienceId);
    if(!p||p.socketId!==socket.id){
      if(p)setDirection(g,p,0,at);
      p={socketId:socket.id,value:0,seq:-1,lastAt:at,tokens:RATE,lastPulse:-Infinity,until:0};
      g.players.set(context.audienceId,p);
    }
    if(payload.seq<=p.seq)return;
    p.seq=payload.seq;p.tokens=Math.min(RATE,p.tokens+Math.max(0,at-p.lastAt)*RATE/1000);p.lastAt=at;
    if(payload.value!==0&&p.tokens<1)return;
    p.tokens=Math.max(0,p.tokens-1);
    setDirection(g,p,payload.value,at);
    if(payload.value!==0&&at-p.lastPulse>=10000){p.lastPulse=at;capturePulseAction?.(context,socket)?.("game");}
  }
  function sendCurrentState(socket,context){
    if(!context?.roomKey||!context?.sessionId)return;
    if(context.role==="presenter")socket.emit("crowd:availability",{enabled:Boolean(controller(context))});
    const g=find(context);
    if(g && context.role==="audience" && isCurrentAudience(context,socket.id)){
      const p=g.players.get(context.audienceId);
      if(p && p.socketId!==socket.id){setDirection(g,p,0,now());g.players.delete(context.audienceId);}
    }
    socket.emit("crowd:state",state(g));
  }
  function attach(socket,getContext) {
    socket.on("crowd:start",async ()=>{
      const c=getContext();if(!controller(c))return;
      try {const result=await start(c);if(!result.ok)socket.emit("crowd:rejected",{reason:result.reason});}
      catch(error){console.error("[crowd] start",error);socket.emit("crowd:rejected",{reason:"internal_error"});}
    });
    for(const action of ["pause","resume","close"])socket.on("crowd:"+action,()=>{
      const c=getContext();if(!controller(c))return;
      const g=find(c);if(!g)return;
      if(action==="close")close(c);
      if(action==="pause")pause(g);
      if(action==="resume"&&g.status==="paused"){
        if(!hasScreen(c.roomKey))return socket.emit("crowd:rejected",{reason:"screen_required"});
        run(g);
      }
    });
    socket.on("crowd:dir",payload=>input(socket,getContext(),payload));
    socket.on("disconnecting",()=>{
      const c=getContext(),g=find(c);if(!g)return;
      if(c.role==="audience"){
        const p=g.players.get(c.audienceId);
        if(p?.socketId===socket.id){setDirection(g,p,0,now());g.players.delete(c.audienceId);}
      }
    });
  }
  return { attach,sendCurrentState,hasActive:id=>games.has(id),close,resetSession:close,queueAvailable:false };
}
module.exports={createCrowdLabRuntime,TICK_MS,DURATION_MS,INPUT_TTL_MS};
