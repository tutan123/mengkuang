"""CMAB factory and separate administrative block, film-derived frontage.
The survey keeps HL-E4C3ABE60. Only walking geometry uses these two nearby rings.
"""
works11=json.loads((R/'tools/works11.json').read_text(encoding='utf8'))
def parcel11(ring,z,h,k=127):
 H=z+h
 for a,b in zip(ring,ring[1:]+ring[:1]):
  face([(*a,z-7.15),(*b,z-7.15),(*b,H),(*a,H)],k)
 face([(*a,H)for a in ring],103)
 solids.append(ring)
def rooftop11(x,y,z,L,W):
 # Lift motor, stairs and painted flashing, plant grilles and ducts.
 box(x,y,z+.976,L,W,1.961,127)
 box(x,y,z+2.012,L+.371,W+.322,.156,14)
 box(x,y,z+2.146,L+.18,W+.14,.166,2)
 box(x-L*.29,y+W*.5+.038,z+.846,1.053,.137,1.677,110)
 for i in range(12):box(x+L*.219,y+.5*W+.034,z+.5+i*.077,L*.298,.105,.04,8)
 for j in range(2):
  v0=y+W*.5+1.362+1.734*j
  box(x+L*.347,v0,z+.553,1.926,1.436,1.136,7)
  for b in range(7):box(x+L*.347,v0+.722,z+.247+b*.112,1.73,.082,.08,9)
  for u in [-.436,.436]:
   segment((x+u+L*.347,v0,z+1.114),(x+u+L*.347,v0,z+1.206),.376,8,14)
   for n in range(4):segment((x+u+L*.347,v0,z+1.218),(x+u+L*.347+.31*cos(tau*n/4),v0+.31*sin(tau*n/4),z+1.218),.048,6,4)
  line([(x+.347*L,v0,z+.362),(x+L*.872,v0,z+.362),(x+L*.872,y,z+.362),(x+L*.5,y,z+.362)],.099,10)
def glassrow11(x,z,width,height,frame=134,glass=12,depth=.36,bays=None):
 cornice11(x,depth-.127,z,width+.094,.267,height+.079,8)
 n=bays or max(2,round(width/1.26))
 for j in range(n):
  u=x-.5*width+(j+.5)*width/n
  # Reflection in the glazing and the opaque spandrel use separate channels.
  plate11(u,depth+.018,z,width/n-.034,height,glass if (j+round(z))%7 else 113)
  plate11(u,depth+.027,z+.321*height,width/n-.021,height*.341,78)
  box(u-width/n*.5,depth+.061,z,.058,.088,height+.024,frame)
 box(x+width*.5,depth+.061,z,.058,.088,height+.024,frame)
 box(x,depth+.058,z+.166*height,width+.042,.112,.058,frame)
 box(x,depth+.068,z-height*.5,width+.194,.217,.107,frame)
