"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
test("Screen loader covers initial and level rebuilds, then reveals the existing race iframe",async()=>{
  const listeners={},handlers={},emitted=[],frames=[],posted=[],timers=new Map();
  let nextTimer=0;
  const location={origin:"http://test"};
  const document={createElement:tag=>{
    const p={textContent:""};
    return {tag,children:[],dataset:{},hidden:false,setAttribute(){},querySelector:s=>s==="p"?p:null,
      appendChild(child){this.children.push(child);child.parent=this;},
      remove(){this.parent.children=this.parent.children.filter(x=>x!==this);},
      ...(tag==="iframe"?{contentWindow:{postMessage:m=>posted.push(m)}}:{})};
  }};
  const window={performance:{now:()=>0},addEventListener:(event,fn)=>listeners[event]=fn,requestAnimationFrame:fn=>frames.push(fn)};
  const socket={on:(event,fn)=>handlers[event]=fn,emit:(event,payload)=>emitted.push([event,payload])};
  const container=document.createElement("div");
  const setTimeout=(fn,delay)=>{timers.set(++nextTimer,{fn,delay});return nextTimer;};
  const clearTimeout=id=>timers.delete(id);
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../public/shared/crowd-lab-ui.js"),"utf8"),{window,location,document,console,setTimeout,clearTimeout});
  window.ImmersaCrowdLab.screen(socket,container);
  const state=(status,level=1,id="test",notice="")=>handlers["crowd:state"]({id,status,level,notice,countdownMs:3000});
  handlers["crowd:config"]({id:"test",sponsors:{}});
  state("training");
  const node=container.children[0],loader=node.children[0],frame=node.children[1];
  const message=(rush,extra={})=>listeners.message({origin:location.origin,source:frame.contentWindow,data:{rush,id:"test",...extra}});
  assert.equal(loader.hidden,false);
  assert.match(loader.querySelector("p").textContent,/Cargando juego/);
  assert.equal(emitted.length,0);
  message("loaded");
  assert.match(loader.querySelector("p").textContent,/Preparando escenario/);
  message("ready");
  assert.match(loader.querySelector("p").textContent,/Preparando audio/);
  await new Promise(r=>setImmediate(r));
  assert.equal(loader.hidden,true);assert.equal(emitted.at(-1)[0],"crowd:ready");
  state("countdown");state("running");state("level_complete");
  for(let level=2;level<=3;level++){
    const previous=posted.filter(m=>m.rush==="state").length;
    state("level_loading",level);
    assert.equal(loader.hidden,false);assert.match(loader.querySelector("p").textContent,new RegExp("nivel "+level));
    assert.equal(posted.filter(m=>m.rush==="state").length,previous,"show loader before dispatching rebuild");
    frames.shift()();frames.shift()();
    assert.equal(posted.filter(m=>m.rush==="state").at(-1).state.status,"level_loading");
    message("level-ready",{level});
    assert.equal(emitted.at(-1)[0],"crowd:level-ready");
    assert.equal(loader.hidden,false,"hold until countdown actually begins");
    state("countdown",level);assert.equal(loader.hidden,true);
    assert.equal(node.children[1],frame,"iframe is preserved");
    state("running",level);state("level_complete",level);
  }
  state("idle",1,null);assert.equal(node.hidden,true);assert.equal(loader.hidden,true);assert.equal(node.children.length,1);
  state("training",1,"new");
  assert.equal(loader.hidden,false);
  const newFrame=node.children[1];
  listeners.message({origin:location.origin,source:newFrame.contentWindow,data:{rush:"error",id:"new"}});
  assert.equal(loader.dataset.error,"true");assert.match(loader.querySelector("p").textContent,/No se pudo cargar/);
  assert.equal(emitted.at(-1)[0],"crowd:screen-error");
  state("idle",1,null);
  // Safari uses the same overlay but not RUSH music, progress or level changes.
  handlers["crowd:config"]({id:"safariround",game:"safari",sponsors:{}});
  handlers["crowd:state"]({id:"safariround",game:"safari",status:"training",level:1});
  const safariFrame=node.children[1];
  assert.match(safariFrame.src,/\/shared\/safari\/index.html/);
  const safariMessage=(rush,extra={})=>listeners.message({origin:location.origin,source:safariFrame.contentWindow,data:{rush,id:"safariround",...extra}});
  const start=posted.length;
  safariMessage("loaded");safariMessage("ready");
  await new Promise(r=>setImmediate(r));
  assert.equal(loader.hidden,false,"Safari stays covered until the automatic countdown");assert.equal(emitted.at(-1)[0],"crowd:ready");
  assert.equal(posted.slice(start).some(m=>m.rush==="audio-status"),true);
  handlers["crowd:state"]({id:"safariround",game:"safari",status:"countdown",level:1,countdownMs:3000});
  assert.equal(loader.hidden,true);
  handlers["crowd:steer"]({id:"safariround",value:-1,countdownMs:0,total:300});
  assert.equal(posted.at(-1).rush,"steer");assert.equal(posted.at(-1).value,-1);
  const count=emitted.length;safariMessage("progress",{level:1,hit:1,miss:0});assert.equal(emitted.length,count);
  state("idle",1,null);assert.equal(node.children.length,1);
  assert.equal(timers.size,0);
});
