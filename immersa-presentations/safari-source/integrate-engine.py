"""Adapt the extracted Safari v06 engine to the shared Immersa game bridge."""
import sys
from pathlib import Path
p=Path(sys.argv[1]); s=p.read_text()
def replace(old,new):
    global s
    assert s.count(old)==1,(old[:100],s.count(old))
    s=s.replace(old,new,1)
replace('so.itemStart("jeep");new Bf().parse(Q1.buffer,"",r=>{','so.itemStart("jeep");Q1.then(buffer=>new Bf().parseAsync(buffer,"")).then(r=>{')
replace('so.itemEnd("jeep")},r=>console.error(r.message));','so.itemEnd("jeep")}).catch(r=>{console.error("[SAFARI] model:",r.message);window.ImmersaSafari.error();so.itemEnd("jeep")});')
replace('gn.setPixelRatio(Math.min(devicePixelRatio,1.5));','var safariScale=Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight));gn.setPixelRatio(safariScale);')
replace('time:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"','time:{value:0},quality:{value:64}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}"')
replace('uniform float focus,near,far,time;varying vec2 v;','uniform float focus,near,far,time;uniform int quality;varying vec2 v;')
replace('for(int i=1;i<64;i++){float r=sqrt(float(i)/64.)*17.','for(int i=1;i<64;i++){if(i>=quality)break;float r=sqrt(float(i)/float(quality))*17.')
replace('function id(){if(ce)return void ce.resume();ce=new AudioContext,da=ce.createGain(),da.gain.value=.9,da.connect(ce.destination);let r=s=>ce.decodeAudioData(Uint8Array.from(atob(s.split(",")[1]),i=>i.charCodeAt(0)).buffer);','''function id(){if(ce){ce.resume().catch(()=>{});return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ce=new C;ce.onstatechange=()=>window.ImmersaSafari.sound(ce.state==="running");ce.resume().catch(()=>{});window.ImmersaSafari.sound(ce.state==="running");da=ce.createGain(),da.gain.value=.9,da.connect(ce.destination);let r=s=>fetch(s).then(r=>{if(!r.ok)throw Error("Safari audio HTTP "+r.status);return r.arrayBuffer()}).then(b=>ce.decodeAudioData(b));''')
replace('function j8(){if(!ce)return;','window.SafariAudioUnlock=id;function j8(){if(!ce||ce.state!=="running")return;')
replace('vx:0,vz:0,mud:0,slope:0},os=0','vx:0,vz:0,mud:0,slope:0,road:0,water:0,spin:0},os=0')
replace('window.__drive=r=>(un+=r,ud(r));','')
replace('function fd(r){let t=Math.min(.05,(r-ro)/1e3);ro=r,un+=t;let{vf:e,vs:n,slip:a,water:s}=ud(t),','''var safariFrames=0,safariDelta=0;
function fd(r){const raw=Math.max(0,(r-ro)/1e3);let t=Math.min(.05,raw);ro=r,un+=t;
const bridge=window.ImmersaSafari;if(bridge.embedded)eo=bridge.steer();
if(++safariFrames>60){if(safariDelta/safariFrames>.034&&safariScale>.55){safariScale=Math.max(.55,safariScale*.82);gn.setPixelRatio(safariScale);Hf.uniforms.quality.value=Math.max(24,Math.floor(Hf.uniforms.quality.value*.7));pi.samples=2;sd()}safariFrames=0;safariDelta=0}else safariDelta+=Math.min(.15,raw);
let motion;if(bridge.driving())motion=ud(t);else{const steer=bridge.phase()==="paused"?0:(eo!==null?eo:Mr.r-Mr.l);os+=(steer-os)*Math.min(1,t*5);motion={vf:0,vs:0,slip:0,water:0}}
let{vf:e,vs:n,slip:a,water:s}=motion,''')
replace('gn.setRenderTarget(null),gn.render(ad,W8),window.__frames=(window.__frames||0)+1,requestAnimationFrame(fd)','gn.setRenderTarget(null),gn.render(ad,W8),window.__frames=(window.__frames||0)+1,window.ImmersaSafari.frame(),requestAnimationFrame(fd)')
replace('so.onLoad=()=>{document.getElementById("load").remove(),ro=performance.now(),requestAnimationFrame(fd)};','so.onError=()=>window.ImmersaSafari.error();gn.domElement.addEventListener("webglcontextlost",e=>{e.preventDefault();window.ImmersaSafari.error()});so.onLoad=()=>{ro=performance.now(),requestAnimationFrame(fd)};')
p.write_text(s)
