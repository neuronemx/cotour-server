(function(root){
  "use strict";
  const embedded=root.parent!==root;
  let id=null,status=embedded?"loading":"running",value=0,last=-Infinity,configured=false,rendered=false,sent=false,failed=false,goUntil=0,vehicleAudio=false,cueAudio=!embedded,vehicleRequested=false;
  const origin=root.location.origin;
  const label=document.getElementById("safari-phase"),sound=document.getElementById("safari-audio"),load=document.getElementById("load");
  const now=()=>root.performance.now();
  const post=(rush,extra={})=>{if(embedded)root.parent.postMessage({rush,id,...extra},origin);};
  function ready(){if(configured&&rendered&&!sent&&!failed){sent=true;post("ready");}}
  function setLabel(text){label.textContent=text;label.hidden=!text;}
  function state(next){
    if(next?.id!==id)return;
    const previous=status;status=next.status;
    if(status!=="running"&&status!=="training"&&status!=="countdown"){value=0;last=-Infinity;}
    goUntil=0;
    if(status==="training")setLabel("");
    else if(status==="countdown")setLabel(String(Math.max(1,Math.ceil((next.countdownMs??3000)/1000))));
    else if(status==="paused")setLabel("PAUSA");
    else if(status==="running"&&previous==="countdown"){setLabel("GO!");goUntil=now()+900;}
    else setLabel("");
  }
  root.addEventListener("message",e=>{
    if(!embedded||e.source!==root.parent||e.origin!==origin||!e.data)return;
    const m=e.data;
    if(m.rush==="config"&&!configured&&typeof m.id==="string"){id=m.id;configured=true;if(failed)post("error");else ready();}
    else if(m.rush==="audio-status"&&m.id===id){cueAudio=Boolean(m.unlocked);startVehicleIfReady();updateAudioButton();}
    else if(m.rush==="state"&&configured)state(m.state);
    else if(m.rush==="steer"&&m.id===id&&["training","countdown","running"].includes(status)){
      value=Math.max(-1,Math.min(1,Number(m.value)||0));last=now();
      if(status==="countdown")setLabel(String(Math.max(1,Math.ceil((m.countdownMs??3000)/1000))));
    }
  });
  function error(){if(failed)return;failed=true;if(load){load.hidden=false;load.textContent="No se pudo cargar Safari. Revisa la aceleración gráfica.";}if(id)post("error");}
  root.addEventListener("error",error);
  function updateAudioButton(){sound.hidden=vehicleAudio&&cueAudio;}
  function startVehicleIfReady(){
    if(!embedded||!cueAudio||vehicleRequested||typeof root.SafariAudioUnlock!=="function")return;
    vehicleRequested=true;
    try{root.SafariAudioUnlock();}catch{vehicleRequested=false;}
  }
  sound.onclick=()=>{try{if(embedded)root.parent.ImmersaRushUnlockAudio?.(id);}catch{}try{root.SafariAudioUnlock?.();}catch{}};
  root.ImmersaSafari={
    embedded,
    driving:()=>status==="running",
    steer:()=>embedded?(now()-last<350?value:0):null,
    phase:()=>status,
    frame(){startVehicleIfReady();if(goUntil&&now()>=goUntil){goUntil=0;setLabel("");}if(!rendered){rendered=true;if(load)load.hidden=true;ready();}},
    sound(unlocked){vehicleAudio=Boolean(unlocked);updateAudioButton();},
    error
  };
  if(embedded)post("loaded");
})(window);
