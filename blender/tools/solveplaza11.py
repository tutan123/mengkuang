"""Triangulate the two-wing frontage and market hall against two user flights.
Pixels below refer to width 1440 for 221006 and to a 2x crop at 1300,534 for 220957.
Blender metres E,N,up. All results are estimates with priors, NOT control survey."""
import json
from pathlib import Path
import numpy as np
from math import sin,cos
from scipy.optimize import least_squares
R=Path(__file__).resolve().parent
obs=[
 ([-65,-456,49,-1.56,.542],{
 'a0':[20,758],'a1':[220,752],'a2':[401,321],'a3':[293,318],
 'b0':[330,278],'b1':[426,279],'b2':[465,192],'b3':[394,189],'bb':[431,355],
 'q1':[871,688],'q2':[1031,681],'q3':[983,550],'q4':[836,552],'q5':[696,558],
 'r0':[904,491],'r1':[889,417],'r2':[694,418],'pole':[622,430],'pk':[620,162],
 'm0':[823,323],'m1':[1176,324],'m2':[1036,236],'m3':[796,213],
 't0':[865,376],'t1':[1152,382],'tr':[813,391],'tx':[753,183]}),
 ([-65,-469,49,-1.56,.542],{
 'a2':[370,362],'a3':[271,361],
 'b0':[292,310],'b1':[397,311],'b2':[447,210],'b3':[362,208],'bb':[406,389],
 'q1':[892,805],'q2':[1072,795],'q3':[1012,628],'q4':[852,632],'q5':[691,637],
 'r0':[932,550],'r1':[906,466],'r2':[689,467],'pole':[615,491],'pk':[607,194],
 'm0':[838,364],'m1':[1217,361],'m2':[1053,251],'m3':[799,233],
 't0':[885,418],'t1':[1193,426],'tr':[829,444],'tx':[768,202]}),
 ([-245,-728,76,.906,.264],{
 'a1':[500,273],'a2':[1210,482],'aa':[491,408],'ab':[1195,619],
 'q0':[366,524],'q1':[219,549],'q2':[92,582],'q3':[276,662],'q4':[407,621],'q5':[539,590],
 'r0':[422,724],'r1':[631,815],'r2':[877,745],'r3':[674,663],
 'pole':[930,698],'pk':[985,238]})]
# Unknowns include floor elevations and the dimensions of each group. Footprint &
# road references anchor the solution in metres. Camera tilt and focal are free.
start=[
 [-34.307,-507.214,-577.118,12.11,22.61],[-34.207,-598.68,-633.03,12.11,21.751],
 [-68.2,-519.,33.,24.,7.61],[-67.1,-557.16,29.05,19.,7.54],[-55.,-567.12,25.11],
 [-83.27,-596.67,53.,49.,13.6,8.7,6.1],[-90.08,-588.292,43.026,7.654],[-81.,-580.98,7.72],[-84,-688,10.],
 [1168,1857]]
err=[
 [1.,1.681,1.924,1.147,.961],[1.638,2.852,2.344,1.239,.853],
 [6.,5.,3.6,4.,.485],[5.,6.,1.84,1.73,.523],[4.,8.,6.],
 [5.,9.,9.,8.,1.6,3.5,4.918],[8.,8.,8.,.5],[8.,8.,1.],[4.,5.,1.7],[209,873]]
p0=np.r_[sum(start,[]),sum([r[0] for r in obs],[])]
sig=np.r_[sum(err,[]),[16,42,16,.154,.223]*2,[73,73,37,.577,.264]]
def corners(q):
 x,y,w,d,h=q
 return [(x,y,h),(x-w*.5,y,h),(x-w,y,h),(x-w,y-d,h),(x-w*.5,y-d,h),(x,y-d,h)]
def unpack(p):
 a,b,q,r,t,m,s,u,g,f,cam=np.split(p,np.cumsum([len(c)for c in start]))
 pts={}
 for k,(x,y,v,d,h) in [('a',a),('b',b)]:
  for i,w in enumerate([(x+d,y,h),(x,y,h),(x,v,h),(x+d,v,h)]):pts[k+str(i)]=w
  pts[k+'a']=(x+.34,y-.34,7.497 if k=='a'else 10.169)
  pts[k+'b']=(x+.34,v+.34,8.991 if k=='a'else 10.882)
 pts['bb']=(b[0]+.343,b[1]-.31,10.19)
 for k,pts0 in [('q',corners(q)),('r',[corners(r)[j]for j in (2,3,5,0)]),('m',[corners(m[:5])[j]for j in (0,2,3,5)]),('t',[s[:3],(s[0]-s[2],s[1],s[3])])]:
  for j,z in enumerate(pts0):pts[k+str(j)]=z
 pts['m2']=(pts['m2'][0]+m[5],pts['m2'][1]+m[6],pts['m2'][2])
 pts['t0']=(s[0],s[1],s[3]);pts['tr']=u;pts['tx']=g
 pts['pole']=(*t[:2],7.492);pts['pk']=(*t[:2],t[2]+7.492)
 return f,pts,cam.reshape(-1,5)
def errors(p):
 f,pts,cam=unpack(p)
 for j,(x,y,z,a,e)in enumerate(cam):
  for k,item in obs[j][1].items():
   dx,dy,dz=np.array(pts[k])-(x,y,z)
   b=dx*cos(a)+dy*sin(a)
   s=f[int(j==2)]/max(.3,b*cos(e)-dz*sin(e))
   uv=np.array([720+(dx*sin(a)-dy*cos(a))*s,405-(dz*cos(e)+b*sin(e))*s])
   if j==2:uv=uv*1920/1440-[1300,534]
   yield j,k,uv-np.array(item)*(.5 if j==2 else 1.)
def score(p):
 vals=[]
 for j,k,r in errors(p):
  vals.extend(r*(.42 if k in ('m2','m3','tx','tr','pk','pole','aa','ab') else 1.))
 a,b=p[:5],p[5:10]
 return np.r_[(p-p0)/sig*5.623,vals,14.*(a[0]-b[0]),12.*(a[3]-b[3]),6.*(p[-12]-p[-7])]
p=least_squares(score,p0,loss='soft_l1',f_scale=5,max_nfev=250).x
f,pts,cam=unpack(p)
dic=dict(cameras=[],geometry={})
for k,d in zip(['north','south','pair','court','pole','market','row','truck','back','focal'],np.split(p,np.cumsum([len(c)for c in start]))):
 print(k,np.round(d,3));dic['geometry'][k]=np.round(d,5).tolist()
for j,q in enumerate(cam):
 er={k:round(float(np.linalg.norm(r)),2)for t,k,r in errors(p) if t==j}
 v=[*q,f[int(j==2)]/720]
 print(np.round(v,4),np.median(list(er.values())),sorted(er.items(),key=lambda e:-e[1])[:5])
 dic['cameras'].append(dict(clip=['221006','221006','220957'][j],sec=[13.18,14.26,64.05][j],camera=np.round(v,6).tolist(),frameWidth=1920 if j==2 else 1440,median=float(np.median(list(er.values()))),fit=er))
(R/'plaza11.json').write_text(json.dumps(dic,indent=1),'utf8')
