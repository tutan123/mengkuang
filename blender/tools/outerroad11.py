"""Two OSM centre lines and a modelled walking verge at the meeting of both railways.
The OSM nodes remain available unshifted. Only the travel strip is locally narrowed
near one GBA footprint, so a turn still uses the same junction as the source map.
"""
start('46s · 道口小路｜乡道与桥下步道','OSM 103258116、103258182。道路局部宽度、补丁、折线路肩、观车步道与防护栏为推演，保留原图折点和 HL-A010F1AEB 墙角。')
def crossing_roads11():
 def pos(lon,lat):return [round(629.21+(lat-27.973)*110819.015,3),round(-727.60-(lon-112.857)*98386.374,3)]
 ways={}
 for line0 in (R.parent/'town/osm/lines.geojsonl').read_text('utf8').splitlines():
  f=json.loads(line0);uid=f['properties']['id']
  if uid in [103258116,103258182]:ways[uid]=[pos(*p)for p in f['geometry']['coordinates']]
  if len(ways)==2:break
 def export(uid,ps):
  a,b=zip(*ps)
  station11.setdefault('roads',[]).append(['highway',uid,min(a),min(b),max(a),max(b),[ps]])
  station11['reserve'].append(ps)
 group=[[-1598.808,-462.799]]+[a for a in ways[103258116] if -2454<a[0]<-1600]+[[-2454.139,-466.212]]
 branch=ways[103258182]
 assert len(group)==15 and len(branch)==12 and branch[0]in group,(group,branch)
 export(103258116,group);export(103258182,branch)
 def ease(t):
  f=max(.0,min(1.,t));return f*f*(3.-2*f)
 def course(ps,step):
  yield (*ps[0],math.atan2(ps[1][1]-ps[0][1],ps[1][0]-ps[0][0]),0)
  d=0.
  for i,((x,y),(u,v))in enumerate(zip(ps,ps[1:])):
   q=math.atan2(v-y,u-x);l=math.hypot(v-y,u-x);n=math.ceil(l/step);qn=q
   if i+2<len(ps):
    a,b=ps[i+2];qn=math.atan2(b-v,a-u)
   for j in range(1,n+1):
    a=q+math.remainder(qn-q,2*pi)*.5 if j==n else q
    yield (x+(u-x)*j/n,y+(v-y)*j/n,a,d+l*j/n)
   d+=l
 def path(ps,which,width):
  prev=None;nextpost=9;split=114
  def cross(x,y,a,d,t,add):
   # Walking path uses the actual lateral terrain, its own seams and gravel shoulders.
   u=x-sin(a)*t;v=y+cos(a)*t
   h=ground(u,v)
   z=h+(.092 if which==0 else .081 if which==1 else .069)
   if which==1:
    bx,by=branch[9];ac=.151;gap=abs(-(u-bx)*sin(ac)+(v-by)*cos(ac))
    # Close the gap at the approach, leave the railway infill above the road.
    if gap<18:
     z=max(z,-1.452-max(0.,gap-1.28)*.119)
     z=min(z,-1.435+max(0.,gap-1.336)*.139)
    if d<9:z+=.045*(1.-ease(d/9))
   return (u,v,z+add)
  for j,(x,y,a,d)in enumerate(course(ps,.933)):
   cut=ease((34.-abs(x+1735.4))/22.1)if not which else 0
   w=width-.706*cut
   m=cut*2.52
   def pt(t,h=0):return cross(x,y,a,d,t+m,h)
   row=[pt(-w-.435,-.101),pt(-w),pt(-w*.51,.025),pt(.0,.039),pt(w*.51,.025),pt(w),pt(w+.476,-.109)]
   if prev:
    if which==1 and -729<y<-692:
     for e0,n in [(-1,0),(1,6)]:
      def apron(q):
       b=q[0]-sin(a)*e0*max(.281,(q[2]-ground(*q[:2]))*1.624)
       c=q[1]+cos(a)*e0*max(.281,(q[2]-ground(*q[:2]))*1.624)
       return (b,c,ground(b,c)-.089)
      floor([row[n],prev[n],apron(prev[n]),apron(row[n])],67)
    for i in range(6):floor([prev[i],row[i],row[i+1],prev[i+1]],(130 if which==2 else 67) if i in [0,5]else (0 if which==0 else (105 if j//3%7 else 2)if which==1 else 202))
   if prev and which==1 and j%3==1:
    polybeam(row[1],row[3],.02,.018,71);polybeam(row[3],row[5],.02,.018,71)
   if prev and not which:
    if d%8.091<3.081 and cut<.01 and abs(x+2203.2)>11:
     polybeam(prev[3],row[3],.125,.016,5)
    for n,m0 in [(-1,1),(1,5)]:
     if abs(x+2203.2)>5.52 and cut<.02:
      polybeam(prev[m0],row[m0],.083,.017,4)
   if d>=nextpost and which!=2:
    nextpost+=noise(11.2,15.5)
    if not(-1957<x<-1896 or abs(x+2203)<17 or abs(x+2141)<11 or cut>.02 or which==1 and y<-692):
     b,c,g=pt((w+.528)*(1 if j%3 else -1))
     for e0,e1,k in [(-.226,.357,2),(.357,.538,51),(.538,.657,4),(.657,.81,16)]:
      box(b,c,g+(e1+e0)/2,.173,.188,e1-e0,k,0,a)
   if d>=split:
    finish('沿坡路面、边沟与示警桩 %d · %03d'%(which,j),684);split+=114
   prev=row
  finish('补缝与道口通行带 %d'%which,682)
 path(group,0,3.083);path(branch,1,2.28)
 # A footpath along the lower side of the old goods siding, kept off the sleepers.
 ss=station11['tracks'][10][17:43]
 trail=[[round(x+.964,3),round(y-6.393,3)]for x,y in ss]
 trail.insert(0,branch[10])
 station11['reserve'].append(trail);station11['trail']=trail
 path(trail,2,.994)
 def sign(x,y,ang):
  z=ground(x,y)
  segment((x,y,z-.3),(x,y,z+3.113),.063,6,9)
  def p(w,h,t=0):return (x+cos(ang)*w-sin(ang)*t,y+sin(ang)*w+cos(ang)*t,z+h)
  for a in [-1,1]:
   polybeam(p(-.683,2.961+.5*a,.073),p(.683,2.961-.5*a,.073),.09,.09,4)
   for j in range(5):
    b=-.687+j*.276
    polybeam(p(b,2.961-b*.732*a,.123),p(b+.139,2.961-(b+.139)*.732*a,.123),.091,.076,16)
  for j in range(7):box(*p(0,.188+j*.226),.147,.153,.225,9 if j%2 else 79,0,ang)
  coll(x,y,.17,.17,ang)
 sign(-2236.85,-700.12,.872);sign(-2216.939,-723.23,-2.586)
 for i,(x,y)in enumerate(trail[1:]):
  u=x-.252;w=y+1.467
  if abs(u+2139.9)<5:continue
  z=ground(u,w);segment((u,w,z-.19),(u,w,z+1.217),.044,191,6)
  if i and u-p0<8.9:
   for h in [.31,.824,1.191]:segment((p0,p1,p2+h),(u,w,z+h),.037,191,6)
  p0,p1,p2=u,w,z
 finish('红白道口提示与钢管步道栏',224)
crossing_roads11()
