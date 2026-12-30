
def rowReturn82(location,a,span,d,levels,stories,flip,period):
 rng=random.Random('returns-'+str(location));step=period
 # Rear windows and steel lintels anchor the long mass in reverse views.
 for j in range(len(levels)):
  for i in range(5):
   x=(j+(i+.5)/5)*span/len(levels)*flip
   for k in range(stories):
    z=levels[j]+k*step+1.872
    window11(-x,.025,z,1.617 if i%2 else 1.284,1.423,rng.choice([127,116,6]),i+k,0)
    if (k*5+i+j)%6==2:engine11(-x+.517,.04,z-.876,0)
    if k<2 and i%2==0:guard11(-x,.243,z-.736,1.753,1.493,.242,7,.189)
  finish('背墙 · 两扇窗与斜撑架',219,(*coords11(0,-d,location,a),location[2]),a+pi)
 for j,e in enumerate([0,span]):
  sign=(-1 if j==0 else 1)*flip
  for u in [-.242,-d+.253]:
   for t in [-.074,.261]:
    segment((t+e*flip,u,levels[-j]-.11),(t+e*flip,u,levels[-j]+stories*step+.317),.053,127,6)
  for m in range(5):
   y=-1.432-m*(d-2.669)/4
   box(e*flip+sign*.034,y,levels[-j]+.239,.056,.432,.238,8)
   box(e*flip+sign*.091,y,levels[-j]+.33,.106,.516,.069,71)
  for k in range(stories):
   y=-.825*d
   z=levels[-j]+k*step+1.864
   box(e*flip+sign*.047,y,z,.064,.636,.811,116)
   box(e*flip+sign*.091,y,z,.061,.571,.727,112)
   box(e*flip+sign*.11,y,z-.408,.219,.711,.086,3)
   box(e*flip+sign*.097,y+.019,z,.074,.061,.794,6)
   box(e*flip+sign*.048,-d*.5,levels[-j]+k*step+.572,.123,d+.008,.061,228)
 finish('山墙 · 开洞、通气与板带',298,location,a)
def top82(location,a,span,d,levels,stories,flip,period):
 w=span/len(levels)
 for j,base in enumerate(levels):
  z=base+stories*period+.268;x=flip*(j+.5)*w
  box(x,-d/2,z,w,d+.517,.239,228)
  box(x,-d/2,z+.156,w,d-.188,.091,123)
  for y in [-d+.074,-.066]:
   box(x,y,z+.36,w,.21,.636,242)
   box(x,y,z+.69,w,.324,.071,3)
  for e in [-1,1]:
   box(x+e*(w/2-.125),-d/2,z+.35,.218,d,.553,227)
  u=(w*j+6.347)*flip
  box(u,-3.461,z+1.268,2.673,4.623,2.377,242)
  box(u,-3.461,z+2.567,3.132,5.061,.187,71)
  box(u,-1.11,z+1.561,1.314,.109,.947,78)
  for i in range(3):box(u-.551+i*.543,-1.014,z+1.556,.051,.064,.944,116)
  for i in range(4):
   a0=x+i*1.366-1.687;b=-d+1.733+.723*(i%2)
   segment((a0,b,z+.116),(a0,b,z+1.011),.073,6,7)
   segment((a0,b,z+.96),(a0,b,z+1.052),.117,7,7)
 finish('女儿墙与屋顶平台',927,location,a)
def passageHeight81(x):
 return curve([(127.462,20.241),(132.0,20.27),(136.542,20.604),(142.27,21.302),(145.,21.53),(153.413,21.753),(164.78,21.792),(172.087,21.928),(177.06,22.036),(184.579,21.783),(190.146,21.375),(195.733,20.951),(200.41,20.826)],x)
