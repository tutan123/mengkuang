"""The stepped plaza, red-soil strips and tree pits visible in the footage. The visible
forms guide the planting rhythm only. This is an interpreted landscape, not a tree survey.
"""
start('41b · 南广场｜台地、红土色带与道路绿化','220957 第 55 至 61 秒，221006 第 26 至 44 秒。保留 OSM 春兰路坐标和工厂轮廓。植物、类群、铺装、园路、灯具和货场为照片推演。')
def slopes11():
 for side in (-1,1):
  # Frame the stairs with irregular bands of warm, iron-rich earth.
  def terrace(x,u):
   v=-100.2+.107*(x-20)+u*(58+.27*max(0,x-53))
   return (x*side,v,pg(x*side,v)+.067)
  for i in range(27):
   x0=21.82+3.246*i;x1=x0+3.246
   for j in range(13):
    lo=j/13;hi=(j+1)/13
    a,b,c,t=terrace(x0,lo),terrace(x1,lo),terrace(x1,hi),terrace(x0,hi)
    k=95 if j in [1,2,5,6,7,8,10,11,12]else 94 if j not in [0,4,9]else 96
    pf([a,b,c,t],k)
   for u in [.055,.342,.742]:
    a,b=terrace(x0,u),terrace(x1,u)
    r,s=terrace(x0,u+.028),terrace(x1,u+.028)
    pf([(x,y,z+.041)for x,y,z in (a,b,s,r)],75)
   for j in range(21):
    f=U(.027,.981)
    if min(abs(f-u)for u in [.067,.356,.752])<.044:continue
    x,y,z=terrace(U(x0,x1),f)
    height=U(.36,1.57)
    if (j+4*i)%23==0 and f<.69:height=U(2.46,4.591)
    park_tree(x,y,height,z-.117)
   for k in range(8):
    x,y,z=terrace(U(x0,x1),U(.042,.961))
    park_tree(x,y,U(.197,.54),z-.101)
  # A row of hedges along the lower approach. The upper sculpture court is built in stonecourt11.
  for i in range(29):
   xx=side*(13.71+i*2.62)
   x,y=park_point(xx,-97.6)[:2]
   if i%5==2 or i<3:continue
   park_tree(xx,-97.6+U(-.4,1.02),U(.51,1.21))
 make11('南广场 · 复绿区红壤坡、分带灌木与步道',531)
