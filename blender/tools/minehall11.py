"""4 号地块办公楼。三段实拍共同约束雨棚、立柱、石狮、圆窗、弧形外翼。
原图小屋面 HL-4E0DDF9D0 与西翼部分重叠。用地块局部轴线推演其余轮廓。
不收录风险牌上的姓名、电话等信息。"""
from officefit11 import origin as centerH,angle as yawH,place as locH
from terrain11 import ground as ghH, G as gridH
# The channel at the office bridge is also graded in coking11.py.
gridH[150,386]=min(gridH[150,386],1.367)
refH='《那些被人遗忘的巨大“怪物”》152.84、154.42、159.94、162.21、163.44、165 和 195 秒。办公楼入口和西侧弧形窗带为画面对照，未拍侧面为推演。现场牌面为合力焦化片区 4 号地块。不等同于矿办。地块落位未实测。'
docH=json.loads((R/'tools/office11.json').read_text('utf8'))
W,H,T,L,b0,P,xl,xr,Zs,Sx,Sz,F,X,U,E,Q,Mh,Ox,Oz=docH['shape']
seedH=random.Random(634933)
def bh(x,y,w,d,b,t,k,rot=0):
 assert t>b,(b,t)
 box(x,y,(b+t)*.5,w,d,t-b,k,0,rot)
def fh(label,far=293,smooth=0):
 finish(label,far,centerH,yawH,smooth)
def sh(x,y,w,d,a=0):
 coll(*locH(x,y)[:2],w,d,yawH+a)
def walkH(points,k):
 for i in range(1,len(points)-1):
  tri=[points[j]for j in [0,i,i+1]]
  face(tri,k)
  tops.append([[round(u,5)for u in locH(*q)]for q in tri])
def textH(word,x,y,z,w,h,k,a=0):
 lettering(word,*locH(x,y,z),w,h,k,yawH+pi+a,.013,111)
def uH(x,y):return ghH(*locH(x,y)[:2])-centerH[2]
def stripH(a,b,d,z,h,k):
 x,y=a;dx,dy=b[0]-x,b[1]-y
 box(x+dx*.5,y+dy*.5,z,hypotH(dx,dy)+.007,d,h,k,0,math.atan2(dy,dx))