redLaneNote='《雨天闲逛》39、48、49、58、68、72 秒。CMAB 576-572、EAB-XT-169163 与地图合并楼群间的缝隙提供朝向约束。两层附房、小道坡度、楼层与绿植位置均为视频估算。'
def shoulder81():
 start('48a · 侧巷｜厨房笼窗与白条砖',redLaneNote)
 loc=(AX,AY,AZ);key='HL-9269B20B4';end=-954.916;width=AY-end;depth=10.266
 blockmass11(key,AX-depth,AX,AY-width,AY,18.487,AZ+6*A81['step']+.282,242)
 box(AX-depth/2,AY-width/2,AZ-.196,depth+.068,width+.073,.793,228)
 finish('楼梯山墙 · 旧六层',1249)
 commonFront82(loc,-pi/2,width,6,1,2,[0.,0.])
 rowReturn82(loc,-pi/2,width,depth,[.0,.0],6,1,A81['step'])
 top82(loc,-pi/2,width,depth,[.0,.0],6,1,A81['step'])
 # Vent corrugation and wet soot at the end flat.
 box(.992,.511,3.674,.915,.056,1.051,127)
 for t in [0,.181]:
  line([(1.08,.641,3.456+t),(1.11,.652,3.811+t),(1.151,.632,3.922+t),(1.231,.59,4.004+t),(1.248,.48,4.097+t)],.113,8,10)
 for j in range(3):
  spliced82((5.937-j*.605,.791,7.217),(.127,.578,3.466+j*.15),.087,244,.017,11)
 coil82(.056,.449,3.41,.178)
 box(1.803,.673,3.174,1.602,.301,.241,7)
 finish('西头厨房罩、弯管与线缆',81,loc,-pi/2)
 meter82(-.432,.034,1.521,247,1.062)
 line([(-.427,.183,.976),(-.447,.124,.857),(.147,.129,.871),(.148,-.849,.865),(.249,-.849,.87)],.049,237,8)
 line([(-.415,.05,.134),(-.392,.121,3.134),(-.373,.038,11.096)],.041,128,7)
 for h in [3.457,3.608,5.62]:
  spliced82((-.054,.191,h),(-10.452,.232,h-.052),.122,244,.018,11)
 finish('黄色挂箱与绕角白管',101,loc,0)
 refs[key]=['rain-49','红旗侧巷 · 东侧住宅',redLaneNote]
 # The short blind wall visible beside the close approach.
 x1,x2=170.971,174.678;y=AY-1.861;z=passageHeight81(x2);end=AY-9.716
 for x in [x1,x2]:
  box(x,(end+y)*.5,z+.469,.163,y-end,3.578,227)
  coll(x,.5*(end+y),.163,y-end)
 box((x1+x2)/2,y,z+.618,x2-x1,.169,3.312,243)
 coll((x1+x2)/2,y,x2-x1,.173)
 box((x1+x2)/2,(end+y)/2,z+2.306,x2-x1+.488,y-end+.392,.098,250)
 for u in np.arange(x1-.204,x2+.16,.187):
  box(u,(end+y)/2,z+2.363,.026,y-end+.412,.043,116)
 for i in range(11):
  x=x2+.18+U(0.,.77);t=y-U(.297,2.63)
  plant11(x,t,U(1.41,2.786),z-.133)
 finish('前墙旧水泥棚',178)
