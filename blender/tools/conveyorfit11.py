"""Joint camera and site estimate from the uncropped exterior frames recorded
at Heli. Local +X runs to the low transfer, +Y faces the bridge. South-shed
axis and width informed by HL-C9C7881E8. No reliable cadastral corner is in view.
Widths, foundation datum and longitudinal offsets have explicit metric priors.
"""
import math, numpy as np, json
from scipy.optimize import least_squares
from pathlib import Path
from math import cos,sin,pi
# 1056 x 594 keypoints. Camera yaw is relative to looking down -Y.
views=[
 (312,[7.,44.,1.21,-.261,-.231],dict(a0=[27,281],a1=[127,283],a2=[174,312],a3=[7,379],a4=[102,388],
 b0=[726,175],b1=[807,178],b2=[748,371],b3=[832,375],b4=[757,490],b5=[663,292],b6=[677,495],b7=[837,413],
 s1=[279,353],s2=[441,315],s3=[584,279],g1=[254,531],g2=[431,528],g3=[591,506],w0=[116,339],w1=[720,208],
 l0=[255,441],l1=[328,442],l2=[317,505],r0=[451,436],r1=[509,426],r2=[566,441],f0=[323,507],f1=[584,416])),
 (317,[9.,38.,1.17,-.217,-.228],dict(a0=[64,277],a1=[165,277],a2=[219,307],a3=[46,379],a4=[137,382],
 b0=[820,124],b1=[919,124],b2=[862,349],b3=[964,350],b4=[888,480],b5=[746,269],b6=[773,486],b7=[975,396],
 s1=[325,350],s2=[495,299],s3=[658,257],g1=[302,541],g2=[489,531],g3=[677,507],w0=[166,327],w1=[812,167],
 l0=[325,441],l1=[392,442],l2=[386,504],r0=[521,435],r1=[584,425],r2=[642,437],f0=[390,509],f1=[657,411])),
 (306,[1.,50.,1.142,-.679,-.113],dict(b0=[400,76],b1=[465,98],b2=[401,258],b3=[458,263],b4=[398,349],b5=[326,166],b6=[327,357],b7=[458,296],
 s2=[72,152],s3=[248,145],g3=[239,359],w1=[399,104],r1=[114,285],f1=[221,280])),
 (282,[-3.,67.,1.596,-.427,-.051],dict(b0=[440,216],b1=[482,226],s1=[96,295],s2=[238,281],s3=[343,266],w1=[440,234],
 c0=[177,284],c1=[442,288],c2=[521,318],c3=[529,456],c4=[538,383],c5=[749,384],c6=[747,455],c7=[198,454],c8=[421,314],
 chimney=[403,174])),
 (222,[-1.,63.,1.62,-.227,-.097],dict(b0=[595,255],b1=[640,263],s1=[282,349],w1=[592,272],
 c0=[323,325],c1=[610,305],c2=[713,337],c3=[742,526],c4=[750,426],c7=[338,508],c8=[584,338],chimney=[555,222])),
 (266.65,[-6.,87.,1.47,-.306,-.055],dict(b0=[449,184],b1=[484,191],s1=[187,253],s2=[289,241],s3=[365,230],w1=[447,201],c0=[330,274],c1=[470,275],c2=[511,291],c5=[623,319],c6=[623,361],c7=[333,355],c8=[459,291],chimney=[406,124],
 d0=[86,330],d1=[396,341],d2=[654,341],d3=[889,334],d4=[80,438],d5=[405,376],d6=[635,379],d7=[902,473]))]
def expand(o):
 g={};w,z,h,B,t,u,m,aw,ad,bw,bd,F=o['span']
 # Rear roof steps down beyond the hopper. b7 is the beam-to-column joint.
 # Corridor measured at three bents. Visible front face, not the centre line.
 a=w*.5;b=-a
 def X(x):return z+(h-z)*(.5-x/w)
 g.update(a0=(a+aw,2.6,t),a1=(a,2.6,t),a2=(a,2.6-ad,t),a3=(a+aw,2.6,z-.04),a4=(a,2.6,z-.04),
 b0=(b,2.76,B),b1=(b-bw,2.76,B),b2=(b,2.76,u),b3=(b-bw,2.76,u),b4=(b,2.76,m),b5=(b,2.76-bd,B-o['rearDrop'][0]),b6=(b,2.76-bd,m),
 b7=(b-bw,2.76,u-2.7),w0=(a,1.7,z+F),w1=(b,1.7,h+F))
 for j in (1,2,3):
  k=w*(.5-j/4)
  g['s'+str(j)]=(k,1.7,X(k)+.361)
  g['g'+str(j)]=(k,1.512,(j-2)*m*.411)
 x,y,z,dx,dy,dz,r,rh,rx,ry,rz=o['back']
 g.update(l0=(x+dx*.5,y,z),l1=(x-dx*.5,y,z),l2=(x-dx*.5,y,dy),f0=(x-dx*.5,y,dy+1.46),
 f1=(rx,ry,rz),r0=(r+rh*.5,dz,-.993+o['roof'][0]),r1=(r,dz,o['roof'][0]),r2=(r-rh*.5,dz,o['roof'][0]-1.19))
 x,y,a,z,d,w,H,L,s,l=o['gate']
 def gate(u,v,k):return x+u*cos(a)-v*sin(a),y+v*cos(a)+u*sin(a),k+z
 g.update(c0=gate(w,.963,H),c1=gate(-.2,.963,H),c2=gate(-s,.394,l),c3=gate(-s-.163,.308,0),c4=gate(-s-.422,.12,2.086),c5=gate(-s-L,0,2.086),c6=gate(-s-L,0,0),c7=gate(w-.216,.121,0),c8=gate(.269,.363,l))
 x,y,a,w,t,h,b=o['bridge']
 def lane(q,v,k):return x+q*cos(a)-v*sin(a),y+v*cos(a)+q*sin(a),b+k
 for j,(i,l)in enumerate([(1,1),(1,0),(-1,0),(-1,1)]):
  g['d'+str(j)]=lane(i*(w*.5+.137),t*l,h)
  g['d'+str(j+4)]=lane(i*(w*.5+.21),t*l,.021)
 g['chimney']=o['chimney']
 return g