def desk11(ring,Z,H,kind,label):
 h=H-Z
 for w,a,p in ring_edges(ring):
  mark=len(v);glass=kind!='dorm'
  t=.051
  box(0,.03,Z+h*.5-.19,w+.032,.197,h+.41,90 if glass else 127)
  box(0,.097,Z+.296,w+.024,.294,.69,3)
  box(0,.123,H+.299,w+.217,.471,.72,90)
  box(0,.137,H+.68,w+.188,.517,.089,7)
  if w<3.532:
   to_site11(mark,p,a);continue
  levels=7 if kind=='dorm' else 5 if kind=='annex' else 4
  bays=max(1,round(w/(3.871 if kind=='dorm'else 6.36)))
  pitch=w/bays;level=h/levels
  major=(kind=='dorm' and sin(a)>.774 and w>13)or(kind=='front'and cos(a)>.9)or(kind=='annex' and sin(a)>.95)
  rib=129 if kind=='dorm'else 14
  if major:
   if kind=='front':
    for m in [0,1]:
     box(0,.198,Z+level*(1.677+2*m),w+.042,.201,level*1.312,127)
    box(.221*w,.277,Z+.52*h,.186*w,.401,h*.977,112)
   if kind=='dorm':
    box(.025*w,.24,Z+h*.5,w*.217,.32,h,14)
    box(.025*w,.453,H+.081,w*.286,1.016,1.49,127)
   for s in [-1,1]:
    box(s*(.5*w-.226),.304,Z+h*.523,.42,.51,h*1.071,90)
  for j in range(levels):
   z=Z+level*(j+.556)
   if kind=='annex':
    # Deep continuous horizontal sunbreaks recessed between the column noses.
    for g in range(1+int(w>33)):
     dw=w/(1+int(w>33))
     u=-w*.5+dw*(g+.5)
     glassrow11(u,z,dw-.614,2.517,7,113)
     box(u,.536,z-1.49,dw-.109,1.242,.196,90)
   else:
    for i in range(bays):
     u=-w*.5+pitch*(i+.5)
     inset=major and abs(u-.025*w)<w*.109
     if major and j==0 and abs(u)<pitch*.88:
      cornice11(u,.203,Z+1.509,pitch*.855,.512,3.081,9)
      for side in [-1,1]:
       D=u+side*.202*pitch
       plate11(D,.482,Z+1.479,pitch*.387,2.831,77)
       box(D,.514,Z+1.762,.058,.083,2.325,7)
       box(D,.511,Z+2.419,pitch*.401,.095,.065,7)
       box(D-side*.346,.585,Z+1.294,.058,.1,.672,10)
      continue
     if kind=='front':
      curtain=major and abs(u-.22*w)<.117*w
      if j==2 or curtain:
       glassrow11(u,z,pitch-.034,level*(.94 if curtain else .621),8,77 if curtain else 113,.54 if curtain else .277)
      elif j==0 or (i+j)%4:
       glassrow11(u,z,min(3.62,pitch*.644),level*.473,9,12)
     elif inset:
      glassrow11(u,z,pitch*.739,level*.452,134,12,.483)
     else:
      glassrow11(u,z,pitch*.592,level*.562,134,112,.337,3)
    if j:
     box(0,.223,Z+j*level,w+.027,.207,.149,7 if kind=='dorm'else 14)
   if w>13:
    for side in [-1,1]:
     x=side*(w*.5-.214)
     box(x,.321,z-.3,.191,.29,level,14)
     box(x,.477,z-.353,.116,.112,level,7)
  if major:
   W=min(w*.5,9.173)
   box(0,1.32,Z+3.271,W,3.017,.236,14)
   box(0,2.842,Z+3.256,W+.166,.146,.312,90)
   for i in [-1,1]:
    box(i*W*.419,2.45,Z+1.569,.244,.28,3.273,134)
    coll(*coords11(i*W*.419,2.45,p,a),.244,.276,a)
    segment((i*W*.393,.335,Z+4.254),(i*W*.393,2.53,Z+3.356),.029,8,6)
   for j in range(3):
    d=3.658-.33*j
    box(0,d*.5,Z-.187+j*.094,W+.734-.22*j,d,.151,103)
   for t in [-1,1]:
    x,y=coords11(t*(W*.5+.575),2,p,a)
    plant11(x,y,1.633,Z+.391)
    box(t*(W*.5+.575),2,Z+.023,.726,.724,.775,3)
  if not major and w>15 and kind=='dorm':
   for j in range(2,levels):
    engine11(pitch*(.87-.5*bays),.396,Z+level*(j+.276),j<4)
  to_site11(mark,p,a)
 finish(label+' · 开间与入户雨棚',721)