def shortWing81():
 start('48b · 侧巷｜红木框与两层附房',redLaneNote)
 X=AX+A81['forward'];u=AY+A81['aisle'];w=A81['annex'];a=AX-9.527
 h=AZ+A81['depth'];z=AZ-1.819
 blockmass11(rk81,a,X,u,u+w,z-1.073,AZ+3.377,242)
 # Cracks between the annex and main block are closed by a thinner infill.
 blockmass11(rk81,a,X,u+w,-916.901,z-1.247,h,242)
 blockmass11(rk81,162.44,X,u+w,-916.901,h,AZ+13.145,242)
 for x in [a,X]:
  face([(x,u,AZ+3.345),(x,u+w,AZ+3.345),(x,u+w,h)],242)
 def pitch(y):return AZ+3.372+(h-AZ-3.372)*(y-u)/w
 x0=a-.368;x1=X+.514;y0=u-.58;y1=u+w+.22
 for d in [-.079,.019]:
  face([(x,y,pitch(y)+d)for x,y in [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]],250)
 for x in np.arange(x0,x1,.191):
  segment((x,y0,pitch(y0)),(x,y1,pitch(y1)),.032,3,5)
 for x in [x0,x1]:
  for j in range(2):
   segment((x,y0,pitch(y0)-.054*j),(x,y1,pitch(y1)-.054*j),.043,8,6)
 for i in range(10):
  x=a+.47+i*1.178
  line([(x,u+.014,AZ+2.987),(x,u-.496,AZ+3.131)],.028,8,5)
 finish('水刷石两层小楼与铁皮斜屋面',549)
 # Two floors of red-painted wooden frames and one full barred lower return.
 for j in range(2):
  b=2.736 if j else .619;d=-w*.468 if j else -w*.49;W=1.12 if j else 1.51
  window11(d,.028,b,W,1.235 if j else 1.492,48,j,1)
  for e in [-1,0,1]:box(d+e*W*.441,.143,b,.053,.057,1.195 if j else 1.452,48)
  box(d,.146,b+.214,W,.069,.053,48)
  if not j:
   rainCage82(d,.061,b-.798,W+.176,1.609,.18,6,.126)
   roofEdge82(d,.0,b+.986,W+.292,.517,228)
 # Site-space building & roof and the local windows have separate origins.

 engine11(-w-.117,.016,-.036,1)
 # Tiled return behind the lopsided addition. Its first window sits below alley level.
 for j in range(5):
  h1=.1+3.011*j
  window11(-w-1.256,.016,h1,1.483,1.741,7 if j>1 else 48,j)
  roofEdge82(-w-1.253,.0,h1+1.003,1.71,.636,3)
  if j<2:rainCage82(-w-1.261,.029,h1-.804,1.47,1.672,.309,116,.121,True)
  segment((-w-.269,.14,h1-1.512),(-w-.269,.142,h1+1.524),.054,7,6)
  box(-w-1.172,.071,h1+1.398,2.392,.211,.154,228)
 box(-w-.068,.044,5.836,.153,.169,15.014,242)
 box(-w-1.197,-.721,13.18,2.623,2.393,.152,3)
 line([(-w-.246,.127,-.596),(-w-.091,.154,1.743),(-w-.169,.231,2.062),(-w-.06,.142,4.674)],.047,127,7)
 spliced82((-.071,.124,3.287),(-w-.213,.226,2.651),.258,244)
 finish('附房正面 · 暗红旧木窗',118,(X,u,AZ),-pi/2)
 window11(1.432,.043,2.204,1.371,1.246,48,2)
 roofEdge82(1.432,0,2.981,1.68,.547,250)
 for xx in [1.696,7.961]:
  box(xx,.159,1.671,.057,.086,3.123,7)
 box(4.671,.021,-.141,8.372,.261,.288,227)
 box(6.342,.017,-1.13,6.784,.231,1.659,243)
 for j in range(3):
  a0=-.191-j*.117
  spliced82((0,.116,a0),(5.91,.126,a0),.19,244,.013)
 finish('支巷侧脸与腰线',96,(X,u,AZ),pi)
 # Upper wall on the return, and a mossy, sloping exterior stair.
 x0=a+.142
 coll(x0,-919.977,.226,4.266)
 box(x0,-919.977,AZ-.201,.266,4.266,4.311,228)
 for j in range(10):
  y0=u-.112+j*.294;y1=y0+.294
  ztop=21.834-.151*j
  x=x0-1.131
  box(x,(y0+y1)/2,ztop-.806,1.942,y1-y0,1.561,243)
  floor([(p,t,ztop)for p,t in [(x-.97,y0),(x+.97,y0),(x+.97,y1),(x-.97,y1)]],228)
  box(x,y0+.013,ztop-.016,1.946,.084,.043,71)
  box(x-.971,y0+.146,ztop-.089,.157,.314,1.542,228)
 segment((x-.97,u-.172,22.583),(x-.97,u+2.971,21.014),.083,71,5)
 coll(x-.973,u+1.324,.169,3.003)
 finish('靠墙十级水泥梯与斜压顶',116)
