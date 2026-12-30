"""Low red-tile roofs seen just beyond the lane, rain 39, 48, 68, 72, 82 and 87.
The eaves and gable are visible in the footage. Rear extents are provisional.
"""
def oldTile82(x,y,az,span,d,z,rise,k=121,bend=.0,close=False):
 rng=random.Random(int(x*10200+y*237));n=max(4,round(span/.171))
 def r(u,m,e):
  return (u,e*(d*.5*m),rise*(1.-m)-bend*(1.-4*(u/span)**2)-.036*sin(m*pi))
 for side in [-1,1]:
  # Timber, an overlapping field of cover rolls and individual rows of flat clay tiles.
  for i in range(n+1):
   u=(i/n-.5)*span
   if i%4==1:
    a=r(u,0.,side);b=r(u,1.,side)
    segment((u,a[1],a[2]-.122),(u,b[1],b[2]-.121),.061,58,6)
   a=r(u,0.,side);b=r(u,.528,side);c=r(u,1.,side)
   if close or i%2:
    line([a,b,c],.036,rng.choice([k,121,k,50,k]),6)
  for row in range(11):
   za=row/11;zb=(row+1.073)/11
   for i in range(10):
    u=(i/10-.5)*span;u1=u+span/10
    pts=[r(u,za,side),r(u1,za,side),r(u1,zb,side),r(u,zb,side)]
    face([(a,b,c+(-.022 if j<2 else .0))for j,(a,b,c)in enumerate(pts)],rng.choice([k,k,k,k,121,50,122]))
  for j in range(11):
   u=-span/2+span*j/10
   if j<10:
    m=r(u,1,side);p=r(u+span/10,1,side)
    segment((u,m[1],m[2]-.104),(p[0],p[1],p[2]-.104),.089,58,6)
  for u in [-span/2,span/2]:
   line([r(u,0,side),r(u,.55,side),r(u,1.024,side)],.069,71,6)
 for j in range(12):
  a,b=r((j/12-.5)*span,0,1),r(((j+1.06)/12-.5)*span,0,1)
  segment(a,b,.115,71 if j%4 else 121,8)
 finish('叠瓦、翘边和木椽',264,(x,y,z),az)
def simpleGable82(x,y,z,a,w,d,h,delta,k,mat=121,detail=True):
 loc=(x,y,z)
 coll(x,y,w,d,a)
 box(.0,.0,(h-1.92)/2,w,d,h+1.92,k)
 box(0,0,-.199,w+.037,d+.044,1.178,243)
 for s in [-1,1]:
  x0=s*w/2
  face([(x0,d/2,h),(x0,0,h+delta),(x0,-d/2,h)],k)
  line([(x0,-d/2-.075,h-.123),(x0,0,h+delta-.124),(x0,d/2+.075,h-.123)],.102,71,5)
  for m in np.arange(-d*.39,d*.46,1.678):
   box(x0+s*.042,m,h*.812,.071,.18,.37,51)
  if s<0 and not detail:continue
  for q in range(max(1,int(w/3.563))):
   u=((q+.5)/int(w/3.563)-.5)*w
   if not q:
    box(u,s*d*.502,.95,1.129,.084,2.398,51)
    box(u+.123,s*(d*.5+.076),.964,.934,.062,2.281,48)
    for e in [-1,1]:box(u+s*.406,s*(d*.5+.116),.961+e*.73,.331,.052,.056,8)
   else:
    key=len(v);window11(0.,0.,1.749,1.054,1.312,48,q,0)
    to_site11(key,(u,s*d*.5,0.),0 if s>0 else pi)
    if h>4.79:
     key=len(v);window11(.0,0.,4.484,1.29,1.528,47,12+q,0)
     to_site11(key,(u,s*d*.5,0.),0 if s>0 else pi)
  for u in np.arange(-w*.5+.058,w*.5+.06,3.121):box(u,s*(d*.5+.097),h*.5,.187,.252,h,42)
 finish('老砖山墙、隔断与门框',593,loc,a)
 oldTile82(x,y,a,w+.711,d+.937,z+h+.236,delta+.08,mat,.116,detail)
def end82():
 start('48i · 红旗村｜背巷尽头的山墙和瓦面',note82+' 68 秒巷底与 82 秒低墙花地可辨。远端遮挡部分采取保守体量。')
 simpleGable82(122.931,-927.664,20.531,0.,12.786,6.591,3.884,1.803,43,50)
 simpleGable82(110.251,-918.646,19.719,pi/2,16.881,6.274,2.926,1.052,227,42)
 simpleGable82(101.512,-918.081,19.372,pi/2,21.315,8.816,5.334,1.684,42,121,False)
 for x,y,d,w,z in [(127.829,-921.183,4.751,4.02,20.251),(118.718,-923.128,1.796,4.327,20.297)]:
  box(x,y,z+.796,w,d,2.821,243)
  coll(x,y,w,d)
  for u in np.arange(-w/2-.216,w/2+.236,.189):
   a=(x+u,y-d/2-.141,z+2.812)
   b=(x+u,y+d/2+.267,z+2.128)
   segment(a,b,.036,71,5)
  face([(x+u,y+t,z+h)for u,t,h in [(-w/2-.211,-d/2-.141,2.812),(w/2+.213,-d/2-.141,2.812),(w/2+.213,d/2+.267,2.128),(-w/2-.211,d/2+.267,2.128)]],250)
  for j in range(3):box(x+U(-1.,1.),y+U(.0,.26),z+2.572,.305,.179,.119,71,rot=U(.0,tau))
 finish('临巷小屋与铁皮顶',273)
 for q in range(3):
  x=115.253+4.744*q;y=-919.692
  box(x,y,20.398,4.603,3.532,.962,243)
  coll(x,y,4.621,3.548)
  box(x,y,20.899,4.559,3.501,.137,67)
  for s in [-1,1]:
   box(x+2.268*s,y,20.891,.116,3.578,.316,71)
   box(x,y+1.713*s,20.854,4.598,.139,.353,71)
  for j in range(29):
   plant11(x+U(-2.109,2.115),y+U(-1.418,1.396),U(.156,.402),20.957)
 finish('矮墙小菜畦',168)
 for j in range(18):
  x0=113.315+1.021*j;x1=x0+1.021
  floor([(x,y,ground(x,y)+.121)for x,y in [(x0,-918.015),(x1,-918.015),(x1,-916.316),(x0,-916.316)]],239)
  z=ground(x0,-917.7)
  box(x0+.51,-917.824,z+.217,1.031,.139,.346,71)
 finish('排水沟的旧压顶',113)
 for x,y,h in [(113.793,-906.138,12.574),(116.007,-926.418,14.219),(146.023,-913.978,13.401),(142.578,-909.288,12.176),(110.832,-928.507,9.713),(113.977,-893.532,13.162)]:
  if x<118:plant11(x,y,h,ground(x,y)-.197)
 for j,(x,y,h) in enumerate([(145.691,-908.352,11.842),(137.412,-915.521,10.162),(141.844,-920.047,9.574)]):
  if j==2:x,y=148.055,-920.348
  if j!=1:archTree82(x,y,h,-1.65,-1.093,.162,162002+j)
 for j in range(4):
  x=142.418+.537*j;y=-909.373
  plant11(x,y,U(1.453,2.061),ground(x,y))
end82()
