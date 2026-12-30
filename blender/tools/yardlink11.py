"""Extend the yard tracks on OSM 103195116. Kept as real track, not a painted line.
The service yard widens on either side of the one mapped lead. Turnouts are inferred.
"""
start('46q · 鹤岭专用线｜道岔、道口与区间','OSM 103195116、103258200 折点与 220957 第 47 秒、221006 第 54 秒。道岔和货位、纵坡均推演。以地形高程约束线路路基，局部回填与削坡。')
def rail_link11():
 # Rail centre in Heling Station axes. Exact map vertex at the paved crossing.
 guide=[(-1024.81,236.61),(-913.92,204.42),(-740.59,154.11),(-461.57,75.98),(-163.64,-7.52),(-103.58,-19.02),(-33.49,-26.35),(28.22,-28.44),(72.59,-25.81),(100.98,-24.13),(159.18,-17.83),(215.23,-4.44),(374.86,51.10),(610.88,109.55),(621.59,112.43)]
 branch=[(374.86,51.10),(490.31,94.98),(561.88,118.44),(582.12,127.12),(600.17,138.55),(616.6,152.47),(633.64,169.91),(642.71,181.33)]
 # In metres, bottom of ballast. Two level crossings require the rail head 38 cm above.
 height=[(-1024.81,-3.162),(-968,-2.099),(-913.92,-1.772),(-839.17,-1.848),(-741,-2.627),(-612,-3.194),(-495,-4.186),(-373,-4.443),(-291,-3.775),(-208,-2.238),(-169,-1.823),(-130,-1.714),(137,-1.714),(160,-1.841),(209,-2.682),(248,-3.204),(295,-3.339),(343,-3.814),(365,-4.171),(375,-4.146),(386,-3.933),(412,-3.481),(429,-3.426),(471,-3.424),(502,-3.493),(538,-3.815),(625,-3.955),(656,-4.192)]
 def interpolator(values):
  xs,ys=map(list,zip(*values))
  import bisect
  def interp(x):
   j=max(0,min(len(xs)-2,bisect.bisect_right(xs,x)-1))
   a=xs[j];b=xs[j+1];t=(x-a)/(b-a);i0=max(0,j-1);i3=min(j+2,len(xs)-1)
   p=(ys[j+1]-ys[i0])/(b-xs[i0]);q=(ys[i3]-ys[j])/(xs[i3]-a)
   return ys[j]+(ys[j+1]-ys[j])*t*t*(3.-2.*t)+t*(1.-t)*(b-a)*((1-t)*p-t*q)
  return interp
 ridge=interpolator(height);middle=interpolator(guide);branch_fn=interpolator(branch)
 def lift(x):return ridge(x)-O[2]
 def ease(t):
  f=max(.0,min(1.,t));return f*f*(3.-2*f)
 def extent(x):return(15.21 if x>0 else 13.81)*(1-ease((abs(x)-128)/125))+5.12
 def toward_crane(q,off):
  u,w=gp(q,0)[:2];az=.476
  return (off+sin(az)*(u+927.75)-cos(az)*(w+298.64))/cos(az-A)
 # Continue the siding visible on the right of 220957/47. A common approach
 # through the gate leaves room for the watch house and the crane runway.
 approach=interpolator([(294,middle(294)-5.827),(317,middle(317)-5.82),
   (341,middle(341)-5.42),(354,middle(354)-5.11),
   (365,toward_crane(365,11.444)),(374.86,toward_crane(374.86,11.971)),
   (389,toward_crane(389,11.266)),(395,toward_crane(395,10.422)),
   (406,toward_crane(406,8.968)),(422,toward_crane(422,6.333)),
   (443,toward_crane(443,3.529)),(462,toward_crane(462,2.418)),(476,toward_crane(476,2.418))])
 def track2(q,lane):
  if lane==8:return branch_fn(q)
  if lane==0 and q>131:
   return middle(q)-5.144-.685*ease((q-131)/66) if q<=296 else approach(q)
  if lane==9 or lane==10:
   # The open loading lanes diverge from the two through sidings and turn across the gantry.
   t=ease((q-412)/54.) if lane==10 else 0.
   base=approach(q) if q<462 else toward_crane(q,2.418)
   return base*(1-t)+toward_crane(q,-4.713)*t
  if abs(q)>=308:return middle(q)
  a=([131,138,128,126,125] if q>0 else [-114,-117,-113,-105,-93])[lane]
  t=abs(q-a)
  # Blend the shed curves into the surveyed centreline at the foot of the fan.
  z=track(a,lane)-middle(a)
  offset=(z+((track(a+.18,lane)-track(a-.18,lane))-(middle(a+.18)-middle(a-.18)))/.36*(q-a)*(1-ease(t/26)))
  l=[102,64,143,163,187][lane]if q>0 else [78,45,128,157,179][lane]
  if lane>2:
   return middle(q)+offset*(1-ease(t/l))
  return middle(q)+offset*(1-ease(t/l))
 def flanks(x):
  ys=([track2(x,i)for i in range(5)] if abs(x)<310 else [middle(x)])
  if x>375:ys+=[track2(x,8)]
  if 310<=x<523:ys.append(track2(x,9))
  if 412<x<523:ys.append(track2(x,10))
  return min(ys)-1.744,max(ys)+1.744
 def deck_z(x,lane):
  if lane in [9,10]:return lift(x)*(1.-ease((x-381)/69))+(-3.428-O[2])*ease((x-381)/69)
  return lift(x)
 # Keep the old DEM sample in the survey layer, even for samples the station touched earlier.
 saved={int(k):n for n,(k,h,r) in enumerate(adjust)}
 for j in range(101,134):
  for i in range(313,383):
   x,y=here(i*25-10200,j*25-3350)
   if -146<x<144 or x< -1048 or x>651:continue
   lo,hi=flanks(x);d=max(lo-y,y-hi,0)
   if d>32.16:continue
   old=station_dem[j,i]
   target=ridge(x)-.049
   if d>19.12:target+=ease((d-19.12)/13.04)*1.927
   # Touch peaks only. A rock-filled footing supports the track across small valleys.
   z=min(old,target+(old-target)*ease((d-20)/13))
   if z>=old-.004:continue
   k=j*937+i
   if k in saved:adjust[saved[k]][1]=round(float(z),4)
   else:adjust.append([k,round(float(z),4),round(float(old),4)])
   station_dem[j,i]=z
 station11['reserve']=[]
 def run(lane,lo,hi,merge=False):
  def uv(x,offset=0):
   s=math.atan((track2(x+.31,lane)-track2(x-.31,lane))/.62)
   return x-sin(s)*offset,track2(x,lane)+cos(s)*offset
  def p(x,w,z):
   return(*uv(x,w),deck_z(x,lane)+z)
  def tier(x,e):
   x0,y0,z=p(x,1.628*e,-.041)
   h=max(.09,z+O[2]-ground(*gp(x0,y0)[:2]))
   x1,y1=uv(x,(1.841+min(6.21,h*1.783))*e)
   h1=ground(*gp(x1,y1)[:2])-O[2]-.121
   if lane in (9,10) and x>410:
    h1=min(-3.428-O[2]-.07,h1)
   return (x1,y1,h1)
  def collision(points):
   for j in (1,2):tops.append([[round(float(v),4)for v in gp(*points[k])]for k in (0,j,j+1)])
  n=max(1,math.ceil((hi-lo)/137))
  path=[[round(float(v),3)for v in gp(*uv(x))[:2]]for x in np.linspace(lo,hi,1+math.ceil((hi-lo)/6.91))]
  station11['tracks'].append(path);station11['reserve'].append(path)
  # Whole sections are individual HLOD batches.
  for j in range(n):
   a=lo+(hi-lo)*j/n;b=lo+(hi-lo)*(j+1)/n
   q=np.linspace(a,b,1+int((b-a)/1.481))
   for e in [-1,1]:
    chain=[[p(x,w*e,h)for w,h in [(.709,.182),(.738,.209),(.738,.314),(.714,.348),(.718,.393),(.791,.393),(.796,.348),(.771,.317),(.771,.206),(.826,.196)]]for x in q]
    grid(chain,lambda i,j:134 if j in [4,5]else 189,True)
    # Keep the rock slope separate from the sleeper contact.
    for x,u in zip(q,q[1:]):
     l=[p(x,e*1.275,.083),p(u,e*1.275,.083),p(u,e*1.641,-.029),p(x,e*1.641,-.029)]
     plane(l,188)
     if lane in (0,1,8,9,10) and (lane!=10 or x>=428):
      points=[l[3],l[2],tier(u,e),tier(x,e)]
      plane(points,130 if abs(x)<176 or int(x/62)%3==1 else 67)
   for i,(x,u)in enumerate(zip(q,q[1:])):
    if lane!=1 and abs(track2(x,lane)-middle(x))<.361 and merge:continue
    plane([p(x,-1.276,.084),p(u,-1.276,.084),p(u,1.276,.084),p(x,1.276,.084)],188)
    collision([p(x,-1.156,.21),p(u,-1.156,.21),p(u,1.156,.21),p(x,1.156,.21)])
   end('线路 %02d · %d 至 %d 米｜钢轨与道床'%(lane,a,b),565 if lane==1 else 434)
   for k,x in enumerate(np.linspace(a+.327,b-.327,round((b-a)/.624))):
    crossing=abs(x-374.86)<8.93 or abs(x+913.92)<6.91
    if lane==10 and abs(track2(x,9)-track2(x,10))<1.578:continue
    if crossing or lane!=1 and abs(track2(x,lane)-middle(x))<1.241 and merge:continue
    ag=math.atan((track2(x+.33,lane)-track2(x-.33,lane))/.66)
    box(*p(x,0,.128),.218,2.516,.113,187 if k%9 else 44,0,ag)
    if lane==1 and (abs(x-374.86)<43 or abs(x+831)<59 or abs(x)<172):
     for t in [-1,1]:
      box(*p(x,.748*t,.196),.174,.271,.033,191,0,ag)
   end('线路 %02d · 轨枕 %d'%(lane,j),246)
 for lane,(a,b)in enumerate([(-114,131),(-117,138),(-113,128),(-105,126),(-93,125)]):
  run(lane,b,[323,621.59,262,282,302][lane],lane!=1)
  run(lane,[-189,-1024.81,-233,-248,-267][lane],a,lane!=1)
 run(8,381.9,642.71,True)
 run(9,323,501,False)
 run(10,412,502,False)
 # Infill at the road crossings. Rail head clearances remain visible.
 for u,d,lane in [(374.861,11.742,1),(-913.921,8.81,1),(374.861,9.416,9)]:
  def center(x):return track2(x,lane)
  qs=np.linspace(u-d,u+d,23)
  def at(x,w,top=True):
   t=math.atan((center(x+.131)-center(x-.131))/.262)
   a=x-sin(t)*w;b=center(x)+cos(t)*w
   h=lift(x)+.347
   if u<0:
    # South crossing sits on a raised formation. The asphalt strip feathers
    # into the ramp, not directly onto the lower DEM.
    h-=max(0.,abs(w)-1.41)*.104
   elif abs(w)>1.41:h=math.fsum([h*(1.-ease((abs(w)-1.41)/2.193)),(zroad(*gp(a,b)[:2])-O[2]+.021)*ease((abs(w)-1.41)/2.193)])
   return(a,b,h)
  for i,(x,m)in enumerate(zip(qs,qs[1:])):
   for a,b in [(-3.65,-2.153),(-2.153,-1.396),(-1.396,-.811),(-.679,.682),(.819,1.396),(1.396,2.153),(2.153,3.65)]:
    plane([at(x,a),at(m,a),at(m,b),at(x,b)],2 if abs(a)<1.54 and abs(b)<1.54 else 0)
    if abs(a)<1.54 and abs(b)<1.54:segment(at(x,a),at(x,b),.014,8,5)
  end('专用线 · 水泥道口与填肩 %d'%int(u),211)
 # Buffer stops on the loading spurs, at the far end of the crane.
 for lane,x in [(9,500.3),(10,501.3)]:
  y=track2(x,lane);z=deck_z(x,lane);az=.476-A
  for e in [-1,1]:
   polybeam((x-1.947,y+e*.735-.081,z+.398),(x,y+e*.735,z+1.397),.112,.149,189)
   polybeam((x,y+e*.735,z+.398),(x,y+e*.735,z+1.397),.136,.136,189)
  box(x,y,z+1.419,.239,2.549,.331,189,0,az)
  for a in [-.899,-.52,-.14,.24,.62,1.0]:
   box(x-.138-a*sin(az),y+a*cos(az),z+1.419,.042,.369,.301,4 if int(a*2.636+4)%2 else 16,0,az)
  wall(x-1.031,y,2.351,2.423,az)
 end('月台末端 · 红白车挡',233)
 # Crib retaining walls, warning posts and mile markers at the bends.
 for x in np.arange(-966,598,31.7):
  if -158<x<175 or abs(x-375)<43 or abs(x+914)<19 or 375<x<514:continue
  e=1 if int(x/31.7)%2 else -1
  y=flanks(x)[int(e>0)]+e*2.313;z=ground(*gp(x,y)[:2])-O[2]
  h=max(z+.164,lift(x));segment((x,y,z-.144),(x,y,h+6.698),.096,71,8)
  wall(x,y,.195,.197)
  for u in (5.753,6.303):
   box(x,y,h+u,.09,1.438,.127,8)
   for v in [-.561,.554]:box(x,y+v,h+u+.132,.138,.146,.175,127)
  if e>0:
   box(x,y-.183,h+.462,.297,.192,.712,127)
   box(x,y-.165,h+.783,.292,.206,.102,84)
 end('专线 · 架空横担与色标',361)
rail_link11()
