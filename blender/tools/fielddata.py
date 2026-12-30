"""Read the packed game data that provides elevations, camera poses and existing meshes."""
import json,gzip,base64,numpy as np
from pathlib import Path
R=Path(__file__).resolve().parents[1]
def read(f): 
 txt=(R.parent/f).read_text(encoding='utf-8-sig')
 return json.JSONDecoder().raw_decode(txt[txt.index('{'):])[0]
def arr(b,dt='f4',k=4):
 return np.frombuffer(gzip.decompress(base64.b64decode(b)),dt).reshape(-1,k)
def maps():
 return (read(d)for d in ('v4/map/terrain.js','v7/map/scene.js','v7/map/flight-data.js'))
if __name__=='__main__':
 p,s,f=maps()
 trees=np.concatenate([arr(p['veg']),np.array(s['plants'])])
 for x,y in [(-360,-491),(-625,-352),(171,-416),(-100,-523)]:
  d=np.linalg.norm(trees[:,:2]-[x,y],axis=1)
  print('tree totals from',x,[(r,sum((d<r)&(trees[:,3]>2)),sum((d<r)&(trees[:,3]<2))) for r in [17,36,57,120,183]])
 print('tree sample',[list(map(lambda n:round(float(n),1),t)) for t in trees[(abs(trees[:,0]+336)<37)&(abs(trees[:,1]+489)<14)]][:45])
 print('ranges',len(s['ranges']),len(f['geo'][0]['ranges']),len(f['plants']))
 print('flights',[[round(float(n),1) for n in a]for a in f['geo'][0]['ranges']if abs(a[0]+330)<80 and abs(a[1]+490)<43][:35])
 print('park',[[round(float(n),1)for n in a]for a in s['ranges']if a[-1] in (7704,7734) and -390<a[0]<-300])