from math import hypot as hypotH
start('51a · 合力｜弧窗办公楼与门厅',refH)
keyH='HL-4E0DDF9D0'
splits11[keyH]=[ring11[keyH][0]]
refs[keyH]=['iron-154_42','合力矿冶集团办公楼 · 推定',refH]
cleared11=globals().get('cleared11',[])
cleared11.append([list(locH(x,y)[:2])for x,y in [(-18,-4.66),(-10,-4.66),(-5.938,-20.2),(.971,-20.2),(4,-7.06),(13,-4),(13,20),(-18,20)]])
def wingsH():
 # Rounded end to west wing with panes lying on a true polygonal arc.
 rad=3.01
 c=E+rad
 end=F+2*rad
 arc=[(c+rad*cos(t),F+rad+rad*sin(t))for t in np.linspace(-pi*.5,-1.5*pi,13)]
 plan=[(X+.148,F)]+arc+[(X+.148,end)]
 sh((X+c)*.5,F+rad,X-c+1.032,2*rad)
 for i in range(5):
  a=pi*i/5
  sh(c,F+rad,5.991,1.001,a)
 sh(X+4.372,F+.26,8.724,(end-F-.26)*2)
 sh(6.613,(F+1.78)*.5,6.62,F-1.75)
 for ri,(low,high)in enumerate([(b0+.847,3.437),(5.644,7.431),(8.022,9.821),(10.61,12.38)]):
  a=-.819 if not ri else [0,3.437,7.431,9.821][ri]
  for j,(p,q)in enumerate(zip(plan,plan[1:])):
   ex=q[0]-p[0];ey=q[1]-p[1];ll=hypotH(ex,ey)
   nx=-ey/ll;ny=ex/ll
   def at(u,s=0):return(p[0]+u*ex+nx*s,p[1]+u*ey+ny*s)
   stripH(p,q,.235,(a+low)/2,low-a,226)
   stripH(at(0,-.071),at(1,-.071),.264,low-.032,.064,229)
   stripH(p,q,.181,high+.083,.167,228)
   count=max(1,round(ll/1.163))
   for w0 in range(count):
    u=w0/count;r=(w0+1)/count
    stripH(at(u),at(r),.064,(low+high)*.5,high-low,[113,131,113,114,113,113][(j+ri+w0)%6])
    bh(*at(u,.031),.047,.064,low,high,9,math.atan2(ey,ex))
   stripH(at(0,.037),at(1,.037),.049,high-.239,.049,9)
 # Circular meeting area visible in the later shot. Steel sill, shade and balusters.
 for z in [.268,4.334,7.45,9.916,12.679]:
  bh((c+X)*.5,F+rad,X-c+.172,6.069,z,z+.192,127)
  segment((c,F+rad,z),(c,F+rad,z+.199),rad+.062,127,32)
 for z,h,k in [(12.52,.471,228),(12.823,.264,229),(13.024,.137,127),(13.121,.136,42)]:
  for p,q in zip(plan,plan[1:]):stripH(p,q,.342,z,h,k)
 for x in (Q,-4.478,.889):
  bh(x,F-.153,.288,.387,-.337,U-.134,127)
  if x==Q:
   for z in [1.12,4.226,7.11,9.81,12.31]:
    box(x,F-.331,z,.328,.134,.085,7)
   segment((x,F-.342,-.185),(x,F-.342,U-.226),.061,128,10)
 # Roof rack, fascia returns and individual barrel tiles
 for x in np.arange(c-.831,X+.791,.945):
  segment((x,F+1.19,13.22),(x,F+.111,13.824),.023,7,5)
  segment((x,F+.691,13.22),(x,F+.677,13.542),.028,7,5)
 for j in range(3):
  segment((c-.988,F+.152+j*.338,13.823-.192*j),(X+.79,F+.152+j*.338,13.823-.192*j),.044,9)
 for x in np.arange(c,X+.128,.113):
  segment((x,F-.206,13.144),(x,F+.729,13.229),.057,42,6)
 fh('四层西翼 · 半圆会议窗、横向腰带与屋顶支架',677)
 # Tiled perpendicular wing. Gaps are actually recessed between concrete spandrels.
 maxX=11.284
 bh(7.465,(end+.093)*.5,7.623,end-.122,-1.612,16.359,127)
 bh(X+.725,2.19,1.492,4.127,H-.291,16.467,226)
 bh((Sx+X)*.5+.338,.434,Sx-X+.852,.671,H-.153,16.791,226)
 bh(7.221,.989,2.138,1.371,H-.153,16.447,224+2)
 bh(5.782,end-.156,7.686,.314,-1.617,16.476,226)
 bh(6.744,10.143,9.554,end-1.196,16.384,16.67,128)
 for u in (X,3.841,6.644,8.446,11.256):
  bh(u,.251,.248,.347,H-.055,16.74,226)
 for j,(a,h)in enumerate([(4.702,7.437),(7.471,10.431),(10.456,13.386),(13.409,16.39)]):
  for pos in [(X+.128,-1),(11.251,1)]:
   xx,d=pos
   bh(xx,(4.122+end)*.5,.34,end-4.058,a,a+.976,226)
   bh(xx,(4.122+end)*.5,.327,end-4.062,h-.217,h+.031,226)
   for i in range(12):
    y=4.12+(i+.5)*(end-4.12)/12
    bh(xx+d*.041,y,.128,(end-4.12)/12,a+.96,h-.212,113 if i%4 else 114)
    bh(xx+d*.116,y-.612,.084,.052,a+.963,h-.215,9)
    if i%3==0:bh(xx+d*.196,y-.571,.158,.282,a,h,127)
  for i in range(5):
   x=6.884+i*.871
   bh(x,.086,.831,.151,a+.805,h-.247,113 if j!=2 else 114)
   bh(x-.427,-.026,.053,.119,a+.721,h-.213,9)
  bh(8.718,.062,4.931,.226,a,a+.78,226)
  bh(8.718,.062,4.932,.224,h-.288,h+.033,226)
 # Street face tile joints on end wall. A new physical letter for every character.
 for x in np.arange(2.144,6.58,.213):
  bh(x,.069,.007,.023,H+.019,16.702,128)
 for z in np.arange(H+.056,16.633,.111):
  box(4.35,.064,z,4.634,.022,.005,128)
 bh(Sx,-.132,.964,.114,Sz-.065,16.617,127)
 for k,ch in enumerate('湖南合力矿冶集团'):
  textH(ch,Sx,-.198,16.102-.752*k,.593,.598,8)
 for k in range(4):
  bh(3.737+k*2.11,11.498,2.034,11.973,15.956,16.484,128)
  bh(3.737+k*2.11,15.689,1.474,2.534,16.54,16.887,228)
 fh('主楼 · 东翼层间突出板、立面白砖和竖题字',664)
