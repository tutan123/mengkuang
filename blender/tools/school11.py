"""Two measured outlines, each with a different teaching elevation. 220951
establishes the repeated loggia, balustrade and stair details. Which wing faces
which direction, and the grading of the approach, are still inferences."""
start('40a · 学区与医院｜原有植槽复植','学校、医院室外照片。沿用此前植槽中心、标高和高度，灌木种类、分枝和间距推演。')
def shrubs11():
 d=np.load(R.parent/'v4/map/details.npy')
 blocks=d[(d[:,3]>=83)&(d[:,3]<=86)].reshape(-1,66,4)
 assert np.ptp(blocks[:,:,:2],axis=1).max()<1.34
 for a in blocks:
  x,y,z=map(float,(a[:,:3].max(0)+a[:,:3].min(0))*.5)
  z=float(a[:,2].min())+.074;h=float(a[:,2].max())-z
  if math.hypot(x-132.15,y+1017)<6:continue
  if -599<x<-591 and (-314<y<-307 or -298.4<y<-291):continue
  if not farWall11(x,y,.185):continue
  plant11(x,y,max(h+.028,.483),z)
  for j in range(3):
   a=U(0,tau);r=U(.344,.714)
   plant11(x+cos(a)*r,y+sin(a)*r,U(.202,.479),z-.042)
 print('garden prism runs',len(blocks),flush=True)
