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
s=read('assets/blocks.js');d=json.JSONDecoder().raw_decode(s[s.index('{'):])[0]
keys=d['chunks'];onDisk={p.stem for p in (R/'assets/blocks').glob('*.js')}
assert len(keys)==len(onDisk) and set(keys)==onDisk, 'Check detail chunks against assets/blocks.js'
assert all((R/'assets/blocks'/(k+'.js')).stat().st_size>30 for k in keys)
for folder,prefix,n in [('v4','','1448'),('v5','w','1168')]:
 missing=[i for i in range(int(n))if not (R/'data'/folder/'parts'/(prefix+str(i)+'.js')).is_file()]
 assert not missing,(folder,missing[:15])
for f in ['map/view.js','map/gpu.js']:subprocess.run(['node','--check',str(R/f)],check=True)
print('OK',len(keys),'detail tiles, 2616 legacy tiles, entry point and both bundles')
