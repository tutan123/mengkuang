"""Gatehouse kit. All heights track ramp elevations even at the first and last vertex."""
def apron11(r,elev):
 x0,x1=r+.18,r+11.9
 def vtx(x,y,d=.032):return (x,y,elev(x,y)+d)
 for s,x in enumerate((x0,x1)):
  side=(-1,1)[s]
  for j in range(22):
   a=-995.72+j*(-1016.5+995.72)/22;b=-995.72+(j+1)*(-1016.5+995.72)/22
   h1,h2=elev(x,a),elev(x,b)
   # Continuous retaining edges drop all the way to the underlying graded DEM.
   S=x+side*.182
   face([(S,a,h1+.041),(S,b,h2+.041),(S,b,ground(S,b)-.179),(S,a,ground(S,a)-.179)],71)
   face([(x,a,h1+.041),(x,b,h2+.041),(S,b,h2+.041),(S,a,h1+.041)],3)
   if j>=3:
    segment((x,a,h1+.081),(x,b,h2+.081),.092,129,6)
    if j>=5:
     segment((S,a,h1+.781),(S,b,h2+.781),.037,8)
     segment((S,a,h1+1.117),(S,b,h2+1.117),.037,7)
     if j%2==1:
      segment((S,a,h1-.128),(S,a,h1+1.139),.057,7)
      for h in (.04,.243):segment((S,a,h1+h),(S,a,h1+h+.107),.061,79)
   u=x-side*.432;w=u-side*.122
   face([vtx(u,a),vtx(w,a),vtx(w,b),vtx(u,b)],4)
   if j%4!=0:
    face([vtx(642.769,a),vtx(642.901,a),vtx(642.901,b),vtx(642.769,b)],5)
  coll(x+side*.192,-1008.635,.21,15.987)
  y=-1006.61;u=x-side*1.044;z=elev(u,y)
  box(u,y,z+.66,.471,.498,1.383,61)
  box(u,y,z+1.353,.495,.514,.13,79)
  box(u,y+.261,z+1.089,.291,.059,.214,9)
  for j in range(4):box(u-.083+j*.053,y+.302,z+1.089,.038,.039,.051,23)
  coll(u,y,.526,.587)
  for j in range(16):
   a,b=.157+j*.261,.418+j*.261
   segment((u-side*a*.173,y,z+1.27+a*.985),(u-side*b*.173,y,z+1.27+b*.985),.073,16 if j%3==1 else 10,4)
  for j in range(6):
   t=-1000.741+j*.509
   face([vtx(u-side*.13,t),vtx(u-side*3.32,t),vtx(u-side*3.32,t+.149),vtx(u-side*.13,t+.149)],5 if j%2 else 4)
 # Compact duty kiosk outside the ramp. Front faces +y, sliding gate window faces +x.
 u=633.795;y=-1006.72;z=elev(x0,y);w=4.45;d=4.976
 box(u,y,z-1.028,5.548,6.91,2.331,71);coll(u,y,5.532,6.921)
 box(u,y,z+.622,w,d,1.139,107)
 box(u,y,z+1.931,w-.127,d-.119,1.63,78)
 for xx in [-1,0,1]:
  for yy in [-1,0,1]:
   if not xx and not yy:continue
   box(u+xx*w*.485,y+yy*d*.488,z+1.925,.125,.123,1.781,8)
 for q in (-1,1):
  for i in range(-3,4):
   box(u+i*.566,y+q*d*.501,z+1.88,.031,.064,1.617,7)
   box(u+q*w*.498,y+i*.693,z+1.88,.059,.033,1.613,7)
  box(u,y+q*d*.506,z+2.314,w,.078,.06,7)
  box(u+q*w*.506,y,z+2.314,.073,d,.063,7)
 for h in [1.121,2.673]:box(u,y,z+h,w+.249,d+.27,.162,3)
 box(u,y,z+2.951,w+.948,d+.877,.529,60)
 box(u,y,z+3.297,w+1.068,d+.987,.199,10)
 lettering('门　卫',u,y+d*.5+.462,z+2.975,1.69,.342,19)
 box(u-1.33,y+d*.5+.056,z+1.239,1.086,.187,2.34,8)
 box(u-1.33,y+d*.5+.167,z+1.253,.981,.074,2.25,77)
 box(u-1.698,y+d*.5+.218,z+1.218,.036,.089,.656,7)
 for j in range(4):box(u+2.135,y-.886+.583*j,z+2.89,.637,.534,.093,88)
 lightmap.append([u+2.731,y,z+2.747,.729,.791,.88,6.13])
 # Pedestrian signs and number plaques are descriptive, not a claimed company name.
 X=x1+.517;Y=-1003.74;Z=ground(X,Y)
 segment((X,Y,Z-.21),(X,Y,Z+4.48),.061,6)
 box(X,Y,Z+3.625,1.721,.122,1.787,10)
 box(X,Y+.067,Z+3.618,1.614,.061,1.696,60)
 for j,title in enumerate(['车辆慢行','出入登记']):lettering(title,X,Y+.107,Z+3.936-.641*j,1.441,.376,19)
 coll(X,Y,.168,.159)
 for t in range(16):
  S=635.646-4.034*t
  y0=-1016.46;h=elev(S,y0);hl=ground(S,y0+.451)
  segment((S,y0,h),(S,y0,h+1.631),.043,8)
  for j in range(6):
   x=S-j*.638
   plant11(x,y0+U(.749,1.902),U(.563,1.139))
  if t%2:plant11(S+.237,y0+4.424,U(4.324,6.265))
 finish('双跨厂房 · 接坡石、门卫值班室、轨栏、减速线与抬杆',314)
