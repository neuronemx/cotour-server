"use strict";
// Geometry, physics and state machine test. Real Three scene classes are used;
// only the renderer and browser DOM/audio/image APIs are mocked. No GPU claims.
const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
for(const fallback of [false,true])test("RUSH three levels, camera, clocks and "+(fallback?"visual asset fallback":"v13 shared CL505 hull"),async()=>{
  const handlers={},msgs=[],frames=[],loads=[],elements=new Map();let now=0;
  const noop=()=>{},gradient={addColorStop:noop};
  function el(tag="div"){
    const classes=new Set();
    return {tagName:tag.toUpperCase(),style:{},classList:{add:(...a)=>a.forEach(x=>classes.add(x)),remove:(...a)=>a.forEach(x=>classes.delete(x)),toggle:(x,on)=>on?classes.add(x):classes.delete(x),contains:x=>classes.has(x)},children:[],textContent:"",width:512,height:512,
      append(...a){this.children.push(...a)},appendChild(a){this.children.push(a)},addEventListener:noop,setAttribute:noop,blur:noop,getContext(){return new Proxy({createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:()=>({width:10})},{get(t,k){return t[k]??noop;}})}};
  }
  const document={createElement:el,createElementNS:(ns,t)=>el(t),getElementById:id=>{if(!elements.has(id))elements.set(id,el());return elements.get(id)},addEventListener:noop,body:el(),activeElement:el()};
  class MockRenderer{constructor(){this.domElement=el("canvas");this.capabilities={getMaxAnisotropy:()=>4};this.info={render:{calls:1,triangles:1}}}setSize(){}setPixelRatio(n){this.pr=n}getPixelRatio(){return this.pr}setRenderTarget(){}render(){}}
  const parent={postMessage:m=>msgs.push(m)},location={origin:"http://test",search:"?fx=0&musica=0"},window={addEventListener:(event,fn)=>{(handlers[event]??=[]).push(fn)}};
  const meshFile=fs.readFileSync(path.join(__dirname,"../public/shared/rush/assets/cl505.mesh"));
  const ctx={console,document,window,parent,location,URLSearchParams,MockRenderer,loads,fallback,
    fetch:async()=>({ok:!fallback,status:fallback?404:200,arrayBuffer:async()=>meshFile.buffer.slice(meshFile.byteOffset,meshFile.byteOffset+meshFile.byteLength)}),clearTimeout:noop,performance:{now:()=>now},requestAnimationFrame:fn=>frames.push(fn),setInterval:noop,setTimeout:noop,innerWidth:1920,innerHeight:1080,devicePixelRatio:1};
  let src=fs.readFileSync(path.join(__dirname,"../rush-source/engine.js"),"utf8").replace("new Go({ antialias:", "new MockRenderer({ antialias:").replace("Td = new ar()", 'Td = {load(path,cb,progress,fail){const t=new li(document.createElement("canvas"));loads.push(()=>fallback&&path.includes("canyon-normal")?fail():cb(t));return t;}}').replace("window.__rushPreview = {",`window.debug={
    params:()=>[currentLevel,hn.speed,hn.gateWidth,ice.value,clouds.value],
    pos:()=>At.position.toArray(),chunks:()=>Dr.size,
    hull:()=>At.children.find(x=>x.name==="CL505"),
    levelMaterials:()=>{let result={road:0,rock:0,oldRoad:0};for(const chunk of Dr.values())chunk.traverse(x=>{if(x.material===roadV13)result.road++;if(x.material===rockV13)result.rock++;if(x.material===F_)result.oldRoad++;});return result;},
    cameraDistance:()=>At.position.distanceTo(yn.position),
    cameraBehind:()=>At.position.clone().sub(yn.position).dot(ei(qe.distance).f),
    gate:(i,d)=>gateOffset(br(i),d),
    collision(i,lateral){let g=br(i),state={...Mc(),index:i,distance:g.distance-.01,lateral};return fd(state,0,.015)[0].good;},
    hitLast(){qe.hit=9;qe.attempts=9;qe.index=9;const g=br(9);qe.distance=g.distance-.005;qe.lateral=gateOffset(g,g.distance);qe.steer=0;},
    gold(){qe.hit=8;qe.index=8;qe.distance=br(8).distance-50;Jc();positionMovingGates();return xi.get(8).glow.color.getHex();},
    mesh(i){const g=br(i);return xi.get(i).group.position.clone().sub(ei(g.distance).p).dot(ei(g.distance).r);},
    prepare(i){qe.index=i;qe.distance=br(i).distance-50;Jc();positionMovingGates();return qe.distance;},
    shader(){const t={uniforms:{},vertexShader:"#include <common>\\n#include <begin_vertex>",fragmentShader:"#include <common>\\n#include <map_fragment>\\n#include <emissivemap_fragment>"};F_.onBeforeCompile(t);return [t.uniforms.clouds.value,t.fragmentShader.includes("uniform float clouds"),Fr.material.fragmentShader.includes("float fb(")];}
  };window.__rushPreview = {`);
  vm.runInNewContext(src,ctx,{filename:"engine.js"});
  const debug=window.debug,preview=window.__rushPreview;
  const state=(status,level,elapsedMs=0,hit=0)=>message({rush:"state",state:{id:"race",status,level,elapsedMs,hit,miss:0,countdownMs:3000}});
  function message(data){for(const f of handlers.message)f({source:parent,origin:location.origin,data})}
  function frame(ms=16){now+=ms;frames.shift()(now)}
  for(const f of loads)f();message({rush:"config",id:"race",sponsors:{}});state("training",1);await new Promise(r=>setImmediate(r));frame();
  assert.ok(msgs.some(m=>m.rush==="ready"));
  assert.equal(preview.assetsReady(),true);
  assert.equal(preview.getVisualInfo().ship,fallback?"original":"cl505");
  const hull=debug.hull();
  if(!fallback){
    assert.equal(hull.geometry.index.count,33438);
    assert.equal(hull.geometry.attributes.position.count,11812);
    assert.equal(hull.material.map.flipY,false);
    assert.ok(debug.levelMaterials().road>0&&debug.levelMaterials().rock>0);
    assert.equal(debug.levelMaterials().oldRoad,0);
  }else{
    assert.equal(hull,undefined);
    assert.ok(debug.levelMaterials().oldRoad>0);
  }
  message({rush:"steer",id:"race",value:1});for(let i=0;i<10;i++)frame();
  assert.equal(preview.getState().distance,0);assert.ok(preview.getState().lateral>0);
  const elapsed=[32000,59000,86000];
  for(let level=1;level<=3;level++){
    if(level>1){state("level_loading",level,elapsed[level-2]);frame();assert.ok(msgs.some(m=>m.rush==="level-ready"&&m.level===level));assert.equal(debug.chunks(),5);}
    assert.equal(debug.hull(),hull,"same hull across levels");
    assert.equal(preview.getVisualInfo().canyon,!fallback&&level===1);
    if(level>1)assert.equal(debug.levelMaterials().road,0);
    assert.deepEqual(Array.from(debug.params()),level===1?[1,29,7.4,0,0]:level===2?[2,35,6.2,1,0]:[3,35,6.2,0,1]);
    assert.equal(preview.getSponsor().placements.includes("finish"),false);
    assert.deepEqual(Array.from(preview.getSponsor().visible),["start","course"]);
    state("countdown",level,elapsed[level-2]||0);
    assert.equal(elements.get("rush-phase").textContent,"3");
    if(level>1){assert.equal(elements.get("rush-level-intro").hidden,false);assert.equal(elements.get("rush-level-intro").textContent,"NIVEL "+level);}
    // Start at cruise framing even while stationary; keep lateral training controls.
    message({rush:"steer",id:"race",value:0});
    for(let i=0;i<45;i++)frame();
    const before=debug.cameraDistance(),behind=debug.cameraBehind(),lateral=preview.getState().lateral;
    assert.ok(behind>10,"ship already at its race distance before GO");
    state("running",level,elapsed[level-2]||0);
    assert.equal(preview.getState().lateral,lateral,"GO preserves training position");
    assert.equal(elements.get("rush-phase").textContent,"GO!");assert.equal(elements.get("rush-level-intro").hidden,true);
    frame();
    assert.ok(Math.abs(debug.cameraDistance()-before)<0.15,"no jump on first racing frame");
    for(let i=0;i<32;i++){frame();assert.ok(Math.abs(debug.cameraDistance()-before)<0.65,"no pull-away during first half-second");}
    frame(1100);assert.equal(elements.get("rush-phase").hidden,true);
    if(level===3){
      for(let i=0;i<3;i++)assert.equal(debug.gate(i,0),debug.gate(i,10));
      for(let i=3;i<10;i++){assert.notEqual(debug.gate(i,0),debug.gate(i,17));}
      const gate=3,distance=65+gate*90;
      const crossing=debug.gate(gate,distance);assert.equal(debug.collision(gate,crossing),true);assert.equal(debug.collision(gate,crossing+1.6),false);
      const d=debug.prepare(gate);assert.ok(Math.abs(debug.mesh(gate)-debug.gate(gate,d))<1e-6);
      assert.deepEqual(Array.from(debug.shader()),[1,true,true]);
      assert.equal(debug.gold(),16761370);
    }
    debug.hitLast();frame();assert.ok(msgs.some(m=>m.rush==="progress"&&m.level===level&&m.hit===10));
    state(level===3?"finished":"level_complete",level,elapsed[level-1],10);assert.equal(preview.getPhase(),"complete");
    const p=Array.from(debug.pos());frame(800);assert.notDeepEqual(p,Array.from(debug.pos()));
    assert.equal(preview.getSponsor().placements.includes("finish"),level===3);
    assert.equal(elements.get("race-time").textContent,["00:32","00:59","01:26"][level-1]);
  }
  assert.equal(elements.get("panel").classList.contains("final-result"),true);
  assert.equal(elements.get("panel").children.filter(e=>e.tagName==="H1").at(-1).textContent,"Lo lograron en");
  frame(1800);assert.equal(elements.get("race-time").textContent,"01:26");
});