start('42e · 春兰路｜高层办公与生产楼','CMAB-576-582、583。原 GBA HL-E4C3ABE60 部分合并了两者。只在漫游中分开表示。层数、拆分立面和窗洞来自 221006 第 41、44 秒的影像推演。')
def pair11():
 key='HL-E4C3ABE60'
 rings=[works11['CMAB-576-'+str(k)]['ring'] for k in (582,583)]
 splits11[key]=rings
 a,b=rings
 H=50.84+works11['CMAB-576-582']['source']['Height']
 parcel11(a,50.84,H-50.84)
 rooftop11(1015.14,-891.619,H,6.414,9.947)
 box(1015,-904.1,H+.562,4,3.71,1.244,14)
 finish('CMAB 576-582 · 七层行政配套楼轮廓',761)
 desk11(a,50.84,H,'dorm','CMAB 576-582')
 height=works11['CMAB-576-583']['source']['Height']
 parcel11(b,49.705,height,90)
 H=49.705+height
 for l,y,r,w in [(1037,-870,1101,-844),(1038,-906,1140,-871),(1038,-926,1140,-907),(1037,-968,1100,-928),(1101,-870,1140,-822)]:
  cover11(l,w,r,w,r,y,l,y,H+.709,90,False)
 finish('CMAB 576-583 · 分跨生产楼',783)
 factory_front('CMAB 576-583',b,49.705,H,'mill',90)
 refs[key]=['221006-44','春兰路 · 办公楼与厂房','漫游中采用 CMAB 576-582、583 两个独立多边形和模型估高，原图为 GBA 合成轮廓。两份数据的重合面积分别为 37% 和 86%。用途、立面和开间仍为推演。']
pair11()

start('44b · 厂区｜临街白楼与横向采光带','220957 第 59、61 秒，221006 第 41、44 秒，S2 2022 年影像亮色区和蓝顶区。保留 OSM 两条道路退让。楼距、方位、高程、用途为推演，未授予测绘编号。')
def annex11():
 # The direction of both façades is visible in two different drone flights.
 # Preserve the clearance of the mapped junction with way 688732886.
 for label,l,r,b,y,z,h,style in [
  ('临街 · 方窗与玻璃转角',922.8,974.22,-1077.73,-1049.37,44.285,17.02,'front'),
  ('路口 · 白色通窗楼',1007.32,1078.21,-1112.4,-1084.09,45.729,23.716,'annex'),
  ('后排 · 生产配套楼',1008.68,1081.43,-1177.4,-1126.66,45.85,21.67,'annex')]:
  ring=[[l,b],[l,y],[r,y],[r,b]]
  foundation(l-.7,b-.74,r+.74,y+.71,z-.106)
  inferred11.append([label,ring]);parcel11(ring,z,h)
  rooftop11(l+(r-l)*.417,b+(y-b)*.579,z+h,7.431,5.996)
  if style=='annex':
   for i in range(2):
    u=l+1.5+.484*i*(r-l)
    cover11(u,y-1,u+.454*(r-l),y-1,u+.454*(r-l),b+1,u,b+1,z+h+.711,90,False)
  else:
   box(l+.628,y-4.133,z+h+1.127,.542,7.329,2.328,127)
   for j in range(2):
    A=l+7.158;B=b+6.834+j*2.229
    box(A,B,z+h+.393,4.443,1.934,.814,7)
    for p in range(11):box(A-.371*(p-5),B,z+h+.817,.122,1.754,.071,8)
   for i in range(6):
    x=r-3.2-i*3.281
    box(x,b+3.1,z+h+.127,2.824,3.417,.221,6)
    for j in range(4):box(x,b+1.94+.779*j,z+h+.248,2.745,.748,.067,93)
   box(l-.069,y-6.774,z+9.149,.357,12.734,12.238,12)
   for i in range(15):box(l-.246,y-.456-i*.897,z+9.145,.089,.071,12.29,14)
   for i in range(4):box(l-.246,y-6.772,z+3.486+i*3.601,.179,12.71,.102,90)
  finish(label+' · 体块、彩钢天窗和屋面机房',752)
  desk11(ring,z,z+h,style,label)
  # Horizontal planed surface, rising toward the side lane. The very outside
  # edge lerps back to zroad so a player can walk onto the apron.
  for n,(A,B) in enumerate(zip(ring,ring[1:]+ring[:1])):
   distance=[6.147,9.733,7.211,6.316][n]
   def outer(P):
    return (P[0]+(7.211 if P[0]==r else -6.147),P[1]+(9.733 if P[1]==y else -6.316))
   C,D=outer(A),outer(B)
   count=max(2,round(math.dist(A,B)/2.46))
   def pt(i,j):
    t=i/count;u=j/6.0
    X,Y=[(a*(1-t)+b*t)*(1-u)+(c*(1-t)+d*t)*u for a,b,c,d in zip(A,B,C,D)]
    X2,Y2=C[0]*(1-t)+D[0]*t,C[1]*(1-t)+D[1]*t
    return (X,Y,max(zroad(X,Y)+.028,z-.088+max(0,2*u-1)*(zroad(X2,Y2)+.12-z)))
   for i in range(count):
    for j in range(6):
     floor([pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],2 if j<2 else 129)
   for i in range(2,count-2,3):
    x,q,H=pt(i,2)
    if (n!=1 or abs(x-.5*(l+r))>6.44)and (n!=0 or abs(q-.5*(b+y))>6.7):
     plant11(x,q,U(.811,1.892),H-.084)
  finish(label+' · 围护与地坪',698)
