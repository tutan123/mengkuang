"""Frontage orthogonal to Heling Tower. Local +Y is always the outward normal."""
start('37b · 鹤岭大厦｜正面檐口与楼顶字','221006 第 1 秒可见惠民大药房与百姓鞋园、屋顶红字、门前石雕，门窗与尺寸推演')
def row(x):return -486.86+.06*(x+336)
def transform(a,b,c,loc,az):
 return (loc[0]+a*cos(az)-b*sin(az),loc[1]+a*sin(az)+b*cos(az),loc[2]+c)
def line_sign(label,x,y,z,w,h,k,origin,rot,d=.02,far=180):
 lettering(label,*transform(x,y,z,origin,rot),w,h,k,rot,d,far)
def board_sign(label,x,y,z,w,h,base,font,loc=(0,0,0),rot=0,sub='',corner=0):
 box(x,y-.065,z,w,.14,h,base)
 for u in [-1,1]:
  box(x,y+.023,z+u*(h-.026)*.5,w+.032,.055,.047,corner or 7)
  box(x+u*(w-.038)*.5,y+.023,z,.045,.055,h,corner or 7)
 line_sign(label,x,y+.06,z+h*(.092 if sub else .0),w*.804,h*(.482 if sub else .615),font,loc,rot,.023)
 if sub:line_sign(sub,x,y+.047,z-h*.279,w*.63,h*.124,font,loc,rot,.016,75)
def tower():
 origin=(-335.940506,-509.600392,0);rot=.014304
 # Red freestanding roof letters, independently editable.
 for i,t in enumerate('鹤岭大酒店'):
  x=4.734-2.54*i
  line_sign(t,x,-.164,21.506,1.882,1.834,21,origin,rot,.123,247)
  for e in [-1,1]:
   segment((x+e*.682,-.275,19.956),(x+e*.682,-.275,22.175),.032,32)
   segment((x+e*.682,-.275,21.887),(x+e*.507,-1.775,19.915),.029,6)
   box(x+e*.682,-.275,19.996,.274,.235,.173,3)
 for i in range(3):box(-.387,-.339,20.773+i*.617,12.79,.069,.063,32)
 line([(7.396+.913*cos(a),-.168,21.536+.912*sin(a))for a in np.arange(0,tau,tau/34)],.094,21,8,True)
 for e in [-1,1]:
  segment((7.396+e*.37,-.165,20.94),(7.396+e*.37,-.165,22.091),.081,21)
  segment((7.396+e*.42,-.24,19.92),(7.396+e*.42,-.24,22.17),.038,6)
 box(7.396,-.168,21.537,.82,.115,.153,21)
 # The original elephant pedestals and entrance text from 08 are retained.
 for e in [-1,1]:
  box(27.913*e,1.255,12.219,.12,.21,14.017,64)
  for x in [7.84,27.58]:
   box(x*e,1.394,13.396,.086,.219,12.31,64)
  for j in range(5):
   box(e*18.09,1.419,14.884+j*.11,19.27,.032,.015,64)
  box(e*17.902,.545,18.558,19.716,.296,.077,64)
 for h in [19.78,19.847]:box(0,1.044,h,55.8,.154,.043,64)
 # Aged jambs and small incised joints in the pinkish stone.
 for x in [-8.576,8.576,-27.784,27.782]:
  for j in range(23):box(x,1.341,7.328+j*.55,.767,.012,.013,64)
 finish('鹤岭大厦｜女儿墙钢架、屋面标志、分缝及檐线',244,origin,rot)
tower()

