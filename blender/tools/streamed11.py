"""Build deterministic file:// tiles for the V8 outdoor viewer.

The Blender asset remains intact for future interchange. Geometry is partitioned
by original draw range. Each mesh uses the same exact float32 vertices and index
sequence as the editor export. Collision and landmarks load before visual details.
"""
import json,gzip,base64,hashlib
from pathlib import Path
from collections import defaultdict
R=Path(__file__).resolve().parents[1]
folder=R/'assets/blocks'
folder.mkdir(exist_ok=True)
def as_js(o):
 return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def put(p,s):
 tmp=p.with_suffix(p.suffix+'.work')
 tmp.write_text(s,encoding='utf8');tmp.replace(p)
def decode(p):
 s=p.read_text(encoding='utf8')
 return json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
def enc(raw):
 return base64.b64encode(gzip.compress(raw,5,mtime=0)).decode()
def unpack(s):
 return gzip.decompress(base64.b64decode(s))
def bake_streams(force=False):
 raw=R/'assets/district.js'
 air=R.parent/'v7/map/flight-data.js'
 fronts=R.parent/'v7/map/district10.js'
 manifest=R/'assets/blocks.js';slim=R/'assets/air.js'
 store=R/'review/streamed11.json';store.parent.mkdir(exist_ok=True)
 key=[[p.stat().st_size,p.stat().st_mtime_ns] for p in [raw,air,fronts,Path(__file__)]]
 if not force and store.is_file() and manifest.is_file() and slim.is_file():
  meta=json.loads(store.read_text('utf8'))
  if key==meta['key'] and all((folder/(i+'.js')).exists()for i in meta['files']):return
 import numpy as np
 data=decode(raw)
 ff=decode(fronts);fp=decode(air)
 assert set(data['retired'])==set(range(len(ff['ranges']))),'Reinsert the new V7 elevations in the export'
 for k in ('v','f'):ff.pop(k)
 # The old independent station has been replaced by a registered railway and viaduct.
 # The original study can always be opened in V7.
 fp['plants']=[]
 fp['geo'][1]={'v':enc(b''),'f':enc(b''),'ranges':[]}
 put(slim,'const FLIGHTS8='+as_js(fp)+',FRONT10='+as_js(ff)+';')
 vertices=np.frombuffer(unpack(data.pop('v')),dtype='<f4').reshape(-1,4)
 indices=np.frombuffer(unpack(data.pop('i')),dtype='<u4')
 groups=defaultdict(list)
 for n,(x,y,r,ix,count,far,layer)in enumerate(data['ranges']):
  # Broad silhouettes, local features and tiny foreground fittings have different residency.
  tier=0 if far>=421 else 1 if far>157 else 2
  grid=[493,141,86][tier]
  channel=layer if layer in (2,3)else 0
  groups[(tier,int(x//grid),int(y//grid),channel)].append(n)
 chunks=[]
 for key0,items in sorted(groups.items()):
  piece=[];budget=0
  for n in items:
   size=data['ranges'][n][4]
   if piece and budget+size>484000:
    chunks.append(piece);piece=[];budget=0
   piece.append(n);budget+=size
  if piece:chunks.append(piece)
 files=[];total=0
 original_n=0;stored_n=0;verified=0
 for k,items in enumerate(chunks):
  vv=[];ii=[];offset=0;start=0
  for n in items:
   row=data['ranges'][n];a,num=row[3:5]
   tri=indices[a:a+num]
   low=int(tri.min());high=int(tri.max())+1
   # Blender emits every standalone object contiguously.
   vv.append(vertices[low:high]);ii.append(tri-low+start)
   assert np.array_equal(ii[-1]+low-start,tri)
   data['ranges'][n]=[*row[:3],offset,*row[4:],k]
   offset+=num;start+=high-low
   verified+=num
  xyz=np.concatenate(vv)
  ix=np.concatenate(ii)
  small=len(xyz)<=65536
  if small:ix=ix.astype('<u2')
  # Axis-major compresses repeated heights and material codes well.
  pv=enc(xyz.T.copy().tobytes())
  pf=enc(ix.tobytes())
  uid=hashlib.sha256((pv+pf).encode()).hexdigest()[:16]
  filename='b'+uid
  blob='window.cityTile11('+as_js(filename)+','+as_js(pv)+','+as_js(pf)+','+str(int(small))+');'
  destination=folder/(filename+'.js')
  if not destination.is_file()or destination.stat().st_size!=len(blob):put(destination,blob)
  files.append(filename);total+=len(blob);stored_n+=len(xyz)
 assert stored_n==len(vertices) and verified==len(indices)
 data['chunks']=files
 for layer in [data,*data['epochs']]:
  a=np.array(layer.pop('tops'),dtype='<f8').reshape(-1,9)
  # Preserve double precision of all authored height triggers, including shallow ramps.
  layer['walkTriangles']=enc(a.T.copy().tobytes())
 put(manifest,'const DISTRICT11='+as_js(data)+';')
 meta=dict(key=key,files=files,blender_bytes=raw.stat().st_size,manifest_bytes=manifest.stat().st_size,tiles_bytes=total,triangles=verified//3,vertices=stored_n)
 put(store,json.dumps(meta,indent=1))
 print('V8 tiles',len(files),{k:v for k,v in meta.items()if isinstance(v,int)})
if __name__=='__main__':bake_streams(True)
