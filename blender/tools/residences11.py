"""Individual facades, geared to the close approach. Leave the source building interior
and every surveyed corner unchanged. Dressing follows video types, not resident records."""
hero11={
 '6A3504266':(154.4,-464.5),'7ECB37167':(152.4,-409.2),'0C4401790':(109.9,-414.3),
 'CF236E58A':(112.5,-467.1),'E88F9BCA9':(-595.2,-592.6),'23C63A512':(-243,-308.1),
 '8CC2BF3B6':(-210.6,-244.1),'23DCAF857':(-190,-249),'CE83BF323':(-190.2,-312.4),
 '7F9DDDF08':(-204.7,-310.7),'9EE4EB970':(-204.7,-366.9),'05E95D38D':(-131.1,-727.85),
 'EC9FA1BC4':(-561.5,-666.6),'329BAF397':(-116,-363),
 '145A53A96':(98,-590),'F1586B160':(62,-618),'1E22412A0':(76,-542),
 '840224D40':(-6,-615),'09CA27D06':(-115,-301),'90FB9A863':(-422,-592),
 '4AA6C630E':(-543,-559),'2901FAA04':(-440,-539),'B6FF32F30':(115,-573)}
for k,t in list(hero11.items()):
 if k11(k)not in ring11:del hero11[k]