def crossing81():
 start('48c · 红旗村｜入巷坡道与蓝色栏杆',redLaneNote)
 def u0(x):return AY+1.23+.26*min(1.,max(0.,(x-154)/12))
 def h(x,y):
  z=passageHeight81(x)-.016*abs(y-u0(x))
  return max(z,ground(x,y)+.059,zroad(x,y)+.019 if x>193 else -1)
 def p(x,y,d=0):return (x,y,h(x,y)+d)
 def edge(x,w):
  d=clamp_cross((x-165.459)/15)
  if w>0:return AY+2.302+.063*min(1.,max(.0,x-156.183))+.918*clamp_cross((153.31-x)/3.25)+8.463*clamp_cross((x-177.9)/16)+3.95*clamp_cross((x-175.02)/7.633)
  return AY-.073-5.128*clamp_cross((x-164.77)/.621)-3.29*clamp_cross((145.-x)/3.29)
 def clamp_cross(t):return min(1.,max(0.,t))
 positions=sorted(set([*np.arange(128,200,.807),128.,136.,144.,154.,163.,164.78,165.476,172.47,201.32]))
 for x0,x1 in zip(positions,positions[1:]):
  for i in range(6):
   corners=[p(x,edge(x,-1)+(edge(x,1)-edge(x,-1))*s/6)for x,s in [(x0,i),(x0,i+1),(x1,i+1),(x1,i)]]
   floor(corners,239)
  for side in [-1,1]:
   y0=edge(x0,side);y1=edge(x1,side)
   if x0>166 or x0<154:
    a0=2.58 if side<0 else 1.481 if x0<179.96 else 4.13
    if 132.<x0<142.75:a0=4.763
    y2=y1+side*a0;y3=y0+side*a0
    if side==1 and 166.<x0<180.79:
     # A retaining wall protects the narrow section beside the lower courtyard.
     floor([p(x0,y0),p(x1,y1),(x1,y1,ground(x1,y1)-.052),(x0,y0,ground(x0,y0)-.052)],243,False)
    else:
     floor([p(x0,y0),p(x1,y1),(x1,y2,ground(x1,y2)+.01),(x0,y3,ground(x0,y3)+.01)],238)
  if 143.<x0<165.501:
   for row in [0,1,2]:
    ya,yb=[(-.053,.589),(.589,.863),(.863,.981)][row]
    dz=[.059,-.01,.033][row]
    floor([p(x,AY+y,dz)for x,y in [(x0,ya),(x0,yb),(x1,yb),(x1,ya)]], [243,3,228][row])
    if row==0:
     floor([p(x0,AY+yb,dz),p(x1,AY+yb,dz),p(x1,AY+yb),p(x0,AY+yb)],243,False)
   if x0<158.25 and int(x0)%2==0:
    for y in [.067,.286,.45]:
     x=(x1+x0)*.5;plant11(x,AY+y,U(.095,.217),h(x,AY+y)+.119)
  if 136.724<x0<192.143 and int(x0*1.12)%9==0:
   a=AY+1.542
   line([p(x0+U(-.196,.165),a+(i-4)*.19,.003)for i in range(9)],.005,71,4)
 finish('巷道与两种高程的接缝',387)
 for low,hi in [(137.64,151.224),(155.768,170.552),(170.552,180.806)]:
  m=math.ceil((hi-low)/1.19);last=None
  pts=[]
  for j in range(m+1):
   x=low+(hi-low)*j/m;y=edge(x,1)-.081;z=h(x,y)
   box(x,y,z+.491,.046,.049,1.028,233)
   box(x,y,z+.037,.129,.129,.074,71)
   if last:
    x0,y0,z0=last;d=math.hypot(x-x0,y-y0);a=math.atan2(y-y0,x-x0)
    for hz in [.283,.638,1.012]:
     segment((x0,y0,z0+hz),(x,y,z+hz),.019 if hz<1 else .029,233,7)
    coll((x+x0)/2,(y+y0)/2,d,.092,a)
    for s in [1,-1]:
     xx=(x0+x)*.5;yy=(y0+y)*.5
     if s==1 and xx>156:
      plant11(xx,yy-.083,U(.06,.181),h(xx,yy))
   last=(x,y,z)
 finish('蓝杆、镀锌压帽和膨胀脚',151)
 for a in [137.911,142.622,147.339,149.291,157.614,165.24,173.28]:
  x=a;y=AY+1.572;h1=h(x,y)
  for i in range(14):
   dx=U(-.411,.366);dy=U(-.389,.351)
   b=U(.015,.047);th=U(0.,tau)
   pos=p(x+dx,y+dy,.013)
   face([(pos[0]+b*t*cos(th)-b*s*sin(th),pos[1]+b*t*sin(th)+b*s*cos(th),pos[2]+q*.017)for t,s,q in [(-1.,0,0),(0,.48,.17),(1.,0,.44),(.17,-.46,.122)]],pick([249,96,94,249]))
 finish('榆树落叶',49)
 # Utility pole on the right and a smaller concrete pole at the bend.
 a=AX+A81['poleD']+.651;b=AY+A81['poleU']+.083
 for i,(x,y,ht) in enumerate([(a,b,9.633),(132.068,-917.202,8.88)]):
  z=h(x,y);segment((x,y,ground(x,y)-.27),(x,y,z+ht),.149 if i==0 else .114,228,13)
  coll(x,y,.311,.311)
  for e in [0,.96]:
   box(x,y,z+ht-.676-e,.129,2.103,.076,8)
   for j in [-1,0,1]:segment((x,y+j*.891,z+ht-.676-e),(x,y+j*.891,z+ht-.463-e),.061,126,7)
  for m in [1.67,4.617,5.127,6.581]:segment((x,y,z+m),(x,y,z+.044+m),.157,8,10)
  for j in [0,1]:coil82(x+.101,y+.256+j*.576,z+4.532,.254,-pi/2)
 for e in [.0,.911]:
  for j in [-1,0,1]:
   spliced82((a,b+j*.891,h(a,b)+9.117-e),(132.068,-917.202+j*.891,h(132.068,-917.202)+8.352-e),.932+.129*j,8,.017,17)
 for i in range(5):
  spliced82((a,b,26.365+i*.077),(AX+.59,AY-.227,25.263+i*.112),U(.113,.537),244,.013)
  spliced82((a,b,26.185+i*.079),(180.928,-933.81,27.32+i*.051),U(.232,.616),244,.015)
  spliced82((a,b,26.335+i*.086),(167.177,-917.892,25.451+i*.094),U(.061,.381),8,.014)
 spliced82((a,b,26.724),(167.478,-909.107,26.191),.139,244,.018)
 finish('电杆 · 瓷瓶、弧垂线与挂圈',177)
 for x,y,r in [(172.211,-918.447,2.16),(175.184,-918.119,1.615),(176.355,-917.272,1.819)]:
  plant11(x,y,r,ground(x,y))
 x,y=176.282,-919.018;z=ground(x,y)
 # Inclined stem and canopy shaped by the 39 s silhouette.
 line([(x,y,z-.17),(x,y-.671,z+1.908),(x+.391,y-2.473,z+5.387),(x+.456,y-3.079,z+6.753),(x+.139,y-3.292,z+8.232)],lambda j:.233-j*.031,236,11)
 coll(x,y,.448,.391)
 for i in range(8):
  a0=i*2.398;r=U(1.348,3.36)
  end=(x+cos(a0)*r,y-2.611+sin(a0)*r,z+U(5.441,7.889))
  line([(x+.391,y-2.473,z+5.387),((x+end[0])*.5,(y-2.413+end[1])*.5,z+6.502),end],lambda j:.136-j*.052,236,7)
  plant11(end[0],end[1],U(4.865,6.298),max(ground(end[0],end[1])+3.482,end[2]-2.637))
 finish('伸向线缆的斜树',158,smooth=1)
shoulder81()
shortWing81()
crossing81()
