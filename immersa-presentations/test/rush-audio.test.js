"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
test("RUSH supplied music and cue share an initial start, repeat only the countdown, and fade on Terminar",async()=>{
  let now=0,timerId=0;const timers=new Map(),sources=[],gains=[],requests=[],statuses=[];
  const window={performance:{now:()=>now},fetch:async url=>{requests.push(url);return {ok:true,arrayBuffer:async()=>({duration:url.includes("321_GO")?4.079:208.932})};},
    setTimeout:(fn,delay)=>{timers.set(++timerId,{fn,at:now+delay});return timerId;},clearTimeout:id=>timers.delete(id)};
  class AudioContext{
    constructor(){this.state="suspended";this.destination={};}
    get currentTime(){return now/1000;}
    async resume(){this.state="running";this.onstatechange?.();}
    async decodeAudioData(buffer){return buffer;}
    createGain(){const ops=[];const gain={value:1,ops,cancelScheduledValues:t=>ops.push(["cancel",t]),setValueAtTime(v,t){this.value=v;ops.push(["set",v,t]);},linearRampToValueAtTime:(v,t)=>ops.push(["ramp",v,t])};const g={gain,connect(){}};gains.push(g);return g;}
    createBufferSource(){const source={starts:[],stops:0,connect(g){this.gain=g;},disconnect(){},start(...args){this.starts.push(args);},stop(){this.stops++;}};sources.push(source);return source;}
  }
  window.AudioContext=AudioContext;
  vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../public/shared/crowd-lab-ui.js"),"utf8"),{window,console});
  const audio=window.ImmersaCrowdLab.createRushAudio(s=>statuses.push(s));
  let prev={id:null,status:"idle"};
  const state=(status,level=1,id="round",extra={})=>{const next={id,status,level,...extra};audio.receive(next,prev);prev=next;};
  const advance=ms=>{now+=ms;for(const [id,t] of timers)if(now>=t.at){timers.delete(id);t.fn();}};
  state("training");await new Promise(r=>setImmediate(r));
  assert.equal(requests.length,2);assert.equal(sources.length,0,"training is silent");assert.equal(audio.isUnlocked(),true);
  state("countdown",1,"round",{countdownMs:3000});
  assert.equal(sources.length,2);
  const music=sources.find(x=>x.loop),cue=sources.find(x=>!x.loop);
  assert.equal(music.starts[0][0],cue.starts[0][0]);assert.equal(music.starts[0][1],0);assert.equal(cue.starts[0][1],0);
  assert.equal(music.loopStart,2.483);
  advance(3000);state("running");advance(30000);state("level_complete");
  assert.equal(music.stops,0);
  advance(6000);state("level_loading",2);state("countdown",2,"round",{countdownMs:3000});
  assert.equal(sources.length,3);assert.equal(music.stops,0);
  advance(3000);state("running",2);state("paused",2);advance(5000);state("running",2);
  state("level_complete",2);advance(6000);state("level_loading",3);state("countdown",3,"round",{countdownMs:3000});
  assert.equal(sources.length,4);assert.equal(music.stops,0);
  advance(3000);state("running",3);advance(55000);state("finished",3);
  assert.equal(music.stops,0,"final result keeps music playing");
  state("training",1,"retry");assert.equal(music.stops,0,"same activity retry does not restart music");
  state("countdown",1,"retry",{countdownMs:3000});assert.equal(sources.length,5);
  state("idle",1,null);assert.equal(music.stops,0);assert.ok(gains[0].gain.ops.some(x=>x[0]==="ramp"&&x[1]===0&&x[2]===now/1000+1.5));
  advance(1560);assert.equal(music.stops,1);
  state("training",1,"new");state("countdown",1,"new",{countdownMs:3000});
  assert.equal(sources.filter(x=>x.loop).length,2);assert.equal(requests.length,2,"reuse decoded assets");
  // A fresh Screen launching Safari only downloads and plays the countdown.
  const safariAudio=window.ImmersaCrowdLab.createRushAudio();
  requests.length=0;sources.length=0;
  const loading={id:"safari",game:"safari",status:"training",level:1};
  safariAudio.receive(loading,{id:null,status:"idle"});await safariAudio.prepare();
  assert.equal(requests.length,1);assert.match(requests[0],/321_GO/);assert.equal(sources.length,0);
  const countdown={...loading,status:"countdown",countdownMs:3000};
  safariAudio.receive(countdown,loading);
  assert.equal(sources.length,1);assert.equal(sources[0].buffer.duration,4.079);assert.ok(!sources[0].loop);
  safariAudio.receive({...loading,status:"running"},countdown);
  assert.equal(sources.length,1,"Safari never starts music");
  // Switching back to Rush can load the music lazily and still reuse the cue.
  safariAudio.receive({id:null,status:"idle"},{...loading,status:"running"});
  safariAudio.receive({id:"rush",game:"rush",status:"training",level:1},{id:null,status:"idle"});
  await safariAudio.prepare();assert.equal(requests.length,2);assert.match(requests[1],/321_JUMP/);
});