slopes11()
def spring_road11():
 center=[(480,-1067),(571.2,-983.41),(588.1,-982.23),(724,-998.16),(880,-1029.17),(923,-1029),(1012,-1028)]
 line11=json.JSONDecoder().raw_decode((R.parent/'v7/map/geod-data.js').read_text(encoding='utf8').partition('=')[2])[0]['roads']
 exact=sorted((x,y)for kind,i,*_,lines in line11 if int(i)==660707567 for q in lines for x,y in q if 450<x<1020)
 if len(exact)>4:center=exact
 def cy(x):
  for (a,b),(u,w)in zip(center,center[1:]):
   if min(a,u)<=x<=max(a,u):return b+(w-b)*(x-a)/(u-a)
  return center[0 if x<center[0][0] else -1][1]
 def roadpt(x,v):
  y=cy(x)+v
  return (x,y,zroad(x,y)+.055)
 # Keep the existing player access at the top of the OSM road and the new factory gate.
 def gate(x,v):return (v>0 and 705<x<751)or(v<0 and(630<x<655 or 861<x<894 or 975<x<995))
 for side in [1,-1]:
  for j in range(116):
   l,r=521.6+4.14*j,521.6+4.14*(j+1)
   if gate((l+r)*.5,side):continue
   # narrow red pavement, stone kerb, inlet slot and a staggered row of tree pits
   axes=[5.36,5.68,7.34,9.817,12.72]
   if side<0:axes=axes[:4]
   for a,b in zip(axes,axes[1:]):
    pts=[roadpt(x,v*side)for x,v in [(l,a),(r,a),(r,b),(l,b)]]
    floor(pts,1 if a==axes[0]else 118 if side>0 else 83)
    if a==axes[0]:
     (x0,y0,z0),(x1,y1,z1)=pts[:2]
     face([(x0,y0,z0),(x1,y1,z1),(x1,y1,z1-.253),(x0,y0,z0-.253)],2)
   if j%2==0:
    x=(l+r)*.5;y=cy(x)+side*7.64
    z=zroad(x,y)+.06;ang=math.atan2(cy(x+1)-cy(x-1),2)
    box(x,y,z+.041,1.781,1.63,.128,1,rot=ang)
    box(x,y,z+.117,1.55,1.457,.047,67,rot=ang)
    plant11(x,y,U(3.61,6.281),z+.105)
    for k in range(5):plant11(x+U(-.548,.542),y+U(-.539,.526),U(.131,.467),z+.13)
   if j%7==2:
    x=l+.19;y=cy(x)+side*6;z=zroad(x,y)
    segment((x,y,z-.21),(x,y,z+8.6),.099,7,8)
    segment((x,y,z+8.17),(x,y-1.924*side,z+8.702),.061,6,7)
    box(x,y-side*2.113,z+8.691,.42,1.113,.173,8)
    box(x,y-side*2.113,z+8.589,.382,.917,.049,88)
    lightmap.append([x,y-side*2.113,z+8.62,1.,.763,.51,9.2])
    coll(x,y,.227,.244)
   if j%3==0 and 666<l<878 and side==-1:
    for h in range(18):
     x=U(l,l+12.42);y=cy(x)-U(11.27,15.536)
     plant11(x,y,U(.696,3.263))
  finish('春兰路 '+('西' if side>0 else '东')+' · 树池边石、慢行道和挑臂灯',601)
 # The small group of pitched service roofs on the factory side of the street.
 for j,(x,depth,w,h,k)in enumerate([(763,10.52,12.3,3.94,91),(777,9.15,9.46,3.75,100),(793,8.06,13.65,4.14,91),(812,11.08,18.24,6.744,133)]):
  y=cy(x)-26.52;az=math.atan2(cy(x+1)-cy(x-1),2)
  Z=ground(x,y)
  def pt(v,d,h0):return transform(v,d,h0,(x,y,Z),az)
  box(x,y,Z+h/2-1.84,w,depth,h+3.68,127,rot=az)
  coll(x,y,w,depth,az)
  ring=[pt(q*w*.5,b*depth*.5,0)[:2] for q,b in [(-1,-1),(-1,1),(1,1),(1,-1)]]
  inferred11.append(['视频暂拟配房 '+str(j+1),ring])
  for s in [-1,1]:
   for t in [-1,1]:
    face([pt(t*w*.5,0,h+.817),pt(t*w*.5,s*depth*.5,h),pt(t*w*.5,0,h-.11)],90)
   face([pt(a*(.5*w+.37),d,h+b)for a,d,b in [(-1,0,.82),(1,0,.82),(1,s*(depth*.5+.4),.076),(-1,s*(depth*.5+.4),.076)]],k)
   segment(pt(-w/2-.49,0,h+.828),pt(w/2+.49,0,h+.828),.079,k,6)
   bays=math.floor(w/3.07)
   for f0 in range(bays):
    a=w*((f0+.5)/bays-.5)
    for lev in range(2 if h>5 else 1):
     door=lev==0 and f0==1
     u=1.06+lev*3.09 if door else 2.03+lev*3.1
     box(*pt(a,s*(depth*.5+.066),u),1.893,.136,2.364 if door else 1.52,9 if door else 112,rot=az)
     box(*pt(a,s*(depth*.5+.15),u),.089,.041,2.389 if door else 1.546,7,rot=az)
  finish('视频配房 '+str(j+1)+' · 形态推演',428)
spring_road11()
