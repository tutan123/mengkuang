"""Solve the gate view as a group of independent central projections.
Source: user clip BV1kL4y1G7iQ, pixel observations on the 960x540 stream. Width
is constrained by the separate 573 and 571 apartment outlines. The two globe lamps
are an extra depth reference, not assumed to be coplanar with the apartment wall.
"""
import json,math
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
R=Path(__file__).resolve().parents[1]
ox,oy=166.27,-904.16
prior=dict(frontD=26.48,gate=6.413,pillar=3.255,opening=3.962,entry=3.392,step=2.934,first=5.693,left=6.512,right=7.036,whiteW=27.166,store=-.299)
tolerance=[1.56,.562,.261,.306,.218,.134,.279,.453,.613,1.344,.234]
# ground, red LED, upper windows, strip glazing, pier cap and the globe
measure={
 '21.17':{'inL':(93,366),'inR':(168,364),'board':(124,266),'topR':(170,272),'gL':(42,129),'gR':(623,151),'footR':(642,422),'frameR':(368,211),'stairR':(338,196),'sill2':(102,196),'sill3':(99,129),'sill4':(96,69)},
 '28.64':{'inL':(157,427),'inR':(272,424),'board':(213,323),'topL':(159,336),'topR':(269,331),'gR':(589,144),'stairL':(34,185),'stairR':(444,187),'frameR':(621,274),'sill2':(205,248),'sill3':(204,166),'sill4':(207,77)},
 '30.0':{'inL':(296,526),'inR':(408,524),'board':(352,424),'topL':(296,441),'topR':(405,439),'gR':(739,225),'stairL':(184,296),'stairR':(564,268),'sill2':(333,352),'sill3':(326,272),'sill4':(326,181),'sill5':(331,99),'sill6':(333,21),'edge':(10,96)},
 '33.15':{'gR':(645,406),'stairL':(135,303),'stairR':(503,329),'sill2':(275,526),'sill3':(281,439),'sill4':(273,358),'sill5':(268,276),'sill6':(263,201),'roofL':(142,155),'roofR':(514,179)}
}
guess=[[36.76,-2,.28,.035,1.937],[33.53,-1,.322,-.108,1.832],[33.194,-.658,.167,-.251,1.864],[33.213,-.66,.209,-.36,1.867]]
base=[*prior.values(),958.,*sum(guess,[])]
def targets(g):
 D,L,z,w,h,t,a,q,r,f,u=g
 pts={'inL':(.07,-w/2,0),'inR':(.07,w/2,0),'board':(.641,0,h+.405),'topL':(.074,-w/2,h),'topR':(.074,w/2,h),
 'edge':(0,-f/2,a+t*3),'gL':(D,-L/2,z+u+.23),'gR':(D,L/2,z+u+.23),'footR':(D,L/2,u),'frameR':(.1,f/2,a-.894),
 'roofL':(.482,-q,a+t*4+1.757),'roofR':(.482,r,a+t*4+1.757)}
 for j in range(2,7):pts['sill'+str(j)]=(.144,-.875,a+(j-2)*t)
 return pts
def fields(x):
 pts=targets(x[:len(prior)]);f=x[len(prior)]
 for j,(k,m) in enumerate(measure.items()):
  a,b,yaw,pitch,eye=x[len(prior)+1+j*5:len(prior)+6+j*5]
  si,co=np.sin(yaw),np.cos(yaw);t,n=np.sin(pitch),np.cos(pitch)
  pt={}
  for tag,ref in m.items():
   stair=tag.startswith('stair')
   u,v,h=pts[tag] if not stair else (.027,-x[7]if tag[-1]=='L'else x[8],x[6]+(j==3)*5.18+2.24)
   u-=a;v-=b;h-=eye
   depth=-u*co+v*si
   r=f/(depth*n+h*t)
   px=480+r*(u*si+v*co);py=270-r*(h*n-depth*t)
   pt[tag]=np.array([px-ref[0],0 if stair else py-ref[1]])
  yield [k,pt,[a,b,yaw,pitch,eye]]
def residual(x):
 p=list(7.5*(x[:len(prior)]-list(prior.values()))/tolerance)
 p.append((x[len(prior)]-902.)*.067)
 for k,d,state in fields(x):
  for tag,xy in d.items():
   weight=.22 if tag=='frameR' else .71 if tag in ('footR','edge') else 1.
   p.extend(xy*weight)
  p.extend([23*(state[4]-1.838),1.28*(state[0]-34),2.87*state[1]])
 return p
r=least_squares(residual,base,loss='soft_l1',f_scale=6.,max_nfev=1100)
out=dict(clip='BV1kL4y1G7iQ',origin=[ox,oy],geometry=dict(zip(prior.keys(),r.x[:len(prior)])),focal=float(r.x[len(prior)]),cameras=[])
for k,d,(a,b,yaw,pitch,eye) in fields(r.x):
 err=np.array([np.linalg.norm(y) for y in d.values()])
 out['cameras'].append(dict(sec=float(k),camera=[a+ox,b+oy,eye+19.62,math.pi-yaw,-pitch],fitPx=float(np.median(err)),maxPx=float(np.max(err)),worst=list(d.keys())[err.argmax()]))
print(np.round(r.x[:12],3))
for o in out['cameras']:print(o['sec'],np.round(o['camera'],4),round(o['fitPx'],2),round(o['maxPx'],1),o['worst'])
(R/'tools/gate81_11.json').write_text(json.dumps(out,indent=1),'utf8')
