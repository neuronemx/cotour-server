"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const load=p=>fs.readFileSync(path.join(__dirname,"../public",p),"utf8");
test("one Screen media gesture unlocks both tracks and iframe effects, with isolated disposal",async()=>{
  let gesture=false,contexts=0,requests=0,stopped=0,disconnected=0;
  const listeners={},handlers={},frameWindows=[],posted=[];
  class Context{
    constructor(){contexts++;this.state="suspended";this.destination={};this.events=new Set();}
    addEventListener(name,fn){if(name==="statechange")this.events.add(fn);}
    removeEventListener(name,fn){this.events.delete(fn);}
    async resume(){if(gesture&&this.state!=="running"){this.state="running";this.onstatechange?.();for(const fn of this.events)fn({type:"statechange"});}}
    createGain(){return {gain:{value:0,cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){},disconnect(){disconnected++;}};}
    createBufferSource(){return {start(){},stop(){stopped++;},connect(){},disconnect(){},addEventListener(){}};}
    createOscillator(){return this.createBufferSource();}
    async decodeAudioData(){return {duration:4};}
  }
  const window={AudioContext:Context,performance:{now:()=>0},fetch:async()=>{requests++;return {ok:true,arrayBuffer:async()=>new ArrayBuffer(0)};},addEventListener(){},requestAnimationFrame:fn=>fn(),setTimeout,clearTimeout};
  const document={addEventListener:(name,fn)=>listeners[name]=fn,createElement:tag=>{
    const p={textContent:""};return {children:[],hidden:false,dataset:{},querySelector:s=>s==="p"?p:null,setAttribute(){},appendChild(n){this.children.push(n);n.parent=this;},remove(){this.parent.children=this.parent.children.filter(x=>x!==this);},...(tag==="iframe"?{contentWindow:(()=>{const f={postMessage:m=>posted.push(m)};frameWindows.push(f);return f;})()}:{})};
  }};
  const location={origin:"http://test"},socket={on:(e,f)=>handlers[e]=f,emit(){}};
  vm.runInNewContext(load("shared/crowd-lab-ui.js"),{window,document,location,console,setTimeout,clearTimeout});
  window.ImmersaCrowdLab.screen(socket,document.createElement("main"));
  assert.equal(contexts,0);
  gesture=true;listeners["immersa:media-unlocked"]();gesture=false;
  assert.equal(contexts,1);assert.equal(requests,0,"do not download before game selected");
  const state=(game,id,status)=>handlers["crowd:state"]({game,id,status,level:1,countdownMs:3000});
  state("safari","s","training");const f=frameWindows[0];
  assert.equal(window.ImmersaGameAudioContext({}),null,"only current frame can access game audio");
  let nativeFrameContexts=0;
  f.parent=window;f.AudioContext=function(){nativeFrameContexts++;};
  vm.runInNewContext(load("shared/game-audio-context.js"),{window:f,console});
  const safariCtx=new f.AudioContext();
  assert.equal(safariCtx.state,"running");assert.equal(nativeFrameContexts,0);assert.equal(contexts,1);
  safariCtx.createBufferSource().start();safariCtx.createOscillator().start();
  state("safari","s","countdown");
  state("safari",null,"idle");assert.ok(stopped>=2);assert.ok(disconnected>0);
  state("rush","r","training");const r=frameWindows[1];r.parent=window;r.AudioContext=Context;
  vm.runInNewContext(load("shared/game-audio-context.js"),{window:r,console});
  const rushCtx=new r.AudioContext();assert.equal(rushCtx.state,"running");assert.notEqual(rushCtx.destination,safariCtx.destination);assert.equal(contexts,1);
  state("rush","r","countdown");state("rush",null,"idle");
  await new Promise(r=>setImmediate(r));assert.equal(contexts,1);
});
