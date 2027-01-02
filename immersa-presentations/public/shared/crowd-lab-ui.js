(function(root){
  "use strict";
  const timeLabel=ms=>{const seconds=Math.floor(Math.max(0,Number(ms)||0)/1000);return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");};
  const idle=()=>({id:null,status:"idle"});
  const safari=s=>s?.game==="safari";
  const gameName=s=>safari(s)?"SAFARI":"RUSH";
  const interactive=s=>["training","countdown","running"].includes(s?.status);
  const active=s=>Boolean(s?.id)&&["training","countdown","running","paused","level_complete","level_loading","finished"].includes(s.status);
  const reasons={active_interaction_exists:"Cierra la actividad actual antes de jugar.",screen_required:"Conecta Pantalla antes de iniciar o continuar.",screen_loading:"Espera a que Pantalla termine de cargar.",internal_error:"No se pudo iniciar. Intenta de nuevo.",invalid_game:"Juego no disponible."};
  function presenter(socket,onChange){
    let available=false,state=idle(),host=null,error="";
    function render(){
      if(!host)return;
      host.innerHTML='<h3>'+(active(state)?"IMMERSA "+gameName(state):"Juegos colectivos")+'</h3><p data-crowd-message></p><div class="crowd-lab-actions"></div>';
      const msg=host.querySelector("[data-crowd-message]"),actions=host.querySelector(".crowd-lab-actions");
      const score=(state.hit||0)+" / 10 arcos";
      msg.textContent=error||state.notice||(safari(state)&&active(state)?(state.status==="training"?"Cargando Safari en Pantalla…":state.status==="countdown"?"¡Prepárense!":state.status==="running"?"Exploración en curso":state.status==="paused"?"Safari en pausa.":"Exploración libre"):state.status==="training"?(state.ready?"Entrenamiento activo. Público ya puede mover la nave.":"Cargando el juego en Pantalla…"):state.status==="countdown"?"¡Prepárense!":state.status==="running"?"Nivel "+state.level+" · "+score:state.status==="paused"?"Misión pausada.":state.status==="level_complete"?"¡Nivel "+state.level+" superado! · "+timeLabel(state.elapsedMs):state.status==="level_loading"?"Preparando Nivel "+state.level+"…":state.status==="finished"?"¡Misión completada! · "+timeLabel(state.elapsedMs):"El público conduce en equipo.");
      const button=(label,action,disabled=false,payload)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.disabled=disabled||!available||!socket.connected;b.onclick=()=>{error="";socket.emit("crowd:"+action,payload);};actions.appendChild(b);};
      if(!active(state)){
        msg.hidden=!error;
        actions.classList.add("crowd-game-grid");
        for(const game of ["rush","safari"]){
          const b=document.createElement("button");b.type="button";b.className="crowd-game-card";
          b.disabled=!available||!socket.connected;b.setAttribute("aria-label","Activar "+game.toUpperCase());
          const img=document.createElement("img");img.src="/shared/games/"+game+".webp?v=1";img.alt=game.toUpperCase();img.width=596;img.height=596;
          b.appendChild(img);b.onclick=()=>{error="";socket.emit("crowd:start",{game});};actions.appendChild(b);
        }
      }
      else{
        if(state.status==="training"&&!safari(state))button("Iniciar misión","begin",!state.ready);
        if(state.status==="running"||state.status==="countdown")button("Pausar","pause");
        if(state.status==="paused")button("Continuar","resume",!state.ready);
        if(state.status==="finished")button("Volver a jugar","retry");
        button("Terminar","close");
      }
    }
    function changed(){render();onChange?.();}
    socket.on("crowd:availability",s=>{available=s?.enabled===true;changed();});
    socket.on("crowd:state",s=>{state=s||idle();error="";changed();});
    socket.on("crowd:rejected",s=>{error=reasons[s?.reason]||"No se pudo completar la acción.";render();});
    socket.on("disconnect",()=>{available=false;state=idle();error="";changed();});
    return {available:()=>available,isActive:()=>active(state),mount(node){host=node;host.parentElement?.classList.add("crowd-modern-games");render();},render};
  }

  function audience(socket){
    let state=idle(),node=null,pads=[],held=new Map(),current=0,seq=0,renewal=null,feedbackTimer=null;
    function send(value,renew=false){
      if(!socket.connected||!interactive(state))return;
      const msg={id:state.id,level:state.level,value,seq:++seq};
      if(renew)socket.volatile.emit("crowd:dir",msg);else socket.emit("crowd:dir",msg);
    }
    function set(value){for(const b of pads)b.setAttribute("aria-pressed",String(Number(b.dataset.dir)===value));if(value!==current){current=value;send(value);}}
    function update(){set([...held.values()].at(-1)||0);}
    function clear(){held.clear();set(0);}
    function ensure(){
      if(node)return;
      node=document.createElement("section");node.className="crowd-lab-audience";node.hidden=true;
      node.innerHTML='<header class="crowd-game-hero"><h2><span>IMMERSA</span><strong data-crowd-title>RUSH</strong></h2></header><p data-crowd-message>Mantén presionada la dirección</p><div class="crowd-lab-pads"><button type="button" class="crowd-lab-pad" data-dir="-1" aria-label="Izquierda" aria-pressed="false"><span aria-hidden="true">‹</span>IZQUIERDA</button><button type="button" class="crowd-lab-pad" data-dir="1" aria-label="Derecha" aria-pressed="false"><span aria-hidden="true">›</span>DERECHA</button></div>';
      document.body.appendChild(node);pads=[...node.querySelectorAll("[data-dir]")];
      for(const b of pads){
        b.addEventListener("pointerdown",event=>{if(!interactive(state)||!socket.connected)return;event.preventDefault();b.setPointerCapture?.(event.pointerId);held.set(event.pointerId,Number(b.dataset.dir));update();});
        for(const name of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(name,event=>{held.delete(event.pointerId);update();});
        b.addEventListener("contextmenu",e=>e.preventDefault());
      }
      root.addEventListener("blur",clear);root.addEventListener("pagehide",clear);
      document.addEventListener("visibilitychange",()=>{if(document.hidden)clear();});
    }
    function clearFeedback(){
      clearTimeout(feedbackTimer);feedbackTimer=null;if(node)delete node.dataset.feedback;
    }
    function feedback(kind){
      if(!node||document.hidden)return;
      clearFeedback();node.dataset.feedback=kind;
      if(kind==="miss")try{root.navigator?.vibrate?.([120,65,120]);}catch{}
      feedbackTimer=setTimeout(clearFeedback,kind==="win"?1100:550);
    }
    function receive(next){
      const sameRound=Boolean(state.id)&&next?.id===state.id;
      const sameLevel=sameRound&&next.level===state.level;
      const wasPlaying=state.status==="running"||state.status==="paused";
      const missed=!safari(next)&&sameLevel&&wasPlaying&&Number(next.miss)>Number(state.miss||0);
      const won=!safari(next)&&sameLevel&&wasPlaying&&["level_complete","finished"].includes(next.status);
      if(!sameLevel||!active(next))clearFeedback();
      // Release old input before switching rounds; old messages cannot act on a new round.
      if(!sameLevel||!interactive(next))clear();
      if(next?.id!==state.id)seq=0;
      state=next||idle();
      if(!active(state)){if(node)node.hidden=true;clearInterval(renewal);renewal=null;return;}
      ensure();
      const game=safari(state)?"safari":"rush";
      if(node.dataset.game!==game)node.dataset.game=game;
      node.hidden=false;
      const title=node.querySelector("[data-crowd-title]");if(title)title.textContent=gameName(state);
      node.querySelector("[data-crowd-message]").textContent=safari(state)?(state.status==="training"?"Cargando Safari…":state.status==="countdown"?"¡Prepárense!":state.status==="paused"?"Safari en pausa":"Exploración libre · Mantén presionada la dirección"):state.status==="training"?"Entrenamiento · Prueba los controles":state.status==="countdown"?"¡Prepárense!":state.status==="running"?"Nivel "+state.level+" · Mantén presionada la dirección":state.status==="paused"?"Misión pausada":state.status==="level_complete"?"¡Nivel "+state.level+" superado!":state.status==="level_loading"?"Preparando Nivel "+state.level+"…":"¡Misión completada! · "+timeLabel(state.elapsedMs);
      pads.forEach(b=>b.disabled=!interactive(state));
      if(won)feedback("win");else if(missed)feedback("miss");
      clearInterval(renewal);renewal=null;
      if(interactive(state))renewal=setInterval(()=>{if(current!==0)send(current,true);},750);
    }
    socket.on("crowd:state",receive);
    socket.on("disconnect",()=>receive(idle()));
  }

  // Screen owns the two supplied tracks across all iframe/level/retry changes.
  // Only Screen downloads audio; no audio or frame data crosses the socket.
  function createRushAudio(notify=()=>{}){
    const MUSIC_VOL=.62,FADE_MS=1500,LOOP_START=2.483;
    const clock=()=>root.performance.now();
    let ctx=null,musicGain=null,cueGain=null,musicBuffer=null,cueBuffer=null,musicLoading=null,cueLoading=null;
    let inGame=false,cueOnly=false,musicEpoch=null,cueEpoch=null,cueStarted=false,musicSource=null,cueSource=null,fadeTimer=null;
    const say=()=>notify(ctx?.state==="running");
    const stopSource=source=>{if(source)try{source.stop();source.disconnect();}catch{}};
    function stopCue(){stopSource(cueSource);cueSource=null;cueEpoch=null;cueStarted=false;}
    function resetMusic(){
      stopSource(musicSource);musicSource=null;musicEpoch=null;
      if(musicGain&&ctx){musicGain.gain.cancelScheduledValues(ctx.currentTime);musicGain.gain.setValueAtTime(MUSIC_VOL,ctx.currentTime);}
    }
    function reconcile(){
      say();
      if(!inGame||!ctx||ctx.state!=="running")return;
      const at=clock(),when=ctx.currentTime+.015;
      if(musicEpoch!==null&&musicBuffer&&!musicSource){
        const source=ctx.createBufferSource();source.buffer=musicBuffer;source.loop=true;
        source.loopStart=Math.min(LOOP_START,musicBuffer.duration/2);source.loopEnd=musicBuffer.duration;
        let offset=Math.max(0,(at-musicEpoch)/1000);
        if(offset>=source.loopEnd)offset=source.loopStart+(offset-source.loopStart)%(source.loopEnd-source.loopStart);
        source.connect(musicGain);source.start(when,offset);musicSource=source;
      }
      if(cueEpoch!==null&&cueBuffer&&!cueStarted){
        const offset=Math.max(0,(at-cueEpoch)/1000);
        cueStarted=true;
        if(offset<cueBuffer.duration){
          const source=ctx.createBufferSource();source.buffer=cueBuffer;source.connect(cueGain);
          source.start(when,offset);cueSource=source;
          source.onended=()=>{if(cueSource===source)cueSource=null;};
        }
      }
    }
    function ensureContext(){
      if(ctx)return ctx;
      const AudioContext=root.AudioContext||root.webkitAudioContext;
      if(!AudioContext)return null;
      try{
        ctx=new AudioContext();
        musicGain=ctx.createGain();musicGain.gain.value=MUSIC_VOL;musicGain.connect(ctx.destination);
        cueGain=ctx.createGain();cueGain.gain.value=.95;cueGain.connect(ctx.destination);
        ctx.onstatechange=reconcile;
        return ctx;
      }catch(error){console.warn("[rush] audio context:",error);return null;}
    }
    // Use the original Screen gesture, even when no game is active yet.
    function activate(){
      if(!ensureContext()){say();return;}
      try{ctx.resume().then(reconcile,()=>say());}catch{say();}
    }
    // Each iframe gets an isolated output and source lifetime, but never a second AudioContext.
    function createFrameAudio(){
      const context=ensureContext();
      if(!context)return null;
      const output=context.createGain(),sources=new Set();
      output.connect(context.destination);
      let disposed=false,onstatechange=null;
      const stateChanged=event=>onstatechange?.(event);
      context.addEventListener?.("statechange",stateChanged);
      function dispose(){
        if(disposed)return;
        disposed=true;
        context.removeEventListener?.("statechange",stateChanged);
        onstatechange=null;
        for(const source of sources)stopSource(source);
        sources.clear();
        try{output.disconnect();}catch{}
      }
      const audio=new Proxy(context,{
        get(target,key){
          if(key==="destination")return output;
          if(key==="onstatechange")return onstatechange;
          if(key==="close")return async()=>dispose();
          if(key==="createBufferSource"||key==="createOscillator")return (...args)=>{
            if(disposed)throw Error("Game audio was released");
            const source=target[key](...args);
            sources.add(source);
            source.addEventListener?.("ended",()=>sources.delete(source),{once:true});
            return source;
          };
          const value=Reflect.get(target,key,target);
          return typeof value==="function"?value.bind(target):value;
        },
        set(target,key,value){
          if(key==="onstatechange"){onstatechange=typeof value==="function"?value:null;return true;}
          return Reflect.set(target,key,value,target);
        }
      });
      return {audio,dispose};
    }
    function prepare(){
      if(!ensureContext())return Promise.resolve();
      try{
        const load=async name=>{
          const response=await root.fetch("/shared/rush/"+name+"?v=1",{cache:"force-cache"});
          if(!response.ok)throw Error("Audio HTTP "+response.status);
          return ctx.decodeAudioData(await response.arrayBuffer());
        };
        // Safari needs only the shared countdown cue. RUSH also preloads its soundtrack.
        if(!cueBuffer&&!cueLoading)cueLoading=load("321_GO.mp3").then(buffer=>{cueBuffer=buffer;reconcile();}).catch(error=>console.warn("[rush] audio:",error)).finally(()=>{cueLoading=null;});
        if(!cueOnly&&!musicBuffer&&!musicLoading)musicLoading=load("321_JUMP.mp3").then(buffer=>{musicBuffer=buffer;reconcile();}).catch(error=>console.warn("[rush] audio:",error)).finally(()=>{musicLoading=null;});
        return Promise.all([cueLoading,...(cueOnly?[]:[musicLoading])]);
      }catch(error){console.warn("[rush] audio:",error);return Promise.resolve();}
    }
    function unlock(){
      if(inGame)prepare();
      activate();
    }
    function close(){
      if(!inGame)return;
      inGame=false;stopCue();musicEpoch=null;
      if(fadeTimer!==null)root.clearTimeout(fadeTimer);
      if(musicSource&&musicGain&&ctx&&ctx.state==="running"){
        const t=ctx.currentTime,g=musicGain.gain;
        g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+FADE_MS/1000);
        fadeTimer=root.setTimeout(()=>{fadeTimer=null;resetMusic();},FADE_MS+60);
      }else resetMusic();
    }
    function receive(next,previous){
      if(!active(next)){close();return;}
      cueOnly=safari(next);
      if(!inGame){
        if(fadeTimer!==null){root.clearTimeout(fadeTimer);fadeTimer=null;resetMusic();}
        inGame=true;prepare();unlock();
      }
      const newRound=next.id!==previous?.id, newLevel=next.level!==previous?.level;
      if(newRound||newLevel)stopCue();
      if(next.status==="countdown"&&(previous?.status!=="countdown"||newRound||newLevel)){
        stopCue();
        cueEpoch=clock()-Math.max(0,3000-(Number.isFinite(next.countdownMs)?next.countdownMs:3000));
        if(!cueOnly&&musicEpoch===null)musicEpoch=cueEpoch;
        unlock();
      }else if(next.status==="paused"&&previous?.status==="countdown")stopCue();
      // A newly joined Screen can play music even if its first state is a running/final race.
      if(!cueOnly&&musicEpoch===null&&["running","level_complete","level_loading","finished"].includes(next.status)){
        musicEpoch=clock()-3000-(Number(next.elapsedMs)||0);unlock();
      }
      reconcile();
    }
    return {receive,unlock,activate,createFrameAudio,close,prepare,isUnlocked:()=>ctx?.state==="running"};
  }

  function screen(socket,container){
    let node=null,frame=null,frameAudio=null,loader=null,state=idle(),config=null,loaded=false,provenReady=false,pendingReady=false,loadTimer=null;
    const origin=location.origin;
    const sound=createRushAudio(unlocked=>{
      post("audio-status",{id:state.id,unlocked});
      const button=loader?.querySelector("[data-safari-audio-unlock]");
      if(button)button.hidden=!safari(state)||unlocked;
    });
    // The same event already unlocks videos, music, and the rest of Screen.
    document.addEventListener?.("immersa:media-unlocked",sound.activate);
    if(root.__immersaMediaUnlocked)sound.activate();
    root.ImmersaGameAudioContext=caller=>{
      if(!frame||caller!==frame.contentWindow||!active(state))return null;
      if(!frameAudio)frameAudio=sound.createFrameAudio();
      return frameAudio?.audio||null;
    };
    function unlockFromGame(){
      if(!root.__immersaMediaUnlocked&&root.navigator?.userActivation?.isActive)root.ImmersaActivateMedia?.(true);
      sound.unlock();
    }
    root.ImmersaRushUnlockAudio=id=>{if(id===state.id&&active(state))unlockFromGame();};
    function post(type,payload){if(frame?.contentWindow&&loaded)frame.contentWindow.postMessage({rush:type,...payload},origin);}
    function sync(){if(!loaded||!frame||!state.id||config?.id!==state.id)return;post("config",{id:state.id,sponsors:config.sponsors||{}});post("state",{state});post("audio-status",{id:state.id,unlocked:sound.isUnlocked()});}
    function showLoading(message,error=false){
      if(!loader)return;
      loader.hidden=!message;
      if(message){loader.querySelector("p").textContent=message;loader.dataset.error=String(error);}
    }
    function destroy(){
      clearTimeout(loadTimer);loaded=false;provenReady=false;pendingReady=false;
      if(frameAudio){frameAudio.dispose();frameAudio=null;}
      if(frame){frame.remove();frame=null;}
      if(node)node.hidden=true;
      showLoading(null);
    }
    function mount(){
      if(!node){
        node=document.createElement("section");node.className="crowd-lab-screen";node.hidden=true;container.appendChild(node);
        loader=document.createElement("div");loader.className="crowd-rush-loading";loader.setAttribute("role","status");loader.setAttribute("aria-live","polite");
        loader.innerHTML='<div class="crowd-rush-loading-brand">IMMERSA <span>RUSH</span></div><div class="crowd-rush-loading-track" aria-hidden="true"><i></i></div><p></p><button type="button" data-safari-audio-unlock hidden>🔊 Activar sonido</button>';
        node.appendChild(loader);
      }
      node.hidden=false;showLoading("Cargando juego…");
      const brand=loader.querySelector(".crowd-rush-loading-brand span");if(brand)brand.textContent=gameName(state);
      const unlockButton=loader.querySelector("[data-safari-audio-unlock]");
      if(unlockButton){
        unlockButton.hidden=!safari(state)||sound.isUnlocked();
        unlockButton.onclick=()=>{unlockFromGame();try{frame?.contentWindow?.SafariAudioUnlock?.();}catch{}};
      }
      frame=document.createElement("iframe");frame.title="Immersa "+gameName(state);frame.src=safari(state)?"/shared/safari/index.html?v=3":"/shared/rush/index.html?v=12-2";frame.allow="autoplay";frame.className="crowd-rush-frame";node.appendChild(frame);
      loadTimer=setTimeout(()=>{if(!provenReady&&state.id){showLoading("No se pudo cargar el juego.",true);socket.emit("crowd:screen-error",{id:state.id});}},safari(state)?60000:40000);
    }
    function receive(next){
      next=next||idle();const previous=state,change=next.id!==state.id;
      if(change)destroy();
      state=next;sound.receive(next,previous);
      if(!active(state)){destroy();return;}
      if(!frame)mount();
      if(state.status==="level_loading"){
        showLoading("Cargando nivel "+state.level+"…");
        // Let the loading screen paint before the iframe rebuilds the track.
        if(loaded&&previous.status!=="level_loading"){
          const currentFrame=frame;
          root.requestAnimationFrame(()=>root.requestAnimationFrame(()=>{if(currentFrame===frame&&state.status==="level_loading")sync();}));
          return;
        }
      }else if(state.status==="paused"&&state.notice&&(!provenReady||previous.status==="level_loading"))showLoading(state.notice,true);
      else if(provenReady)showLoading(null);
      sync();
    }
    root.addEventListener("message",e=>{
      if(e.origin!==origin||e.source!==frame?.contentWindow||!e.data)return;
      const m=e.data;
      if(m.rush==="loaded"){loaded=true;if(!provenReady&&state.status!=="level_loading")showLoading("Preparando escenario…");sync();}
      if(m.id!==state.id)return;
      if(m.rush==="ready"&&!provenReady&&!pendingReady){
        pendingReady=true;
        if(state.status!=="level_loading")showLoading("Preparando audio…");
        const id=state.id,readyFrame=frame;
        // Normally both tracks finish downloading during training; never hold gameplay indefinitely on network/audio failures.
        let timeout;
        Promise.race([sound.prepare(),new Promise(resolve=>{timeout=setTimeout(resolve,8000);})]).finally(()=>{
          clearTimeout(timeout);
          if(frame!==readyFrame||state.id!==id||provenReady||!active(state))return;
          clearTimeout(loadTimer);pendingReady=false;provenReady=true;
          if(state.status!=="level_loading"&&!safari(state))showLoading(null);
          socket.emit("crowd:ready",{id});
        });
      }
      if(m.rush==="level-ready"&&provenReady&&!safari(state))socket.emit("crowd:level-ready",{id:state.id,level:m.level});
      if(m.rush==="progress"&&provenReady&&!safari(state))socket.emit("crowd:progress",{id:state.id,level:m.level,hit:m.hit,miss:m.miss});
      if(m.rush==="error"){if(!provenReady||state.status==="level_loading")showLoading("No se pudo cargar el juego.",true);socket.emit("crowd:screen-error",{id:state.id});}
    });
    socket.on("crowd:config",next=>{config=next;sync();});
    socket.on("crowd:state",receive);
    socket.on("crowd:steer",s=>{if(s.id===state.id&&interactive(state)&&Number.isFinite(s.value))post("steer",{id:state.id,value:Math.max(-1,Math.min(1,s.value)),countdownMs:s.countdownMs,total:s.total});});
    socket.on("disconnect",()=>{config=null;receive(idle());});
  }
  root.ImmersaCrowdLab={presenter,audience,screen,createRushAudio};
})(window);
