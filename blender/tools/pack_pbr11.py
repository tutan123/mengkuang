"""Create texture arrays from the public Poly Haven maps.
FFmpeg combines the OpenGL normal tangent components and roughness into RGB,
with the original metric materials left on disk. No photographic backgrounds.
"""
from pathlib import Path
import json,base64,subprocess,concurrent.futures
R=Path(__file__).resolve().parents[1];D=R/'assets/surfaces'
meta=json.loads((D/'provenance.json').read_text(encoding='utf8'))
def enc(name):
 t=meta[name]['maps']
 path=lambda k:str(D/t[k]['name'])
 out=[]
 for n in range(2):
  command=['ffmpeg','-v','error','-threads','2','-filter_complex_threads','1']
  if n==0:command+=['-i',path('Diffuse'),'-vf','scale=768:768:flags=lanczos,format=yuv420p']
  else:
   command+=['-i',path('nor_gl'),'-i',path('arm'),'-filter_complex','[0:v]scale=768:768:flags=lanczos,format=gbrp,extractplanes=r+g[x][y];[1:v]scale=768:768:flags=lanczos,format=gbrp,extractplanes=g[r];[x][y][r]mergeplanes=0x102000:gbrp,format=yuv420p']
  command+=['-frames:v','1','-c:v','libwebp','-quality',str(89 if n==0 else 87),'-compression_level','4','-f','image2pipe','pipe:1']
  raw=subprocess.check_output(command)
  assert raw[8:12]==b'WEBP'
  out.append('data:image/webp;base64,'+base64.b64encode(raw).decode('ascii'))
 print(name,round(sum(map(len,out))/1e6,3),'MB',flush=True)
 return out
with concurrent.futures.ThreadPoolExecutor(3)as pool:
 out=[f for q in pool.map(enc,meta.keys())for f in q]
(R/'assets/pbr.js').write_text('// Poly Haven CC0 | '+', '.join(meta.keys())+'\nTILES7.push(...'+json.dumps(out)+');',encoding='utf8')
