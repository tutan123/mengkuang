"""Recover the depth of the side aisle in the rain clip (metric priors, not survey).
X points north, Y west, Z up. 572 lies to camera left: image right is roughly +Y.
39 s is partly hidden by a pole. 48, 49 and 58 s follow the same camera motion.
"""
from math import sin,cos,pi
import numpy as np,json
from scipy.optimize import least_squares
from pathlib import Path
r=Path(__file__).resolve().parent
# East building corner and rain path surface. The photographic contact with
# the right wing is not part of the mapped 573 footprint.
origin=np.array([164.78,-924.92,21.792])
params={'bayStart':.584,'bayWidth':2.388,'projection':.516,'step':3.036,'aisle':3.152,'annex':2.815,'forward':1.728,'depth':4.217,'poleD':10.301,'poleU':2.964,'f':793.}
sigma=np.array([.157,.177,.161,.085,.42,.379,1.114,1.335,.323,.193,126])
# Level, pipe elbows, steel cupboard, sill, heads, white enamel return and roof corners.
obs=[
 {'s':39,'cam':[20.28,1.4,.021,.027,1.481],
 'left':(396,434),'toe':(372,436),'sill':(370,381),'top':(367,315),'fTop':(274,318),'fToe':(275,436),'nTop':(369,191),'stair':(123,274),'gate':(406,392),'meter':(398,347),'loop':(399,293),
 'eave':(521,285),'post':(526,468),'win':(582,317),'hi':(664,245),'low':(667,468),'lamp':(584,466),'bus':(462,392)},
 {'s':48,'cam':[12.139,1.786,.061,.031,1.621],
 'left':(341,428),'toe':(298,436),'sill':(292,334),'top':(288,229),'fTop':(124,231),'fToe':(124,441),'nTop':(284,12),'red':(49,292),'gate':(346,367),'meter':(347,285),'loop':(349,193),
 'eave':(553,172),'post':(558,438),'win':(655,235),'hi':(789,84),'low':(805,481),'grille':(671,421),'bus':(455,354)},
 {'s':49,'cam':[10.986,1.28,-.064,-.016,1.698],
 'left':(430,473),'toe':(382,477),'sill':(378,382),'top':(374,262),'fTop':(201,268),'fToe':(204,483),'nTop':(365,46),'red':(129,341),'gate':(433,401),'meter':(431,320),'loop':(432,227),
 'eave':(639,197),'post':(638,483),'win':(771,254),'hi':(923,99),'grille':(785,463),'bus':(536,396)},
 {'s':58,'cam':[5.772,1.229,-.162,.092,1.714],
 'left':(427,535),'toe':(340,559),'sill':(336,331),'top':(309,98),'gate':(440,401),'meter':(437,229),'loop':(436,20),'bus':(606,383)}
]
def markers(p):
 a,b,d,t,c,w,j,h,z,q,f=p;near=-a;far=near-b
 return {'left':(0,0,0),'toe':(d,near,0),'sill':(d,near,1.322),'top':(d,near,2.906),'nTop':(d,near,2.906+t),
 'fToe':(d,far,0),'fTop':(d,far,2.906),'red':(.04,far-1.218,1.978),'gate':(-.346,.104,.928),'meter':(-.346,.104,2.143),'loop':(.411,-.048,3.422),'stair':(.24,far-3.73,3.98),
 'eave':(j,c,3.423),'post':(j,c,.03),'win':(j,c+w*.467,2.737),'hi':(j,c+w,h),'low':(j,c+w,-.385),'grille':(j,c+w*.486,.651),'lamp':(z,q,.129),'bus':(-31.75,1.344,-1.49)}
def proj(p,camera):
 pt=markers(p);d,u,a,e,z=camera
 for tag,(x,y,h)in pt.items():
  dx=x-d;dy=y-u;dz=h-z
  L=-dx*cos(a)+dy*sin(a)
  k=p[-1]/(L*cos(e)-dz*sin(e))
  yield tag,np.array([480+(dx*sin(a)+dy*cos(a))*k,270-(dz*cos(e)+L*sin(e))*k])
def fits(x):
 p=x[:len(params)]
 for o,q in zip(obs,x[len(params):].reshape(-1,5)):
  yield o['s'],q,[(k,v-np.array(o[k]))for k,v in proj(p,q)if k in o]
def residual(x):
 out=[*(7.*(x[:len(params)]-list(params.values()))/sigma)]
 for i,(sec,q,rows)in enumerate(fits(x)):
  out.extend((q-obs[i]['cam'])*[1.6,5.3,7.5,7.5,21.])
  for tag,t in rows:
   weight=.28 if tag in ('low','lamp','stair','post','left','hi','bus') else .69 if tag in ('meter','gate','loop')else 1
   out.extend(t*weight)
 return out
x0=np.array([*params.values(),*sum([o['cam']for o in obs],[])])
x=least_squares(residual,x0,loss='soft_l1',f_scale=7.29,max_nfev=1702).x
data=dict(clip='BV1kL4y1G7iQ',origin=origin.tolist(),geometry=dict(zip(params,x[:len(params)])),cameras=[])
print(np.round(x[:len(params)],3))
for sec,(d,u,a,e,z),errors in fits(x):
 m=np.array([np.linalg.norm(t)for k,t in errors]);worst=errors[m.argmax()][0]
 c=[*np.round(origin+[d,u,z],6),round(pi-a,7),round(e,7),round(data['geometry']['f']/480,7)]
 data['cameras'].append(dict(sec=sec,camera=c,fitPx=float(np.median(m)),maxPx=float(max(m)),worst=worst))
 print(sec,np.round(c,3),np.round([np.median(m),max(m)],2),worst)
(r/'alley_fit11.json').write_text(json.dumps(data,indent=1),'utf8')