def building_plan11(key,edge,style,tiers,hero,back=False):
 rng=random.Random(key+str(edge[2]))
 w,az,p=edge;o=survey11[key];H=o['loc'][2]+o['h']
 floorZ=[zroad(*coords11(x,.81,p,az))for x in np.linspace(-w*.45,w*.45,7)]
 street=np.median(floorZ)
 levels=max(1,min(13,round((H-street)/3.175)))
 if hero and levels==1 and H-street>5.12:levels=2
 if levels>1 and (H-max(floorZ))/levels<2.233:levels-=1
 z=max(street-.054,min(street+.22,H-levels*3.092))
 story=(H-z)/levels
 if story<2.283 or w<6.2:return
 n=max(2,round(w/(3.38 if style==0 else 3.74 if style==1 else 4.081)))
 width=w/n
 if width<2.841:return
 mult=hero and not back
 entry=[n//2] if n<9 else [int(n*.235),int(n*.72)] if n<19 else [int(n*.17),int(n*.48),int(n*.819)]
 m=rng.choice([[97,107,103,106,104,101,102],[102,103,101,104,105,107,108],[109,106,108,103,106,63]][style])
 if style==0 and rng.random()<.32:m=rng.choice([117,119,118])
 bottom=rng.choice([3,71,72,120]);trim=rng.choice([[48,134,47,6],[134,10,6,47,116],[116,8,110,6,9]][style])
 eave=rng.choice([122,45,71,15] if style!=2 else [110,109,61])
 loc=(*p[:2],0)
 name=label11(key);baseDepth=.337 if hero else .272
 stamp=rng.randint(0,1741)
 if not back:facades11.append([key,*map(lambda n:round(float(n),4),[p[0],p[1],az,w,H,baseDepth])])
 mark=len(v)
 faceZ=min(floorZ)-.56
 # Full backing, foundation coursing and terminal eaves.
 cornice11(0,.105,(H+faceZ)/2,w+.053,.203,H-faceZ,m)
 cornice11(0,.137,H+.024,w+.242,.512,.166,eave)
 for j in range(n):
  x=door_shift11(j,w,n);g=zroad(*coords11(x,.84,p,az))
  h=max(.369,min(2.64,z-g+.711))
  cornice11(x,.192,g+h*.5-.192,width+.004,.129,h+.389,bottom)
  cornice11(x,.251,g+h,.016+width,.087,.071,105)
 for lv in range(levels):
  b=z+lv*story
  if lv and style==0:cornice11(0,.203,b-.021,w+.012,.121,.111,120)
  if lv and style==2 and lv%3==0:cornice11(0,.248,b-.071,w+.191,.208,.237,109)
  for j in range(n):
   x=door_shift11(j,w,n)
   g=zroad(*coords11(x,.863,p,az))
   design=stamp+53*j+lv*7
   edgeEntry=j in entry
   if not lv and edgeEntry and not back:
    h=min(3.276,z+story-g)
    if h>2.36:
     portal11(x,baseDepth-.09,g+.034,min(2.08,width*.63),style,h,loc,az,name if j==entry[0] else '',mult)
     if mult and name and j==entry[0] and key in oldcards11:replacedcards11.append([key,*oldgroups11[oldcards11[key]]])
     xi,yi=coords11(x,.764,p,az)
     doors11.append([key,xi,yi,g,az,width,mult])
     beds.append([xi,yi,az,1.787,1.03,.447])
     box(x,.449,g+.015,width*.866,.974,.201,1)
     if mult:coll(*coords11(x,.322,p,az),min(width,2.779),.609,az)
     continue
   bh=story*.514;bw=width*(.623 if style!=2 else .704)
   if edgeEntry:bh*=1.133;bw*=.714
   center=b+story*(.54 if not edgeEntry else .46)
   if center-bh*.5<g+.415:
    if g+bh+.48>b+story-.2:continue
    center=g+.428+bh*.5
   balcony=(not back)and not edgeEntry and (j%4 in ([0,1]if style==0 else [1,2]if style==1 else [0,3])or n<5 and j==0)and lv>0
   if balcony:
    depth=.751 if style==2 else 1.214 if mult else .904
    BW=width-(.019 if style==2 else .122)
    sill=b+.021
    closed=(style==2 or design%9 not in [1,3,4])
    clad=rng.choice([105,128,113 if style==2 else m,104,106])if design%11<3 else m
    cornice11(x,depth*.5+.235,sill,BW+.113,depth+.119,.169,105 if style==2 else 104)
    if closed:
     window11(x,depth+.216,b+story*.618,BW-.242,story*.577,trim if design%6 else 135,design,mult)
     cornice11(x,depth+.155,b+.506,BW,.25,.904,clad)
     cornice11(x,depth+.159,b+story-.117,BW,.172,.24,clad)
     for s in [-1,1]:
      box(x+s*(BW*.5-.069),depth*.5+.24,b+.49,.146,depth+.066,.839,clad)
      box(x+s*(BW*.5-.072),depth*.5+.216,b+story*.625,.069,depth+.061,story*.609,113 if style==2 else 114)
      box(x+s*(BW*.5-.03),depth+.19,b+story*.501,.095,.134,story,trim)
     if mult and design%5==0:guard11(x,depth+.53,b+.881,BW-.076,1.222,.405,116)
    else:
     window11(x,.277,center,bw,bh,trim,design,False)
     cornice11(x,depth+.207,sill+.246,BW,.117,.393,clad)
     if mult:guard11(x,depth+.22,sill+.481,BW-.117,.643,depth,6)
     else:
      for r in [.578,.891,1.11]:bead11(x,depth+.223,b+r,BW,.04,7)
      for a in [-1,1]:box(x+a*(BW*.5-.053),depth*.5+.221,b+.861,.07,depth,.091,6)
     if mult and design%3!=1:washing11(x,depth+.461,b+1.513,BW*.81)
     elif mult:
      for k in range(3):
       r=x+U(-BW*.32,BW*.32)
       box(r,depth+.016,b+.381,.295,.22,.38,32)
       for t in range(3):capsule(r+U(-.11,.11),depth+.087,b+U(.521,.719),.23,.197,.334,33,3,4,1)
    if lv==levels-1:
     cornice11(x,depth*.5+.261,H+.061,BW+.115,depth+.32,.19,pick([121,125,45,122])if design%4==3 else 105)
   else:
    window11(x,baseDepth+.015,center,bw,bh,trim,design,mult)
    if not lv and hero and not back and design%3!=1:
     guard11(x,baseDepth+.528,center-bh*.5-.071,bw+.212,bh+.191,.424,6,.155)
    elif mult and design%8==6:
     guard11(x,baseDepth+.531,center-bh*.5-.091,bw+.296,bh+.237,.445,116)
    elif hero and not back and design%7==1:
     k=pick([133,125,62,60,45])
     a=center+bh*.5+.169
     face([(x+.604*bw*i,baseDepth+.814*q,a-.18*q)for i,q in [(-1,0),(1,0),(1,1),(-1,1)]],k)
     box(x,baseDepth+.802,a-.239,1.212*bw,.058,.138,k)
     if mult:
      for s in [-1,1]:segment((x+.49*bw*s,baseDepth,a-.578),(x+.49*bw*s,baseDepth+.72,a-.164),.015,7,4)
    if not back and lv and (design%7==2 or style==2 and j%5==2 and lv%3==1):
     engine11(x-.34*width,baseDepth+.092,center-bh*.5-.361,mult)
   if lv==0 and (edgeEntry or j==0) and not back:
    box(x-.481*width,.258,g+1.43,.253,.197,.464,116)
    plate11(x-.481*width,.364,g+1.52,.123,.117,9)
   if edgeEntry and style==2:
    for side in [-1,1]:
     box(x+side*width*.421,.347,b+story*.5,.48,.351,story+.002,109 if style==2 else 106)
  if not lv and mult:
   for j in range(n):
    x0=j*width-w*.5
    s=U(.09,.177)
    line([(x0+t*width/5,.43,z+story+.067-s*sin(pi*t/5))for t in range(6)],.018,9,4)
 for i in range(0,n+1,4 if mult else 7):
  x=max(-w*.5+.141,min(w*.5-.141,i*width-w*.5))
  g=zroad(*coords11(x,.361,p,az))
  if H<g+.8:continue
  if mult:
   line([(x,.515,g+.18),(x,.383,g+.413),(x,.364,H-.265),(x,.233,H-.029)],.066,116,6)
   for b in np.arange(g+1.077,H,2.147):box(x,.371,b,.214,.227,.051,8)
  else:box(x,.352,(g+H)*.5,.108,.132,H-g,116)
 if not back:
  beds.append([*coords11(0,.343,p,az),az,.5*w+.894,.79,.342])
  coll(*coords11(0,.163,p,az),w,.311,az)
 to_site11(mark,loc,az)
def busCorner11(key):
 # The fused shell previously spanned the apron as far as y=-489.1, cutting
 # across the southbound lane of 103195121. CMAB-576-298 and EAB-XT-163062
 # agree on a narrow 32 m slab. Prefer the detailed contour paired with its
 # 13.4 m height, retaining the legacy polygon in the source viewer.
 p=[[-721.09,-471.92],[-689.31,-472.45],[-690.20,-480.62],[-721.39,-480.09]]
 splits11[key]=[p];ring11[key]=[p];solids.append(p)
 z=survey11[key]['loc'][2]+survey11[key]['h']
 for (x,y),(X,Y)in zip(p,p[1:]+p[:1]):
  face([(x,y,z),(X,Y,z),(X,Y,z-15.93),(x,y,z-15.93)],207)
 face([(x,y,z)for x,y in p],123)
 finish('运输部弯道 · CMAB 576-298 四层住宅',881)
def housing11(key,hero=False,force=False):
 if key=='HL-700569800':
  busCorner11(key);hero=True
 o=survey11[key];x,y,z=o['loc'];h=o['h'];ring0=ring11[key][0]
 edges=sorted(list(ring_edges(ring0)),reverse=True)
 if not edges or edges[0][0]<7.2:return
 style=0 if h<11.75 else 1 if h<24.35 else 2
 k=key[3:]
 # The older YUEJIN 27 surface at the opposite end of the lane remains intact.
 aim=hero11.get(k)
 if aim is not None:edge=best_edge11(key,aim)
 else:
  edge=max(edges,key=lambda q:q[0]*(1+.226*sin(q[1])))
 if edge[0]<6:return
 tag=label11(key)
 for e in [edge]:
  building_plan11(key,e,style,0,hero)
 if not v:return
 finish(key+' · '+(tag or '住宅类型')+'｜主面与生活设施',174 if hero else 132)
 if hero and len(edges)>1:
  opposite=max([b for b in edges if b!=edge],key=lambda b:b[0]*(1-cos(b[1]-edge[1])))
  if opposite[0]>=14 and math.dist(opposite[2][:2],edge[2][:2])>3:
   building_plan11(key,opposite,style,0,False,True)
  for w,az,p in edges:
   if w>23 or w<7.6 or (w,az,p)in (opposite,edge):continue
   mark=len(v);start0=ground(p[0],p[1]);top=z+h
   if top-start0<4:continue
   box(0,.109,(top+start0)*.5-.46,w,.241,top-start0+.941,107 if style!=2 else 105)
   count=max(2,round((top-start0)/3.32));H=(top-start0)/count
   for i in range(count):
    window11(-.237*w,.391,start0+(i+.644)*H,.939,H*.328,134,i,False)
    if i%4==1:engine11(-.237*w+.79,.29,start0+(i+.321)*H,False)
   to_site11(mark,p,az)
  finish(key+' · 后墙、山墙与设备',143)
 roof11(key,style,1 if hero else .732)
 finish(key+' · 女儿墙、出屋面楼梯间与太阳能',361 if hero else 278)
 refs[key]=['221006-16' if style!=0 else '220957-15',(tag or '家属区 · 同类住宅')+'   '+key,'原轮廓与标高不动。'+('楼号按唯一落入的公开地图点关联。' if tag else '')+'楼层、封窗、外机、屋顶设施参考同类建筑推演，非逐户实测。']
 if key=='HL-700569800':refs[key]=['220957-15','运输部弯道 · 四层住宅','CMAB 576-298 轮廓与高度，EAB-XT-163062 佐证宽度。门面系同类住宅推定。']
start('39a · 红旗、跃进、果沙、白冲｜重点住宅','按每栋源轮廓及两侧地面确定楼层和门槛。220957 第 15、22、29 秒，221006 第 7、16 秒。楼号使用落在单一轮廓的记录。')
random.seed(997)
for k in hero11:
 key=k11(k)
 if key in hide11 or k in ('09CA27D06','329BAF397'):continue
 housing11(key,True)
start('39b · 住宅群屋面与长立面','周边楼群按不同临街面、年代类型、屋顶形制、标高校核和推演。户型、房间功能未测绘。')
exclude11=set(k11(k)for k in ('CDE5AAC81 48D4ACB9F 9269B20B4 C0BF32C30 024E0F2AC 71DF82CA4 138EC60FD 9B6D6AFFA EE274C8CC 9047D41FC 0EE30381D 25A38F02B F13F941F6 2856CEA48 2B8597916 D7EA8A0BE 4E8D36073 5CE5B9314 150288DA5 480A8EFE4 5C442F9B4 08714C3BD A1005CE48 88CD830FC 1B91C7311 FE82C8A2E 8980442F1 8643F5023 2245623EA 6BBFEF9D5 93C3E144F ECBC91A7F 20A445AB7 C894E37CA A57D3F419 25C740E2C 525DDD438').split())
for key,t in survey11.items():
 if key[3:]in hero11 or key in exclude11 or key in hide11 or key not in ring11:continue
 x,y,z=t['loc']
 if not (-839<x<279 and -1042<y<-141 and 114<t['area']<2020 and 4.03<t['h']<43):continue
 if 59<x<208 and y< -965:continue
 if -131<x<-61 and -583<y<-490:continue
 if key not in registered11 and (t['area']<217 or t['h']<7.03):continue
 if t['pitch']and t['h']<5.3:continue
 if key in refs:continue
 housing11(key,key in verified11)
print('placed residential fronts',len(facades11),'evidence',len(refs),flush=True)
