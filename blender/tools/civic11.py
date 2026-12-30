"""Filmed language of the old mine's work units and the shopping spine.
Facing the street is local +Y. Shop names can be traced to their candidate point or
are explicitly generic. Elevation of a gate is sampled at the actual point of entry.
"""
start('39c · 老楼组｜水刷石与旧木窗','220957 第 9～12 秒，220951 第 39、46 秒。同类窗与红砖房做法，不能据此认定原矿办位置。')
lifts11=[]
def register11(key,e,H,d):
 w,az,p=e
 facades11.append([key,*map(lambda x:round(float(x),5),[p[0],p[1],az,w,H,d])])
 beds.append([*coords11(0,.354,p,az),az,w*.5+.562,.989,.413])
def valance11(x,y,z,w,m,trim=10,d=1.182,steep=.31):
 for a in [-1,1]:
  X=x+a*(w*.5-.153)
  segment((X,y+.032,z),(X,y+d,z-steep),.024,8)
  segment((X,y+.036,z-.66),(X,y+d*.872,z-.87*steep),.021,8)
 n=max(1,math.ceil(w/.344))
 for a in range(n):
  x0=x-w*.5+w*a/n;x1=x0+w/n
  face([(x0,y,z+.044),(x1,y,z+.044),(x1,y+d,z-steep+.017),(x0,y+d,z-steep+.017)],m)
  def q(k,down):return (x0+(x1-x0)*k,y+d+.018*down,z-steep+.017-down*(.149+.053*sin(k*pi)))
  grid([[q(k*.25,t)for k in range(5)]for t in [0,1]],m)
  if a%3==0:segment((x0,y+.031,z+.043),(x0,y+d,z-steep+.021),.007,trim,4)
 box(x,y+d,z-steep-.039,w+.021,.044,.029,trim)
def patch11(x,y,z,w,h,m,n=14):
 p=[(x+w*cos(ang)*U(.267,.61),y,z+h*sin(ang)*U(.31,.622))for ang in np.arange(0,tau-.1,tau/n)]
 for r,t in zip(p,p[1:]+p[:1]):face([(x,y,z),r,t],m)
def wood11(x,y,z,w,h,grade,red=True,bars=False):
 trim=76 if red else 31
 # Slim rectangular frame sunk into a shaded deep reveal with slender red mullions.
 cornice11(x,y+.002,z,w+.268,.246,h+.255,3)
 plate11(x,y+.133,z,w+.092,h+.062,trim)
 plate11(x,y+.145,z,w-.021,h-.073,pick([113,115,131,112,78]))
 for a in [0,1]:
  box(x,y+.194,z+(a-.5)*(h+.144),w+.316,.298,.093,71 if a else 105)
  box(x+w*(a-.5),y+.184,z,.072,.101,h+.1,trim)
 for a in [-1,1]:
  box(x+a*w*.167,y+.187,z-h*.12,.056,.129,h*.716,trim)
  bead11(x+a*w*.177,y+.176,z+h*.37,.047,h*.244,trim)
 for a in [-.481,-.193,.242,.471]:box(x,y+.181,z+h*a,w+.028,.062,.071 if a!=-.193 else .033,trim)
 if not grade:return
 if bars:guard11(x,y+.299,z-h*.5,w+.032,h,.176,8,.138)
 if int(abs(x*11))%5==3 and not bars:
  s=1 if int(abs(z*13))%2 else -1
  A=s*U(.32,.758);X=x+s*w*.5;Y=y+.203;r=w*.325
  for a in [-.464,.227]:box(X-s*.5*r*cos(A),Y+s*.5*r*sin(A),z+h*a,r,.042,.059,76,rot=-A)
  box(X-s*r*cos(A),Y+s*r*sin(A),z-h*.117,.053,.048,h*.73,48)
  box(X-s*.5*r*cos(A),Y+s*.5*r*sin(A),z-h*.117,r-.051,.019,h*.652,132,rot=-A)
