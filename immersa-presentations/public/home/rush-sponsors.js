(function(){
  const tab=document.getElementById("deckTabRush"),panel=document.getElementById("deckPanelRush");
  if(!tab||!panel)return;
  const board=panel.querySelector("[data-rush-board]"),status=panel.querySelector("[data-rush-status]");
  const names={start:"Arranque",course:"Recorrido",finish:"Meta"};
  let deckId=null,epoch=0,data={},busy=false;
  const base=id=>"/api/decks/"+encodeURIComponent(id)+"/rush-sponsors";
  function setStatus(message){status.textContent=message||"";}
  function render(){
    board.replaceChildren();
    for(const [key,label] of Object.entries(names)){
      const row=document.createElement("section");row.className="rush-sponsor-row";
      const header=document.createElement("h4");header.textContent=label;row.append(header);
      const files=data[key]||[];
      const previews=document.createElement("div");previews.className="rush-sponsor-previews";
      if(!files.length){const empty=document.createElement("span");empty.textContent="Sin marca asignada";previews.append(empty);}
      for(const media of files){
        const item=document.createElement("div");item.className="rush-sponsor-preview";
        if(media.type==="video/mp4"){const v=document.createElement("video");v.src=media.url;v.preload="metadata";v.muted=true;v.playsInline=true;item.append(v);}
        else{const img=document.createElement("img");img.src=media.url;img.alt=media.name||label;img.loading="lazy";item.append(img);}
        const name=document.createElement("span");name.textContent=media.name;name.title=media.name;item.append(name);previews.append(item);
      }
      row.append(previews);
      const actions=document.createElement("div");actions.className="rush-sponsor-actions";
      const pick=document.createElement("label");pick.className="rush-sponsor-pick";pick.textContent=files.length?"Reemplazar":"Cargar archivos";
      const input=document.createElement("input");input.type="file";input.multiple=true;input.accept="image/jpeg,image/png,image/webp,video/mp4";input.disabled=busy;pick.append(input);
      input.onchange=async()=>{const selected=[...input.files];input.value="";if(!selected.length||busy)return;
        if(selected.length>6||selected.some(f=>f.type==="video/mp4")&&selected.length!==1){setStatus("Elige hasta 6 fotos o un solo video MP4.");return;}
        const form=new FormData();for(const f of selected)form.append("media",f);await change(key,"PUT",form);
      };
      actions.append(pick);
      if(files.length){const remove=document.createElement("button");remove.type="button";remove.textContent="Quitar";remove.disabled=busy;remove.onclick=()=>change(key,"DELETE");actions.append(remove);}
      row.append(actions);board.append(row);
    }
  }
  async function change(slot,method,body){
    if(!deckId||busy)return;const id=deckId,req=epoch;busy=true;render();setStatus(method==="PUT"?"Subiendo archivos…":"Quitando archivos…");
    try{const response=await fetch(base(id)+"/"+slot,{method,body});const result=await response.json();if(req!==epoch)return;if(!response.ok)throw Error(result.error||"No se pudo guardar.");data=result;setStatus("Guardado. Se aplicará al activar RUSH.");}
    catch(error){if(req===epoch)setStatus(error.message||"No se pudo guardar.");}
    finally{if(req===epoch){busy=false;render();}}
  }
  document.addEventListener("immersa:deck-detail-open",async e=>{
    const id=e.detail?.deck?.deckId;const req=++epoch;deckId=id||null;busy=false;data={};tab.hidden=true;tab.disabled=true;setStatus("");board.replaceChildren();
    if(!id)return;
    try{const res=await fetch(base(id),{cache:"no-store"});if(!res.ok||req!==epoch)return;const next=await res.json();if(req!==epoch)return;data=next;tab.hidden=false;tab.disabled=false;tab.setAttribute("aria-disabled","false");render();}catch{}
  });
  document.addEventListener("immersa:deck-detail-close",()=>{epoch++;deckId=null;tab.hidden=true;tab.disabled=true;board.replaceChildren();});
})();
