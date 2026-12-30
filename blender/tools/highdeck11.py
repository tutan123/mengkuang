"""A two-line elevated railway. Collision is by actual pier, not the overhead deck.
Height is fitted to the station approach film. Not a surveyed longitudinal profile.
"""
start('46r · 沪昆高铁｜双线箱梁桥','OSM 253163126、912769969 双线中心与 103195116 湘锰专用线的交会。由 221006 第 54 秒辨识的 8 处桥墩反算，桥高、墩距、桥尾过渡、接触网均为视觉推演。')
def draw_bridge11():
 span_data=json.loads((R/'tools/span11.json').read_text('utf8'))
 regional=json.loads((R/'tools/regional11.json').read_text('utf8'))
 ps=regional['piers'];types=regional['flags'];j0,j1=regional['main']
 tunnel=types.index(2);roof=tunnel+3
 stop=roof+6
 station11['viaduct']=dict(osm=span_data['osm'],piers=ps[:stop+1],fit=span_data['fit'],otherOsm=regional['ids'],main=[j0,j1],kind=types[:stop])
 def center(j):
  d,x,y,h,z=ps[j];q=max(0,j-1);k=min(len(ps)-1,j+1)
  a=math.atan2(ps[k][2]-ps[q][2],ps[k][1]-ps[q][1])
  return (x,y,h,z,a)
 # Tree canopy reserve on deck, plus the connected approach embankments.
 pts=[[p[1],p[2]]for p in ps[:roof+1]]
 station11['overhead']=pts
 def section(j,v=0,z=0,t=0):
  x,y,h,_,a=center(j)
  return(x-v*sin(a)+t*cos(a),y+v*cos(a)+t*sin(a),h+z)
 def pier(j):
  x,y,h,z,a=center(j)
  if j in regional['noPier'] or j>=roof:return
  if j<1 or (types[j]!=1 and types[j-1]!=1):return
  if types[j]!=1 or types[j-1]!=1:
   box(x,y,(z+h)*.5-1.06,4.719,12.911,h-z+1.91,103,0,a)
   coll(x,y,4.73,12.93,a);return
  def ring(width,depth,z):
   row=[]
   for e in [1,-1]:
    for t in np.linspace(-pi*.5,pi*.5,10 if j0<=j<=j1 else 6):
     row.append(section(j,e*(width*.5-depth*.5+cos(t)*depth*.5),z,e*sin(t)*depth*.5))
   return row
  # Hammerhead and taper with two rounded ends, bearings below the two webs.
  shape=[ring(6.433,3.081,min(z-h-3.022,-6.31)),ring(5.281,2.639,-6.01),ring(6.621,3.168,-4.724),ring(8.19,3.34,-4.223),ring(8.191,3.34,-3.66)]
  grid(shape,103 if j%3 else 128,True);face(shape[-1],104)
  coll(x,y,3.12,6.428,a)
  for v0 in (-2.371,2.371):
   for t in (-.86,.86):box(*section(j,v0,-3.474,t),1.012,1.178,.448,8,0,a)
  box(x,y,z-1.284,4.283,7.671,2.83,71,0,a)
  # Construction joints at the spring line and vertical drains.
  if h-z>6:
   grid([ring(5.327,2.689,-6.063),ring(5.327,2.689,-6.012)],3,True)
   for e in (-1,1):
    p=section(j,e*2.63,-5.322,-.1);q=section(j,e*3.205,z-h-.043,-.1)
    segment(p,q,.071,110,6)
  for e in (-1,1):
   # Contact-line mast at alternate piers.
   if j%2:continue
   box(*section(j,e*5.253,3.647),.244,.273,8.249,71,0,a)
   box(*section(j,e*5.253,1.139),.415,.404,2.902,3,0,a)
   for k in range(4):box(*section(j,e*5.253,3.382+.747*k),.281,.311,.081,8,0,a)
   for v0,z0,z1 in [(2.23,6.9,6.569),(2.57,4.803,6.346),(2.449,5.387,5.412)]:
    segment(section(j,e*5.25,z0),section(j,e*v0,z1),.049,8,7)
    segment(section(j,e*4.767,z0),section(j,e*4.241,z0+(z1-z0)*.292),.095,3,7)
  if j%4==3:finish('双线墩 · %02d—%02d'%(j-3,j),1719)
 for j in range(roof):
  pier(j)
  if (j%10)==9:finish('分段支承桥墩 · %02d'%j,1581)
 finish('双线墩 · 桥尾',1651)
 for j in range(stop):
  # Deck datum is rail crown at Z=0, everything else below the rail except railings.
  def pair(v,h):return(section(j,v,h,.04),section(j+1,v,h,-.04))
  cross=[(-6.362,-.508),(6.362,-.508),(6.362,-.886),(4.197,-1.241),(3.364,-1.687),(2.957,-3.198),(-2.957,-3.198),(-3.364,-1.687),(-4.197,-1.241),(-6.362,-.886)]
  q=[pair(w,z)for w,z in cross]
  rows=list(zip(*q))
  if types[j]==1 or j in regional['culvert']:
   grid(rows,lambda i,j:129 if j==0 else 104 if j in [4,5,6]else 103,True)
   face(rows[0],3);face(rows[1],3)
   if j in regional['noPier'] or j+1 in regional['noPier']:
    for e in (-1,1):polybeam(*pair(2.463*e,-3.596),.48,.981,71)
  else:
   face([rows[0][0],rows[0][1],rows[1][1],rows[1][0]],188)
   if j<roof:
    for s0 in (-1,1):
     def shoulder(k):
      u,v,h,g,a=center(k)
      b=section(k,(6.52+min(7.7,max(0,h-g)*.77))*s0)
      return (*b[:2],ground(*b[:2])-.291)
     face([section(j,s0*6.362,-.508),section(j+1,s0*6.362,-.508),shoulder(j+1),shoulder(j)],67 if j%11 else 130)
    x,y,z,g,a=center(j);b,c=ps[j+1][1:3]
    coll((x+b)*.5,(y+c)*.5,math.hypot(x-b,y-c)+.09,12.68,a)
   if j%3==0:
    for e in (-1,1):
     box(*section(j,e*5.323,3.501),.246,.235,7.826,71,0,center(j)[4])
     segment(section(j,e*5.311,6.631),section(j,e*2.163,6.39),.068,8,6)
     segment(section(j,e*5.311,4.634),section(j,e*2.172,5.31),.059,8,5)
  for e in [-1,1]:
   for w,z,d,h,k in [(5.94,-.29,.481,.691,128),(6.156,-.728,.411,.407,105),(5.992,.349,.097,.831,116),(6.022,.811,.16,.099,71),(4.687,-.408,1.766,.194,104),(2.491,-.324,3.047,.338,187)]:
    polybeam(*pair(e*w,z),d,h,k)
   for t in [-.7545,.7545]:polybeam(*pair(e*(2.491+t),-.071),.116,.142,6)
   # Drainage overflow channels do not collide with the ground walk.
   for v0,z0 in [(6.19,-1.045),(2.491,5.310)]:
    segment(*pair(e*v0,z0),.064 if z0<0 else .023,8,5)
   p=Vector(section(j,e*2.49,6.595));b=Vector(section(j+1,e*2.49,6.595))
   line([p+(b-p)*t-Vector((0,0,.539*4*t*(1.-t)))for t in np.linspace(0,1,9)],.031,8,5)
   for t in [.18,.46,.75]:
    u=p+(b-p)*t;segment(u-Vector((0,0,.539*4*t*(1.-t))),u-Vector((0,0,1.296)),.018,8,4)
  if j%(7 if j0<=j<=j1 else 14)==6:finish('预制双线箱梁与接触网 · %02d'%j,1779)
 finish('桥面和末端伸缩缝',1709)
 # Mouth of the mapped tunnel under the DEM. Cars disappear behind the ridge.
 def arch(u,r,t):
  return [section(roof,-r,-.631,u),section(roof,-r,3.12,u)]+[section(roof,r*cos(q),3.12+t*sin(q),u)for q in np.linspace(pi-.033,.033,31)]+[section(roof,r,3.12,u),section(roof,r,-.631,u)]
 grid([arch(t,6.48,5.28)for t in [-13.96,-11.7,-4.36,0.,9.1,24.,41.632]],9)
 grid([arch(-14.18,6.49,5.281),arch(-14.181,7.39,6.247)],103)
 grid([arch(-14.18,7.39,6.247),arch(5.7,7.39,6.247)],105)
 for s0 in (-1,1):
  box(*section(roof,s0*7.197,.916,-8.692),11.149,.694,5.27,71,0,center(roof)[4])
 face(arch(39.,6.47,5.28),51)
 finish('山体隧道口 · 跨线轮廓',791)
draw_bridge11()
