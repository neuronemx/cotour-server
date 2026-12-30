(function(root){
  "use strict";
  const timeLabel=ms=>{const seconds=Math.floor(Math.max(0,Number(ms)||0)/1000);return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");};
  const idle=()=>({id:null,status:"idle"});
  const interactive=s=>["training","countdown","running"].includes(s?.status);
  const active=s=>Boolean(s?.id)&&["training","countdown","running","paused","level_complete","level_loading","finished"].includes(s.status);
  const reasons={active_interaction_exists:"Cierra la actividad actual antes de jugar.",screen_required:"Conecta Pantalla antes de iniciar o continuar.",screen_loading:"Espera a que Pantalla termine de cargar.",internal_error:"No se pudo iniciar. Intenta de nuevo."};
  function presenter(socket,onChange){
    let available=false,state=idle(),host=null,error="";
    function render(){
      if(!host)return;
      host.innerHTML='<h3>IMMERSA RUSH</h3><p data-crowd-message></p><div class="crowd-lab-actions"></div>';
      const msg=host.querySelector("[data-crowd-message]"),actions=host.querySelector(".crowd-lab-actions");
      const score=(state.hit||0)+" / 10 arcos";
      msg.textContent=error||state.notice||(state.status==="training"?(state.ready?"Entrenamiento activo. Público ya puede mover la nave.":"Cargando el juego en Pantalla…"):state.status==="countdown"?"¡Prepárense!":state.status==="running"?"Nivel "+state.level+" · "+score:state.status==="paused"?"Misión pausada.":state.status==="level_complete"?"¡Nivel "+state.level+" superado! · "+timeLabel(state.elapsedMs):state.status==="level_loading"?"Preparando Nivel "+state.level+"…":state.status==="finished"?"¡Misión completada! · "+timeLabel(state.elapsedMs):"Todo el público controla una sola nave.");
      const button=(label,action,disabled=false)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.disabled=disabled||!available||!socket.connected;b.onclick=()=>{error="";socket.emit("crowd:"+action);};actions.appendChild(b);};
      if(!active(state))button("Activar RUSH","start");
      else{
        if(state.status==="training")button("Iniciar misión","begin",!state.ready);
        if(state.status==="running"||state.status==="countdown")button("Pausar","pause");
        if(state.status==="paused")button("Continuar","resume",!state.ready);
        if(state.status==="finished")button("Volver a jugar","retry");
        button(state.status==="finished"?"Cerrar juego":"Terminar","close");
      }
    }
    function changed(){render();onChange?.();}
    socket.on("crowd:availability",s=>{available=s?.enabled===true;changed();});
    socket.on("crowd:state",s=>{state=s||idle();error="";changed();});
    socket.on("crowd:rejected",s=>{error=reasons[s?.reason]||"No se pudo completar la acción.";render();});
    socket.on("disconnect",()=>{available=false;state=idle();error="";changed();});
    return {available:()=>available,isActive:()=>active(state),mount(node){host=node;render();},render};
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
      node.innerHTML='<h2>IMMERSA RUSH</h2><p data-crowd-message>Mantén presionada la dirección</p><div class="crowd-lab-pads"><button type="button" class="crowd-lab-pad" data-dir="-1" aria-label="Izquierda" aria-pressed="false"><span>‹</span>IZQUIERDA</button><button type="button" class="crowd-lab-pad" data-dir="1" aria-label="Derecha" aria-pressed="false"><span>›</span>DERECHA</button></div>';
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
      const missed=sameLevel&&wasPlaying&&Number(next.miss)>Number(state.miss||0);
      const won=sameLevel&&wasPlaying&&["level_complete","finished"].includes(next.status);
      if(!sameLevel||!active(next))clearFeedback();
      // Release old input before switching rounds; old messages cannot act on a new round.
      if(!sameLevel||!interactive(next))clear();
      if(next?.id!==state.id)seq=0;
      state=next||idle();
      if(!active(state)){if(node)node.hidden=true;clearInterval(renewal);renewal=null;return;}
      ensure();node.hidden=false;
      node.querySelector("[data-crowd-message]").textContent=state.status==="training"?"Entrenamiento · Prueba los controles":state.status==="countdown"?"¡Prepárense!":state.status==="running"?"Nivel "+state.level+" · Mantén presionada la dirección":state.status==="paused"?"Misión pausada":state.status==="level_complete"?"¡Nivel "+state.level+" superado!":state.status==="level_loading"?"Preparando Nivel "+state.level+"…":"¡Misión completada! · "+timeLabel(state.elapsedMs);
      pads.forEach(b=>b.disabled=!interactive(state));
      if(won)feedback("win");else if(missed)feedback("miss");
      clearInterval(renewal);renewal=null;
      if(interactive(state))renewal=setInterval(()=>{if(current!==0)send(current,true);},750);
    }
    socket.on("crowd:state",receive);
    socket.on("disconnect",()=>receive(idle()));
  }

  function screen(socket,container){
    let node=null,frame=null,state=idle(),config=null,loaded=false,provenReady=false,loadTimer=null;
    const origin=location.origin;
    function post(type,payload){if(frame?.contentWindow&&loaded)frame.contentWindow.postMessage({rush:type,...payload},origin);}
    function sync(){if(!loaded||!frame||!state.id||config?.id!==state.id)return;post("config",{id:state.id,sponsors:config.sponsors||{}});post("state",{state});}
    function destroy(){clearTimeout(loadTimer);loaded=false;provenReady=false;if(frame){frame.remove();frame=null;}if(node)node.hidden=true;}
    function mount(){
      if(!node){node=document.createElement("section");node.className="crowd-lab-screen";node.hidden=true;container.appendChild(node);}
      node.hidden=false;frame=document.createElement("iframe");frame.title="Immersa RUSH";frame.src="/shared/rush/index.html?v=09-1";frame.allow="autoplay";frame.className="crowd-rush-frame";node.appendChild(frame);
      loadTimer=setTimeout(()=>{if(!provenReady&&state.id)socket.emit("crowd:screen-error",{id:state.id});},40000);
    }
    function receive(next){
      next=next||idle();const change=next.id!==state.id;
      if(change)destroy();
      state=next;
      if(!active(state)){destroy();return;}
      if(!frame)mount();
      sync();
    }
    root.addEventListener("message",e=>{
      if(e.origin!==origin||e.source!==frame?.contentWindow||!e.data)return;
      const m=e.data;
      if(m.rush==="loaded"){loaded=true;sync();}
      if(m.id!==state.id)return;
      if(m.rush==="ready"&&!provenReady){clearTimeout(loadTimer);provenReady=true;socket.emit("crowd:ready",{id:state.id});}
      if(m.rush==="level-ready"&&provenReady)socket.emit("crowd:level-ready",{id:state.id,level:m.level});
      if(m.rush==="progress"&&provenReady)socket.emit("crowd:progress",{id:state.id,level:m.level,hit:m.hit,miss:m.miss});
      if(m.rush==="error")socket.emit("crowd:screen-error",{id:state.id});
    });
    socket.on("crowd:config",next=>{config=next;sync();});
    socket.on("crowd:state",receive);
    socket.on("crowd:steer",s=>{if(s.id===state.id&&interactive(state)&&Number.isFinite(s.value))post("steer",{id:state.id,value:Math.max(-1,Math.min(1,s.value)),countdownMs:s.countdownMs,total:s.total});});
    socket.on("disconnect",()=>{config=null;receive(idle());});
  }
  root.ImmersaCrowdLab={presenter,audience,screen};
})(window);
