"""Red Flag square. Floating survey controls are solved in solveplaza11.py.
The green courts & present-day memorial remain separate from the historical palace.
Local x = West, y = South in this file. All lengths in metres."""
siteQ=json.loads((R/'tools/plaza11.json').read_text('utf8'))
geoQ=siteQ['geometry'];qRng=random.Random(814791)
refQ='飞书 221006｜6.40、7.23、13.18、14.26、15.73 秒，220957｜64.05 秒。投影约束蓝瓦出檐、球场和棚顶，门背与房内按同类推断。'
def qGround(x,y):return float(zroad(x,y,True)[0])
def qShop(y):return max(qGround(-33.6,y)+.136,qGround(-38.728+.007*(y+536),y)+.102,7.451 if y>-576 else 8.935)
def qHouse(first):
 a='north' if first else 'south';k=k11('024E0F2AC' if first else '71DF82CA4')
 front,near,far,D,r=geoQ[a]
 W=near-far-.786;D-=.801
 az=pi/2;ct=(near+far)*.5
 ref=(front+.523,ct,0)
 title='西段 · 1 栋' if first else '东段 · 10 栋附近'
 start('48a · 蓝顶沿街楼｜'+title,refQ)
 if k in oldcards11 and oldcards11[k] in oldgroups11:replacedcards11.append([k,*oldgroups11[oldcards11[k]]])
 stories=3 if first else 2
 level=3.102 if first else 3.224
 pl=r-level*stories
 L=W*.5
 x=ref[0]
 # Ground plane steps with the slope, but the upper fascia is continuous.
 blockmass11(k,x+1.84,x+D,ct-L,ct+L,6.24,pl,210)
 finish('进深 1.84 米｜骑楼后墙',740)
 box(0,-D*.5-.087,(pl+r)*.5,W,D-.174,r-pl,209)
 box(0,-D*.5,pl-.101,W+.85,D+1.213,.306,211)
 box(0,-D*.5,pl+.045,W+.958,D+1.341,.082,211)
 box(0,-D*.5,pl+.126,W+.681,D+1.011,.104,82)
 # Roof terrace, folded steel flashing, raised concrete parapet and double hip wrap.
 box(0,-D*.5,r-.031,W+.853,D+1.162,.323,211)
 box(0,-D*.5,r+.14,W+.968,D+1.283,.073,211)
 box(0,-D*.5,r+.223,W+.678,D+1.18,.071,214)
 low=r+.257;hi=r+1.511
 for end in [-1,1]:
  face([(end*(L+.388),.59,low),(end*(L+.388),-D-.417,low),(end*(L-1.096),-D-.417,hi),(end*(L-1.096),-.952,hi)],212)
  box(end*(L-1.126),-D*.5-.683,hi-.51,.129,D-.449,1.045,211)
  box(end*(L-1.134),-D*.5-.683,hi+.036,.229,D-.467,.084,211)
  segment((end*(L+.388),.59,low),(end*(L-1.096),-.952,hi),.073,213)
 face([(-L-.388,.59,low),(L+.388,.59,low),(L-1.096,-.952,hi),(-L+1.096,-.952,hi)],212)
 box(0,-.965,hi-.55,W-2.168,.127,1.119,211)
 box(0,-.926,hi+.021,W-2.047,.19,.061,211)
 box(0,-D-.285,hi-.21,W-2.099,.207,.474,211)
 for j in np.linspace(-L+1.185,L-1.185,round(W/3.83)+1):
  box(j,-D-.295,hi-.81,.243,.273,1.322,211)
  box(j,-D*.5-.364,low+.022,.063,D-.578,.034,116)
 # Maintenance stair heads. Open glazed door, small hood & a tank on the first head.
 for j,q in enumerate(([L-20.467,-L+10.215]if first else [-L+5.184])):
  y=-D+1.81
  box(q,y,low+1.585,4.616,4.594,3.155,209)
  box(q,y,low+.184,4.817,4.785,.4,211)
  box(q,y,low+3.181,5.184,5.098,.243,211)
  box(q,y,low+3.323,4.883,4.837,.072,214)
  box(q,y+2.337,low+1.277,1.378,.159,2.48,9)
  box(q,y+2.697,low+2.669,1.887,1.038,.091,211)
  for s in [-1,1]:
   box(q+2.522*s,y,low+3.531,.094,5.174,.511,211)
   box(q,y+2.501*s,low+3.534,5.12,.112,.502,211)
   box(q+2.325*s,y+.282,low+1.69,.081,1.247,1.622,114)
  if j==0 and first:
   box(q-.77,y-.265,low+4.076,1.83,2.341,1.419,127)
   segment((q+1.228,y+.33,low+3.342),(q+1.228,y+.33,low+4.431),.43,16,18)
   for z in [3.407,4.08,4.407]:segment((q+1.228,y+.33,low+z),(q+1.228,y+.33,low+z+.055),.461,133,18)
 finish(title+'｜三面蓝瓦收边、白色通廊及检修间',1400,ref,az)
 n=8 if first else 4;step=W/n
 for i in range(n):
  center=L-(i+.5)*step;head=first and i==2
  # Standing bay pilasters sit above the arcade. One plain bay in the long wing.
  for s in [-1,1]:
   u=center+s*2.229
   box(u,.031,(pl+r)*.5,.618,.845,r-pl,209)
   for d in [-1,1]:box(u+d*.309,.44,(pl+r)*.5,.048,.069,r-pl,211)
   for z,wd,de,h in [(pl+.27,.774,.914,.202),(r-.153,.868,1.014,.235),(r-.371,.749,.972,.077)]:
    box(u,.056,z,wd,de,h,211)
   if i or s<0:
    box(center+s*(step*.5-.348),-.069,(pl+r)*.5,.664,.579,r-pl-.138,209)
   box(center+s*2.964,-.135,(pl+r)*.5,.892,.263,r-pl-.26,211)
  box(center,-.151,(pl+r)*.5,3.981,.142,r-pl-.272,211)
  for t in range(stories):
   z=pl+t*level
   for s in [-1,1]:
    cornice11(center+s*.969,-.113,z+1.853,1.746,.191,1.993,8)
    cornice11(center+s*2.982,-.051,z+1.696,.826,.151,1.824,78)
   box(center,-.006,z+1.735,.198,.371,2.94,211)
   box(center,.082,z+.581,3.924,.414,.824,211)
   box(center,.13,z+.137,4.031,.787,.181,211)
  if not head:
   UQ=2.632
   face([(center-UQ,.44,r+.111),(center,.44,r+1.107),(center+UQ,.44,r+.111)],209)
   for s in [-1,1]:
    b0=(center+s*UQ,.544,r+.154);b1=(center,.544,r+1.176)
    face([b0,b1,(center,-.8,r+1.176),(center+s*UQ,-.8,r+.154)],213)
    for l,rad,tint in [(0,.113,211),(.197,.075,213),(.333,.061,212)]:
     line([(x0,l*.079+y0,z+l)for x0,y0,z in (b0,b1)],rad,tint,5)
  finish(title+'｜第 '+str(i+1)+' 跨 山花与壁柱',638,ref,az)
  for t in range(stories):
   z=pl+t*level
   for s in [-1,1]:
    u=center+s*.969
    plate11(u,.003,z+1.872,1.565,1.842,qRng.choice([113,113,112,78,131,114,11]))
    for v0 in [-.799,0,.799]:box(u+v0,.051,z+1.852,.058,.093,1.903,144)
    for zz in [.942,2.434,2.787]:box(u,.041,z+zz,1.661,.096,.06,144)
    sm=center+s*2.982
    plate11(sm,.048,z+1.692,.719,1.684,qRng.choice([12,113,78,114]))
    for d in [-.374,.374]:box(sm+d,.065,z+1.708,.037,.078,1.766,145)
    box(sm,.066,z+2.091,.755,.062,.04,145)
    box(sm,.18,z+.772,.905,.41,.077,211)
    if qRng.random()<.263:
     plate11(u+s*.568,.055,z+1.754,.318,1.556,qRng.choice([54,103,104,61]))
   guard11(center,.325,z+.953,3.727,.811,.281,9,.131)
   if (i+t)%4==2:
    for s in [-1,1]:box(center+s*1.571,.525,z+.538,.053,.405,.047,134)
    engine11(center+1.2,.377,z+.616)
  if i%2==1:
   u=center+3.829
   line([(u,.263,r-.061),(u,.264,pl+.847),(u,.431,pl+.584),(u,.649,pl+.511),(u,.657,pl+.192)],.051,128,6)
   for t in range(stories):box(u,.119,pl+t*level+1.127,.145,.289,.057,6)
  finish(title+'｜第 '+str(i+1)+' 跨 窗台、百叶和铁艺',147,ref,az)
  # Recessed, glazed shop interiors. One pair of doors behind every pier line.
  for half in [0,1]:
   u=center+step*(.25-.5*half);w=step*.5
   z=max(qShop(ct+u+side*w/2)for side in [-1,1]);h=pl-z
   px=u+w*.5-.137
   if i==n-1 and half:pd=[px,-L+.161]
   else:pd=[px]
   for x0 in pd:
    box(x0,-.399,z+h*.5-.261,.816,.903,h+.52,210)
    box(x0,-.417,z+.115,.936,1.014,.739,211)
    box(x0,-.395,pl-.535,.947,.988,.195,211)
    coll(ref[0]+.411,ct+x0,.968,.902)
   box(u,-.678,z-.367,w,2.85,.66,81)
   for s in [-1,1]:box(u+s*(w*.5-.077),-1.01,z+h*.5,.183,1.683,h,15)
   floor([transform(u+s*w*.5,y,z-.02,ref,az)for s,y in [(-1,-1.97),(1,-1.97),(1,.724),(-1,.724)]],81)
   for j in range(2):
    box(u,-.78,z+.315+1.131*j,w-.823,.76,.132,58)
   # Dark brown frames and a transom, recessed from the column line.
   for j in range(4):
    x0=u+(j-1.5)*(w-.951)/4
    box(x0,-.022,z+h*.424,(w-.951)/4-.027,.033,h*.839,pick([131,78,131,114,11]))
    if j in [1,2]:box(x0+(.261 if j==1 else -.261),.047,z+1.107,.043,.058,.569,69)
   box(u,-.021,z+h*.911,w-.834,.104,h*.156,15)
   for h0 in [.084,h*.771,h*.856]:
    box(u,.024,z+h0,w-.824,.074,.073,58)
   for j in range(5):box(u+(j-2)*(w-.94)/4,.032,z+h*.425,.064,.071,h*.879,58)
   coll(ref[0]+.974,ct+u,1.87,w-.486)
   if (2*i+half)%3==0:
    box(u,.06,z+h*.936,w-.96,.12,.046,22)
    lightmap.append([round(ref[0]-.26,3),round(ct+u,3),round(z+h*.906,3),.882,.692,.417,3.41])
  finish(title+'｜第 '+str(i+1)+' 跨 落地玻璃与底商入口',253,ref,az)
 # Side windows are genuinely perpendicular, the rear gets its own stairs.
 for side in [-1,1]:
  p=(x+D*.5,ct+side*L,0);a=0 if side==1 else pi
  box(0,.024,(r+pl)*.5,2.03,.121,r-pl-.314,211)
  for t in range(stories):
   z=pl+level*t
   window11(0,.113,z+1.761,1.395,1.921,9,4)
   guard11(0,.459,z+.9,1.66,.886,.327,144)
  for s in [-1,1]:box(s*1.12,.082,(pl+r)*.5,.144,.292,r-pl-.42,211)
  finish(title+'｜侧墙梯窗',368,p,a)
 p=(x+D,ct,0)
 box(0,-.057,(r+pl)*.5,W-.088,.176,r-pl-.182,210)
 for j in range(n*3):
  u=(j+.5)*step/3-L
  for t in range(stories):
   z=pl+level*t
   window11(u,.073,z+1.66,1.736 if j%4 else 1.214,1.66,10,t%2,0)
   if (t+j)%5==0:engine11(u+.409,.176,z+.431,0)
  if j%3==1:
   box(u,.057,(r+pl)*.5,.223,.414,r-pl,211)
  hh=qGround(*transform(u,.06,0,p,-az)[:2]);window11(u,.053,(hh+pl)*.5,1.363,min(1.673,pl-hh-.471),134,0,0)
 finish(title+'｜院内窗与排风',304,p,-az)
