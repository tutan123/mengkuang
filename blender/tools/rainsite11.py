"""Globe-topped piers and wet passage. All dimensions in metres relative to the 81 arch."""
start('47b · 红旗 81｜门柱、旧衣箱与穿楼小院',rainRef11+' 黑石门柱、黄灯、竖牌、黄立箱、铁门和两座绿色箱体取自 21、28 秒。')
def passage81():
 global courtyardFloor11
 rng=random.Random(8261);A=G81;D=A['frontD'];H=A['pillar'];F=A['gate']/2
 def ground0(u,d):
  x,y,_=w81(u,d)
  return ground(x,y)-GZ
 def z0(u,d):
  x,y,_=w81(u,d);g=ground(x,y)
  slope=.033+max(0,-d)*.0117+.123*min(1.,max(0,(d-5.)/D))
  if d<-19:slope-=(abs(d)-19)*.033
  crown=abs(u)*-.015
  slope+=crown
  if d>D-1.17:
   return max((zroad(x,y)-GZ)+.018,ground0(u,d)+.052,slope*(1.-min(1.,(d+1.17-D)/4.4)))
  return max(ground0(u,d)+.053,slope)
 def q(u,d,z=0):return w81(u,d,z0(u,d)+z)
 courtyardFloor11=q
 def cross(a,b,d,k):
  n=math.ceil((b-a)/1.18)
  for j in range(n):
   x=a+(b-a)*j/n;x1=a+(b-a)*(j+1)/n
   floor([q(x,d),q(x1,d),q(x1,d+.5),q(x,d+.5)],k)
 for i in range(-47,64):
  d=.5*i
  if -12.3<=d<0:a,b=-2.077,2.077
  elif d<0:a,b=-3.382,3.382
  elif d<6.4:a,b=-13.27,12.818
  elif d<27:a,b=-9.271,5.648
  else:a,b=-9.281,8.123
  cross(a,b,d,239)
  for e in [-1,1]:
   if d>=.615:
    def edge(t):return 1.805+max(0,t-5.)*.036+max(0,t-22.)*.069
    k0=edge(d);k1=edge(d+.5)
    face([q(e*k0,d,.01),q(e*(k0+.076),d,.01),q(e*(k1+.076),d+.5,.01),q(e*k1,d+.5,.01)],4)
   a0=a if e<0 else b
   floor([q(a0,d),q(a0,d+.5),w81(a0+e*1.519,d+.5,ground0(a0+e*1.519,d+.5)-.066),w81(a0+e*1.519,d,ground0(a0+e*1.519,d)-.066)],240)
  if i%12==3:
   for s in np.linspace(-1.65,1.65,6):segment(q(s-.33,d),q(s+.33,d),.012,71,4)
 finish('过洞灰坪与排水坡',331)
 for side in (-1,1):
  u=F*side;z=z0(u,D)
  c81(u,D,.969,1.041)
  b81(u,D,z+H*.5-.251,.921,1.014,H+.502,229)
  b81(u,D,z+H-.021,.966,1.051,.074,229)
  for j in range(1,6):b81(u,D+.509,z+j*H/6,.924,.009,.012,9)
  b81(u,D,z+H+.034,.104,.104,.156,8)
  globe81(*w81(u,D,z+H+.213),.162,.162,.166,22,19,11)
  lightmap.append([*w81(u,D,z+H+.183),.98,.722,.303,5.179])
  if side>0:
   b81(u+.908,D-.216,z+1.09,1.53,.551,2.932,229);c81(u+.908,D-.216,1.53,.551)
   b81(u,D+.526,z+H*.511,.507,.091,2.429,44)
   b81(u,D+.574,z+H*.511,.478,.014,2.392,106)
   for i,char in enumerate(['红','旗','村','81','栋']):t81(char,u,D+.592,z+2.486-.454*i,.272 if i==3 else .284,.301,9,.023)
   b81(u+.663,D+.075,z+1.372,.31,.021,.474,4)
   for i in range(7):b81(u+.659,D+.098,z+1.521-i*.032,.251*rng.uniform(.62,.95),.013,.013,71)
   b81(u-.47,D-.217,z+.677,.027,.586,1.317,9)
   b81(u-.494,D-.216,z+.511,.042,.511,.983,7)
   for s in [-.285,.285]:b81(u-.502,D-.218+s,z+.682,.062,.032,1.309,7)
   # Striping on the raised boom and the base-mounted entry reader.
   for j in range(19):b81(u-.714-.005*j,D-.869,z+1.146+.262*j,.066,.078,.266,237 if j%2 else 9)
   b81(u-.531,D-.214,z+1.093,.089,.416,.387,9)
   b81(u-.582,D-.211,z+1.106,.017,.191,.123,7)
   b81(u-.593,D-.209,z+1.131,.021,.093,.041,18)
   b81(u-.516,D-.192,z+.824,.063,.383,.034,237)
   mark=len(v);box(0,0,0,.027,.277,.428,237)
   for i in range(mark,len(v)):
    x1,y1,z1=v[i];v[i]=(GX+D-.194+x1,GY+u-.539+y1+.391*z1,GZ+z+.214+z1)
   c81(u-.714,D-.855,.375,.375)
   b81(u-.714,D-.885,z+.439,.311,.316,1.131,230)
   b81(u-.714,D-.724,z+.759,.179,.024,.181,51)
  else:
   for i in range(14):
    x=u+rng.uniform(-.381,.321);v0=D+.518
    b81(x,v0,z+rng.uniform(.051,2.76),rng.uniform(.07,.216),.018,rng.uniform(.045,.187),228)
 # White side wall and water tank. Under earlier survey this was represented by just a tiny shed.
 z=z0(F+1.7,D);u=F+4.946
 for w,t,z1,z2 in [(5.913,D-3.671,z-1.488,z+3.686),(2.659,D-5.782,z+3.551,z+4.914)]:
  b81(u,t,(z1+z2)*.5,w,5.194,z2-z1,226)
  b81(u,t,z2,w+.407,5.553,.143,71)
 c81(u,D-3.671,5.913,5.194)
 wire81([(u-1.661,D-4,z+3.523),(u-1.661,D-4,z+4.791)],.591,6,20)
 for i in range(9):wire81([(u-1.661,D-4,z+3.81+.11*i),(u-1.661,D-4,z+3.855+.11*i)],.611,7,20)
 b81(F+2.232,D-1.039,z+2.206,.891,.451,.659,116)
 # Two metal lockers and recessed intake hoppers. No unverified contact names.
 for j,(a0,t,r)in enumerate([(F+2.231,D+.064,-.471),(F+3.562,D+.437,.146)]):
  p=w81(a0,t,z0(a0,t));k=len(v)
  box(0,0,.817,1.232,.927,1.583,71)
  box(0,.455,.816,1.126,.071,1.514,231)
  box(0,.51,1.141,.772,.031,.289,18)
  box(0,.552,1.218,.818,.139,.198,231)
  box(0,.518,.718,1.116,.041,.069,18)
  for e in [-1,1]:box(e*.584,.0,.806,.047,1.,1.608,7)
  for n in range(5):
   a=-.61+n*.243
   face([(a,b,1.611+.227*(.565-b))for b in [-.46,.558]]+[(a+.243,b,1.611+.227*(.565-b))for b in [.558,-.46]],32 if n%2 else 71)
  for i in range(3):box(0,.512,.707-i*.062,.796,.012,.026,237)
  for e in [-1,1]:
   for q0 in [-.469,.468]:box(q0,.536,.389+.13*e,.017,.026,.064,7)
  to_site11(k,p,-pi/2+r);coll(*p[:2],1.21,.937,-pi/2+r)
  for s,label,w1,h1,z1 in [(0,'旧衣回收',.838,.127,1.476),(1,'循环利用',.589,.116,.883)]:
   lettering(label,p[0]+.532*cos(r),p[1]+.532*sin(r),p[2]+z1,w1,h1,237,-pi/2+r,.014,49)
 finish('红旗村 81 栋 · 门牌、球灯、投递箱和旧衣箱',183)
 def wall(u,t,l,h):
  z=min(z0(u,t-l*.5),z0(u,t+l*.5))
  b81(u,t,z+h*.5-.231,.271,l,h+.462,227)
  b81(u,t,z+h,.431,l+.138,.15,71)
  b81(u-.134,t,z+h-.119,.142,l+.06,.074,228)
  c81(u,t,.312,l)
  b81(u-.233,t,z+.186,.139,l+.06,.484,71)
  b81(u-.218,t,z+h+.083,.164,l+.06,.038,240)
  for i in range(21):
   r=rng.uniform(.152,h-.128)
   b81(u-.14,t+rng.uniform(-.46,.46)*l,z+h-.18-r*.5,.012,rng.uniform(.019,.052),r,228)
 wall(3.891,16.367,16.12,2.074)
 for i in range(2):
  a=20.891+i*1.219
  b81(3.718,a,z+.871,.061,1.187,2.114,8)
  for j in range(9):b81(3.679,a+(j-4)*.126,z+.913,.036,.019,1.97,71)
  for dz in [1.469,1.633,.187]:b81(3.652,a,z+dz,.072,1.189,.041,8)
 for i in range(11):
  t=24.733+i*.221
  b81(3.98,t,1.323,.039,.043,1.921,237)
  globe81(*w81(3.98,t,2.293),.045,.045,.086,237,6,4)
 for h in [.466,1.906,2.061]:b81(3.974,25.656,h,.058,2.778,.057,237)
 b81(3.983,25.671,.184,.258,2.681,.62,226)
 c81(3.988,25.691,.31,2.886)
 finish('院外挡墙与白漆栅栏',133)
passage81()
