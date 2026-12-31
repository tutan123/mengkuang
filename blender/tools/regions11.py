"""District source packs. Core is the original extended map and each addition can
be rebuilt without opening the entire railway, town and school in Blender again.
The JSON file passed to offline terrain and routing tools uses the same index
layout as a full Blender export, regardless of how the optional packs were made.
"""
from pathlib import Path
import base64,json,gzip
R=Path(__file__).resolve().parents[1]
PACKS={
 'core':('街巷与院落细节','campus11 paving11 avenue11 market11 park11 factory11 quarter11 civic11 residences11 streetlife11 placards11 school11 hospital11 millgate11 industry11 parterre11 square11 oldcourt11 epochs11 plaza11 access11 riser11 headworks11 offices11 athletics11 station11'),
 'lane':('红旗村 · 雨中背巷','rainhouse11 rainsite11 crown81_11 life81_11 windows82_11 alley81_11 court82_11 terraces81_11 brickrow11'),
 'square':('老广场 · 球场与集市','northface11 ballcourts11 covered11 stalls11 daystalls11 treesQ11 eastQ11'),
 'works':('合力 · 焦化厂','coking11 bunkers11 wharf11 worksentry11 slag11'),
 'club':('矿区 · 机关与食堂','minehall11 canteen11'),
 'arcade':('鹤岭大厦 · 药房与沿街橱窗','arcade14'),
 'market':('锰矿 · 老街菜场','rainmarket11 booth11'),
}
def combine():
 import numpy as np
 def unpack(s):return gzip.decompress(base64.b64decode(s))
 def pack(b):return base64.b64encode(gzip.compress(b,compresslevel=4,mtime=0)).decode()
 def read(src):
  txt=src.read_text('utf8')
  return json.JSONDecoder().raw_decode(txt[txt.index('{'):])[0]
 base=None;v=bytearray();f=bytearray();parts=[]
 for name in PACKS:
  file=R/'cache'/(name+'.js')
  if not file.exists():
   if name=='core':raise FileNotFoundError('Run district11.py -- --package core')
   continue
  data=read(file)
  parts.append(name)
  vd=unpack(data.pop('v'));fi=np.frombuffer(unpack(data.pop('i')),dtype='<u4')
  assert len(vd)%16==0 and fi.max()<len(vd)//16
  if not base:
   base=data
   v.extend(vd);f.extend(fi.tobytes());continue
  if len(data['colors'])>=len(base['colors']):base['colors']=data['colors']
  if name=='square':
   # Remove a legacy seat, tree or lamp and its collider as a unit. Keep the
   # benches, hedges and engraved memorial outside the surveyed court approach.
   def replaced(x,y):return -105.95<x<-62.28 and -584.61<y<-522.7
   now=base['epochs'][0]
   now['solids']=[q for q in now['solids'] if not replaced(*np.mean(q,axis=0))]
   now['garden']=[v0 for p in np.asarray(now['garden']).reshape(-1,4)if not replaced(*p[:2])for v0 in p.tolist()]
   txt=(R.parent/'v4/map/additions.js').read_text('utf8')
   extra=json.JSONDecoder().raw_decode(txt[txt.index('['):])[0]
   m8=np.frombuffer(unpack(extra[1]['data']),dtype='<f4').reshape(-1,4)[:37158]
   cuts=np.flatnonzero(np.diff(np.r_[-1,m8[:,3],-1]))
   for i,j in zip(cuts,cuts[1:]):
    k=int(m8[i,3])
    if (3<=k<=5 or 12<=k<=20)and replaced(*np.mean(m8[i:j,:2],axis=0)):
     base['plates'].append(['广场旧设施',int(i),int(j)])
  for row in data['ranges']:row[3]+=len(f)//4
  for dst,more in zip(base['epochs'],data['epochs']):
   for k,val in more.items():dst.setdefault(k,[]).extend(val)
  for k,rows in data.items():
   if k in ('colors','epochs'):continue
   if isinstance(rows,dict):base.setdefault(k,{}).update(rows)
   elif isinstance(rows,list):base.setdefault(k,[]).extend(rows)
   else:raise TypeError(k)
  f.extend((fi+len(v)//16).astype('<u4').tobytes());v.extend(vd)
 base.update(v=pack(v),i=pack(f),packages=parts)
 temp=R/'assets/district.working'
 temp.write_text('const DISTRICT11='+json.dumps(base,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
 temp.replace(R/'assets/district.js')
 print('district merged',parts,len(v)//16,'v',len(f)//12,'triangles')
if __name__=='__main__':combine()
