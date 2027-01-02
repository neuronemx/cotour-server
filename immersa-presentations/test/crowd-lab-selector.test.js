"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
test("Speaker uses exactly two image cards; Safari skips the manual training button",()=>{
  const handlers={},emitted=[];
  function element(tag){
    return {tag,children:[],attrs:{},hidden:false,classList:{values:[],add(c){this.values.push(c);}},setAttribute(k,v){this.attrs[k]=v;},appendChild(n){this.children.push(n);n.parentElement=this;}};
  }
  const parent=element("div"),host=element("div");parent.appendChild(host);
  let actions,msg;
  Object.defineProperty(host,"innerHTML",{set(){actions=element("div");msg=element("p");}});
  host.querySelector=s=>s==="[data-crowd-message]"?msg:actions;
  const socket={connected:true,on:(e,f)=>handlers[e]=f,emit:(e,p)=>emitted.push({e,p})};
  const window={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../public/shared/crowd-lab-ui.js"),"utf8"),{window,document:{createElement:element}});
  const ui=window.ImmersaCrowdLab.presenter(socket,()=>{});ui.mount(host);handlers["crowd:availability"]({enabled:true});
  assert.ok(parent.classList.values.includes("crowd-modern-games"));
  assert.equal(actions.children.length,2);
  for(const [i,game] of ["rush","safari"].entries()){
    const button=actions.children[i];
    assert.equal(button.className,"crowd-game-card");assert.equal(button.disabled,false);
    const img=button.children[0];
    assert.equal(img.src,"/shared/games/"+game+".webp?v=1");
    assert.equal(img.alt,game.toUpperCase());
    const bytes=fs.readFileSync(path.join(__dirname,"../public/shared/games",game+".webp"));assert.equal(bytes.toString("ascii",8,12),"WEBP");
    button.onclick();assert.equal(emitted.at(-1).e,"crowd:start");assert.equal(emitted.at(-1).p.game,game);
  }
  handlers["crowd:state"]({id:"s",game:"safari",status:"training",ready:false});
  assert.equal(actions.children.length,1);assert.equal(actions.children[0].textContent,"Terminar");assert.match(msg.textContent,/Cargando/);
  handlers["crowd:state"]({id:"r",game:"rush",status:"training",ready:true});
  assert.equal(actions.children[0].textContent,"Iniciar misión");
  const css=fs.readFileSync(path.join(__dirname,"../public/shared/crowd-lab.css"),"utf8");
  assert.match(css,/\.crowd-modern-games > \.interaction-games-queue-renderer,\s*\.crowd-modern-games > \.interaction-breakout-renderer,\s*\.crowd-modern-games > \.interaction-pong-renderer\{display:none!important\}/);
});