# Rebuild the former single nine-tent batch. Keep aerial masts and wires.
disabled.extend([20508,72024,72336,77856,81012,84264,85812,89784,92592,97056])
start('37c · 鹤岭商业美食街｜导视、停车带与巷口','飞书 220954 第 2、8、13 秒。商街路牌、银行、邮政、摊棚为画面取证，杆位、相对间距与部分文字推演')
def markers():
 # The two signs are aligned with the old marker base. Text faces towards cars from the north.
 for j,(label,w,h,hue,y,small)in enumerate([
  ('鹤岭商业美食街',1.296,6.581,59,-498.32,'停车场'),
  ('湘潭农村商业银行',1.067,6.53,19,-499.762,'鹤岭支行'),
  ('中国邮政',.811,4.58,18,-496.969,'邮政储蓄')]):
  x=-366.179-(.265 if j>1 else 0.)
  z=zroad(x,y)+.012;loc=(x,y,z);az=-pi/2+.016
  for e in [-1,1]:
   segment((e*w*.394,0,-.163),(e*w*.394,0,h-.28),.064,8,8)
   box(e*w*.394,0,.102,.272,.38,.41,2)
  box(0,0,h*.5+.329,w+.086,.199,h-.553,6)
  box(0,0,h*.5+.329,w,.238,h-.63,hue)
  for e in [-1,1]:
   box(e*(w*.5-.033),0,h*.5+.329,.031,.247,h-.713,7)
   box(0,e*.126,h-.081,w,.06,.029,10)
  box(0,0,1.13,w,.264,1.17,16 if j==1 else 59 if j==0 else 18)
  # Wording seen head-on. Use a plain back board with metal channel hardware.
  H=(h-(2.414 if j==1 else 1.824))/len(label)
  for i,c in enumerate(label):
   line_sign(c,0,.146,h-(.697 if j==1 else .131)-H*(i+.5),min(.793*w,H*1.232),min(.72*w,H*.84),9 if j==1 else 19,loc,az,.017,132)
  if j==1:
   line([(.252*cos(a),.140,h-.397+.252*sin(a))for a in np.arange(0,tau,tau/25)],.042,16,8,True)
   box(0,.146,h-.394,.06,.039,.539,16)
  line_sign(small,0,.168,1.071,w*.84,.226,19,loc,az,.011,76)
  if j!=2:line_sign('P  →' if not j else '←',0,.162,1.488,.82*w,.303,19,loc,az,.018)
  for i in range(4):
   box(0,-.132,1.32+i*(h-1.92)/3,w*.93,.055,.052,8)
  for e in [-1,1]:box(e*w*.37,-.164,h*.5,.048,.041,h-.11,6)
  coll(x,y,.38,w+.064)
  finish('竖向导视｜'+label,184,loc,az)
 # Blue parking sign and double arm overhead streetlights on the market approach.
 x=-394.825;y=row(x)-6.14;z=zroad(x,y)
 segment((x,y,z-.37),(x,y,z+7.42),.077,6,12)
 segment((x,y,z-.15),(x,y,z+.416),.152,8,9)
 for i in range(4):segment((x,y,z+.415+i*.224),(x,y,z+.523+i*.224),.086,79,8)
 coll(x,y,.24,.28)
 finish('路口导视牌镀锌立柱',155)
 loc=(x,y,z)
 board_sign('鹤岭商业美食街',.938,.085,6.59,2.99,1.419,60,19,loc,-pi/2,'←  P   停车场',10)
 for t in [-.453,.37]:
  box(.96,-.128,6.61+t,2.762,.095,.043,6)
  box(.008,-.129,6.61+t,.145,.125,.131,8)
 finish('路口蓝色停车指示牌',174,loc,-pi/2)
 # Existing booth positions in 08 are left intact. Additional roadside parking is inferred.
 for i,x in enumerate([-379.024,-381.775,-384.423,-387.464,-390.218,-392.88,-396.117]):
  y=row(x)-9.341+U(-.085,.095)
  a=pi/2+(.088 if i%3 else pi-.02)+U(-.058,.058)
  parking.append([x,y,a,[1,0,2,0,0,1,2][i],[0,1,2,0,7,1,0][i]])
  coll(x,y,4.314,1.936,a)
  for u,vv in [((x-1.317,y-2.42),(x-1.317,y+2.42)),((x-1.317,y+2.42),(x+1.296,y+2.42))]:
   paintline(u,vv,.088,4)
  for u in [-.612,.612]:
   z=zroad(x+u,y-1.61)
   box(x+u,y-1.61,z+.077,.587,.19,.154,8)
   for e in [-1,1]:box(x+u+e*.103,y-1.609,z+.079,.073,.192,.161,5)
 finish('街市拓展停车位｜橡胶挡轮与反光带',126)
 # Worn diamond and zebra crossing reinforcement. Paint is draped onto the original carriageway.
 for x0,k in [(-391.11,1),(-355.7,-1),(-320.5,-1),(-401.16,1)]:
  y=row(x0)-k*1.684
  pts=[(x0-1.66,y-.1),(x0,y-.618),(x0+1.66,y+.099),(x0,y+.619)]
  for a,b in zip(pts,pts[1:]+pts[:1]):paintline(a,b,.095,4)
 finish('车道菱形减速标记',116)
def paintline(a,b,width,mat):
 x,y=a;dx=b[0]-x;dy=b[1]-y;d=math.hypot(dx,dy)
 n=max(1,math.ceil(d/.32))
 def pt(i,t):
  X=x+dx*i/n-dy/d*width*t;Y=y+dy*i/n+dx/d*width*t
  return (X,Y,zroad(X,Y)+.011)
 for i in range(n):
  face([pt(i,-.5),pt(i,.5),pt(i+1,.5),pt(i+1,-.5)],mat)
markers()
