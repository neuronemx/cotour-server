"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
test("Público switches artwork and theme without remounting direction controls or adding traffic",()=>{
  const handlers={},emitted=[],timers=new Map(),rootListeners={},documentListeners={};
  const title={textContent:""},message={textContent:""};
  const pad=dir=>({dataset:{dir:String(dir)},events:{},attrs:{},setAttribute(k,v){this.attrs[k]=v},addEventListener(e,fn){this.events[e]=fn},setPointerCapture(){}});
  const pads=[pad(-1),pad(1)];
  const node={dataset:{},hidden:true,querySelectorAll:()=>pads,querySelector:s=>s==="[data-crowd-title]"?title:message};
  let mounts=0,id=0;
  const doc={hidden:false,body:{appendChild(){mounts++}},createElement:()=>node,addEventListener:(e,fn)=>documentListeners[e]=fn};
  const window={addEventListener:(e,fn)=>rootListeners[e]=fn,navigator:{}};
  const socket={connected:true,on:(e,fn)=>handlers[e]=fn,emit:(e,p)=>emitted.push({e,p}),volatile:{emit:(e,p)=>emitted.push({e,p,volatile:true})}};
  const interval=fn=>{timers.set(++id,fn);return id};
  const clear=i=>timers.delete(i);
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../public/shared/crowd-lab-ui.js"),"utf8"),{window,document:doc,setInterval:interval,clearInterval:clear,setTimeout:interval,clearTimeout:clear});
  window.ImmersaCrowdLab.audience(socket);
  const state=(game,status="running",round=game)=>handlers["crowd:state"]({id:round,level:1,game,status,hit:0,miss:0});
  state("rush","training");
  assert.equal(mounts,1);assert.equal(title.textContent,"RUSH");assert.equal(node.dataset.game,"rush");assert.equal(node.hidden,false);
  assert.match(node.innerHTML,/crowd-game-hero/);assert.match(node.innerHTML,/aria-label="Izquierda"/);
  const press=(b,pointerId)=>b.events.pointerdown({pointerId,preventDefault(){}});
  press(pads[0],1);assert.equal(emitted.at(-1).p.value,-1);assert.equal(pads[0].attrs["aria-pressed"],"true");
  assert.equal(emitted.length,1);
  state("rush","countdown");state("rush","running");
  assert.equal(emitted.length,1,"changing phase must not resend a held direction");
  pads[0].events.pointerup({pointerId:1});assert.equal(emitted.at(-1).p.value,0);
  state("safari","training");assert.equal(node.dataset.game,"safari");assert.equal(title.textContent,"SAFARI");assert.equal(mounts,1);
  press(pads[1],2);assert.equal(emitted.at(-1).p.id,"safari");assert.equal(emitted.at(-1).p.value,1);
  pads[1].events.pointercancel({pointerId:2});assert.equal(emitted.at(-1).p.value,0);
  state("safari","paused");assert.ok(pads.every(p=>p.disabled));
  handlers["crowd:state"]({id:null,status:"idle"});assert.equal(node.hidden,true);
  const css=fs.readFileSync(path.join(__dirname,"../public/shared/crowd-lab.css"),"utf8");
  for(const game of ["rush","safari"]){
    assert.ok(css.includes("/shared/games/"+game+"-banner.webp?v=1"));
    const file=fs.readFileSync(path.join(__dirname,"../public/shared/games",game+"-banner.webp"));
    assert.equal(file.toString("ascii",8,12),"WEBP");assert.ok(file.length<120000,"small enough for an audience of hundreds");
  }
});
