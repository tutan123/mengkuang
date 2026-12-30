# Draped cloth awnings and the lightweight tables in the market footage.
start('37d · 临街集市｜折叠伞、果箱、菜摊与路灯','飞书 220954 第 8、13、55 秒。摊主、货品与遮阳棚开合状态推演')
def market(index,x,side,style,w,dist,hue):
 y=row(x)+dist*side;az=.064+(pi if side>0 else 0.)+U(-.043,.04)
 loc=(x,y,zroad(x,y)-.003)
 def h0(x,y):
  a,b,c=transform(x,y,0,loc,az)
  return zroad(a,b)-c
 def oc(x,y,w,h):
  a,b,c=transform(x,y,0,loc,az)
  coll(a,b,w,h,az)
 side0=side
 half=w*.5;d=min(1.11,half);apex=U(2.72,3.256);height=U(2.125,2.374)
 if style!=1:
  # Scalloped valance, slightly concave support fabric with ribbing between seams.
  for e in [-1,1]:
   for f in [-1,1]:
    u=e*(half-.104);v=f*(d-.105)
    h=h0(u,v)
    segment((u,v,h-.027),(u,v,height+.021),.025,7,7)
    segment((u,v,h-.034),(u,v,h+.44),.031,3,7)
    box(u,v,h+.014,.13,.12,.036,8)
    box(u,v,height-.279,.085,.086,.15,8)
    box(u,v,height-.71,.068,.068,.095,8)
    segment((u,v,height),(0,0,apex-.03),.018,6,6)
    oc(u,v,.057,.062)
   for a,t in [(1,0),(0,1)]:
    def pt(q,r):
     sag=(1-q*q)*(.032+.042*sin(pi*r));fold=.009*sin(q*17.+index+r*.12)*(1.-r)
     return ((e*a+t*q)*half*(1.-r),(e*t+a*q)*d*(1.-r),
       height+(apex-height)*r-.083*sin(pi*r)-sag*(1.-r)+fold)
    for j in range(16):
     u=-1+j/8.;v=u+.125
     for f in range(5):
      r=f/5;rr=(f+1)/5
      tri=[pt(u,r),pt(v,r),pt(v,rr)]
      if f<4:tri.append(pt(u,rr))
      face(tri,hue)
     def lip(q,h):
      a,b,c=pt(q,0);return(a*(1.+.006*sin(q*9)),b*(1.+.01*cos(q*11)),c-h+.014*cos(q*pi*4))
     face([pt(u,0),pt(v,0),lip(v,.17),lip(u,.17)],hue)
     face([lip(u,.17),lip(v,.17),lip(v,.182),lip(u,.182)],27 if index%3 else hue)
    line([pt(-1,r)for r in np.linspace(0,1,9)],.012,hue,5)
    for j in range(4):
     u=-1+j*.5;v=u+.5
     for b1,b2 in [(.077,.293),(.293,.077)]:
      A=(.899*(a*e+t*u)*half,.885*(t*e+a*u)*d,height-b1)
      B=(.899*(a*e+t*v)*half,.885*(t*e+a*v)*d,height-b2)
      segment(A,B,.013,6,5)
  segment((0,0,apex-.396),(0,0,apex+.053),.032,8,8)
 else:
  # Round, multi-gore umbrellas visible next to the red awnings.
  h=max(2.17,height-.16)
  segment((0,-.21,h0(0,-.21)),(0,-.21,h+.808),.032,6,9)
  oc(0,-.21,.171,.137)
  for i in range(10):
   mat=[24,19,26,37,24,19,26,29,24,37][i]if hue==26 else hue
   def point(j,r):
    a=(i+j)*tau/10
    return(half*cos(a)*r,-.21+half*sin(a)*r,h+.625-.61*r**1.87-.066*sin(j*pi)*r)
   for l in range(5):
    for j in range(3):
     u=j/3;v=u+1/3;a=l/5;b=a+.2
     face(([point(u,a)]if not l else [point(u,a),point(v,a)])+[point(v,b),point(u,b)],mat)
   line([point(0,r)for r in np.linspace(.0,1,8)],.012,7,5)
   segment((0,-.21,h-.088),point(0,.641),.012,7,5)
  box(0,-.21,.12,.47,.34,.29,3)
 # Table and coloured stacking crates.
 h=.721 if style!=2 else .441
 box(0,.058,h,w-.39,.85,.076,30)
 for u in [-1,1]:
  for e in [-1,1]:
   a,b=u*(half-.327),e*.334
   segment((a,b,h0(a,b)-.033),(a,b,h),.026,6)
   segment((a,b,h0(a,b)+.078),(-a,-b,h-.04),.013,7)
 oc(0,.068,w-.4,.838)
 box(.094,-.647,.36,.88,.304,.638,30 if index%2 else 8)
 box(.094,-.631,.716,.943,.43,.075,10)
 for i in range(4):
  for j in range(2):
   if (i+j+index)%4==0:continue
   a=(i-1.5)*.46
   box(a,.12,.192+j*.311,.411,.624,.289,[39,38,79,24][(i*3+j+index)%4])
   for d1 in [-1,1]:box(a,.122,.322+j*.311,.425,.654,.021,10)
 finish('摊位 %02d ｜骨架、棚布与折叠桌'%index,129,loc,az)
 colors=[33,34,35,36,37,47,35,33]
 for i in range(4):
  width=(w-.39)*.25;u=(i-1.5)*width;y=.071
  k=[38,37,39,24,79,30,38][(i+index)%7]
  box(u,y,h+.073,width*.94,.736,.038,k)
  for s in [-1,1]:
   box(u+s*width*.461,y,h+.143,.038,.743,.159,k)
   box(u,y+s*.34,h+.146,width*.96,.034,.141,k)
   box(u,y+s*.356,h+.224,width*.982,.045,.029,k)
   for j in range(6):box(u+width*.161*(j-2.5),y+s*.364,h+.157,.024,.016,.122,k)
  col=colors[(index+i)%len(colors)]
  if style!=2:
   for j in range(5):
    for l in range(3):
     X=u+(l-1)*width*.267+U(-.019,.019);Y=y+(j-2)*.119+U(-.014,.014)
     z=h+.199+U(-.012,.044)+.036*(l%2)
     capsule(X,Y,z,.118,.114,U(.1,.18),col,4,6,.858)
     if (j*l+index)%3==0:segment((X,Y,z+.04),(X+.017,Y-.016,z+.101),.009,33,4)
  else:
   for j in range(7):
    for l in range(3):
     a=u+(l-1)*width*.255;b=y+(j-3)*.087
     segment((a,b,h+.134),(a,b,h+.271),.035,pick([29,37,40,57]),7)
     segment((a,b,h+.267),(a,b,h+.318),.022,16,6)
  if i%2:
   box(u,y+.290,h+.345,.174,.02,.109,19)
   for j in range(3):box(u-.049+.045*j,y+.306,h+.349,.019,.006,.041,8)
 finish('摊位 %02d ｜果蔬、价签与周转筐'%index,48,loc,az,1)
for j,data in enumerate([
 (-362.384,-1,0,2.428,5.781,25),
 (-378.658,-1,0,2.861,5.707,24),
 (-382.308,-1,0,2.857,5.692,24),
 (-385.417,-1,1,2.208,5.901,26),
 (-388.016,-1,1,2.404,5.77,24),
 (-394.236,-1,2,2.337,5.854,24),
 (-349.585,1,1,2.173,6.782,24),
 (-380.028,1,0,2.576,6.878,24),
 (-388.703,1,2,2.651,7.212,26),
 (-396.42,1,0,2.422,6.753,25),
 (-413.225,1,2,2.566,7.037,24)
]):market(j,*data)