qHouse(True)
qHouse(False)
def qPaving(x1,x2,y1,y2,fun,k,n=3,dx=3,walk=True,edge=False):
 if x2<=x1 or y2<=y1:raise ValueError([x1,x2,y1,y2])
 UQ=np.linspace(x1,x2,math.ceil((x2-x1)/dx)+1)
 VQ=np.linspace(y1,y2,math.ceil((y2-y1)/n)+1)
 def p(x,y):return (float(x),float(y),float(fun(x,y)))
 for ix0,(a,b)in enumerate(zip(UQ,UQ[1:])):
  for iy,(c,d)in enumerate(zip(VQ,VQ[1:])):
   pts=[p(a,c),p(b,c),p(b,d),p(a,d)]
   floor(pts,k,walk)
   if not edge:continue
   for side,on in enumerate((iy==0,ix0==len(UQ)-2,iy==len(VQ)-2,ix0==0)):
    if on:
     e,f0=pts[side],pts[(side+1)%4]
     face([e,f0,(*f0[:2],f0[2]-1.36),(*e[:2],e[2]-1.36)],82)
def qDrive(x,y):
 curb=-38.75+.0068*(y+513)
 t=min(1.,max(0.,(x-curb)/4.723))
 return max(qGround(x,y)+.048,.032+qGround(curb,y)*(1-t)+(qShop(y)-.1)*t)
