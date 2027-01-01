"""Extract the supplied v13 rock maps and convert the supplied CL505 GLB for RUSH.
Usage: python prepare-v13-assets.py <v13.html> <CL505.glb> <asset_dir>
Dependencies: numpy, Pillow with WebP support.
The model's geometry and UVs are unchanged; only the authored node transforms
are baked, indices are narrowed to uint16, and its base color is compressed.
Data textures are stored losslessly. Preserve asset attribution.
"""
import base64, io, json, re, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image

html, glb, out = map(Path, sys.argv[1:])
out.mkdir(parents=True, exist_ok=True)
images = re.findall(r'data:image/(\w+);base64,([A-Za-z0-9+/=]+)', html.read_text())
assert len(images) == 4 and all(t == 'jpeg' for t, _ in images)
for name, (_, data) in zip(('canyon-color.jpg','canyon-normal.jpg'), images[2:]):
    (out / name).write_bytes(base64.b64decode(data))

b = glb.read_bytes()
assert b[:4] == b'glTF' and struct.unpack_from('<I', b, 4)[0] == 2
n = struct.unpack_from('<I', b, 12)[0]
g = json.loads(b[20:20+n])
binary = b[28+n:]
assert len(g['meshes']) == len(g['meshes'][0]['primitives']) == 1
primitive = g['meshes'][0]['primitives'][0]
assert primitive['mode'] == 4
def accessor(i):
    a = g['accessors'][i]
    v = g['bufferViews'][a['bufferView']]
    dtype = {5126: '<f4', 5125: '<u4'}[a['componentType']]
    width = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    return np.ndarray((a['count'],width),dtype=dtype,buffer=binary,
                      offset=v.get('byteOffset',0)+a.get('byteOffset',0),
                      strides=(v.get('byteStride',width*4),4)).copy()
def attribute(name):
    return accessor(primitive['attributes'][name])
mat=np.eye(4)
# This source is a single chain of four transforms and one mesh node.
for i,node in enumerate(g['nodes']):
    assert node.get('children',[]) == ([i+1] if i<len(g['nodes'])-1 else [])
    if 'matrix' in node:mat=mat@np.array(node['matrix']).reshape(4,4,order='F')
pos=attribute('POSITION')@mat[:3,:3].T+mat[:3,3]
def normalized(v):
    return v/np.maximum(1e-20,np.linalg.norm(v,axis=1,keepdims=True))
norm=normalized(attribute('NORMAL')@np.linalg.inv(mat[:3,:3]))
tan=attribute('TANGENT')
tan[:,:3]=normalized(tan[:,:3]@mat[:3,:3].T)
tan[:,3]*=np.sign(np.linalg.det(mat[:3,:3]))
uv=attribute('TEXCOORD_0')
indices=accessor(primitive['indices']).ravel()
assert indices.max()<65536 and len(pos)<65536
# RSH1 magic, vertex count, index count, followed by float arrays and uint16 indices.
with (out/'cl505.mesh').open('wb') as f:
    f.write(struct.pack('<4sII',b'RSH1',len(pos),len(indices)))
    for a in (pos,norm,uv,tan):f.write(np.asarray(a,dtype='<f4').tobytes())
    f.write(np.asarray(indices,dtype='<u2').tobytes())
for i,(name, lossless) in enumerate((('cl505-color.webp',False),('cl505-orm.webp',True),('cl505-normal.webp',True))):
    v=g['bufferViews'][g['images'][g['textures'][i]['source']]['bufferView']]
    o=v.get('byteOffset',0)
    image=Image.open(io.BytesIO(binary[o:o+v['byteLength']])).convert('RGB')
    image.save(out/name,format='WEBP',lossless=lossless,quality=94 if not lossless else 100,method=6)
print('Ship:',len(pos),'vertices,',len(indices)//3,'triangles, bounds',pos.min(0),pos.max(0))
print('Attribution:',g['asset']['extras'])
for p in sorted(out.iterdir()):print(p.name,p.stat().st_size)
