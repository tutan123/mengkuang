"""Admit light to the covered front while keeping the measured outline, roof
and lettering in 04 and 06. The wayfinding totem belongs to the street approach."""
start('40c · 湘鹤医院｜门诊檐下和院内车道','门诊正面照片 photo_hospital_0 / 2，飞书 220959 第 5 秒。指示牌安放位置、路缘、玻璃门内外小字和车位推演。')
def clinic11():
 p=(-254.13391,-605.040094,0);a=.016
 def t(x,y):return coords11(x,y,p,a)
 def led(label,x,y,z,w,h,k=19,far=96):line_sign(label,x,y,z,w,h,k,p,a,.016,far)
 # The public facade is 19.73 m wide. Preserve three central openings.
 for e in [-1,1]:
  for j in [0,1]:
   x=e*(4.65+2.248*j)
   for h in [12.94,13.174,14.712,15.985,16.357,18.516]:
    if 15<h<16:continue
    box(x,.751,h,2.461,.082,.037,107)
  # Ashlar quoins and scuffed cement skirting.
  for x in [3.92,6.943,9.615]:
   for j in range(15):
    z=12.601+.431*j
    box(e*x,.837,z,.232,.019,.019,101)
  for u in [5.608,8.443]:
   box(e*u,.806,12.543,2.562,.144,.28,75)
   box(e*u,.897,12.707,2.595,.089,.053,128)
  for j in [-1,1]:
   x=e*6.927
   box(x,1.252,15.687+.555*j,5.48,.053,.041,46)
   box(x+j*2.712,1.252,15.696,.051,.053,1.129,46)
  for i in range(28):
   X=e*(4.305+.191*i)
   # Two-tone meadow details along the printed public-service boards.
   box(X,1.265,15.211,.148,.034,U(.053,.156),pick([18,29,46,47]))
  for i in range(12):box(e*9.582,.919,12.491+.531*i,.224,.061,.036,6)
  box(e*4.313,2.899,14.947,.081,.266,.252,6)
  box(e*4.33,1.916,14.97,.089,2.379,.077,10)
  # Emergency exit and information boards, no made-up contact details.
  box(e*3.976,1.614,14.503,.538,.061,.717,18)
  box(e*3.976,1.662,14.577,.32,.038,.071,19)
  box(e*3.976,1.662,14.577,.075,.038,.33,19)
  led('门 诊',e*3.976,1.682,14.276,.36,.11,19,51)
 for j in range(6):
  x=(j-2.5)*1.189
  box(x,1.362,13.593,1.166,.121,2.155,113 if j in [2,3] else 115)
  for k in [-1,1]:
   box(x+.57*k,1.479,13.61,.038,.093,2.211,8)
   box(x,1.479,13.61+1.085*k,1.186,.092,.053,134)
  box(x,1.492,13.506,1.147,.032,.114,18)
  box(x,1.493,13.639,1.147,.028,.028,46)
  led('湘 鹤 医 院',x,1.519,13.502,.56,.074,19,36)
  if j in (2,3):
   X=x+(.441 if j==2 else -.441)
   segment((X,1.609,13.123),(X,1.609,14.031),.024,61,9)
   for z in [13.189,13.959]:segment((X,1.639,z),(X,1.483,z),.024,61,9)
 box(0,1.758,14.593,7.546,.116,.409,9)
 box(0,1.827,14.593,7.405,.061,.346,41)
 led('湘鹤医院   门诊服务',0,1.879,14.582,5.104,.26,21,115)
 for x in [-2.963,0,2.96]:
  box(x,2.508,14.847,1.243,.24,.059,8)
  box(x,2.519,14.812,1.184,.202,.029,23)
  lightmap.append([*transform(x,2.511,14.775,p,a),.78,.885,1.,2.954])
 for e in [-1,1]:
  x=e*3.034
  box(x,2.167,13.278,.781,.113,1.211,134)
  box(x,2.236,13.284,.729,.062,1.162,19)
  box(x,2.276,13.744,.719,.039,.208,17)
  led('门诊指南'if e<0 else '就诊须知',x,2.306,13.742,.549,.129,19,46)
  for j in range(8):
   width=U(.34,.657)
   box(x+.309-width*.5,2.283,13.489-j*.091,width,.035,.018,62 if j%4 else 17)
  for j in [-1,1]:box(x+j*.252,2.168,12.66,.041,.061,.596,6)
  coll(*t(x,2.173),.781,.196,a)
 # Landings and shallow steps follow the same heights as the old stone steps.
 for j in range(4):
  h=12.671-j*.102;y=1.264+.458*j
  box(0,y+.227,h-.055,8.832,.46,.11,81)
  box(0,y+.446,h-.023,8.81,.051,.039,82)
  for k in range(-3,4):box(k*1.189,y+.227,h+.003,.011,.462,.006,3)
  for i in [1,2]:
   pts=[(-4.416,y,h),(4.416,y,h),(4.416,y+.458,h),(-4.416,y+.458,h)]
   tops.append([[round(c,4) for c in transform(*pts[l],p,a)]for l in [0,i,i+1]])
 coll(*t(0,1.168),19.181,.738,a)
 finish('门诊｜玻璃平开门、檐下灯带、服务台立牌和台阶',152,p,a)
 # One practical parking aisle on either side, asphalt gutters, bollards and low planting.
 for i,(x,y,body,color)in enumerate([(-6.536,5.39,0,3),(-8.134,12.59,2,2),(6.956,5.35,1,0),(9.176,12.69,2,7)]):
  X,Y=t(x,y);A=a+pi*.5+U(-.051,.03)+(pi if i in [1,2] else 0)
  parking.append([X,Y,A,body,color]);coll(X,Y,4.383,1.847,A)
 for e in [-1,1]:
  for u in [5.231,7.942,10.671]:
   for i in range(9):
    v0=3.114+.533*i;X,Y=t(e*u,v0)
    z=max(zroad(X,Y),ground(X,Y)+.104)+.016
    box(e*u,v0,z,.075,.539,.015,4)
  for y in [4.161,7.39,10.494]:
   X,Y=t(e*5.067,y);z=max(zroad(X,Y),ground(X,Y)+.104)+.016
   segment((5.067*e,y,z-.15),(5.067*e,y,z+.622),.077,8,11)
   for h in [.456,.537]:segment((5.067*e,y,z+h),(5.067*e,y,z+h+.052),.08,79,11)
   coll(X,Y,.164,.164,a)
  for x in [7.15,8.67]:
   X,Y=t(e*x,1.844);z=zroad(X,Y)+.18
   box(e*x,1.844,z+.212,1.513,1.212,.467,15)
   box(e*x,1.844,z+.415,1.532,1.248,.147,63)
   box(e*x,1.844,z+.492,1.426,1.106,.048,67)
   for j in range(12):
    xx=x+U(-.629,.627);y=1.842+U(-.433,.433)
    plant11(*t(e*xx,y),U(.438,.78),z+.548)
   coll(X,Y,1.518,1.22,a)
  for d in [14.4,18.8,22.62]:
   X,Y=t(e*13.473,d);z=zroad(X,Y)+.089
   plant11(X,Y,U(6.034,9.968),z)
   for i in range(14):plant11(X+U(-.76,.76),Y+U(-.94,.96),U(.376,.972),z+.016)
 finish('停车位、档车桩和陶砖矮花池',111,p,a)
 p=(-293.116,-492.376,0);a=-pi*.5+.047
 h=zroad(*p[:2])+.16
 for x in [-.539,.539]:
  box(x,0,h+2.543,.078,.108,5.327,6)
  box(x,0,h+.101,.279,.303,.381,2)
 box(0,0,h+3.441,1.449,.264,4.599,6)
 box(0,0,h+3.441,1.359,.278,4.509,17)
 for sign in [-1,1]:
  az=a if sign>0 else a+pi
  for j,t0 in enumerate('湘鹤医院'):line_sign(t0,0,.179,h+5.127-j*.842,.803,.742,19,p,az,.037,212)
  box(0,sign*.161,h+2.14,1.287,.054,.029,10)
  X=.387
  box(0,sign*.176,h+1.714,.894,.026,.091,19)
  for e in [-1,1]:segment((X,sign*.183,h+1.714),(X-.271,sign*.183,h+1.714+.194*e),.043,19,5)
 for e in [-1,1]:
  box(0,.354*e,h+.142,3.261,.132,.417,63)
  box(1.566*e,0,h+.141,.181,.759,.417,63)
 box(0,0,h+.253,3.126,.691,.145,67)
 coll(*p[:2],3.198,.899,a)
 for j in range(18):plant11(*coords11(U(-1.43,1.43),U(-.252,.252),p,a),U(.618,1.035),h+.311)
 finish('主街转弯｜湘鹤医院双面立柱牌',219,p,a)
 refs['clinic11']=['220959-5','湘鹤医院 · 路牌','蓝底白字与花池见 220959 第 5 秒。放在主路转入门诊方向的岔口，牌位未经测量。']
clinic11()
