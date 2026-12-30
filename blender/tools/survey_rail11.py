"""Three-view soft-constrained resection, computed solely on user video feature clicks.
Coordinates X north along the shed ridge, Y to its loading side, Z up.
No orthophoto pixel colours or map tiles in output. The outer track uses OSM 103195116.
"""
import numpy as np
from math import pi,sin,cos,tan,atan,atan2,hypot,exp
from scipy.optimize import least_squares
from pathlib import Path
import json
R=Path(__file__).resolve().parents[1]
# rough camera prior, angle in radians down from horizontal
def camera(x,y,h,X,Y,H,fov):
 return [x,y,h,atan2(Y-y,X-x),atan2(h-H,hypot(Y-y,X-x)),0.,np.radians(fov)]
cams=[camera(24,110,26,19,0,12,63),camera(-58,26,24,10,1,8,72),camera(143,3,25,-4,2,0,70)]
frame=['220957-32','220957-38','221006-54']
sizes=np.array([[1920,1080],[1920,1080],[1280,720]])
def project(p,cam,dim,keep=False):
 a=cam[3];t=cam[4];r=cam[5];f=dim[0]/(2*tan(cam[6]*.5))
 x,y,z=(np.array(p)-cam[:3]).T
 u=sin(a)*x-cos(a)*y
 A=cos(a)*x+sin(a)*y;B=A*cos(t)-z*sin(t);v=-A*sin(t)-z*cos(t)
 UV=np.column_stack((u*cos(r)-v*sin(r),u*sin(r)+v*cos(r)))
 return (UV/np.maximum(.1,B[:,None])*f+dim*.5) if not keep else (UV,B)
def back(px,py,z,cam,dim):
 a=cam[3];t=cam[4];r=cam[5];f=dim[0]/(2*tan(cam[6]*.5))
 u=(px-dim[0]/2)/f;v=(py-dim[1]/2)/f
 u,v=u*cos(r)+v*sin(r),-u*sin(r)+v*cos(r)
 d=(cam[2]-z)/(v*cos(t)+sin(t))
 u*=d;q=(cos(t)-v*sin(t))*d
 return np.array([cam[0]+q*cos(a)+u*sin(a),cam[1]+q*sin(a)-u*cos(a)])
# Metric size priors. Rail and rolling stock provide scale checks, not survey control.
names='mainL mainW cornice attic extraL whiteW lowH slope doorW doorH apron houseX houseY houseL houseW houseH housePeak'.split()
geo=np.array([41.6,13.15,11.27,.881,34.95,12.07,9.33,.746,7.46,7.73,10.4,-.9,21.,29.7,10.35,4.98,2.54])
sigma=[3.5,1.12,1.08,.55,3.35,.85,1.,.411,.99,.83,1.2,3.5,3.6,3.3,1.76,.815,.667]
initial=np.r_[np.ravel(cams),geo]
def marks(par):
 L,w,H,B,L2,w2,h,b,d,g,rail,xx,yy,m,n,a,c=par
 l=L/2;W=w/2;E=l+L2;S=w2/2
 # Eave, the nine transverse web piers, the lower shed behind it.
 A=[(l,W,H,936,536),(-l,W,H,1635,551),(l,W,0,931,718),(-l,W,0,1626,737),
 (l,S,h,932,553),(E,S,h,376,543),(E,S,4.39,377,615),(l+2,-S,h,927,534),(E+.3,-S,h+.335,405,518)]
 for j,(u,v)in enumerate([(1013,541),(1079,542),(1144,543),(1214,544),(1282,547),(1351,547),(1422,548),(1491,549),(1559,550)]):
  A.append((l-(j+1)*L*.1,W,H,u,v))
 for j,(u,v)in enumerate([(1013,638),(1078,639),(1144,640),(1214,641),(1281,642),(1352,643),(1423,643),(1492,644),(1558,645)]):
  A.append((l-(j+1)*L*.1,W,H*.443,u,v))
 # two roof edges of the separate gabled workshop
 A+= [(xx+m*.5,yy+n*.5,a,1061,756),(xx-m*.5,yy+n*.5,a,1626,779),
 (xx+m*.5,yy,a+c,1066,666),(xx-m*.5,yy,a+c,1601,680),
 (xx+m*.5,yy+n*.5,0,1064,846),(xx-m*.5,yy+n*.5,0,1619,871)]
 C=[(-l,W,H,1280,692),(-l,-W,H,1640,661),(-l,0,H+B,1462,650),(-l,-W,.08,1577,966),
 (l,W,H,907,454),(l,-W,H,1030,434),(l,0,H+B,964,423),
 (E,S,h,819,394),(E,-S,h,927,382),(E,0,h+b,878,380),(l,S,h,908,455),
 (-l-.3,d/2,g,1371,804),(-l-.3,-d/2,g,1560,779),(-l-.08,d/2,.42,1360,998),(-l-.08,-d/2,.45,1541,962),
 (xx-m*.5,yy+n*.5,a,503,837),(xx-m*.5,yy-n*.5,a,858,825),(xx-m*.5,yy,a+c,693,775),
 (xx+m*.5,yy,a+c,632,571)]
 for j,(u,v)in enumerate([(1204,654),(1142,619),(1099,590),(1053,561),(1015,538),(983,517),(958,501),(933,488),(911,474)]):
  # upper windows start immediately below the coping, not at the roof line
  C.append((-l+(j+1)*L*.1,W,H-.136,u,v))
 D=[(E,-S,h,509,281),(E,S,h,631,279),(E,0,h+b,571,274),(E,-S,.13,512,405),(E,S,.13,629,402),
 (l,-S,h,518,228),(l,S,h,617,228),(l,0,h+b,570,223),
 (l,-W,H,516,211),(l,W,H,622,211),(l,0,H+B,569,205),(-l,-W,H,528,181),(-l,W,H,605,182)]
 return [np.asarray(o)for o in (A,C,D)]
