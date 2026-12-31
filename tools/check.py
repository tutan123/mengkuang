"""Verify the offline build and each dynamic script against the actual manifests."""
from pathlib import Path
import json,re,subprocess
R=Path(__file__).resolve().parents[1]
def read(name):return (R/name).read_text('utf-8-sig')
html=read('index.html')
for n in re.findall(r'<(?:script src|link rel="stylesheet" href)="([^"]+)"',html):
 path,_,version=n.partition('?v=')
 assert (R/path).is_file(),n
 if version:
  import hashlib
  assert version==hashlib.sha256((R/path).read_bytes()).hexdigest()[:12],n
import base64
pairs=['data/v7/materials.js','assets/pbr.js','assets/relief12.js']
assert [html.index(a) for a in pairs]==sorted(html.index(a) for a in pairs)
for path,count in zip(pairs,[12,14,4]):
 images=re.findall(r'data:image/(?:jpeg|webp);base64,([^"]+)',read(path))
 assert len(images)==count,path
 for url in images:
  raw=base64.b64decode(url,validate=True)
  assert raw.startswith(b'\xff\xd8') or raw[8:12]==b'WEBP',path
import gzip,struct
for asset in ('ride13', 'street15', 'vehicles'):
 assert 'assets/'+asset+'.js?v=' in html,asset
 # A local preview can succeed while the public checkout lacks an ignored bundle.
 if (R/'.git').exists():
  assert subprocess.run(['git','check-ignore','-q','--no-index','assets/'+asset+'.js'],cwd=R).returncode==1,asset
def mesh_json(file):
 s=read(file)
 return json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
ride=mesh_json('assets/ride13.js')
street=mesh_json('assets/street15.js')
assert len(street['motion'])==9
assert len([m for m in street['units'] if 0<=m.get('skin',-1)<9])==27
assert all((R/p).is_file() for p in json.loads(read('src/home11.json')))
assert len(mesh_json('assets/people.js')['colors'])==100
limit=100+len(ride['colors'])
assert limit<=256 and len(ride['units'])==25
rig={u['id']:u for u in ride['units']}
assert len(rig)==25 and {'mh_front','mh_portrait','mh_mount','mh_navigator','mh_bell','mh_handset'}<=rig.keys()
assert rig['mh_parked']['tris']>rig['mh_curb']['tris']>rig['mh_far']['tris']
for name,m in rig.items():
 verts,faces=[gzip.decompress(base64.b64decode(m[key],validate=True)) for key in ('v','i')]
 n=len(verts)//16
 assert n and len(verts)==n*16 and len(faces)==m['tris']*12,name
 assert all(i<n for i, in struct.iter_unpack('<I',faces)),name
 assert all(100<=index<limit for index, in struct.iter_unpack('<12xh2x',verts)),name
 assert all(0<=i<n and 255<abs(delta)<2**24 for i,delta in m.get('flex',[])),name
assert {d>0 for i,d in rig['mh_glove']['flex']}=={True,False}
assert all(d>0 for i,d in rig['mh_bar']['flex'])
s=read('assets/blocks.js');d=json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
keys=d['chunks'];onDisk={p.stem for p in (R/'assets/blocks').glob('*.js')}
assert len(keys)==len(onDisk) and set(keys)==onDisk, 'Check detail chunks against assets/blocks.js'
assert all((R/'assets/blocks'/(k+'.js')).stat().st_size>30 for k in keys)
for folder,prefix,n in [('v4','','1448'),('v5','w','1168')]:
 missing=[i for i in range(int(n))if not (R/'data'/folder/'parts'/(prefix+str(i)+'.js')).is_file()]
 assert not missing,(folder,missing[:15])
for f in ['map/view.js','map/gpu.js']:subprocess.run(['node','--check',str(R/f)],check=True)
print('OK',len(keys),'detail tiles, 2616 legacy tiles, entry point and both bundles')
