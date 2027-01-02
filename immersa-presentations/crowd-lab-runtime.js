"use strict";
const {randomUUID}=require("node:crypto");
const TICK_MS=50,INPUT_TTL_MS=2500,RATE=24,COUNTDOWN_MS=3000,CELEBRATION_MS=6000,GOAL=10,LEVELS=3;
const interactive=s=>["training","countdown","running"].includes(s);
function createCrowdLabRuntime({io,coordinator,getRoleRoomKey,getAudienceCount,isCurrentAudience,hasScreen,loadSponsors=async()=>({}),capturePulseAction,pulseMarker,now=Date.now,setIntervalFn=setInterval,clearIntervalFn=clearInterval,setTimeoutFn=setTimeout,clearTimeoutFn=clearTimeout}){
  const games=new Map();
  const controller=c=>Boolean(c?.role==="presenter"&&c.allowed===true&&c.roomKey&&c.sessionId);
  const find=c=>{const g=games.get(c?.sessionId);return g?.roomKey===c?.roomKey?g:null;};
  const elapsed=g=>Math.max(0,(g.elapsedMs||0)+(g.runStartedAt==null?0:now()-g.runStartedAt));
  function freezeClock(g){g.elapsedMs=elapsed(g);g.runStartedAt=null;}
  const snapshot=g=>g?{id:g.id,game:g.game,status:g.status,ready:!!g.primary,hit:g.hit,miss:g.miss,level:g.level,elapsedMs:elapsed(g),countdownMs:g.status==="countdown"?Math.max(0,g.startAt-now()):0,notice:g.notice||""}:{id:null,status:"idle"};
  const screenRoom=g=>getRoleRoomKey(g.roomKey,"screen");
  const broadcast=g=>io.to(g.roomKey).emit("crowd:state",snapshot(g));
  const screenConfig=g=>({id:g.id,game:g.game,sponsors:g.sponsors});
  function setDirection(g,p,d,at){if(p.value!==d){if(p.value===-1)g.left--;if(p.value===1)g.right--;if(d===-1)g.left++;if(d===1)g.right++;p.value=d;}if(d){g.active.add(p);p.until=at+INPUT_TTL_MS;}else{g.active.delete(p);p.until=0;}}
  function clear(g){for(const p of g.active)setDirection(g,p,0,0);}
  function cancelTransition(g){if(g.transition!=null)clearTimeoutFn(g.transition);g.transition=null;}
  function stop(g){if(g.tick!==null)clearIntervalFn(g.tick);g.tick=null;}
  function sample(g){
    const at=now();for(const p of g.active)if(p.until<=at)setDirection(g,p,0,at);
    const total=Math.max(0,getAudienceCount(g.roomKey)||0),izq=g.left,der=g.right;
    const value=(der-izq)/Math.max(izq+der,Math.ceil(total*.15),1);
    io.to(screenRoom(g)).volatile.emit("crowd:steer",{id:g.id,value,izq,der,total,countdownMs:g.status==="countdown"?Math.max(0,g.startAt-at):0});
  }
  function close(c){const g=find(c);if(!g)return {ok:true};cancelTransition(g);stop(g);clear(g);games.delete(g.sessionId);io.to(g.roomKey).emit("crowd:state",snapshot(null));coordinator?.notifyActivityChange?.(g.sessionId);return {ok:true};}
  function resetScreen(g,notice){
    cancelTransition(g);stop(g);clear(g);g.players.clear();g.level=1;g.id=randomUUID();g.primary=null;g.hit=g.miss=0;g.lastGateAt=0;g.elapsedMs=0;g.runStartedAt=null;g.status="training";g.notice=g.game==="safari"&&notice?"Pantalla desconectada. Volviendo a cargar Safari.":notice;
    io.to(screenRoom(g)).emit("crowd:config",screenConfig(g));broadcast(g);runTick(g);
  }
  function runTick(g){
    stop(g);g.tick=setIntervalFn(()=>{
      if(!hasScreen(g.roomKey)){if(g.primary)resetScreen(g,"Pantalla desconectada. Se reinició el entrenamiento.");return;}
      if(g.status==="countdown"&&now()>=g.startAt){g.status="running";g.runStartedAt=now();broadcast(g);}
      if(interactive(g.status))sample(g);
    },TICK_MS);g.tick?.unref?.();
  }
  async function launch(c,game){
    return coordinator.withSessionLock(c.sessionId,async()=>{
      if(find(c)||coordinator.hasAnyActive(c.sessionId,"crowd-lab"))return {ok:false,reason:"active_interaction_exists"};
      if(!hasScreen(c.roomKey))return {ok:false,reason:"screen_required"};
      const sponsors=game==="rush"?await loadSponsors(c.deckId).catch(()=>({})):{};
      if(!hasScreen(c.roomKey))return {ok:false,reason:"screen_required"};
      const g={id:randomUUID(),game,roomKey:c.roomKey,sessionId:c.sessionId,deckId:c.deckId,status:"training",level:1,transition:null,primary:null,sponsors,players:new Map(),active:new Set(),left:0,right:0,hit:0,miss:0,elapsedMs:0,runStartedAt:null,tick:null};
      games.set(g.sessionId,g);io.to(screenRoom(g)).emit("crowd:config",screenConfig(g));broadcast(g);runTick(g);pulseMarker?.(c,"game",game==="safari"?"Immersa Safari":"Immersa RUSH");return {ok:true};
    });
  }
  function begin(g){g.status="countdown";g.notice="";g.startAt=now()+COUNTDOWN_MS;broadcast(g);}
  function pause(g){if(!interactive(g.status))return;g.previous=g.status;freezeClock(g);g.status="paused";clear(g);stop(g);broadcast(g);}
  function advanceLevel(g){
    g.transition=null;
    if(games.get(g.sessionId)!==g||g.status!=="level_complete")return;
    if(!hasScreen(g.roomKey)||!g.primary){resetScreen(g,"Pantalla desconectada. Se reinició el entrenamiento.");return;}
    g.level++;g.hit=g.miss=0;g.lastGateAt=0;g.status="level_loading";g.notice="";broadcast(g);
    g.transition=setTimeoutFn(()=>{g.transition=null;if(g.status==="level_loading"&&games.get(g.sessionId)===g)resetScreen(g,"No se pudo cargar el siguiente nivel. Se reinició el entrenamiento.");},40000);
    g.transition?.unref?.();
  }
  function input(socket,c,payload){
    if(c?.role!=="audience"||!c.audienceId||!isCurrentAudience(c,socket.id))return;
    const g=find(c);if(!g||!interactive(g.status)||!payload||payload.id!==g.id||(payload.level!=null&&payload.level!==g.level)||![-1,0,1].includes(payload.value)||!Number.isSafeInteger(payload.seq)||payload.seq<0)return;
    const at=now();let p=g.players.get(c.audienceId);
    if(!p||p.socketId!==socket.id){if(p)setDirection(g,p,0,at);p={socketId:socket.id,value:0,seq:-1,lastAt:at,tokens:RATE,lastPulse:-Infinity,until:0};g.players.set(c.audienceId,p);}
    if(payload.seq<=p.seq)return;p.seq=payload.seq;p.tokens=Math.min(RATE,p.tokens+Math.max(0,at-p.lastAt)*RATE/1000);p.lastAt=at;if(payload.value!==0&&p.tokens<1)return;
    p.tokens=Math.max(0,p.tokens-1);setDirection(g,p,payload.value,at);
    if(payload.value!==0&&at-p.lastPulse>=10000){p.lastPulse=at;capturePulseAction?.(c,socket)?.("game");}
  }
  function sendCurrentState(socket,c){
    if(!c?.roomKey||!c?.sessionId)return;
    if(c.role==="presenter")socket.emit("crowd:availability",{enabled:controller(c)===true});
    const g=find(c);
    if(g&&c.role==="audience"&&isCurrentAudience(c,socket.id)){const p=g.players.get(c.audienceId);if(p&&p.socketId!==socket.id){setDirection(g,p,0,now());g.players.delete(c.audienceId);}}
    if(g&&c.role==="screen")socket.emit("crowd:config",screenConfig(g));
    socket.emit("crowd:state",snapshot(g));
  }
  function attach(socket,getContext){
    socket.on("crowd:start",async(payload)=>{const c=getContext();if(!controller(c))return;const game=payload?.game??"rush";if(!["rush","safari"].includes(game))return socket.emit("crowd:rejected",{reason:"invalid_game"});try{const result=await launch(c,game);if(!result.ok)socket.emit("crowd:rejected",{reason:result.reason});}catch(error){console.error("[rush] launch",error);socket.emit("crowd:rejected",{reason:"internal_error"});}});
    for(const action of ["begin","pause","resume","close","retry"])socket.on("crowd:"+action,()=>{
      const c=getContext();if(!controller(c))return;const g=find(c);if(!g)return;
      if(action==="close")return close(c);
      if(action==="retry"&&g.status==="finished"){if(!hasScreen(c.roomKey))return socket.emit("crowd:rejected",{reason:"screen_required"});resetScreen(g,"");return;}
      if(action==="pause")return pause(g);
      if(action==="begin"&&g.status==="training"){if(!g.primary||!hasScreen(c.roomKey))return socket.emit("crowd:rejected",{reason:"screen_loading"});begin(g);}
      if(action==="resume"&&g.status==="paused"){if(!g.primary||!hasScreen(c.roomKey))return socket.emit("crowd:rejected",{reason:"screen_loading"});g.status=g.previous||"training";if(g.status==="countdown")g.startAt=now()+COUNTDOWN_MS;if(g.status==="running")g.runStartedAt=now();broadcast(g);runTick(g);}
    });
    socket.on("crowd:dir",p=>input(socket,getContext(),p));
    socket.on("crowd:ready",p=>{const c=getContext(),g=find(c);if(c?.role!=="screen"||!g||p?.id!==g.id||g.primary)return;g.primary=socket.id;g.notice="";if(g.game==="safari"&&g.status==="training")begin(g);else broadcast(g);});
    socket.on("crowd:level-ready",p=>{const c=getContext(),g=find(c);if(c?.role!=="screen"||!g||g.game!=="rush"||g.primary!==socket.id||p?.id!==g.id||p.level!==g.level||g.status!=="level_loading")return;cancelTransition(g);begin(g);runTick(g);});
    socket.on("crowd:screen-error",p=>{const c=getContext(),g=find(c);if(c?.role!=="screen"||!g||p?.id!==g.id)return;if(!g.primary||g.primary===socket.id){if(g.status==="level_loading"){resetScreen(g,"No se pudo cargar el siguiente nivel. Se reinició el entrenamiento.");return;}g.notice="Pantalla no pudo iniciar el motor 3D. Revisa la aceleración gráfica.";pause(g);broadcast(g);}});
    socket.on("crowd:progress",p=>{
      const c=getContext(),g=find(c);
      if(c?.role!=="screen"||!g||g.game!=="rush"||g.primary!==socket.id||p?.id!==g.id||p.level!==g.level||!(g.status==="running"||(g.status==="paused"&&g.previous==="running"))||!Number.isInteger(p.hit)||!Number.isInteger(p.miss))return;
      if(p.hit<g.hit||p.miss<g.miss||p.hit>GOAL||p.hit+ p.miss!==g.hit+g.miss+1)return;
      // Checkpoint events only, at most one per gate; no frame or physics stream.
      if(g.lastGateAt&&now()-g.lastGateAt<1000)return;g.lastGateAt=now();g.hit=p.hit;g.miss=p.miss;
      if(g.hit===GOAL){
        freezeClock(g);stop(g);clear(g);
        if(g.level<LEVELS){g.status="level_complete";g.transition=setTimeoutFn(()=>advanceLevel(g),CELEBRATION_MS);g.transition?.unref?.();}
        else g.status="finished";
      }
      broadcast(g);
    });
    socket.on("disconnecting",()=>{const c=getContext(),g=find(c);if(!g)return;
      if(c.role==="audience"){const p=g.players.get(c.audienceId);if(p?.socketId===socket.id){setDirection(g,p,0,now());g.players.delete(c.audienceId);}}
      if(c.role==="screen"&&g.primary===socket.id&&g.status!=="finished")resetScreen(g,"Pantalla desconectada. Se reinició el entrenamiento.");
    });
  }
  return {attach,sendCurrentState,hasActive:id=>games.has(id),close,resetSession:close,queueAvailable:false};
}
module.exports={createCrowdLabRuntime,TICK_MS,INPUT_TTL_MS,COUNTDOWN_MS};
