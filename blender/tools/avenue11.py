"""Frontage orthogonal to Heling Tower. Local +Y is always the outward normal."""
start('37b · 鹤岭大厦｜北端门市与楼顶字','221006 第 1 秒可见惠民大药房与百姓鞋园、屋顶红字、门前石雕，门窗与尺寸推演')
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
def medicine():
 # Align directly to the near corner of the street wing in 08. The assumed rear never crosses the OSM way.
 az=pi*.5+.014304
 loc=transform(29.40,10.84,0,(-335.940506,-509.600392,0),.014304)
 box(0,-1.652,11.12,18.26,2.127,11.681,63)
 for e in [-1,1]:
  box(e*9.097,-.823,11.42,.201,1.7,11.476,14)
  for j in range(3):box(e*9.212,-1.226,9.681+3.044*j,.109,1.596,2.137,12)
 box(0,-1.242,16.971,18.6,3.174,.238,1)
 for x in [-8.99,-5.986,-2.96,.071,3.115,6.09,9.01]:
  box(x,.037,12.996,.29,.374,8.49,63)
  for j in range(26):box(x,.234,9.56+j*.29,.289,.017,.015,14)
  box(x,.20,16.94,.46,.196,.421,1)
 for h in [10.14,13.16,16.06]:
  for j in range(6):
   x=-7.49+3.025*j
   box(x,.178,h,2.665,.16,2.27,pick([11,12,12,77,78]))
   for i in range(4):
    box(x+(i-1.5)*.869,.273,h,.051,.126,2.349,9)
   for n in [-1.154,.394,1.15]:box(x,.29,h+n,2.701,.117,.057,9)
   box(x,.19,h-1.256,2.8,.357,.112,61)
  box(0,.14,h+1.307,18.39,.288,.097,63)
 for k in range(3):
  x=-5.805+k*5.857
  box(x,-.746,17.761,5.908,.109,1.27,74 if k!=1 else 15)
  for sign in [-1,1]:
   box(x,-.631,17.761+sign*.612,5.793,.08,.038,61)
   segment((x+sign*2.694,-.83,18.306),(x+sign*2.694,-2.,17.),.033,8)
  for i in range(4):
   box(x+(i-1.5)*1.431,-.456,17.125,.248,.288,.102,9)
   box(x+(i-1.5)*1.431,-.351,17.171,.216,.122,.041,22)
 board_sign('百 姓 鞋 园',-2.199,.48,8.479,6.33,1.36,16,19,loc,az)
 board_sign('皮 鞋',-6.858,.475,8.47,2.949,1.351,56,20,loc,az)
 box(4.566,.32,8.408,7.599,.129,1.352,18)
 box(4.54,.54,9.676,3.951,.218,5.755,10)
 box(4.54,.702,9.676,3.858,.136,5.63,18)
 for side in [-1,1]:
  box(4.54+side*1.831,.821,9.676,.039,.044,5.37,19)
  box(4.54,.821,9.676+side*2.675,3.69,.036,.047,19)
 line_sign('惠 民',4.54,.87,10.56,2.94,1.21,19,loc,az,.065)
 line_sign('大药房',4.54,.87,9.059,3.04,.918,19,loc,az,.065)
 line_sign('药品零售',4.54,.862,7.866,2.067,.299,19,loc,az,.04,72)
 for k in range(6):
  x=-7.49+3.018*k
  X,Y,_=transform(x,.67,0,loc,az);z=zroad(X,Y)+.057
  top=7.82
  for j in [-1,0,1]:
   box(x+j*1.458,.254,(z+top)/2,.097,.165,top-z,7 if k%2 else 61)
  for j in [-1,1]:
   box(x+j*.715,.147,(z+top)*.5,1.335,.054,top-z,78 if k%3 else 12)
   box(x+j*.098,.382,z+.917,.036,.066,.571,7)
   box(x+j*.71,.242,z+.58,1.28,.095,.097,16 if k<3 else 18)
  box(x,.217,z-.042,3.084,1.033,.142,3)
  if k in [0,2,5]:
   for i in range(3):
    yy=.58;h=z+.295+.367*i
    box(x,yy,h,2.416,.474,.044,10)
    for j in range(10):
     if U(0,1)<.099:continue
     box(x+(j-4.5)*.219,yy+U(-.04,.05),h+.129,.197,.26,.209,pick([19,47,9,24,59,55,37,33,63]),rot=U(-.11,.11))
 for i in range(7):
  x=-7.55+2.38*i
  segment((x,.208,9.127),(x,.854,9.344),.034,8)
  box(x,.871,9.286,.247,.223,.112,9)
  box(x,.871,9.222,.222,.196,.016,22)
  if i%2==0:lightmap.append([*transform(x,.84,9.091,loc,az),1,.75,.46,3.4])
 finish('大厦北端｜回角、四联窗、栏板、落地橱窗及展架',176,loc,az)
 a,b,_=transform(0,-1.19,0,loc,az);coll(a,b,18.9,3.23,az)
 refs['corner11']=['221006-1','惠民大药房 · 百姓鞋园','门头颜色和排布见航拍。建筑进深与橱窗内部为推演。']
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
medicine();tower()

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