values=dict(span=[[47.8,9.483,17.71,22.114,15.903,8.56,1.55,6.25,6.1,5.762,16.947,3.21],
 [3.,1.385,1.869,1.969,1.543,.919,.672,.727,1.,.697,1.91,.268]],
 back=[[17.,-49.,8.083,8.,-.687,-85.,-9.,27.,-20.,-49.,12.155],[10.,20.,2.3,1.5,1.4,19.,15.,2.28,10.,18.,2.]],
 rearDrop=[[4.816],[1.112]],roof=[[14.527],[2.1]],gate=[[-5.,52.,-.295,.66,4.389,7.859,4.935,6.234,2.756,4.013],[9.,9.,.645,.858,.4,.86,.41,.614,.447,.372]],
 bridge=[[-6.,65.,-.328,6.8,14.,1.022,.54],[9.,9.,.455,.664,2.88,.106,.676]],
 chimney=[[-58.,-70.,42.],[57.,58.,10.]],focal=[[727.,727.],[106.,136.]])
def unpack(p):
 o=dict(zip(values,np.split(p[:num],np.cumsum([len(v[0])for v in values.values()])[:-1])))
 return o,p[num:].reshape(-1,6)
num=sum(len(a[0])for a in values.values())
P=np.r_[sum([a[0]for a in values.values()],[]),sum([a[1]+[.0]for a in views],[])]
S=np.r_[sum([a[1]for a in values.values()],[]),sum([[21,17,.54,.291,.201,.025]if i in [2,3,4,5]else[12,15,.446,.352,.166,.024] for i in range(len(views))],[])]
def residuals(p):
 o,C=unpack(p);g=expand(o)
 for j,((sec,_,px),(x,y,z,a,e,r))in enumerate(zip(views,C)):
  a-=pi/2
  for k,(u,v)in px.items():
   X,Y,Z=g[k];X-=x;Y-=y;Z-=z
   t=X*cos(a)+Y*sin(a)
   f=o['focal'][int(j>2)]/max(.498,t*cos(e)-Z*sin(e))
   h=(X*sin(a)-Y*cos(a))*f;d=-(Z*cos(e)+t*sin(e))*f
   yield j,k,cos(r)*h-sin(r)*d+528-u,sin(r)*h+cos(r)*d+297-v
def score(p):
 o,C=unpack(p);Q=[]
 for j,k,a,b in residuals(p):
  w=.279 if k[0] in 'rlf' or k in ['b4','b6','b7','a2','c5','d4','d7'] else (.579 if k=='b5' or k.startswith('g') else 1.)
  if k=='c5' and j==4:continue
  Q.extend((w*a,w*b))
 # Ground cameras between two checkpoints, no assumption of exact distance.
 # The cut through the old door places 306 just beyond the guard bay.
 # A small positional observation removes the perspective ambiguity between
 # the two main tower edges when the left tower is out of shot.
 dx,dy=C[2,:2]-o['gate'][:2];a=o['gate'][2]
 Q.extend([(cos(a)*dx+sin(a)*dy+3.508)*19.,(-sin(a)*dx+cos(a)*dy+2.09)*12.])
 Q.extend([4.*(C[1,2]-C[0,2]),4.*(C[2,2]-C[0,2]),(C[4,2]-o['gate'][3]-1.49)*9,(C[3,2]-o['gate'][3]-1.554)*9,(C[5,2]-o['bridge'][6]-1.479)*9])
 return np.r_[Q,4.347*(p-P)/S]
p=least_squares(score,P,loss='soft_l1',f_scale=6.144,max_nfev=260).x
o,cam=unpack(p)
geo={k:v.round(6).tolist() for k,v in o.items()}
print({k:v.round(2)for k,v in o.items()})
data=dict(geometry=geo,cameras=[])
for j,((sec,_,px),c)in enumerate(zip(views,cam)):
 errors={k:round(math.hypot(a,b),2)for i,k,a,b in residuals(p) if i==j and not(k=='c5' and i==4)}
 m=float(np.median(list(errors.values())))
 c[3]-=pi/2
 data['cameras'].append(dict(clip='iron',sec=sec,relative=c.round(6).tolist(),zoom=round(o['focal'][int(j>2)]/528,6),fit=errors,median=m,frameWidth=1056))
 print(sec,c.round(3),'median',m,sorted(errors.items(),key=lambda a:-a[1])[:4])
from worksframe11 import transformShots
transformShots(data)
Path(__file__).with_name('conveyor11.json').write_text(json.dumps(data,indent=1),encoding='utf8')
