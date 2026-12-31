"""Industrial yard in town metres. The long survey outline controls orientation.
The gate and the first bridge are video estimates. No surveyed factory grid or
reliable GNSS point appears in the film. The registration is replaceable."""
from pathlib import Path
import json,math
ORIGIN=(-613.716,333.921,.981)
YAW=-.465
SCALE=.95
CLEAR=[(-52,-68),(-31,-106),(-30,-209),(17,-209),(19,-113),(41,-66),(41,33),(24,95),(1,95),(-34,60),(-52,27)]
A=math.cos(YAW)*SCALE;B=math.sin(YAW)*SCALE
def rawI(x,y,z=0):
 return (ORIGIN[0]+A*x-B*y,ORIGIN[1]+B*x+A*y,ORIGIN[2]+z*SCALE)
def uvI(x,y):
 r=x-ORIGIN[0];s=y-ORIGIN[1]
 return ((A*r+B*s)/SCALE**2,(A*s-B*r)/SCALE**2)
def transformShots(doc):
 for c in doc['cameras']:
  x,y,z,a,e,roll=c['relative']
  c['camera']=[round(k,6)for k in (*rawI(x,y,z),a+YAW,e,c['zoom'])]
 doc['registration']=dict(origin=ORIGIN,yaw=YAW,scale=SCALE,anchor='HL-C9C7881E8',status='relative fit, indicative placement only')
 return doc
if __name__=='__main__':
 p=Path(__file__).with_name('conveyor11.json')
 d=transformShots(json.loads(p.read_text('utf8')));p.write_text(json.dumps(d,indent=1),encoding='utf8')
 for r in d['cameras']:print(r['sec'],r['camera'])