def weathering11(w,H,root,y):
 for j in range(max(2,int(w*.28))):
  x=U(-w*.48,w*.48);z=U(H-1.026,H-.385)
  m=pick([120,71,101,75,75,75])
  patch11(x,y,z,U(.273,1.422),U(.132,.676),m)
  for i in range(2):
   X=x+U(-.314,.314)
   face([(X,y+.011,z+U(.001,.038)),(X+U(.021,.145),y+.011,z+U(.013,.049)),(X+U(-.038,.039),y+.011,z-U(.167,1.197))],105)
 for i in range(5):
  X=U(-.46,.46)*w;Z=U(root+1,H-.901)
  line([(X+.071*sin(j*2.173+i),y+.01,Z-.15*j)for j in range(8)],.007,71,3)
def classic11(k,target,levels,brick=False):
 key=k11(k);o=survey11[key];r=ring11[key][0]
 edges=sorted(ring_edges(r),reverse=True);e0=best_edge11(key,target)
 rawH=o['h']+o['loc'][2];H=rawH
 for m,(w,a,p)in enumerate([e0]+[e for e in edges if e!=e0]):
  grade=m==0
  floorZ=[zroad(*coords11(x,.61,p,a))for x in np.linspace(-w*.49,w*.49,12)]
  if k=='8980442F1'and grade:
   # A separate volumetric projection above the terrain. Original GBA record retained.
   H=float(max(floorZ)+10.42)
   lifts11.append([key,round(H,4),round(rawH,4)])
   face([(x,y,H)for x,y in r],123)
   for wd,ang,pos in edges:
    box(pos[0],pos[1],(rawH+H)*.5-.03,wd+.028,.281,H-rawH+.06,101,rot=ang)
   finish('红窗楼 · 高程推演｜原始顶标高 %.1f'%rawH,715)
  if w<5:continue
  z=min(max(floorZ)+.052,H-levels*2.579)
  story=(H-z)/levels
  mark=len(v)
  register11(key,(w,a,p),H,.622)
  lo=min(floorZ)-.638
  color=pick([117,119])if brick else (101 if k=='8980442F1'else 104)
  n=max(2,round(w/(3.13 if not brick else 3.402)))
  width=w/n
  cornice11(0,.165,(H+lo)*.5,w+.043,.391,H-lo,color)
  cornice11(0,.308,H-.174,w+.472,.815,.214,72 if brick else 71)
  cornice11(0,.394,H-.303,w+.246,.637,.057,120)
  if not brick:weathering11(w,H,z,.374)
  if k=='8980442F1'and grade:
   for t in [0,1]:
    x=w*(t-.5)*.925;sw=w*.075
    box(x,.296,(H+lo)*.5,sw,.394,H-lo+.12,98)
    box(x,.456,H+.046,sw+.112,.563,.194,106)
    for i in range(2):
     for j in range(2):window11(x+sw*(j-.5)*.388,.555,H-(i+.722)*story,.925,story*.566,48,i,1)
   # Failed render patch above brickwork. Jagged edge and surviving islands.
   patch11(-.049*w,.381,H-.831,5.235,.863,117,32)
   for s in [-1,1]:patch11(-.049*w+s*1.166,.389,H-1.945,.42,2.22,120,13)
  for j in range(n):
   x=door_shift11(j,w,n);ground0=zroad(*coords11(x,.993,p,a))
   baseZ=max(z+.532,ground0+.458)
   cornice11(x,.315,(baseZ+lo)*.5,width+.012,.188,baseZ-lo,120 if not brick else 72)
   cornice11(x,.419,baseZ,width+.047,.169,.098,105)
   door=grade and (j==n//2 if brick else (j in [n-4,int(n*.235)]if w>50 else j==n//2))
   wing=k=='8980442F1'and grade and (j<2 or j>=n-2)
   if not wing and not brick:
    box(x-width*.5,.411,(z+H)*.5,.203,.115,H-z-.453,102)
   for lv in range(levels):
    b=z+lv*story
    if not lv and door:
     h=2.656;rs=1
     if b-ground0>.221:h=min(3.488,b-ground0+2.25)
     portal11(x,.332,ground0+.022,width*.696,1,h+.275,p,a,'',1)
     doors11.append([key,*coords11(x,.816,p,a),ground0,a,width,True])
     if not brick:
      box(x,1.348,ground0+h+.139,width*2.01,2.276,.175,75)
      for sign in [-1,1]:
       box(x+sign*width*.869,2.279,ground0+h*.5,.239,.247,h+.11,103)
       coll(*coords11(x+sign*width*.869,2.28,p,a),.243,.243,a)
      if j==n-4:
       box(x,2.415,ground0+h-.265,width*1.857,.117,.604,16)
       for q in range(6):
        X=x+(q-2.5)*.847
        segment((X,2.018,ground0+h+.14),(X,2.16,ground0+h+1.852),.017,7,5)
        grid([[(X+.488*t/7,2.16+.117*sin(t*1.51+q),ground0+h+1.849-.018*t-r*(.813-.024*t))for t in range(8)] for r in [0,.5,1]],[21,26,25,18,21,26][q])
       line_sign('安 全 生 产',x,2.49,ground0+h-.251,3.411,.356,20,p,a)
     continue
    if wing:continue
    if b+story*.39<ground0:continue
    wood11(x,.41,b+story*.526,width*(.496 if not brick else .521),story*(.603 if not brick else .529),grade,not brick,lv==0 and grade and j%5!=2)
    if grade and lv==1 and j%7==2:engine11(x-.152,.523,b+.446)
   if not door and grade and not brick and j%5==2:
    y=.575
    for i in range(3):box(x-.013,y+.008*i,baseZ+.134+.119*i,.721,.22,.08,105)
   if grade and j%5==0:
    line([(x-.45*width,.54,ground0+.12),(x-.45*width,.453,ground0+.393),(x-.45*width,.457,H-.31)],.059,116)
    for zz in np.arange(ground0+1.079,H,1.81):box(x-.45*width,.466,zz,.162,.168,.042,8)
  if grade:
   for j in [0,1]:
    line([(x,.612+.021*j,z+story-.113-.09*j-.152*abs(sin(pi*x/9)))for x in np.linspace(-w*.495,w*.493,68)],.014,8,4)
   coll(*coords11(0,.159,p,a),w,.452,a)
  if brick:
   for j in range(round(w/.383)):
    x=-w*.5+(j+.5)*w/round(w/.383)
    box(x,.49,H-.104,.357,.68,.098,pick([122,121,49]))
  to_site11(mark,p,a)
  finish(key+' | '+('红砖房' if brick else '老木窗')+' · '+str(m),363 if grade else 269)
 refs[key]=['220951-46' if brick else '220957-12','红砖坡屋' if brick else '红窗老楼 · 同类参照','使用原建筑轮廓。影像作为同类外观参考，楼址、用途未认定。'+('原图相对地面过矮，加设了独立三层演绎层。' if H!=rawH else '')]
 if not o['pitch']and H==rawH:
  roof11(key);finish(key+' · 旧楼屋面',258)
random.seed(16)
classic11('8980442F1',(-317,-619),3)
classic11('8643F5023',(-10,-447),2)
classic11('480A8EFE4',(-552,-350),2,True)

start('39d · 鹤岭主街｜店屋、旅社与转角橱窗','220954 第 10、24、51、56 秒及 221006 第 2 秒。店名使用公开地标候选或行业通名。招牌、人行口、橱窗按同类店推演，未逐户认定。')
def shelf11(x,y,z,w,h,k):
 # A physical half-bay cutaway. Products remain behind the shelf edge on approach from the side.
 width=min(w*.44,2.163)
 X=x+w*.244
 plate11(X,y+.011,z+h*.485,width,h*.901,51)
 for d in [-1,1]:
  box(X+d*width*.48,y+.182,z+h*.46,.046,.34,h*.899,7)
 if k==1:
  # Rail, hangers, shirts and dresses.
  segment((X-width*.45,y+.191,z+h*.79),(X+width*.45,y+.191,z+h*.79),.024,6,6)
  for j in range(4):
   u=X+(j-1.5)*width*.224;D=z+h*.744;v0=y+.194+j*.035
   line([(u,v0,D+.099),(u-.027,v0,D+.143),(u+.024,v0,D+.161),(u,v0,D-.093)],.011,7,4)
   m=pick([24,27,28,25,54,55,61,58,59,57,16,10])
   H=U(.73,1.127)
   face([(u+.249,v0,D-.199),(u+.065,v0,D-.062),(u-.094,v0,D-.062),(u-.229,v0,D-.211),(u-.206,v0+.033,D-H),(u+.172,v0+.031,D-H)],m)
   for s in [-1,1]:
    face([(u+.223*s,v0,D-.185),(u+.113*s,v0,D-.121),(u+.303*s,v0+.012,D-.53),(u+.387*s,v0+.017,D-.441)],m)
   bead11(u,v0+.053,D-.673,.282,.026,63)
  for j in range(2):
   box(X,y+.164,z+.284+j*.188,width,.342,.049,61)
  return
 for j in range(4):
  Z=z+.364+j*h*.176
  box(X,y+.184,Z,width,.363,.047,7)
  bead11(X,y+.371,Z,width,.044,[79,73,16][j%3])
  for t in range(5):
   u=X+width*(t-2)*.18
   m=pick([16,19,18,20,29,21,54,24,53,26,18,110])
   H=U(.186,.318);Y=y+.224
   if j<2:
    box(u,Y,Z+H*.5+.028,.165,.128,H,m)
    bead11(u,Y+.069,Z+H*.61,.156,.059,19)
   else:
    segment((u,Y,Z+.03),(u,Y,Z+H),.064,m,6)
    segment((u,Y,Z+H-.019),(u,Y,Z+H+.056),.038,10,6)
    segment((u,Y,Z+H*.37),(u,Y,Z+H*.718),.067,54 if j==3 else 20,6)
def shopunit11(key,x,w,z,h,t,m,typ,loc,az,shed=0,shutter=False):
 # The step follows the grade on both sides, including the steep street to the south.
 def elev(u,y):return zroad(*coords11(u,y,loc,az))
 fz=elev(x,1.02)
 d=1.052 if typ!=3 else 1.51
 X0=x-w*.5;X1=x+w*.5
 for u in [X0+.106,X1-.106]:
  b=elev(u,.732)
  cornice11(u,.428,(b+z+h)*.5,.21,.604,h+z-b+.304,109 if typ==3 else 105)
  for k in range(8):
   box(u,.733,b+.247+k*.273,.202,.015,.016,110)
 s=min(1.325,max(.787,h*.305))
 bg=z+h-s;h=bg-z;w-=.361
 # Roller door and pinch strips.
 if shutter or h<1.924:
  cornice11(x,.326,z+h*.5,w,.273,h,116)
  for k in range(int(h/.102)):
   box(x,.478,z+.053+.102*k,w,.027,.026,62)
  for j in [-1,1]:
   box(x+w*.48*j,.474,z+.5*h,.071,.076,h,8)
  box(x,.506,z+.119,.156,.041,.066,8)
 else:
  cornice11(x,.173,z+h*.5,w,.256,h,51)
  for j in [-1,1]:
   X=x+j*w*.235
   plate11(X,.312,z+h*.477,w*.448,.917*h,113 if typ!=1 else 78)
  if typ in (1,2):shelf11(x,.321,z,w,h,typ)
  else:
   for j in [-1,1]:
    box(x+w*.236*j,.416,z+.393,w*.424,.19,.53,15)
    plate11(x+w*.236*j,.523,z+.644,w*.42,.124,61)
    for t0 in [.333,.659]:box(x+w*.236*j,.409,z+h*t0,w*.38,.113,.027,116)
   if typ==3:
    for j in range(6):
     box(x+w*(j-2.5)*.116,.366,z+h*.641,.115,.074,.322,69)
  # Glazed entrance on the left, display recess on the right.
  for j in [-.491,-.236,.0,.246,.49]:
   X=x+j*w
   box(X,.7,z+h*.5,.052,.09,h,9 if typ==3 else 6)
  for k in [0,.764,1]:
   box(x,.697,z+h*k,w,.092,.053,7)
  for j in [-.362,-.123]:
   u=x+w*j
   plate11(u,.671,z+h*.425,w*.214,h*.677,132 if typ==1 else 77)
   bead11(u,.748,z+.986,w*.217,.082,16 if typ!=3 else 69)
   u=x+(-.27 if j<-.3 else -.201)*w
   segment((u,.816,z+.724),(u,.816,z+1.36),.019,7,8)
   for b in [.784,1.308]:segment((u,.68,z+b),(u,.817,z+b),.016,6,6)
  for j in range(4):plate11(x+(j-1.5)*.25*w,.657,z+h*.878,w*.223,h*.187,12)
  box(x,.69,z+h-.094,.495*w,.111,.046,23)
  lightmap.append([*transform(x,1.615,bg-.049,loc,az),.913,.698,.482,U(3.761,5.75)])
  # Flush upper end and wedge at low end rather than a floating rib over a slope.
  feet=(*coords11(x-.216*w,1.046,loc,az),)
  doors11.append([key,*feet,elev(x-.216*w,1.02),az,w,True])
 for X,Y in [(.224,.864),(.863,1.138)]:
  points=[(u,y,elev(u,y)+.069+.004*(1-y))for u,y in [(X0,X),(X1,X),(X1,Y),(X0,Y)]]
  for j in [0,2,1,3]:face([points[j],points[(j+1)%4],tuple(list(points[(j+1)%4][:2])+[points[(j+1)%4][2]-.27]),tuple(list(points[j][:2])+[points[j][2]-.27])],3)
  floor(points,2,False)
  xyz=[transform(*pt,loc,az)for pt in points]
  for j in [1,2]:tops.append([[round(float(c),5)for c in xyz[r]]for r in [0,j,j+1]])
 labelW=min(w*.829,len(t)*s*.919)
 box(x,.624,bg+s*.497,w+.381,.395,s,m)
 for sign in [-1,1]:
  box(x,.853,bg+s*(.5+.468*sign),w+.408,.068,.046,7 if m!=74 else 61)
  box(x+sign*(w*.5+.184),.804,bg+s*.5,.028,.083,s,10)
 if t:
  line_sign(t,x,.859,bg+s*.491,labelW,s*.581,19 if m not in [74,9,56,10,63,27] else 20 if m!=10 else 16,loc,az,.037,168)
 if shed and not shutter:
  valance11(x,.836,bg-.016,w+.097,shed,27 if shed!=27 else 6,.961 if typ!=3 else 1.519,.236)
 coll(*coords11(x,.325,loc,az),w+.357,.608,az)
def marketwall11(k,target,kind,units,shut=(),multi=False,main=True):
 key=k11(k);o=survey11[key];H=o['loc'][2]+o['h']
 if key in hide11:return
 e=best_edge11(key,target);w,a,p=e
 register11(key,e,H,.86)
 level=np.array([zroad(*coords11(x,1.,p,a))for x in np.linspace(-.49*w,.49*w,9)])
 lo=float(level.min()-.541)
 n=len(units);width=w/n
 colors=[127,104,109,126,103,97]
 style=colors[kind%len(colors)]
 light=kind==0
 # Second storey line can step over the sloping street but the roofline stays anchored.
 Z=max(level)+min(3.781,H-max(level)-.174)
 levels=max(0,int(round((H-Z-.12)/(3.291 if kind!=2 else 3.073))))
 h=(H-.182-Z)/max(1,levels)
 if levels>0 and h<2.671:levels-=1;h=(H-.182-Z)/max(1,levels)
 cornice11(0,.016,(H+lo)*.5,w+.206,.317,H-lo,style)
 cornice11(0,.336,H-.115,w+.344,.903,.252,105)
 if levels:
  for lv in range(levels):
   b=Z+h*lv
   cornice11(0,.241,b+.015,w+.251,.512,.19,110 if kind in [0,2] else 106)
   if kind in [1,2,3,5]and lv%3==0:cornice11(0,.381,b+.202,w+.063,.253,.158,61 if kind==1 else 109)
   count=max(2,round(w/3.182));bay=w/count
   for j in range(count):
    x=door_shift11(j,w,count)
    profile=j+7*lv
    if kind==2 and j%4 in [1,2]:
     cornice11(x,.517,b+h*.51,bay,.736,h,109)
     window11(x,.915,b+h*.583,bay-.225,h*.691,8,profile,lv<3)
     if lv<2:guard11(x,1.174,b+.439,bay-.059,.987,.247,116)
     cornice11(x,.76,b+.111,bay+.012,.535,.203,105)
     if lv==levels-1:cornice11(x,.683,H-.096,bay+.055,.811,.241,110)
     continue
    if kind==0:
     cornice11(x-bay*.5,.255,b+h*.5,.511,.439,h+.081,126)
     window11(x,.334,b+h*.506,bay*.784,h*.735,8,profile,lv<4)
     cornice11(x,.338,b+.125,bay-.153,.268,.242,110)
    else:
     window11(x,.328,b+h*.527,bay*(.665 if kind!=3 else .734),h*.531,134 if kind!=3 else 8,profile,lv<3)
     if (profile+lv)%9<3 and lv<4:guard11(x,.915,b+h*.232,bay*.713,h*.579,.477,116)
    if lv>=1 and (j*3+lv*17)%7<2:
     engine11(x+bay*.158,.479,b+.373,lv<=3)
    if j%5==0 and not lv:
     X=x-bay*.5+.126
     box(X,.453,(Z+H)*.5,.079,.112,H-Z+.079,6)
     for zz in np.arange(Z+.751,H-.03,2.854):box(X,.479,zz,.112,.126,.049,8)
  if kind==0:
   for j in range(6):
    u=(j/5-.5)*w
    box(u,.287,(H+Z)*.5,.311,.61,H-Z+.04,126)
 for j,(t,m,typ,c) in enumerate(units):
  x=door_shift11(j,w,n);g=zroad(*coords11(x,.956,p,a))
  h=min(Z-g-.044,4.11)
  if Z-g>h+.297:
   bh=Z-g-h-.053
   cornice11(x,.379,g+h+bh*.5,width+.005,.37,bh,style)
   if bh>.751:window11(x,.582,g+h+bh*.505,width-.418,bh*.68,6,j,True)
  shopunit11(key,x,width,g+.037,h,t,m,typ,p,a,c,j in shut)
  if j==n-1 or (j+1)%4==0:
   finish(key+' · 沿街门市 '+str(j+1),211,p,a)
 if main:
  roof11(key,2 if o['h']>20 else 1)
  finish(key+' · 街檐与设备',419)
  refs[key]=['220954-56','沿街门市 · '+key,'原地图轮廓和屋面标高。门窗、立面分段、商铺陈列按影片同类街景推演。地标文字为地图候选与行业通名，未核定租户和开间。']
random.seed(10087)
marketwall11('1B91C7311',(-302,-474),0,[('照相馆',9,1,0),('五金电器',17,2,26),('米 粉',16,2,24),('日用百货',18,2,0),('文具书店',16,2,27),('干 洗',60,0,0),('烟 酒',74,2,0),('皮 鞋',56,1,0),('服饰',16,1,24)],(5,))
marketwall11('1B91C7311',(-328,-458),0,[('眼镜',17,2,0),('小 吃',56,2,27),('鲜 花',18,0,0),('便 利 店',16,2,24),('快递',60,0,0)],(4,),main=False)
marketwall11('FE82C8A2E',(-414,-499),1,[('衣·饰',74,1,0),('女 装',16,1,24),('万顺量贩服装超市',16,1,0),('男 装',56,1,0),('童装',60,1,26)])
marketwall11('FE82C8A2E',(-398,-513),1,[('布 艺',56,1,24),('修 理',26,0,0),('干 货',16,2,0),('小炒',16,2,27),('仓 库',8,0,0)],(1,4),main=False)
marketwall11('A57D3F419',(-454,-476),3,[('打 字 复 印',17,2,26),('',74,3,0),('照 相',16,0,0)])
marketwall11('20A445AB7',(-633,-484),4,[('粮丰大酒店',56,3,24),('餐 饮',16,0,0)])
marketwall11('C894E37CA',(-661,-478),3,[('华 粮 宾 馆',74,3,24)])
marketwall11('25C740E2C',(-502,-338),1,[('毛细酒家',16,3,27),('家常菜',56,0,24)])
marketwall11('525DDD438',(-751,-499),5,[('维 修',26,0,0),('五星钻豹电动车',16,0,24),('电 动 车',16,0,0),('配件',17,2,0),('五 金',18,2,29)],(0,))
# A split bank podium and tower replace the aggregate wall in square11.
# marketwall11('6BBFEF9D5',(-170,-465),2,[('早餐',16,2,24),('烧腊',56,2,24),('甜 品',63,2,0),('便利店',18,2,29),('面 馆',16,2,27),('鲜 果',25,2,24)])