wingsH()
def canopyH():
 start('51b · 合力｜红色门楣和圆窗',refH)
 # Entry canopy and iron returns to west wing
 bh(L+W*.5,5.892,W,11.73,H,T-.112,228)
 bh(-5.902,8.044,7.241,10.314,H-.043,H+.387,127)
 bh(-9.226,7.89,.163,10.497,H-.016,H+.819,133)
 bh(-6.873,2.715,4.796,.179,H-.072,H+.838,133)
 for x in (L+P,-8.961):
  for y in ([.679,5.049,9.613]if x==L+P else[3.014,7.716,12.263]):
   for low,up,r,k in [(-1.,.603,.345,129),(.601,H,.316,127),(.61,.718,.321,161),(H-.192,H,.366,128)]:
    segment((x,y,low),(x,y,up),r,k,24)
   sh(x,y,.636,.636)
 # Slab edge with individually dislodged enamel sheets, missing spots and old sealants
 for j in range(2):
  dx=W/15.;dz=(T-H)*.5
  for i in range(15):
   t=L+(i+.5)*dx
   tint=[241,241,133,241,241,42][seedH.randrange(6)]
   bh(t,-.016+seedH.uniform(-.017,.012),dx-.008,.058,H+j*dz+.004,H+(j+1)*dz-.007,tint)
   if (j==0 and i in (2,3,5,6,7,8,10,13))or i==7:
    for _ in range(19):
     x=t+seedH.uniform(-dx*.44,dx*.44);z=H+j*dz+seedH.uniform(.054,.373)
     w=seedH.uniform(.011,.127);h=seedH.uniform(.012,.165)
     face([(x-.18*w,-.064,z),(x+w*.58,-.064,z+h*.12),(x+w*.81,-.064,z+h),(x-w*.37,-.064,z+h*.491)],seedH.choice([228,137,128,161]))
  for side in (-1,1):
   x=L+.5*W+side*W*.5
   for i in range(16):
    bh(x,(i+.5)*.723,.052,.714,H+j*dz,H+(j+1)*dz-.012,133)
 # Exterior wiring hangs loose beneath the dark red rainscreen
 for phase in [0,.027]:
  line([(L+.284+t*5.614,-.132+phase,H+.052+.403*sin(t*pi*.959)+phase)for t in np.linspace(0,1,19)],.009,134,6)
 for y in np.arange(.024,11.61,.113):
  box(L+W*.5,y,H-.023,W-.032,.011,.017,129)
 for i in range(739):
  x=seedH.uniform(L,L+W-.193);y=seedH.uniform(.1,11.511)
  if sin(2*x+.34*y)+sin(2.34*y)+seedH.random()<1.013:continue
  r=seedH.uniform(.042,.204)
  face([(x+r*cos(a)*seedH.uniform(.42,1.03),y+r*sin(a)*seedH.uniform(.28,.65),H-.038)for a in np.linspace(0,2*pi,7,endpoint=False)],seedH.choice([8,137,129,122,161]))
 for y in [2.44,6.181,10.133]:
  for x in (-2.36,1.22,4.55):
   segment((x,y,H-.063),(x,y,H-.028),.113,8,16)
   segment((x,y,H-.072),(x,y,H-.062),.083,161,16)
 fh('红搪瓷檐口 · 旧接缝、松脱压条与顶板霉斑',212)
 # Actual round aperture cut into the pier with hundred-millimetre reveals.
 x0,x1=2.843,6.621
 sh((x0+x1)*.5,.564,x1-x0,1.126)
 bh(4.912,.892,4.186,1.314,-1.228,H-.049,228)
 bh((x1+x0)*.5,.044,x1-x0,.242,-1.15,Oz-1.166,109)
 bh((x1+x0)*.5,.044,x1-x0,.242,Oz+1.166,H,109)
 for x,u in [(x0,Ox-1.166),(Ox+1.166,x1)]:
  bh((x+u)*.5,.044,u-x,.242,Oz-1.166,Oz+1.166,109)
 def circle(t,y,r):return(Ox+r*cos(t),y,Oz+r*sin(t))
 for q in range(56):
  a,b=2*pi*q/56,2*pi*(q+1)/56
  pt=lambda t:circle(t,-.077,1.166/max(abs(cos(t)),abs(sin(t))))
  face([circle(a,-.077,.659),circle(b,-.077,.659),pt(b),pt(a)],109)
  face([circle(a,-.077,.659),circle(b,-.077,.659),circle(b,.175,.659),circle(a,.175,.659)],129)
  face([circle(a,.179,.656),circle(b,.179,.656),(Ox,.179,Oz)],145)
 for r,y,rad,k in [(.628,-.097,.021,8),(.682,-.094,.024,134),(.585,.091,.016,134)]:
  line([circle(q*pi/32,y,r)for q in range(64)],rad,k,7,True)
 for j in range(-4,5):
  x=Ox+j*.121;h=math.sqrt(.598**2-(x-Ox)**2)
  box(x,.109,Oz,.014,.021,2*h,8)
 for u in np.arange(x0+.125,x1,.116):
  if .74<abs(u-Ox)<1.601:box(u,-.083,Oz,.008,.008,1.38,128)
 bh(3.315,-.096,.792,.04,2.355,2.901,127)
 textH('办公区域',3.315,-.123,2.734,.663,.128,8)
 textH('注意安全',3.214,-.124,2.519,.663,.128,8)
 # No contact numbers or risk-mitigation names from the original sign.
 bh(2.778,.733,.038,1.211,1.647,2.514,9)
 textH('合力焦化片区',2.746,.769,2.377,.837,.092,127,-pi/2)
 textH('4号地块',2.746,.771,2.19,.738,.078,127,-pi/2)
 for j in range(9):box(2.751,.798,2.093-.041*j,.009,.886-.181*(j%4),.007,161)
 fh('圆窗 · 深窗洞、有色玻璃、圆钢格栅与牌面',173,1)
