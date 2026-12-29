(function(root){
  "use strict";
  const idle=()=>({id:null,status:"idle",remainingMs:60000});
  const active=s=>Boolean(s?.id)&&["running","paused","finished"].includes(s.status);
  const reasons={active_interaction_exists:"Cierra la actividad actual antes de jugar.",screen_required:"Conecta Pantalla antes de iniciar o continuar.",internal_error:"No se pudo iniciar. Intenta de nuevo."};
  function presenter(socket,onChange){
    let available=false,state=idle(),host=null,error="";
    function render(){
      if(!host)return;
      host.innerHTML='<h3>Circuito colectivo</h3><p data-crowd-message></p><div class="crowd-lab-actions"></div>';
      const msg=host.querySelector("[data-crowd-message]"),actions=host.querySelector(".crowd-lab-actions");
      msg.textContent=error||(state.status==="running"?"Público controla la nave en Pantalla.":state.status==="paused"?"Carrera pausada.":state.status==="finished"?"Carrera finalizada.":"60 segundos. Todo el público controla una sola nave.");
      const button=(label,action)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.disabled=!available||!socket.connected;b.onclick=()=>{error="";socket.emit("crowd:"+action);};actions.appendChild(b);};
      if(!active(state))button("Iniciar carrera","start");
      else{
        if(state.status==="running")button("Pausar","pause");
        if(state.status==="paused")button("Continuar","resume");
        button("Terminar","close");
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
    let state=idle(),node=null,pads=[],held=new Map(),current=0,seq=0,renewal=null;
    function send(value,renew=false){
      if(!socket.connected||state.status!=="running")return;
      const msg={id:state.id,value,seq:++seq};
      if(renew)socket.volatile.emit("crowd:dir",msg);else socket.emit("crowd:dir",msg);
    }
    function set(value){for(const b of pads)b.setAttribute("aria-pressed",String(Number(b.dataset.dir)===value));if(value!==current){current=value;send(value);}}
    function update(){set([...held.values()].at(-1)||0);}
    function clear(){held.clear();set(0);}
    function ensure(){
      if(node)return;
      node=document.createElement("section");node.className="crowd-lab-audience";node.hidden=true;
      node.innerHTML='<h2>Circuito colectivo</h2><p data-crowd-message>Mantén presionada la dirección</p><div class="crowd-lab-pads"><button type="button" class="crowd-lab-pad" data-dir="-1" aria-label="Izquierda" aria-pressed="false"><span>‹</span>IZQUIERDA</button><button type="button" class="crowd-lab-pad" data-dir="1" aria-label="Derecha" aria-pressed="false"><span>›</span>DERECHA</button></div>';
      document.body.appendChild(node);pads=[...node.querySelectorAll("[data-dir]")];
      for(const b of pads){
        b.addEventListener("pointerdown",event=>{if(state.status!=="running"||!socket.connected)return;event.preventDefault();b.setPointerCapture?.(event.pointerId);held.set(event.pointerId,Number(b.dataset.dir));update();});
        for(const name of ["pointerup","pointercancel","lostpointercapture"])b.addEventListener(name,event=>{held.delete(event.pointerId);update();});
        b.addEventListener("contextmenu",e=>e.preventDefault());
      }
      root.addEventListener("blur",clear);root.addEventListener("pagehide",clear);
      document.addEventListener("visibilitychange",()=>{if(document.hidden)clear();});
    }
    function receive(next){
      // Release old input before switching rounds; old messages cannot act on a new round.
      clear();
      if(next?.id!==state.id)seq=0;
      state=next||idle();
      if(!active(state)){if(node)node.hidden=true;clearInterval(renewal);renewal=null;return;}
      ensure();node.hidden=false;
      node.querySelector("[data-crowd-message]").textContent=state.status==="running"?"Mantén presionada la dirección":state.status==="paused"?"Carrera pausada":"¡Carrera finalizada!";
      pads.forEach(b=>b.disabled=state.status!=="running");
      clearInterval(renewal);renewal=null;
      if(state.status==="running")renewal=setInterval(()=>{if(current!==0)send(current,true);},750);
    }
    socket.on("crowd:state",receive);
    socket.on("disconnect",()=>receive(idle()));
  }

  function screen(socket,container){
    let node,canvas,ctx,w=0,h=0,dpr=1,raf=0,resize=null;
    let state=idle(),target=0,steer=0,lastPacket=-Infinity,lastFrame=0,x=0,score=0,distance=0,gate=0,remaining=60000;
    const centers=[0,.42,-.43,.18,-.6,.48,-.15,.57,-.5,0], center=i=>centers[i%centers.length];
    const find=selector=>node.querySelector(selector);
    function ensure(){
      if(node)return;
      node=document.createElement("section");node.className="crowd-lab-screen";node.hidden=true;
      node.innerHTML='<canvas aria-label="Circuito colectivo"></canvas><div class="crowd-lab-screen-hud"><div><small>Arcos</small><strong data-score>0</strong></div><div><small>Tiempo</small><strong data-time>60 s</strong></div></div><div class="crowd-lab-message" hidden></div><div class="crowd-lab-screen-footer"><div class="crowd-lab-meter"><i></i></div><div class="crowd-lab-counts"><span data-left>← 0</span><span data-total>0 participantes</span><span data-right>0 →</span></div></div>';
      container.appendChild(node);canvas=find("canvas");ctx=canvas.getContext("2d");
      resize=new ResizeObserver(sizing);resize.observe(node);
    }
    function sizing(){const r=node.getBoundingClientRect();if(!r.width||!r.height)return;w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
    function pos(xx,z){const scale=.26+.74*z;return [w/2+xx*w*.38*scale,h*.12+z*h*.73,scale];}
    function line(points,color,width=1){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();}
    function draw(){
      if(!w||!h||!ctx)return;
      const gradient=ctx.createLinearGradient(0,0,0,h);gradient.addColorStop(0,"#091024");gradient.addColorStop(1,"#15142a");ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
      const a=pos(-1,0),b=pos(1,0),c=pos(1,1),d=pos(-1,1);
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();ctx.fillStyle="#1b2241";ctx.fill();
      line([a,d],"#b13bf1",3);line([b,c],"#4be5ff",3);
      for(const lane of [-.5,0,.5])line([pos(lane,0),pos(lane,1)],"#6973a62b");
      for(let i=0;i<19;i++){const z=(i/19+distance*.46)%1;line([pos(-1,z),pos(1,z)],"rgba(113,130,205,"+(.12+.25*z)+")");}
      for(let i=3;i>=0;i--){const z=.88-(i+1-distance%1)*.3;if(z<0||z>1)continue;
        const mid=center(gate+i),[p1,p2,s]=pos(mid-.30,z),[p3]=pos(mid+.30,z),height=50*s;
        ctx.strokeStyle="#51f5dc";ctx.shadowColor="#51f5dc";ctx.shadowBlur=10*s;ctx.lineWidth=4*s;
        ctx.beginPath();ctx.moveTo(p1,p2);ctx.lineTo(p1,p2-height);ctx.lineTo(p3,p2-height);ctx.lineTo(p3,p2);ctx.stroke();ctx.shadowBlur=0;}
      const [px,py]=pos(x,.88),size=Math.min(w*.06,64);ctx.save();ctx.translate(px,py);ctx.rotate(steer*.14);
      ctx.shadowColor="#ed58ff";ctx.shadowBlur=24;ctx.fillStyle="#ecbeff";ctx.beginPath();ctx.moveTo(0,-size*.75);ctx.lineTo(size*.47,size*.5);ctx.lineTo(0,size*.26);ctx.lineTo(-size*.47,size*.5);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.fillStyle="#7522c7";ctx.fillRect(-size*.12,-size*.20,size*.24,size*.5);ctx.restore();
    }
    function loop(at){
      raf=0;if(!active(state)||node.hidden)return;
      const dt=Math.min(.05,Math.max(0,(at-lastFrame)/1000));lastFrame=at;
      const fresh=at-lastPacket<300, running=state.status==="running"&&fresh;
      steer+=((running?target:0)-steer)*(1-Math.exp(-dt/.065));
      if(running){x=Math.max(-.84,Math.min(.84,x+steer*dt*1.35));const before=Math.floor(distance);distance+=dt*.46;
        if(Math.floor(distance)>before){if(Math.abs(x-center(gate))<=.30)score++;gate++;}}
      find("[data-score]").textContent=String(score);find("[data-time]").textContent=Math.ceil(remaining/1000)+" s";
      const message=find(".crowd-lab-message");message.hidden=running;message.textContent=state.status==="finished"?"¡"+score+" arcos!":state.status==="paused"?"Carrera pausada":"Conectando controles…";
      const needle=find(".crowd-lab-meter i");needle.style.left=(50+Math.min(0,steer)*50)+"%";needle.style.width=Math.abs(steer)*50+"%";
      draw();raf=requestAnimationFrame(loop);
    }
    function receive(next){
      if(next?.id!==state.id){target=steer=x=score=distance=gate=0;lastPacket=-Infinity;}
      if(next?.status!=="running")target=0;
      state=next||idle();remaining=state.remainingMs;
      if(!active(state)){if(node)node.hidden=true;if(raf)cancelAnimationFrame(raf);raf=0;return;}
      ensure();node.hidden=false;sizing();if(!raf){lastFrame=performance.now();raf=requestAnimationFrame(loop);}
    }
    socket.on("crowd:state",receive);
    socket.on("crowd:steer",s=>{
      if(!node||s.id!==state.id||state.status!=="running"||!Number.isFinite(s.value))return;
      target=Math.max(-1,Math.min(1,s.value));lastPacket=performance.now();remaining=s.remainingMs;
      find("[data-left]").textContent="← "+s.izq;find("[data-right]").textContent=s.der+" →";find("[data-total]").textContent=s.total+(s.total===1?" participante":" participantes");
    });
    socket.on("disconnect",()=>receive(idle()));
  }
  root.ImmersaCrowdLab={presenter,audience,screen};
})(window);
