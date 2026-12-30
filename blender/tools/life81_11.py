"""Entrance-scale props. Refer to the 25 s, 28 s and 30 s keyframes."""
start('47e · 红旗 81｜门廊生活设施',rainRef11+' 桶身、棚布、车辆组与管线参照 25~30 秒的窗下轮廓和分布。车款与贴花推定。')
courtyardMopeds11=[]
def litter11(x,y,z,r,k,w=.594):
 mark=len(v)
 # Slide-on lid, handles, wheels and tapered household body.
 p=[]
 for h,l in [(.084,.517),(.173,.514),(.711,.61),(.874,.64)]:
  p.append([(e*w*l*.778,s*l*.5,h)for e,s in [(-1,-1),(1,-1),(1,1),(-1,1)]])
 grid(p,k,True)
 box(0,0,.898,w+.059,.681,.071,k)
 box(0,.04,.942,w*.861,.476,.055,k)
 box(0,.331,.622,.216,.012,.196,4)
 for j in range(3):box(0,.343,.69-j*.031,.171,.018,.013,k)
 for e in [-1,1]:
  box(e*w*.353,-.309,.927,.076,.091,.157,8)
  segment((e*w*.263,-.223,.117),(e*w*.48,-.223,.117),.114,41,11)
  box(e*w*.382,.329,.717,.034,.039,.25,k)
 segment((w*.49,-.359,.966),(-w*.49,-.359,.966),.026,9,7)
 to_site11(mark,(x,y,z),r)
 coll(x,y,w,.626,r)
def tarpaulin11(x,y,z,angle,k,seed=1,w=.926):
 # Tent-like stretch with gravity folds between handlebar, mirrors and pillion.
 mark=len(v)
 p=[];rng=random.Random(seed)
 for j in range(17):
  a=-1.035+j*.128
  b=.197+.265*math.sin(pi*(j+.55)/17)**.51
  h=curve([(-1.13,.369),(-.807,1.022),(-.624,1.097),(-.113,.964),(.38,1.35),(.6,1.38),(.83,1.126),(1.04,.491)],a)
  q=[]
  for i in range(15):
   t=(i/7-1);tt=t*1.49
   ripple=.021*sin(3.5*j+.319*i+.127*math.cos(j))+.007*sin(2.35*i+1.97*j)
   q.append((a+ripple,(b*math.sin(tt)+ripple)*w,(.143+h*max(.0,1.-abs(t)**2.753)**.635)+.04*sin(j*.639+1.78*i)*abs(t)))
  p.append(q)
 grid(p,k);face(p[0],k);face(p[-1],k)
 for side in [0,14]:line([s[side]for s in p],.012,7,4)
 for i in [-.657,.713]:
  segment((i,-.078,.236),(i,.078,.236),.237,41,12)
 to_site11(mark,(x,y,z),angle);coll(x,y,1.914,.637*w,angle)
def potHome11(x,y,z,rad,h,k):
 rows=[]
 for a,r0 in [(0,.724),(h*.79,.915),(h*.846,1.034),(h,1.026),(h,.86),(h*.836,.836)]:
  rows.append([(x+rad*r0*cos(t),y+rad*r0*sin(t),z+a)for t in np.arange(13)*tau/13])
 grid(rows,k,True);face(rows[-1],67);plant11(x,y,rad*2.631,z+h*.82)
def portLife81():
 q=courtyardFloor11
 for i,(u,d)in enumerate([(-3.591,.851),(-4.331,.888),(2.264,1.047)]):
  litter11(*q(u,d),-1.584+i*.094,[24,39,46][i])
 tarpaulin11(*q(-2.523,2.284),-.343,59,582)
 tarpaulin11(*q(2.699,-13.613),1.67,9,138)
 for u,t,a in [(3.651,1.496,.632),(4.607,1.453,.819),(-9.006,1.351,.931)]:
  x,y,z=q(u,t);heroBikes11.append([x,y,a]);coll(x,y,1.71,.577,a)
 for u,t,a,style in [(6.059,2.185,.192,2),(7.273,2.216,.397,5),(-6.777,1.88,3.816,1)]:
  x,y,z=q(u,t);courtyardMopeds11.append([x,y,a,style]);coll(x,y,1.951,.627,a)
 for u,t,r,h in [(2.033,-2.807,.182,.27),(-5.086,.577,.221,.386),(5.217,.472,.298,.42),(-3.527,-14.038,.529,.628),(-4.783,-14.119,.393,.42),(2.829,-14.913,.474,.461)]:
  potHome11(*q(u,t),r,h,45)
 # Full-depth bulletin panels and a smaller AC drip hose.
 for u in [2.309,-2.296]:
  b81(u,.039,1.53,.71,.248,2.326,226)
  b81(u,.169,1.677,.501,.055,.791,7)
  b81(u,.201,1.674,.46,.02,.752,57)
  for i in range(2):
   for j in range(2):
    b81(u+i*.204-.103,.214,1.813-.316*j,.186,.01,.288,237)
    for l in range(7):b81(u+i*.204-.103,.222,1.928-.316*j-l*.029,.149,.009,.01,6 if l else 45)
  c81(u,.05,.667,.255)
 for a in [2.056,-2.062]:
  b81(a,.055,2.86,.379,.221,.141,7);b81(a,.189,2.849,.277,.064,.064,23)
  lightmap.append([*w81(a,.427,2.763),.79,.91,1.,2.768])
 for u in [-7.043,-2.703,2.228,7.498]:
  wire81([(u,1.076,4.727),(u+.016,1.088,4.43),(u+.289,1.088,4.408),(u+.348,1.088,3.647)],.021,8,5)
  b81(u+.348,1.074,3.626,.119,.145,.111,7)
 for j in [0,1]:
  x=-6.37 if j else -2.349;X=x-(4.86 if j else 4.02)
  wire81([(x+(X-x)*t,.51+.54*sin(t*pi),5.306-.454*j-.692*sin(t*pi)) for t in np.linspace(0,1,11)],.019,9,5)
 def roof(u,d,h,w,l):
  for j in range(round(w/.119)):
   a=u-w/2+j*.119
   for s in range(2):
    f81([(a+.0595*(s+r),d+l*t,h-.073*t+.028*((s+r)%2))for t,r in [(0,0),(1,0),(1,1),(0,1)]],233,False)
  for i in [-1,1]:
   a=u+i*(w/2-.147)
   b81(a,d+l-.082,h*.48,.076,.079,h,71)
   c81(a,d+l-.08,.12,.12)
  b81(u,d+l,h-.094,w+.065,.106,.176,233)
  b81(u,d+l*.46,h-.139,w+.034,.076,.111,8)
 roof(-10.56,.066,3.374,6.423,4.364)
 finish('门前垃圾桶、盆栽、篷布与蓝铁皮雨棚',102,smooth=1)
portLife81()
