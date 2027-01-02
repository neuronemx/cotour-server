"""Extract supplied IMMERSA_Safari_v06.html into cacheable local assets.
Run with Python 3 (standard library only): python prepare-assets.py source.html public/shared/safari
The model bytes and all supplied textures/audio are preserved verbatim.
The GLB is split for repository upload; engine joins the bytes before parsing.
"""
import base64,re,sys,json,struct
from pathlib import Path
src,out=map(Path,sys.argv[1:]); assets=out/'assets'; assets.mkdir(parents=True,exist_ok=True)
html=src.read_text();s=re.search(r'<script>(.*?)</script>',html,re.S)[1]
def external(m):
    name,kind,ext,data=m.groups()
    filename=name+'.'+('jpg' if ext=='jpeg' else ext)
    (assets/filename).write_bytes(base64.b64decode(data))
    return name+':"./assets/'+filename+'"'
s=re.sub(r'(?<=[,{])(\w{1,20}):"data:(audio|image)/(wav|jpeg|webp);base64,([A-Za-z0-9+/=]+)"',external,s)
m=re.search(r'var Q1=Uint8Array.fromBase64\("([A-Za-z0-9+/=]+)"\)',s)
b=base64.b64decode(m[1]); assert b[:4]==b'glTF'
count=(len(b)+1099999)//1100000
for i in range(count):(assets/f'jeep-{i}.part').write_bytes(b[i*1100000:(i+1)*1100000])
s=s[:m.start()]+f'''var Q1=Promise.all(Array.from({{length:{count}}},(_,i)=>fetch("./assets/jeep-"+i+".part").then(r=>{{if(!r.ok)throw Error("Jeep HTTP "+r.status);return r.arrayBuffer()}}))).then(parts=>{{let b=new Uint8Array(parts.reduce((n,p)=>n+p.byteLength,0)),offset=0;for(const p of parts){{b.set(new Uint8Array(p),offset);offset+=p.byteLength}}return b.buffer}})'''+s[m.end():]
(out/'engine.js').write_text(s)
print('GLB bytes',len(b),'parts',count,'engine bytes',len(s))