canopyH()
def foyerH():
 start('51c · 合力｜水磨石挑廊、旧桌椅与凉棚',refH)
 # Walkable forecourt. Join to interpolated DEM at the kerbs without moving the block.
 def base(x,y):
  a=max(0,min(1,(x+7.102)/2.671,(8.919-x)/2.332,(y+18.)/12.))
  return (.028+uH(x,y))*(1-a)+a*(-.052+.021*min(y,0.))
 for x in np.linspace(-10,8.,19):
  for y in np.arange(-19.,.0):
   p=[(x+u,y+t,base(x+u,y+t))for u,t in [(0,0),(1,0),(1,1),(0,1)]]
   walkH(p,239)
   if int(y)%4==0 and y<-2:
    line([(a,c,z+.004)for a,c,z in p[:2]],.006,129,4)
 for i in range(46):
  u=seedH.uniform(-8.2,7.82);y=seedH.uniform(-17.817,-2.541)
  pts=[]
  for j in range(10):
   u+=seedH.uniform(-.133,.151);y+=seedH.uniform(.016,.184)
   pts.append((u,y,base(u,y)+.016))
  line(pts,seedH.uniform(.002,.009),129,4)
 # Continuous side path down to the western trees.
 for i in range(13):
  for x in range(-16,-4):
   def west(x,y):
    r=min(1,(x+16)/4.5,y/3.)
    return (1-r)*(uH(x,y)+.031)+r*max(uH(x,y)+.032,b0-.071)
   walkH([(x+u,i+v1,west(x+u,i+v1))for u,v1 in [(0,0),(1,0),(1,1),(0,1)]],228)
 bh(.947,6.518,12.153,13.082,-1.12,b0-.009,129)
 walkH([(-5.126,-.024,b0),(7.022,-.024,b0),(7.022,13.083,b0),(-5.126,13.083,b0)],126)
 # Broad threshold, 16cm risers with two narrow slab ramps and concrete bevel steps.
 for j in range(3):
  t=b0-j*.146
  y=-.147-j*.369
  bh(.017,y,6.91,.38,-.651,t-.007,161)
  walkH([(-3.436,y-.189,t),(3.471,y-.189,t),(3.471,y+.188,t),(-3.436,y+.188,t)],109)
  box(.017,y-.184,t-.019,6.919,.032,.034,129)
 for x in [-2.732,2.636]:
  a=x-.374;b=x+.374
  corners=[(a,-3.712,base(a,-3.712)+.021),(b,-3.712,base(b,-3.712)+.021),(b,.111,b0+.017),(a,.111,b0+.017)]
  walkH(corners,127)
  for t in [a,b]:
   face([(t,-3.712,base(t,-3.712)),(t,.111,-.322),(t,.111,b0+.016)],109)
 for j in range(7):
  # Interior shopfront on the right of the walk-through portico.
  y=1.375+j*1.668
  bh(3.434,y,.594,.369,b0,4.661,109)
  bh(3.204,y,.132,.411,b0,4.413,129)
  bh(3.987,y+.842,1.031,1.652,3.646,H,128)
  bh(3.583,y+.804,.113,1.364,b0,3.686,113)
  for z in [.567,1.44,1.476,3.582]:
   box(3.504,y+.855,z,.051,1.408,.027,134)
  if j in [3,4]:
   box(3.499,y+.728,1.733,.058,.175,.571,6)
   bh(3.501,y+.729,.086,.057,b0,3.651,8)
   for t in [1.45,2.004]:box(3.463,y+.732,t,.167,.045,.043,6)
 sh(3.697,7.31,1.132,11.769)
 bh(3.112,7.291,.793,11.482,4.032,H,127)
 bh(2.664,7.881,.121,1.143,4.169,4.51,34)
 textH('办公楼',2.592,7.88,4.341,.927,.24,138,-pi/2)
 for j in range(14):
  y=1.717+j*.783
  box(-.64,y,b0+.002,6.883,.003,.002,128)
 for x in [-3.428,-1.876,-.553,.464,1.472,2.889]:box(x,6.34,b0+.002,.003,12.614,.002,128)
 # Chairs with individual tubes, round feet, seat pads, collapsed wooden slats.
 def chair(x,y,az,k):
  ca,sa=cos(az),sin(az)
  def pt(a,b,z):return x+a*ca-sa*b,y+a*sa+ca*b,b0+z
  def chunk(a,b,z,w,d,h,mat):box(*pt(a,b,z),w,d,h,mat,0,az)
  chunk(.031,0,.453,.466,.437,.093,k)
  for s in [-1,1]:
   line([pt(.204,s*.202,.017),pt(.198,s*.202,.458),pt(-.183,s*.202,.423),pt(-.189,s*.202,.021)],.018,8,7)
   line([pt(-.196,s*.206,.367),pt(-.241,s*.206,.824),pt(-.274,s*.206,.913)],.015,8,7)
   if k==122:
    line([pt(-.218,s*.241,.616),pt(.093,s*.241,.631),pt(.174,s*.241,.606),pt(.168,s*.242,.456)],.019,8)
  for j in range(3):chunk(-.255-.013*j,0,.682+j*.068,.039,.46,.055,k)
  sh(x,y,.478,.443,az)
 for x,y,a,k in [(2.57,3.477,pi,122),(2.511,6.237,pi-.181,122),(2.521,6.797,pi-.286,122),(-1.792,8.417,-1.55,127),(-4.506,4.14,-1.968,127),(.057,10.631,-2.165,31)]:
  chair(x,y,a,k)
 for j in range(9):
  bh(-.742-j*.374,12.061+seedH.uniform(-.166,.22),.386,.646,b0,b0+seedH.uniform(.22,.641),seedH.choice([30,31,122,228]),seedH.uniform(-.271,.271))
 sh(-2.316,12.021,3.443,.89)
 for z,r in [(b0+.065,.213),(b0+.173,.292)]:
  line([(2.193+r*cos(t),4.939+r*sin(t),z) for t in np.linspace(0,tau,25,endpoint=False)],.014,127,7,True)
 grid([[(2.193+r*cos(t),4.939+r*sin(t),b0+z)for t in np.linspace(0,tau,25,endpoint=False)]for r,z in [(.177,.03),(.292,.179),(.275,.178),(.167,.048)]],162,True)
 fh('水磨石门廊 · 缘石、双条坡道、吊顶、门廊玻璃与座椅',176)
 box(8.733,-.836,.613,3.611,.79,.119,31)
 for ex in [7.111,10.32]:
  bh(ex,-.84,.071,.873,-1.3,.618,8)
 for k in range(3):
  capsule(7.233+k*.549,-.819,.833,.496,.368,.312,129,6,11)
  sprouts.append([*locH(7.233+k*.549,-.819,.921),.44+k*.086])
 sh(8.689,-.84,3.62,.951)
 # Concrete balustrade with three stainless-steel lines and a shadow channel.
 for side in [-1,1]:
  x=-13.491 if side<0 else 9.492;y=-.414
  for j in range(7):
   X=x+.742*j*side
   segment((X,y,uH(X,y)-.21),(X,y,1.113),.038,134)
  for z in [.24,.598,.79,1.118]:
   segment((x,y,z),(x+4.452*side,y,z),.029 if z<1 else .041,134)
  sh(x+2.224*side,y,4.471,.129)
 for x,y,h in [(-10.622,1.431,11.13),(-11.686,5.242,7.67),(-15.274,-1.482,7.78),(-15.132,9.954,5.398),(13.255,-1.988,14.02),(13.116,-5.573,13.47),(14.88,6.33,15.827),(14.615,2.154,11.96)]:
  sh(x,y,h*.032,h*.032)
  sprouts.append([*locH(x,y,max(.018,uH(x,y))),h])
  for i in range(8):
   a=x+seedH.uniform(-1.338,1.335);b=y+seedH.uniform(-1.24,1.28)
   if a>11.866 or a<-9.56:sprouts.append([*locH(a,b,max(.018,uH(a,b))),seedH.uniform(.19,.767)])
 fh('花台 · 钢管护栏与搁板',155)
