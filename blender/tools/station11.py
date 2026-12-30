"""Heling locomotive shed / loading yard. Integrated provisional site, in town coordinates.
3 filmed shots + gauge/roof priors (survey_rail11.py). Not a surveyed railway plan.
Articulated scenery remains separate from the archived local-coordinate study in scene 09.
"""
from terrain11 import G as station_dem
def build_yard11():
 global station11
 rnd=random.Random(917512)
 noise=rnd.uniform;pick=rnd.choice
 O=(-1307.40,-513.20,-1.714);A=.4329
 co,si=cos(A),sin(A)
 measured=json.loads((R/'tools/railsolve11.json').read_text('utf8'))
 estimates=measured['geometry']
 # Align the outer track to the OSM tangent, not the roof, which is offset from it.
 L=estimates['mainL']/2;W=estimates['mainW']/2;H=estimates['cornice'];B=estimates['attic']
 S=estimates['whiteW']/2;E=L+estimates['extraL'];HB=estimates['lowH']
 legend='V8 推定位置 · 由 OSM 103195116 股道中心与公开影像的相对朝向复核。视频 220957 32、38 秒，221006 54 秒联合拟合。非测绘坐标。'
 station11=dict(pose=[*O,A],dimensions=estimates,status='影像推定',osm=103195116,plan=[])
 def gp(x,y,z=0):return (O[0]+co*x-si*y,O[1]+si*x+co*y,O[2]+z)
 def here(x,y):
  x-=O[0];y-=O[1];return (co*x+si*y,-si*x+co*y)
 def end(label,far=287,smooth=0):finish(label,far,O,A,smooth)
 def wall(x,y,u,w,a=0):coll(*gp(x,y)[:2],u,w,a+A)
 def note(name,x,y,w,d,h,a=0):
  wall(x,y,w,d,a);station11['plan'].append([name,w,d,h,solids[-1]])
 def flag(t,x,y,z,w,h,k,a=0):lettering(t,*gp(x,y,z),w,h,k,A+a,.019,107)
 def plane(pts,k):
  for j in range(1,len(pts)-1):
   tri=[pts[0],pts[j],pts[j+1]]
   face(tri,k)
   tops.append([[round(float(u),4)for u in gp(*point)]for point in tri])
 def bed(x,y,u,w,z,k,steps=1,walk=True):
  for j in range(steps):
   a=x+(u-x)*j/steps;b=x+(u-x)*(j+1)/steps
   q=[(a,y,z),(b,y,z),(b,w,z),(a,w,z)]
   if walk:plane(q,k)
   else:face(q,k)
 def green(x,y,h,z=None):
  if z is None:z=ground(*gp(x,y)[:2])-O[2]
  sprouts.append([round(float(w),4)for w in (*gp(x,y,z-.041),h)])
 def lamp(x,y,z,r=9):lightmap.append([*gp(x,y,z),.949,.721,.456,r])
 def polybeam(a,b,width,h,k):
  x,y,z=a;u,w,l=b;t=Vector(b)-Vector(a)
  side=t.cross(Vector((0,0,1))).normalized()*(width*.5);up=side.cross(t).normalized()*(h*.5)
  p=[[Vector(pt)+side*e+up*g for e,g in [(1,1),(-1,1),(-1,-1),(1,-1)]]for pt in [a,b]]
  grid(p,k,True);face(p[0],k);face(p[1],k)
 def deck(x,y,w,d,z,h,k):
  box(x,y,z-h*.5,w,d,h,k)
  q=[(x-w/2,y-d/2,z),(x+w/2,y-d/2,z),(x+w/2,y+d/2,z),(x-w/2,y+d/2,z)]
  for j in [1,2]:tops.append([[round(float(c),4)for c in gp(*q[i])]for i in [0,j,j+1]])
 def track(x,lane):
  if lane==6:return 43.72-.421*x+.000667*(x-33)**2
  if lane==5:return 0.
  aim=[-33.775,-27.53,-22.38,-17.177,-10.115][lane]
  bend=.000954*max(0.,x-44.)**2+.000866*max(0.,-x-9.21)**2
  # Outer rails stay nearly straight until the long south curve.
  return aim+bend
 def grade():
  # Preserve unmodified samples in d.adjust for the overhead survey layer.
  for j in range(105,125):
   for i in range(344,370):
    x,y=here(i*25-10200,j*25-3350)
    d=max(-x-143,x-165,-y-73,y-59,0)
    if d>31:continue
    t=min(1.,d/31);u=t*t*(3.-2*t)
    old=station_dem[j,i]
    h=(1-u)*(O[2]-.052)+u*old
    if abs(h-old)<.001:continue
    adjust.append([j*937+i,round(float(h),4),round(float(old),4)])
    station_dem[j,i]=h
  for i in range(13):
   for j in range(5):
    x=-120+i*20;y=-54+j*20
    bed(x,y,x+20,y+20,.0,201 if j>2 else 202)
  bed(-121,-45.6,139,-37.8,.084,105,25)
  bed(-110,-38.11,137,-37.48,.127,3,25)
  bed(-70,-8.719,60.46,-5.96,.14,2,20)
  bed(-26,-6.44,-20.6,12.21,.117,3,3)
  bed(58.2,-6.47,67.31,11.47,.114,3,3)
  for j in range(61):
   x=-63+j*2.004
   box(x,-7.319,.142,.016,2.794,.017,72)
  for x in [-111,-59.4,72.86]:
   bed(x-2,-38.42,x+2,3.1,.316,2)
   for y in [-37.66,2.53]:bed(x-2,y-.82,x+2,y+.82,.186,75)
  for i in range(116):
   x=-104+i*2.04;box(x,-37.72,.193,2.02,.177,.249,3 if i%13 else 2)
  end('站场基底、平过道和站前路',687)
 def window(x,y,z,w,h,n,m,side,barred=False,dark=False,blue=False):
  # Film shows deep recesses, separate top hoppers, occasional broken panes.
  framek=184 if blue else 191 if dark else 8
  box(x,y-.161*side,z,w+.045,.043,h+.063,51)
  for i in range(n):
   for j in range(m):
    u=x-w/2+(i+.5)*w/n;r=z-h/2+(j+.5)*h/m
    if not blue and not barred and rnd.random()<(.23 if dark else .058):continue
    k=pick((112,114,11))if blue else pick((198,198,113,78,198,198))if dark else pick((131,113,198,198,78))
    box(u,y-.108*side,r,w/n-.031,.019,h/m-.027,k)
  for i in range(n+1):
   box(x-w*.5+w*i/n,y-.085*side,z,.057 if i%3==0 else .036,.084,h+.13,framek)
  for j in range(m+1):
   box(x,y-.073*side,z-h*.5+h*j/m,w+.08,.075,.069 if not j%m else .037,framek)
  box(x,y+.051*side,z-h/2-.092,w+.291,.309,.119,199 if not dark else 71)
  for s in [-1,1]:box(x+s*(w/2+.049),y-.145*side,z,.112,.34,h+.22,179 if not blue else 183)
  if barred:
   for t in range(1,int(w/.127)):box(x-w*.5+t*.127,y+.052*side,z,.019,.027,h,8)
   for t in (-1,1):box(x,y+.056*side,z+t*h*.232,w+.127,.024,.039,8)
 def main_hall():
  start('46a · 鹤岭老站｜八开间钢窗机库',legend+' 主库正立面特征取自 220957 第 38、43 秒。')
  note('八开间机库',0,0,2*L+.26,2*W+.391,H+B+.713)
  for e in [-1,1]:
   # Curtain walls carry actual openings behind the independently modelled jambs.
   pitch=2*L/10
   for j in range(11):
    x=-L+j*pitch
    box(x,e*(W+.014),H/2,.436,.566,H+.193,180 if e<0 else 182)
    if j%3==0:
     k=x+.315 if j!=10 else x-.311
     line([(k,e*(W+.321),H-.116),(k,e*(W+.341),.494),(k,e*(W+.503),.268)],.079,191,8)
     for t in range(6):box(k,e*(W+.342),.749+t*1.864,.201,.252,.068,8)
    if j==10:continue
    u=x+pitch/2;y=e*(W-.106)
    if j in [0,9]:
     box(u,y,H*.5,pitch-.19,.439,H,179 if j else 181)
     box(u,y+e*.24,.299,pitch-.21,.071,.688,180);continue
    for h0,h1 in [(-.11,1.138),(3.698,4.612),(7.903,8.862),(10.106,H)]:
     box(u,y,(h0+h1)/2,pitch-.119,.432,h1-h0,pick((179,181,179)))
    for z,w,h,n,m in [(2.418,2.296,2.56,5,4),(6.257,2.545,3.292,4,4),(9.484,2.062,1.244,5,2)]:
     for s in [-1,1]:
      b=(pitch-.169-w)/2
      box(u+s*(w+b)*.5,y,z,b,.431,h,179 if j%4 else 182)
     window(u,e*(W+.084),z,w,h,n,m,e,barred=e<0 and z==2.418,dark=e<0 or j<=4)
    box(u,e*(W+.124),.268,pitch-.139,.044,.597,180)
   for z in [4.041,8.377,H-.18]:
    box(0,e*(W+.294),z,2*L+.114,.316,.183,71)
    if z<H-1:box(0,e*(W+.324),z+.123,2*L+.184,.483,.075,49)
   for i in range(26):
    a=-L-.33+i*(2*L+.66)/26;b=a+(2*L+.66)/26
    face([(a,0,H+B),(b,0,H+B),(b,e*(W+.42),H+.07),(a,e*(W+.42),H+.07)],123 if i%5 else 122)
    segment((a,0,H+B+.037),(a,e*(W+.42),H+.107),.024,191,5)
   box(0,e*1.194,H+B+.17,2*L*.782,.192,.727,181)
   box(0,e*.692,H+B+.671,2*L*.792,1.496,.145,49)
   for j in range(23):box((j-11)*L*.065,e*1.31,H+B+.207,L*.059,.117,.31,9)
  for e in [-1,1]:
   x=e*L;w=estimates['doorW'];z=estimates['doorH']
   for s in [-1,1]:
    u=(W-w*.5)*.5
    box(x,s*(w*.5+u),H*.5,.446,u*2,H,181)
   box(x,0,(H+z)*.5,.446,w,H-z,179)
   face([(x+e*.23,-W-.114,H-.01),(x+e*.23,W+.114,H-.01),(x+e*.23,0,H+B)],181)
   box(x+e*.107,0,z+.28,.571,w+1.61,.576,71)
   box(x-e*.23,0,z*.5,.15,w+.4,z+.232,51)
   for j in range(4):
    y=(j-1.5)*w/4
    box(x-e*.052,y,z*.5,.127,w/4-.04,z,196)
    for t in range(12):box(x+e*.051,y+(.5-t/11)*w*.245,z*.38,.046,.031,z*.733,84)
    for t in [.218,2.871,5.542,z-.201]:box(x+e*.091,y,t,.103,w*.246,.146,84)
    for t in [-1,1]:
     box(x+e*.051,y+t*w*.054,z-1.083,.059,w*.095,1.512,198)
     for g in range(5):box(x+e*.092,y+t*w*.054,z-.512-.267*g,.057,w*.097,.044,85)
    for h in [.662,5.25]:box(x+e*.151,y+w*.11,h,.105,.25,.13,8)
  end('钢窗、锈色砖墩与四扇红折门',652)
 def extension():
  start('46b · 鹤岭老站｜白顶检修跨与外接配房',legend+' 辅跨一侧为上气窗及下铁栅，见 221002 第 13 秒。')
  note('白顶检修跨',(E+L)/2,0,E-L,2*S+.62,HB+.63)
  for e in [-1,1]:
   y=e*S
   for j in range(10):
    x=L+(E-L)*j/9
    box(x,y+e*.152,HB*.5,.394,.514,HB+.106,182)
    if j==9:continue
    u=x+(E-L)/18
    box(u,y,HB/2-.046,(E-L)/9-.129,.316,HB,182 if e<0 else 199)
    window(u,y+.331*e,HB-1.491,2.46,1.308,7,2,e,dark=True)
    if j%3!=2 or e>0:window(u,y+.315*e,2.381,1.333,2.354,3,4,e,True,True)
    box(u,y+e*.164,.246,(E-L)/9-.116,.045,.537,180)
   box((E+L)*.5,y+e*.112,HB-.503,E-L+.32,.246,.288,71)
   for p in range(128):
    x=L+p*(E-L+.46)/128
    polybeam((x,0,HB+.561),(x,e*(S+.504),HB),.301,.107,200)
    segment((x,0,HB+.636),(x,e*(S+.51),HB+.073),.038,134,6)
   box(E,e*(S+2.26)*.5,HB*.5,.31,S-2.26,HB,181)
  box(E,0,(6.664+HB)*.5,.31,4.52,HB-6.664,182)
  face([(E+.147,-S,HB),(E+.147,0,HB+.556),(E+.147,S,HB)],180)
  box(E-.157,0,3.334,.121,4.51,6.668,191)
  for t in range(19):box(E-.08,-2.15+t*.239,3.326,.049,.03,6.31,32)
  for e in [-1,1]:
   segment((E+.31,e*2.538,-.02),(E+.31,e*2.538,6.982),.079,191,8)
   box(E+.273,e*2.532,6.741,.243,.321,.071,44)
  box(E+.063,0,6.83,.52,6.3,.463,71)
  for u,x,y,h in [(-.97,L-.1,W,4.338),(L+.2,E-1.21,S,4.119)]:
   width=x-u;d=11.83-y;b=(u+x)/2
   note('检修间附房',b,y+d/2,width,d,h)
   box(b,y+d/2,h/2-.026,width,d,h,181)
   box(b,y+d/2,h,width+.554,d+.37,.176,123)
   for t in np.arange(u,x,1.67):box(t,y+d/2,h+.104,.041,d+.34,.059,3)
   for j in range(int(width/3.941)):
    a=u+2.032+3.943*j
    if j%5==3:
     box(a,11.932,1.526,1.774,.265,3.049,191);box(a,11.965,1.563,.061,.272,3.09,8)
    else:window(a,12.04,2.05,1.565,2.314,3,4,1,True,True)
  end('白顶九格气窗、铁栅、墙脚和配房',466)
 grade();main_hall();extension()
 for name in ['yardrails11','yardplatform11','yardwork11','yardengine11','yardstock11','yardtown11','yardhoist11','yardlink11','highdeck11','outerroad11']:
  script=R/'tools'/(name+'.py')
  if script.exists():
   module={**globals(),**locals()}
   exec(compile(script.read_text('utf8'),str(script),'exec'),module)
 (R/'tools/stationplan11.json').write_text(json.dumps(station11,ensure_ascii=False,indent=1),'utf8')
build_yard11()
