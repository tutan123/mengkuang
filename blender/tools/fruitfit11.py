"""Check the fruit awnings in flight 221006. Use two low frames and a high
view. Minimize robust reprojection residuals. Moving pedestrians and cars excluded."""
import json,math,numpy as np
from pathlib import Path
from scipy.optimize import least_squares
R=Path(__file__).resolve().parent
flight=json.loads((R/'plaza11.json').read_text())['cameras'][1]['camera']
# Pixel picks at width 1024 for 47.16 and 48.38, 1440 for 14.26.
obs=[dict(tc=(414,305),t1=(294,330),t2=(512,331),t3=(283,430),t4=(515,400),p0=(526,307),p1=(614,310),pr=(691,342),pl=(537,343),pf=(618,437),h=(364,307),g=(368,273),o=(287,458),l=(499,454),r=(543,303),w=(251,331),a=(905,273),v0=(21,400),v1=(114,397),b=(180,430)),
 dict(tc=(349,305),t1=(212,332),t2=(453,332),t3=(200,441),t4=(456,414),p0=(466,310),p1=(557,310),pr=(641,344),pl=(477,345),pf=(566,446),h=(283,307),g=(285,268),o=(201,473),l=(438,468),r=(484,303),w=(169,333),a=(978,273),v0=(-75,407),v1=(15,406),b=(73,447)),
 {k:(920.25+.375*x,326.25+.375*y) for k,x,y in [('tc',663,333),('t1',583,307),('t2',735,375),('p0',752,350),('p1',782,383),('r',813,261),('w',493,229),('g',626,384),('o',585,422),('l',723,429),('v0',452,322),('v1',510,302),('b',563,418)]}]
# centre, footprint, height, camera and estimated objects
x0=np.r_[[-125.31,-577.57,3.66,5.068,2.977,2.192],[-129.26,-573.723,3.13,2.966],[-123.,-574.64,4.221],
 [-134.21,-583.726,3.2],[-121.4,-588.9,2.101],[-117.,-581.315,0.],[-119.337,-582.941,0.],[-120.377,-574.11,1.237],[-128.47,-562.,3.917],810.,
 [-117.58,-565.,9.815,-2.05,.066],[-118.96,-566.44,9.85,-2.04,.066]]
scale=np.r_[[1,1,.418,.518,.159,.107],[1,1,.392,.242],[1.,1.,.79],[1.3,1.3,.381],[1.6,1.03,.426],[1.54,1.629,.127],[1.5,1.75,.103],[1.48,1.29,.32],[5,5,4],102.,[6.,6.,1.4,.426,.101]*2]
def unpack(q):
 x,y,w,d,h,k=q[:6];a,b,c,l=q[6:10]
 def ground(x,y):return 6.313-.0321*(y+572.)-.014*(x+126.)
 def obj(x,y,z):return (x,y,ground(x,y)+z)
 def get(i):return obj(*q[i:i+3])
 pos=dict(tc=obj(x,y,h),t1=obj(x+w/2,y-d/2,k),t2=obj(x-w/2,y+d/2,k),t3=obj(x+w/2,y-d/2,0),t4=obj(x-w/2,y+d/2,0),
   p0=obj(a,b-c/2,l),p1=obj(a,b+c/2,l),pr=obj(a-c/2,b+c,2.197),pl=obj(a+c/2,b+c,2.197),pf=obj(a+c/2,b+c,0),
   g=get(10),h=obj(q[10],q[11],2.983),r=get(13),w=get(16),v0=get(19),v1=get(22),b=get(25),a=get(28),
   o=obj(x+w*.495,y+d*.664,.04),l=obj(x-w*.52,y+d*.69,0))
 return pos,q[31],q[32:].reshape(2,5)
def errors(q):
 pts,f,low=unpack(q)
 for j,meas in enumerate(obs):
  x,y,z,a,e=low[j]if j<2 else flight[:5]
  for k,it in meas.items():
   dx,dy,dz=np.subtract(pts[k],(x,y,z))
   b=dx*math.cos(a)+dy*math.sin(a)
   u,v,L=(512,288,f)if j<2 else (720,405,720*flight[5])
   sc=L/max(1.2,b*math.cos(e)-dz*math.sin(e))
   uv=np.array([u+(dx*math.sin(a)-dy*math.cos(a))*sc,v-(dz*math.cos(e)+b*math.sin(e))*sc])
   if j==2 or k not in ('t3','t4','pl','pf','o','l'):yield j,k,uv-np.asarray(it)
def score(q):
 a,b,c,d,e=q[32:37];s,t,u,v,w=q[37:]
 return np.r_[(q-x0)/scale*4.88,(c-u)*71,(d-v)*647,(e-w)*341,[n*(1.12 if j==2 else .0 if k in ('t3','t4','pl','pf','o','l') else .34 if k in ('v0','b') else 1.)for j,k,r in errors(q)for n in r]]
sol=least_squares(score,x0,bounds=(np.r_[[-np.inf]*2,3.1,4.258,2.7,2.068,[-np.inf]*25,756.,[-np.inf]*10],np.inf),loss='soft_l1',f_scale=5.9,max_nfev=540).x
print(sol[:32].round(3))
positions,f,low=unpack(sol)
dic={'positions':positions,'tan':sol[:6].tolist(),'lilac':sol[6:10].tolist(),'cameras':[]}
for i,sec in enumerate([47.16,48.38,14.26]):
 r={k:round(float(np.linalg.norm(v)),3)for j,k,v in errors(sol)if j==i}
 er=np.median(list(r.values()))
 if i<2:
  a=[*low[i],f/512.];dic['cameras'].append(dict(clip='221006',sec=sec,camera=np.round(a,6).tolist(),frameWidth=1024,median=er,fit=r))
  print(np.round(a,5))
 else:dic['high']=r
 print(sec,round(er,3),sorted(r.items(),key=lambda e:-e[1])[:5])
(R/'fruit11.json').write_text(json.dumps(dic,indent=1),'utf8')