def repro(q):
 return [project(m[:,:3],a,b)-m[:,3:] for a,b,m in zip(q[:21].reshape(3,7),sizes,marks(q[21:]))]
def residual(q):
 points=repro(q);cs=q[:21].reshape(3,7)
 steps=np.tile([24.,24.,9.,.31,.19,.011,.129],3)
 pri=(q-initial)/np.r_[steps,sigma]
 # Track gauge control viewed near the bottom of 221006-54, rail centre spacing 1.51.
 guide=[]
 for x0,x1,h in [(390,420,649),(405,434,560),(419,444,491),(432,454,420)]:
  a,b=back(x0,h,.37,cs[2],sizes[2]),back(x1,h,.37,cs[2],sizes[2])
  guide+=[(np.linalg.norm(a-b)-1.51)/.132,((a+b)[1]*.5+q[31])/.55]
 return np.r_[pri,guide,points[0].ravel()/6.74,points[1].ravel()/8.31,points[2].ravel()/2.32]
if __name__=='__main__':
 q=least_squares(residual,initial,loss='soft_l1',max_nfev=381).x
 params=dict(zip(names,np.round(q[21:],4).tolist()));print(params)
 cs=q[:21].reshape(3,7)
 rows=[]
 for tag,a,err,mark in zip(frame,cs,repro(q),marks(q[21:])):
  d=np.linalg.norm(err,axis=1)
  print(tag,'pose',a.round(4),'median',round(np.median(d),2),'p90',round(np.percentile(d,90),2),'bad',[(i,x.round(1).tolist())for i,x in enumerate(err)if np.linalg.norm(x)>11])
  rows.append(dict(frame=tag,cam=a.tolist(),marks=mark.tolist(),err=err.tolist(),median=float(np.median(d)),p90=float(np.percentile(d,90))))
 for i,z,pts in [(2,.32,[(402,653),(255,650),(151,645),(66,523),(736,657),(689,445),(445,311),(450,440),(582,436)]),(2,0,[(420,320),(476,328),(511,390),(152,321),(538,498),(209,308),(868,389),(917,428),(842,480),(766,451)]),(2,6.7,[(382,253),(465,264),(472,244),(416,235)]),(0,5.71,[(339,689),(683,746),(696,767),(294,701)]),(0,0,[(326,742),(711,883),(952,969)])]:
  print(i,z,[((x,y),back(x,y,z,cs[i],sizes[i]).round(2).tolist())for x,y in pts])
 (R/'tools/railsolve11.json').write_text(json.dumps(dict(geometry=params,views=rows),ensure_ascii=False,indent=1),'utf8')