shrubs11()
retired11.extend([3,4,6])
start('40b · 湘锰小学｜粉色外廊、白瓷砖校舍与连廊','220951 第 31 秒的四层走廊、错挑粉栏板、檐口与雨水管，第 35、39 秒蓝门、瓷砖与外阶。立面朝向、楼栋对应及标高待测。')
def school11():
 def local_floor(x0,x1,y0,y1,z,k):
  points=[(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)]
  face(points,k)
  for j in [1,2]:tops.append([[round(v0,4) for v0 in transform(*points[i],p,a)]for i in [0,j,j+1]])
 def fence(x1,x2,y,z,h=.962,m=134,d=.139,full=True):
  n=max(1,round((x2-x1)/1.971))
  for u in np.linspace(x1,x2,n+1):
   box(u,y,z+h*.496,.046,.043,h,m)
   if full:box(u,y,z+.034,.107,.113,.074,8)
  for t in [.108,h-.11,h]:box((x1+x2)*.5,y,z+t,x2-x1+.053,.041,.032,m)
  for i in np.arange(x1+.116,x2-.044,d):box(i,y,z+h*.5,.018,.021,h-.194,m)
 def entry(x,z,y=.199):
  box(x,y,z+1.46,1.72,.14,2.95,51)
  for side in [-1,1]:
   box(x+side*.408,y+.091,z+1.23,.755,.07,2.482,60 if white else 115)
   plate11(x+side*.408,y+.132,z+1.807,.623,1.1,113)
   box(x+side*.418,y+.152,z+1.816,.045,.022,1.08,8)
   box(x+side*.112,y+.223,z+1.129,.032,.021,.321,7)
   box(x+side*.84,y+.162,z+1.456,.058,.065,2.941,134)
   for m in [.211,.703,1.331,2.41]:box(x+side*.41,y+.134,z+m,.783,.055,.035,55)
  box(x,y+.107,z+2.61,1.61,.149,.065,6)
  for j in range(12):box(x-.741+.133*j,y+.121,z+2.771,.023,.066,.331,6)
  box(x+.991,y+.087,z+1.983,.228,.052,.139,17)
 def stair(center,start,bottom,n,width,run,k,rail,tile=False):
  # Individual nosings have their own walkable surface. Bottom is tied to street grade.
  dz=(bottom-G(center,start+n*run)-.032)/n
  for j in range(n):
   t=start+j*run;z=bottom-j*dz
   local_floor(center-width*.5,center+width*.5,t,t+run,z,1 if j%3 else 105)
   face([(center-width*.5,t+run,z),(center+width*.5,t+run,z),(center+width*.5,t+run,z-dz-.019),(center-width*.5,t+run,z-dz-.019)],2)
   for l in [.035,.076]:box(center,t+run-l,z+.003,width-.02,.008,.007,71)
   for e in [-1,1]:
    u=center+e*width*.5
    face([(u,t,z),(u,t+run,z),(u,t+run,G(u,t+run)-.04),(u,t,G(u,t)-.04)],k)
    if tile:
     box(u,t+.5*run,z+.034,.126,run+.009,.159,127)
     if j%4==1:
      X=center+e*.32
      segment((X,t+.14,z+.009),(X-e*.169,t+.283,z+.009),.027,5,4)
      segment((X-e*.334,t+.14,z+.009),(X-e*.169,t+.283,z+.009),.027,5,4)
  for e in [-1,1]:
   u=center+e*(width*.5-.06)
   for v0 in [.176,.687,.944]:segment((u,start,bottom+v0),(u,start+run*n,bottom+v0-dz*(n-.72)),.033 if v0>.8 else .017,rail)
   for j in range(n+1):
    zz=bottom-j*dz;box(u,start+run*j,zz+.483,.045,.056,1.095,rail)
   coll(*coords11(u,start+run*n*.5,p,a),.178,n*run,a)
 for white,key in enumerate(['HL-5CE5B9314','HL-150288DA5']):
  o=survey11[key];H=o['loc'][2]+o['h']
  base=11.686 if white else 10.226
  tiers=5 if white else 4
  rise=(H-base-.513)/tiers
  for e in ring_edges(ring11[key][0]):
   w,a,p=e
   front=sin(a)>.9;behind=sin(a)<-.9
   balcony=front and not white
   ramp=behind and white
   G=lambda x,y:zroad(*coords11(x,y,p,a))
   register11(key,e,H+.155,2.7 if balcony else 1.28)
   n=max(2,round(w/(3.564 if balcony else 3.952)))
   if balcony:n=14
   col=w/n;bottom=min(G(x,1)for x in [-w*.49,0,w*.49])-.37
   box(0,.054,(H+bottom)*.5,w+.039,.119,H-bottom,127 if white else 106)
   box(0,.079,(base+bottom)*.5,w+.069,.123,base-bottom,128 if white else 105)
   box(0,.187,H-.391,w+.22,.584,.582,127)
   box(0,.221,H-.027,w+.39,.669,.109,1)
   box(0,.292,H-.683,w+.297,.623,.091,10)
   if white:
    for z in np.arange(bottom,H-.656,.283):plate11(0,.118,z,w,.008,126)
    for x in np.arange(-w*.486,w*.5,.421):plate11(x,.117,(H+bottom)*.5,.007,H-bottom,126)
   for i in range(tiers):
    z=base+i*rise
    if not balcony:
     box(0,.145,z-.054,w+.093,.249,.139,128)
     box(0,.278,z-.069,w+.197,.033,.038,127)
    for j in range(n):
     x=(j+.5)*col-w*.5
     if balcony and (j%3==0 or (i==0 and j==2)):
      entry(x,z)
     elif ramp and i==1 and j==n//2:
      continue
     elif (behind or front)and i==0 and j in (1,n-3):
      entry(x,z)
     else:
      wh=min(2.146,rise*.53)
      window11(x,.168,z+rise*.508,col*(.684 if not balcony else .779),wh,110 if white else 9,pick([1,2,2,3,4]),1)
      if not balcony and not i:guard11(x,.556,z+rise*.508-wh*.5-.073,.709*col,wh+.176,.177,6,.125)
     if not balcony and j%3==0:
      box(x-col*.5+.038,.21,z+rise*.473,.236,.228,rise-.178,127)
     if not balcony and i and j in [2,n-2] and U(0,1)<.31:engine11(x-col*.472,.278,z+1.18)
   if balcony:
    # Deep arcaded walkways. Pink panels cantilever in alternating bays, white pillars remain visible.
    for j in range(n+1):
     u=col*j-w*.5
     box(u,2.212,(H+base)*.5,.387,.486,H-base,127)
     box(u,2.217,base+.347,.404,.515,.694,128)
     if j in [0,4,10,14]:
      segment((u+.195,1.891,base-.03),(u+.195,1.891,H-.572),.068,76,10)
      for i in range(tiers):box(u+.131,1.877,base+.772+rise*i,.218,.167,.045,6)
    for i in range(tiers):
     z=base+i*rise
     box(0,1.271,z-.151,w+.384,2.364,.296,127)
     box(0,1.256,z+rise-.307,w+.337,2.208,.301,106)
     segment((-.5*w,1.558,z+rise-.604),(.5*w,1.558,z+rise-.604),.046,76,9)
     for j in range(n):
      x=(j+.5)*col-w*.5;pink=(j%2==0)
      box(x-col*.5,1.207,z+rise-.431,.292,2.27,.319,127)
      if j%2:
       for sign in [-1,1]:box(x+sign*.489,1.159,z+rise-.622,.021,.019,.361,6)
       box(x,1.157,z+rise-.82,1.311,.153,.101,10)
       box(x,1.157,z+rise-.881,1.182,.089,.022,23)
      if pink:
       box(x,2.656,z+.367,col+.186,.647,1.31,98)
       box(x,2.612,z+1.016,col+.249,.683,.069,64)
       box(x,2.68,z-.317,col+.195,.634,.093,127)
       fence(x-col*.497,x+col*.497,2.926,z+1.026,.252,7,.103,False)
       if i==tiers-1:
        box(x,2.65,H-.524,col+.147,1.162,.109,127)
        box(x,2.65,H-.435,col+.141,1.17,.068,128)
      elif i:
       box(x,2.289,z+.381,col,.255,.759,128)
       fence(x-col*.45,x+col*.45,2.367,z+.747,.46,7,.107,False)
    box(0,2.145,H-.389,w+.37,.647,.679,127)
    box(0,2.512,H-.086,w+.476,.202,.175,127)
   finish(('外廊粉栏板'if balcony else '白瓷校舍'if white else'教学楼端墙')+'｜'+key,209,p,a)
   if balcony:
    u=-w*.5
    # The whole upper terrace is horizontal, independent of the hillside at its front.
    # Use a continuous bearing wall below, plus two flights at different grade drops.
    local_floor(u,w*.5,.0,5.369,base+.008,81)
    for j in range(n):
     X=u+col*j
     for k in [0,1]:
      box(X+k*.5*col,2.809,base+.009,.014,5.02,.009,3)
     box(X+.5*col,5.212,base+.009,col,.036,.012,82)
     lo=G(X,5.341)-.689
     box(X+col*.5,2.699,(base+lo)*.5,col,5.312,base-lo,105)
     box(X+col*.5,5.333,base-.04,col,.198,.148,127)
     for m in range(4):
      Z=base-.422-m*.616
      if Z>lo:box(X+.5*col,5.364,Z,col,.021,.015,71)
     box(X,5.371,(base+lo)*.5,.017,.021,base-lo,71)
     if j%2==0:
      coll(*coords11(X+col*.5,2.659,p,a),col+.185,.66,a)
      if j in [0,4,8,12]:
       box(X+col*.5,3.58,base+.113,col-.172,1.13,.216,105)
       box(X+col*.5,3.58,base+.224,col-.266,1.037,.034,67)
       for k in range(17):
        plant11(*coords11(X+U(.33,col-.32),3.597+U(-.38,.38),p,a),U(.414,1.22),base+.256)
       if j in [0,8]:plant11(*coords11(X+col*.5,3.603,p,a),U(3.538,4.311),base+.25)
       coll(*coords11(X+col*.5,3.596,p,a),col-.06,1.185,a)
      else:
       x=X+col*.5
       for t in [-1,1]:
        box(x,3.611+t*.105,base+.482,2.159,.189,.052,39)
        line([(x+t*(.953-.291*sin(k*pi/12)),3.392+k*.041,base+.042+.398*sin(k*pi/12))for k in range(13)],.037,79,7)
        segment((x+t*.76,3.598,base+.066),(x+t*.81,3.598,base+.465),.027,69)
       coll(*coords11(x,3.609,p,a),2.181,.447,a)
     else:
      box(X+col*.5,1.21,base+3.335,col-.292,2.65,.247,127)
     for k in [-1,1]:
      coll(*coords11(X+k*.095,2.19,p,a),.251,.538,a)
    for i,j in [(u,-22.35),(-16.011,-6.1),(-.259,w*.5)]:
     fence(i,j,5.233,base+.004,1.05)
     coll(*coords11((i+j)*.5,5.233,p,a),j-i,.092,a)
    stair(-19.181,5.35,base+.009,8,6.343,.357,105,7)
    stair(-3.18,5.35,base+.009,14,5.842,.334,105,7)
    # Cut a short path over the old grass verge leading to each flight.
    for mid,breadth in [(-19.181,6.345),(-3.18,5.841)]:
     for i in range(7):
      y=8.36+.571*i;t=y+.571
      def march(u,r):
       return (u,r,G(u,r)+.029+.238*max(0,min(1,(r-8.36)/.601,(12.357-r)/.874)))
      u=mid-breadth*.5
      pts=[march(u,y),march(u+breadth,y),march(u+breadth,t),march(u,t)]
      face(pts,81)
      for ii in [1,2]:tops.append([[round(v0,4) for v0 in transform(*pts[j],p,a)]for j in [0,ii,ii+1]])
      for d in [0,breadth]:
       A=march(u+d,y);B=march(u+d,t)
       face([A,B,(u+d,t,B[2]-.294),(u+d,y,A[2]-.294)],2)
    for s in [-1,1]:
     x=s*w*.5;z=G(x,5.33)-.314
     box(x,2.66,.5*(base+z),.135,5.423,base-z,105)
     coll(*coords11(x,2.66,p,a),.141,5.42,a)
     if s>0:
      for h in (.42,1.05):box(x,2.66,base+h,.042,5.42,.051,7)
      for y in np.arange(.23,5.4,.189):box(x,y,base+.521,.032,.029,1.058,7)
    finish('粉栏板教学楼｜台地、扶手、花池、长凳与两段台阶',158,p,a)
    refs['rose11']=['220951-31','湘锰小学 · 教学外廊','实拍为四层错挑粉色栏板、钢护栏与檐下水管。对应的教学楼轮廓、平台与高差为推演。']
   if ramp:
    # Blue double door and school couplet on the uphill wall, protected at both sides by tiled wing walls.
    center=door_shift11(n//2,w,n);z=base+rise
    box(center,.391,z+1.673,3.249,.432,3.447,113)
    for e0 in [-1,1]:
     x=center+e0*.722
     box(x,.628,z+1.324,1.413,.152,2.624,60)
     for i in range(4):
      box(x,.711,z+.338+i*.64,1.269,.043,.553,39 if i!=1 else 60)
      box(x,.728,z+.606+i*.64,1.297,.035,.025,55)
     box(center+e0*.134,.759,z+1.279,.031,.046,.394,7)
     X=center+e0*1.632
     box(X,.657,z+1.652,.397,.774,3.559,127)
     box(X,1.059,z+1.622,.356,.061,2.989,53)
     for j,c in enumerate('书山有路勤为径'if e0<0 else'学海无涯苦作舟'):
      line_sign(c,X,1.109,z+2.832-j*.409,.271,.315,18,p,a,.012,87)
    for X in np.arange(center-1.288,center+1.35,.179):box(X,.648,z+3.033,.023,.054,.787,134)
    for h in [2.68,3.079,3.443]:box(center,.664,z+h,2.819,.08,.047,134)
    box(center,1.155,z+3.57,4.226,2.143,.166,128)
    box(center,2.117,z+3.611,4.344,.21,.259,127)
    local_floor(center-1.75,center+1.75,0,2.192,z,105)
    lo=G(center,2)-.38
    box(center,1.102,(z+lo)*.5,3.502,2.197,z-lo-.008,127)
    stair(center,2.186,z,25,3.453,.318,127,39,True)
    for e0 in [-1,1]:
     x=center+e0*1.694
     for h in [.169,.695,.953]:box(x,1.544,z+h,.058,1.273,.046,39)
     for y in [1.07,1.598,2.153]:box(x,y,z+.456,.055,.069,1.016,39)
     coll(*coords11(x,1.565,p,a),.156,1.43,a)
     for j in range(25):
      t=2.186+.318*j
      h=z-(z-G(center,10.154)-.032)*j/25
      for m in range(1,18):
       Z=h-m*.272
       if Z<G(x,t):break
       box(x+e0*.044,t+.153,Z,.031,.319,.011,126)
     X=x+e0*1.944
     for j in range(8):
      y=1.121+j*.843;lo=G(X,y)
      box(X,y,lo+.148,3.714,.864,.356,127);box(X,y,lo+.332,3.539,.846,.026,67)
      for k in range(14):
       plant11(*coords11(X+U(-1.46,1.46),y+U(-.31,.31),p,a),U(.213,.894),lo+.371)
     plant11(*coords11(X,3.196,p,a),3.874,G(X,3.196)+.372)
     coll(*coords11(X,4.012,p,a),3.7,6.743,a)
    finish('蓝色门扇与二十五级外阶｜对联、白瓷面、蓝扶手和花池',151,p,a)
    refs['steps11']=['220951-39','湘锰小学 · 外阶','蓝门、扶手、瓷砖和花池来自视频第 35 和 39 秒，位置、对联与级数为推演。']
school11()