annex11()
def west_apron11():
 def elevation(x,y):
  h=zroad(x,y)
  A=max(0.,995.2-x,x-1034.6,-918-y,y+864)
  k=max(0.,min(1.,(A-1.619)/11.02))
  return max(h+.036,(50.764+.0023*(y+886))*(1-k)+k*h)
 def patch(a,b,c,d,n,m,mat):
  def P(i,j):
   x=a+(c-a)*i/n;y=b+(d-b)*j/m
   return (x,y,elevation(x,y))
  for i in range(n):
   for j in range(m):
    floor([P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],mat)
 patch(982,-931,991,-851,6,40,129)
 patch(991,-931,1003.4,-851,6,40,0)
 patch(1003.4,-931,1024.36,-851,12,40,2)
 patch(1024.36,-931,1034.6,-851,6,40,0)
 patch(1034.6,-931,1047.8,-851,7,40,2)
 for j in range(21):
  x=991.86;y=-913.1+j*2.467
  if abs(y+887)<6:continue
  z=elevation(x,y)
  box(x,y,z+.03,4.568,.107,.028,4)
  if j%3==1:
   X=x-.956;Y=y+1.18
   parking.append([X,Y,.035+.004*j,j%2,[0,7,2,6][j%4]])
   coll(X,Y,4.62,1.944,.04)
 for i in range(27):
  x=986.83;y=-918.391+i*2.372
  h=elevation(x,y)
  plant11(x,y,U(3.72,6.23) if i%3==1 else U(.643,1.241),h-.141)
 for i in range(7):
  x=982.86;y=-930.148+i*11.47;z=elevation(x,y)
  segment((x,y,z-.32),(x,y,z+6.173),.08,7)
  box(x,y,z+.49,.244,.244,1.041,3)
  box(x,y,z+6.267,.54,.559,.19,6)
  box(x,y,z+6.133,.47,.481,.12,88)
  coll(x,y,.244,.244)
  lightmap.append([x,y,z+6.01,.91,.8,.716,7.67])
 finish('七层楼前 · 阶地、停放带与树列',521)
west_apron11()
refs['officeView11']=['221006-44','园区独立办公楼','CMAB 单列为办公类，约 26.6 m。这里沿独立轮廓复原可见的七层窗列，门厅和楼前道路为推演。没有证据表明它是老矿办。']
refs['worksView11']=['220957-61','春兰路 · 现状厂区','白楼转角玻璃、连续带窗和成排大跨车间都可在两段航拍中辨认。单体尺寸为估计，保留 OSM 春兰路及支路通道。']
