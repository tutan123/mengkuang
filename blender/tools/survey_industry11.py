"""Assemble the external industrial outlines and registration residuals. Keep GBA IDs
unchanged in the survey. Run after register_park11.py. ENU signs match V7."""
from pathlib import Path
import json,sys
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT.parent/'town/lib'))
from shapely.geometry import Polygon
import numpy as np,math
sys.path.insert(0,"tools"); from register_park11 import intersect,project
reg=json.loads((ROOT/'review/register-park11.json').read_text())
T=reg['pose44']; F=reg['pose41']
def loc(x,y):return (742.94+x*math.cos(.14)+y*math.sin(.14),-880.02+y*math.cos(.14)-x*math.sin(.14))
def ploc(x,y):return ((x-742.94)*math.cos(.14)-(y+880.02)*math.sin(.14),(y+880.02)*math.cos(.14)+(x-742.94)*math.sin(.14))
def hit(u,v,w,t):
 a=intersect(np.array([[u,v]]),T);b=intersect(np.array([[w,t]]),F)
 def f(k):
  p=intersect(np.array([[u,v]]),T,k[0])[0];q=intersect(np.array([[w,t]]),F,k[0])[0]
  return np.r_[p-q,(k[0]-50)/3.4]
 from scipy.optimize import least_squares
 z=least_squares(f,[49]).x[0];pt=loc(*intersect(np.array([[u,v]]),T,z)[0])
 print(u,v,w,t,'->',np.round([*pt,z],1),np.round(f([z])[:2],1))
from scipy.optimize import least_squares
P=[];pix=[];weights=[]
def add(p,q,w=3):
 P.append(p);pix.append(q);weights.append(w)
for l,q in zip(reg['local_lamps'],[(648,837),(693,799),(732,761),(769,728),(807,694),(802,862),(849,823),(891,789),(931,753),(968,727)]):add(l,q,4)
for (x,y),q in zip(reg['local_pits'],[(1120,940),(1168,982),None,(1245,914),(1283,970),None,(1355,896),(1408,947),None,(1473,878),(1513,925)]):
 if q:add([x,y,55.35],q,7)
for x,y,z,u,v,w in [(0,85,75.1,360,791,193),(-40.5,-31,55.35,1161,741,7),(36.2,-30.1,55.35,661,672,6),(13,-100,44.62,1051,567,11),(-13,-100,44.62,1197,588,11)]:add([x,y,z],(u,v),w)
for x,y,z,u,v in [(569,-1028,58,1940,525),(637,-1028,58,1609,512),(679,-1076,56,1347,408),(710,-1078,56,1218,401),(719,-1079,56,1150,394),(765,-1081,56,950,380),(869,-1084,56,525,344),(901,-1097,58,446,340)]:add([*ploc(x,y),z],(u,v),30)
P=np.array(P);pix=np.array(pix)
def proj(p,c):return project(p,c,1920,1080)
def unproj(u,v,c,h):return intersect(np.array([[u,v]])/1.5,c,h)[0]
inits=np.array([-98,174,118,-1.12,.32,24])
fun=lambda c:np.r_[((proj(P,c)-pix)/np.array(weights)[:,None]).ravel(),(c-inits)/[84,67,35,.23,.17,6]]
sol=least_squares(fun,inits,loss='soft_l1')
C=sol.x;print('pose',np.round(C,4))

def calc(q):
 for u,v,h in q:print(u,v,h,np.round(loc(*unproj(u,v,C,h)),1))
def err(anch):
 x,y,z=anch;arr=np.array([[x,y,z]])
 return np.r_[(proj(arr,C)[0]-[365,888])/[25,22],(project(arr,T)[0]-[14,131])/[23,13],(anch-[0,85,67])/[4,12,10]]
A=least_squares(err,[0,85,67]).x

# The unrestrained estimate can drift off the deck axis, so the authored model
# uses x=0 and y=79, with a platform height 80.826. It is not a geodesic observation.
survey={}
for line in (ROOT.parent/'town/source2/cmab_window.geojsonl').open(encoding='utf8'):
 row=json.loads(line);p=row['properties'];k=p['id']
 if k not in ['CMAB-576-582','CMAB-576-583']:continue
 q=Polygon([((v-27.973)*110819.015+629.21,-(u-112.857)*98386.374-727.6)for u,v in row['geometry']['coordinates'][0]])
 polygon=q.simplify(.53)
 survey[k]=dict(ring=np.asarray(polygon.exterior.coords)[:-1].round(4).tolist(),source=p,original=q.area,built=polygon.area,
    note='CMAB, Y. Zhang, H. Zhao and Y. Long, CC BY 4.0, doi:10.6084/m9.figshare.27992417. Projected and simplified.')
assert len(survey)==2
doc=dict(fit=C.tolist(),deck_unconstrained=A.tolist(),chosen=[0,79,80.826],pixels=pix.tolist(),calculated=proj(P,C).round(3).tolist(),world=P.tolist(),uncertainty=weights)
(ROOT/'review/register-plant11.json').write_text(json.dumps(doc,indent=2),encoding='utf8')
(ROOT/'tools/works11.json').write_text(json.dumps(survey,indent=1,ensure_ascii=False),encoding='utf8')
for k,v in survey.items():print(k,round(v['built'],1),round(v['source']['Height'],2))
print('view',*loc(*C[:2]),*C[2:],'fit',A)