def qLot(x,y):
 return max(qDrive(x,y),9.76-.036*(y+586.05)+.095*(x+34.414)) if x< -33.819 else max(qGround(x,y)+.069,9.76-.036*(y+586.05)+.095*(x+34.414))
def qStreet():
 start('48b · 蓝顶沿街楼｜车位和楼间便道',refQ)
 for u,d in [(-633.293,-594.441),(-578.718,-506.457)]:
  qPaving(-39.446,-33.097,u,d,qDrive,0,.791,.73,True,True)
  for g in np.arange(u+.046,d-1,1.13):
   e=-37.723+.004*(g+530)
   qPaving(e,e+.085,g,g+1.061,lambda x,y:qDrive(x,y)+.014,4,.425,.723,False)
  for g in np.arange(u+3.426,d-4,11.584):
   x=-36.822;z=qDrive(x,g)+.002
   box(x,g,z,.447,.622,.042,8)
   for j in range(13):box(x,g+(j-6)*.043,z+.025,.392,.021,.038,146)
  finish('旧柏油与路边泄水篦',265)
 # Recess between wings. The two rows face a single aisle under a courtyard staircase.
 qPaving(-39.45,-18.78,-595.01,-578.475,qLot,0,.742,.783,True,True)
 for l,low in enumerate([-593.873,-584.636]):
  for i in range(5):
   a=-34.321+i*2.537
   for x1,x2,y1,y2 in [(a,a+.093,low,low+5.153),(a-2.45,a+.092,low,low+.106),(a-2.45,a+.093,low+5.038,low+5.155)]:
    if x1< -35.2:continue
    qPaving(x1,x2,y1,y2,lambda x,y:qLot(x,y)+.022,4,.746,.733,False)
   if i and (i,l) in [(2,0),(3,1),(4,0)]:
    vx=a-1.353;vy=low+2.558;ang=pi/2*(1 if l else -1)-.032
    parking.append([vx,vy,ang,1 if i==4 else 0,0 if not l else 6]);coll(vx,vy,4.595,1.973,ang)
   if i:
    for s in [-1,1]:
     x=a-1.213+s*.66;y=low+(.688 if l==0 else 4.347)
     box(x,y,qLot(x,y)+.066,.394,.146,.106,9)
     box(x+.018,y,qLot(x,y)+.112,.186,.153,.054,79)
 for y in [-579.12,-593.91]:
  for i in range(3):
   x=-29.62+i*3.394
   box(x,y,11.679,2.751,.255,2.847,15)
   for s in [-1,1]:
    box(x+s*.627,y,11.621,1.153,.276,2.601,78)
    box(x+s*.133,y,11.487,.06,.422,.346,69)
   box(x,y,12.457,2.714,.29,.078,58)
 finish('楼间车位与侧门',342)
 # Two flights with concrete cheek walls and hand rails in the drone view.
 def step(t):return 11.432+t*.1683
 a=-593.904
 for i in range(21):
  y=a+i*.286;z=step(20-i)
  box(-20.008,y,(z+10.419)*.5,2.301,.29,z-10.419,105)
  box(-20.008,y+.093,z-.017,2.357,.11,.052,82)
  if i%4==0:
   for u in [-1.125,1.125]:box(-20.008+u,y,z+.469,.048,.047,.946,116)
 for u in [-1.125,1.125]:
  for h in [.942,.678,.356]:segment((-20.008+u,a,step(20)+h),(-20.008+u,a+20*.286,step(0)+h),.033,116)
 coll(-20.008,a+2.841,2.318,6.062)
 box(-17.351,-584.23,12.071,4.147,6.422,3.726,127)
 box(-17.281,-584.23,14.019,4.764,6.816,.214,92)
 coll(-17.351,-584.23,4.169,6.449)
 for y in [-582.795,-585.776]:
  box(-19.452,y,12.689,.148,1.458,1.253,113)
  for u in [-.736,0,.736]:box(-19.552,y+u,12.689,.1,.079,1.315,10)
  box(-19.539,y,12.126,.076,1.621,.072,10)
  box(-19.539,y,13.294,.076,1.621,.072,10)
 # Mid landing at rear and connecting rear canopy. Access is inferred beyond the roofline.
 box(-19.988,-594.754,14.693,2.352,1.531,.188,105)
 box(-17.142,-594.659,14.621,3.487,1.806,.207,105)
 box(-19.095,-591.125,12.456,.413,7.569,4.511,103)
 finish('白墙值班房与两排梯道栏杆',334)
qStreet()