foyerH()
def lionsH():
 start('51d · 合力｜守门石狮',refH)
 for index,x in enumerate([xl,xr]):
  side=1 if index else -1
  y=-.513
  def bl(a,b,z,w,d,h,k,form=.778):capsule(x+a,y+b,z,w,d,h,k,7,13,form)
  for z,h,w,k in [(-.701,.121,1.031,129),(.119,.208,.962,161),(.204,.29,.877,109),(.291,.693,.841,161),(.687,.769,.895,109),(.764,.871,.939,161)]:
   bh(x,y,w,w*1.033,z,h,k)
  # Raised relief, scroll border and recessed plinth panel.
  for a in range(4):
   az=a*pi/2
   for z in [.321,.656]:box(x+.433*cos(az),y+.433*sin(az),z,.031,.811,.035,129,0,az)
   for b in [-.331,.331]:box(x+.433*cos(az)-b*sin(az),y+.433*sin(az)+b*cos(az),.49,.031,.039,.377,129,0,az)
   pts=[]
   for t in np.linspace(-pi,pi,28):
    u=.106*sin(2*t)
    pts.append((x+.431*cos(az)-u*sin(az),y+.431*sin(az)+u*cos(az),.493+.135*cos(t)))
   line(pts,.016,109,6,True)
  # Seated haunches, front legs and forepaw on a carved ball.
  bl(0,.091,1.297,.652,.588,.813,161)
  bl(0,-.045,1.675,.607,.565,.628,161)
  bl(.254*side,-.321,1.024,.326,.326,.326,129,1)
  for s in [-1,1]:
   bl(s*.244,.095,1.107,.293,.456,.509,129)
   bl(s*.23,-.129,.987,.235,.292,.211,161)
   lift=.216 if side==s else .0
   line([(x+s*.189,y-.139,1.686),(x+s*.216,y-.199,1.469+lift*.5),(x+s*.24,y-.278,1.042+lift)],lambda i:[.169,.107,.092][i],161,11)
   bl(s*.241,-.303,.973+lift,.258,.318,.206,161)
   for j in [-1,0,1]:bl(s*.241+j*.071,-.437,.959+lift,.083,.106,.079,109)
  # Faceted muzzle, beard, curls and socketed stone eyes. No billboard silhouettes.
  bl(0,-.119,2.049,.747,.65,.651,161)
  bl(0,-.398,1.972,.531,.213,.133,229)
  bl(0,-.387,1.891,.493,.279,.129,161)
  for s in [-1,1]:
   bl(.34*s,-.051,2.246,.216,.125,.214,129)
   bl(.141*s,-.393,2.056,.294,.266,.164,109)
   bl(.167*s,-.393,2.183,.145,.119,.113,229)
   bl(.167*s,-.451,2.186,.078,.045,.071,129)
   line([(x+s*.048,y-.421,2.196),(x+s*.163,y-.418,2.265),(x+s*.308,y-.373,2.292)],.043,161)
   for j in range(3):bl(s*(.11+j*.041),-.525,1.993,.044,.038,.076,109)
  bl(0,-.506,2.101,.238,.128,.115,129)
  for j,(count,r,z)in enumerate([(6,.169,2.394),(10,.313,2.317),(13,.366,2.168),(13,.373,2.013),(11,.319,1.858)]):
   for i in range(count):
    a=i*tau/count+j*.215
    if j>1 and sin(a)<-.322:continue
    X=x+r*cos(a);Y=y-.106+r*sin(a)
    capsule(X,Y,z,.189,.185,.153,161,6,10,.86)
    line([(X+cos(a)*.081-v1*sin(a),Y+sin(a)*.081+v1*cos(a),z+u)for v1,u in [(.063,0),(.036,.048),(-.031,.054),(-.048,-.011),(-.004,-.029),(.011,.004)]],.011,129,5)
  for j in range(7):
   a=(j-3)*.07
   line([(x+a,y-.32,1.904),(x+a*.879,y-.411,1.759),(x+a*.717,y-.331,1.63+.331*abs(a))],.025,129,7)
  sh(x,y,1.025,1.024)
  fh('石狮 · '+('右座'if index else'左座'),101,1)
lionsH()
