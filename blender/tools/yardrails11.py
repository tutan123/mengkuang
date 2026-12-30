"""Rail chairs and sleeper joints in station-local metres. No track bitmap."""
start('46c · 老站股道｜轨枕、扣件与道砟',legend+' 参考 221002 8/13 秒和 221006 54 秒。两钢轨内侧名义间距 1.435 米，股道间距与北端道岔半径为影像推定。')
def track_yard():
 station11['tracks']=[]
 for lane,(lo,hi)in enumerate([(-114,131),(-117,138),(-113,128),(-105,126),(-93,125),(-44,105),(-6,91)]):
  station11['tracks'].append([[round(float(u),3) for u in gp(x,track(x,lane))[:2]]for x in np.linspace(lo,hi,31)])
  distances=int((hi-lo)/(.623 if lane!=6 else .594))
  # Offset pairs measured normal to the rails, also on the curve.
  def r(x,w,z):
   t=math.atan((track(x+.32,lane)-track(x-.32,lane))/.64)
   return (x-sin(t)*w,track(x,lane)+cos(t)*w,z)
  # rolled steel section, with flared foot and worn rail head
  def section(x,y):
   return [r(x,y+q,z)for q,z in [(-.072,.211),(-.072,.234),(-.012,.256),(-.012,.322),(-.037,.336),(-.037,.384),(-.029,.391),(.029,.391),(.037,.384),(.037,.336),(.012,.322),(.012,.256),(.072,.234),(.072,.211)]]
  chain=np.linspace(lo,hi,int((hi-lo)/1.11)+1)
  for e in (-1,1):
   grid([section(x,.7545*e)for x in chain],lambda i,j:134 if j in [5,6,7]else 189,True)
  for x,u in zip(chain,chain[1:]):
   plane([r(x,-1.21,.085),r(u,-1.21,.085),r(u,1.21,.085),r(x,1.21,.085)],188)
   # avatar foot proxy 5 cm below the rail crown with gentle ballast shoulders
   def proxy(k,t):
    tops.append([[round(float(q),4)for q in gp(*k[j])]for j in t])
   for e in [-1,1]:
    face([r(x,e*1.241,.088),r(u,e*1.241,.088),r(u,e*1.691,-.007),r(x,e*1.691,-.007)],188)

  def footprint(x,u):
   k=[r(x,-1.163,.241),r(u,-1.163,.241),r(u,1.163,.241),r(x,1.163,.241)]
   for t in [(0,1,2),(0,2,3)]:proxy(k,t)
  for x in np.arange(lo,hi,3.5):footprint(x,min(hi,x+3.5))
  for j in range(distances):
   x=lo+(j+.5)*(hi-lo)/distances
   if lane==5 and -L+.05<x<E-.05:continue
   t=math.atan((track(x+.31,lane)-track(x-.31,lane))/.62)
   y=track(x,lane);old=j%12 in (2,4,5)
   box(x,y,.133,.218,2.493,.118,187 if not old else 44,0,t+noise(-.008,.008))
  end('股道 %02d · 钢轨、道床与枕木'%(lane+1),480)
  if lane in [0,1,6]:continue
  for j in range(distances):
   x=lo+(j+.5)*(hi-lo)/distances
   if x< -63 or x>87 or lane==5 and -L+.2<x<E-.1:continue
   t=math.atan((track(x+.31,lane)-track(x-.31,lane))/.62)
   for e in [-1,1]:
    box(*r(x,e*.7545,.203),.163,.292,.041,191,0,t)
    for s in [-1,1]:
     pt=r(x,e*.7545+s*.109,.237)
     box(*pt,.062,.063,.065,8 if j%4 else 189,0,t+.25)
     if lane in [3,4]:
      path=[r(x+dx,e*.7545+s*ds,z)for dx,ds,z in [(-.043,.078,.242),(-.043,.147,.244),(.001,.156,.259),(.038,.135,.265),(.037,.068,.251)]]
      line(path,.009,189,4)
  end('压板及锚栓 · %02d'%(lane+1),48)
 # Four turnouts. Merge the diverging rail into the adjacent lead.
 for a,b,lane,n in [(-55,-87,2,1),(-87,-57,3,2),(58,93,3,4),(76,108,1,2)]:
  for e in [-1,1]:
   path=[]
   for t in np.linspace(0,1,45):
    x=a+(b-a)*t;y=track(x,lane)+(track(x,n)-track(x,lane))*t*t*(3-2*t)
    path.append((x,y+e*.7545,.351))
   line(path,.038,6,6)
  y=track(a,lane)+math.copysign(1.691,lane-n)
  box(a,y,.274,.726,.497,.327,9)
  for t in range(5):box(a,y,.469+t*.243,.066,.066,.25,8 if t%2 else 4)
  box(a,y,1.781,.076,.273,.354,2);segment((a-.061,y,1.777),(a+.061,y,1.777),.083,88,11)
 end('道岔尖轨与黑白标柱',168)
 # Hand-sized, irregular ballast at the photographed walks. Six-vertex split-face stones.
 for lane in [3,4]:
  for lo,hi in [(-33,3),(3,35),(35,66)]:
   for j in range(2033):
    x=noise(lo,hi);y=track(x,lane)+noise(-1.526,1.46)
    if abs(abs(y-track(x,lane))-.754)<.154:continue
    d=noise(.022,.087);r=noise(.023,.057);z=.077+noise(-.008,.014)-max(0,abs(y-track(x,lane))-1.16)*.177
    k=pick((3,44,188,188,62,187,3))
    ring=[(x-d,y-.009,z),(x+.004,y-r,z),(x+d*.9,y+r*.245,z),(x+d*.07,y+r,z+.009)]
    for i in range(4):face([ring[i-1],ring[i],(x-d*.23,y+.007,z+.031+.119*d)],k)
   end('散落片石｜%02d %d'%(lane,lo),26)
track_yard()
