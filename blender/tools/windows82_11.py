"""The service side of the terraces. Grilles, cabinets, risers and sills are
editable in metric space. X follows facade and Y faces out. The 48 and 49 s
views give an unusually good record of the lower three storeys.
"""
AX81=json.loads((R/'tools/alley_fit11.json').read_text('utf8'))
AX,AY,AZ=AX81['origin'];A81=AX81['geometry']
X82,Y82=130.61,-915.716
ang82=math.atan2(3.686,74.512)-pi*.5
def meter82(x,y,z,k=247,size=1.,vanity=False):
 mark=len(v)
 w,d,h=(.653,.268,.972) if k==247 else (.638,.279,1.028)
 box(0,.102,0,w-.074,.211,h-.061,k)
 box(0,d-.044,0,w,.086,h,k)
 box(0,.15,h*.5,w+.046,.351,.054,k)
 for e in (-1,1):
  box(e*w*.47,.142,0,.033,.239,h,k)
  for m in [-1,1]:box(e*.278,d+.011,m*.304,.021,.029,.085,7)
 if k==247:
  for j in range(3):
   a=.301-j*.268
   for e in [-1,1]:
    box(e*.131,d+.009,a,.146,.023,.071,116)
    box(e*.131,d+.024,a+.004,.112,.012,.047,51)
    box(e*.127,d+.031,a+.019,.072,.01,.007,6)
  for i in (0,1,2):box(0,d+.008,-.353-.033*i,.239,.014,.009,8)
  box(0,d+.014,.406,.324,.02,.042,237)
  box(0,d+.012,.336,.019,.026,.078,7)
  for a in [-.203,.203]:
   segment((a,.07,-.968),(a,.07,-.473),.03,k,6)
   box(a,.078,-.591,.089,.091,.047,7)
 else:
  box(0,d+.008,0,w-.079,.033,h-.068,8 if vanity else 248)
  if vanity:
   for j in [-1,0,1]:
    line([(-.222,.298,j*.268),(.118,.298,j*.268),(.143,.298,j*.268+.12)],.025,6,6)
    segment((0,.29,j*.268),(0,.383,j*.268),.077,237,10)
    segment((0,.371,j*.268),(0,.393,j*.268),.053,3,8)
   box(.283,.559,0,.541,.045,h-.029,248,rot=1.628)
  else:
   for j in range(4):box(-.192,d+.03,.293-.046*j,.112,.016,.016,39)
   box(.205,d+.027,-.011,.027,.02,.098,7)
  for a in [-.174,.161]:segment((a,.128,-.947),(a,.128,-.451),.032,116,7)
 for j in range(mark,len(v)):
  u,y0,h=v[j];v[j]=(x+u*size,y+y0*size,z+h*size)
def spliced82(a,b,drop,k=244,thick=.017,n=10):
 line([(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t-4*drop*t*(1.-t))for t in np.linspace(0.,1.,n)],thick,k,5)
def coil82(x,y,z,r=.196,angle=.0):
 pts=[]
 for i in range(34):
  a=i*pi/8;u=r*cos(a)+.016*sin(1.412*a)
  pts.append((x+cos(angle)*u-.0021*i*sin(angle),y+sin(angle)*u+.0021*i*cos(angle),z+r*sin(a)))
 line(pts,.021,244,5)
def tile82(x,y,z,w,h,k=226):
 box(x,y,z,w,.072,h,k)
 for j in range(max(1,int(h/.213))):
  for i in range(max(1,int(w/.369))):
   u=x-w/2+.182+i*.369+.051*(j%2)
   b=z-h/2+.112+.212*j
   face([(u+r,y+.042,b+t)for r,t in [(-.032,0),(0,.039),(.032,0),(0,-.039)]],6)
def rainCage82(x,y,z,w,h,ext,k,step=.147,frame=True):
 if frame:
  for a in [z,z+h]:box(x,y+ext/2,a,w+.088,ext+.13,.051,k)
  for s in [-1,1]:
   u=x+s*w/2
   for d in [0,ext]:box(u,y+d,z+.5*h,.046,.047,h,k)
   for j in range(1,math.ceil(ext/.126)):box(u,y+j*.126,z+.5*h,.019,.021,h,k)
 n=round(w/step)
 for j in range(1,n):box(x+(j/n-.5)*w,y+ext,z+h*.5,.0215,.028,h,k)
 for t in [.012,.429,.964]:
  box(x,y+ext,z+t*h,w+.039,.046,.027,k)
  for s in [-1,1]:box(x+s*w/2,y+ext/2,z+t*h,.024,ext,.028,k)
def roofEdge82(x,y,z,w,d,k=71):
 box(x,y+d/2,z,w+.09,d,.044,k)
 box(x,y+d,z-.024,w+.124,.046,.09,3)
 for e in [-1,1]:segment((x+e*w*.337,y,z-.311),(x+e*w*.337,y+d*.749,z-.024),.014,8,5)
def boxCage82(a,z,seed,detail=1,groundLevel=False):
 rng=random.Random(seed)
 w=A81['bayWidth'];d=A81['projection']
 for i,e in enumerate([-1,1]):
  b=a+e*(w*.248)
  window11(b,.011,z+2.039,w*.447,1.412,7 if seed%6 else 48,seed+i*2,0)
  if groundLevel or rng.random()<.633:
   c=226 if groundLevel else rng.choice([62,116,126,128,6,127])
   if groundLevel and detail:tile82(b,d-.041,z+.643,w*.464,1.315,c)
   else:box(b,d-.031,z+.753,w*.458,.044,1.049,c)
   for s in [-1,1]:box(b+s*w*.237,d,z+.683,.043,.046,1.193,6)
   for a0 in [1.28,.242]:box(b,d,z+a0,w*.484,.068,.05,6)
   box(b,d*.44,z+.218,w*.488,d,.055,116)
   box(b+e*w*.224,d*.465,z+.74,.048,d,.998,c)
  if seed%7==2 and not groundLevel:box(b,.172,z+1.778,w*.275,.02,.852,[113,111,78,115,114][seed%5])
  if detail:
   rainCage82(b,.012,z+1.29,w*.489,1.536,d,116 if seed%4 else 7,.114,True)
   if i==1 and seed%6 in [0,2,5]:
    for s in [-1,1]:box(b+s*.343,.32,z+1.478,.171,.242,.314,8)
    box(b,d+.047,z+1.992,.662,.022,.033,7)
   if not groundLevel and (seed+i)%4==1:
    for j in range(2):
     segment((b-.224+.32*j,.291,z+1.326),(b-.224+.32*j,.291,z+1.573),.089,30,8)
     for t in range(6):
      a0=t*pi/3;b0=b-.224+.32*j
      line([(b0,.291,z+1.569),(b0+.064*cos(a0),.29+.156*sin(a0),z+1.725),(b0+.082*cos(a0),.276+.182*sin(a0),z+1.714)],.024,96,4)
  else:guard11(b,d,z+1.319,w*.461,1.466,d,6,.244)
 box(a,d+.034,z+2.859,w+.115,.097,.061,8)
 box(a,.291,z+2.913,w+.243,.68,.05,250)
 if detail:
  for u in [a-w*.481,a,a+w*.481]:
   segment((u,.036,z+1.009),(u,d,z+1.256),.018,8,5)
   box(u,d,z+2.028,.031,.051,1.664,8)
  for i in range(12):box(a+(i-5.5)*w/12,.301,z+2.948,.021,.689,.024,6)

def commonFront82(location,az,width,floors,side,count,levels,kind=0):
 rng=random.Random(kind*7103+1631)
 size=width/count;tiers=A81['step'] if kind==0 else 2.977
 def unit(j,t):return side*(size*j+t)
 def emit0(name,far=206):finish(name,far,location,az)
 for j in range(count):
  base=levels[j];centre=unit(j,6.355)
  for d in [.081,5.071,7.748,size-.129]:
   box(unit(j,d),.071,base+floors*tiers*.5,.166,.178,floors*tiers,242)
  for d in [.436,3.231,7.957,12.659]:
   x=unit(j,d)
   line([(x,.154,base-.12),(x,.146,base+floors*tiers+.121)],.059,128 if d<6 else 7,7)
   for k in range(floors*2):box(x,.149,base+.374+tiers*.5*k,.129,.134,.051,116)
  box(centre,.127,base+1.297,2.023,.304,2.604,243)
  box(centre,.294,base+1.287,1.421,.045,2.595,51)
  for k1 in range(4):box(centre,.351+k1*.043,base+.674-.164*k1,1.267,.138,.18,71)
  box(centre,.322,base+.41,1.309,.036,.684,135)
  for s in [-1,1]:
   box(centre+s*.85,.377,base+1.304,.218,.684,2.644,126)
   box(centre+s*.85,.607,base+.518,.222,.229,1.071,135 if j%3==1 else 126)
   if kind==1 and j in [1,2,3]:
    box(centre+s*.84,.738,base+1.391,.169,.028,1.961,16)
    title=('平安顺遂迎新岁' if s==-1 else '吉庆满堂纳百福')
    for l,char in enumerate(title):
     X,Y=coords11(centre+s*.84,.756,location,az)
     lettering(char,X,Y,location[2]+base+2.118-l*.248,.137,.174,20,az,.01,32)
  roofEdge82(centre,-.011,base+2.713,2.695,1.071,243)
  box(centre,.588,base+.02,1.913,.841,.096,3)
  box(centre,.09,base+(2.895+tiers*floors)*.5,1.746,.19,tiers*floors-2.895,62)
  for d in range(10):
   xx=centre+(d-4.5)*.177
   box(xx,.21,base+(2.899+tiers*floors)*.5,.074,.216,tiers*floors-2.899,237 if j%3!=2 else 127)
  for k in range(floors-1):box(centre,.264,base+3.272+k*tiers,1.752,.126,.067,6)
  emit0('单元门与竖向楼梯花格 · %d'%(1+j),406)
  for k in range(floors):
   z=base+k*tiers
   for d in [1.758,10.442]:
    x=unit(j,d)
    code=j*71+k*17+(6 if d<6 else 23)+kind*231
    if kind==1 and j==0 and d<2 and k==0:
     for pos,w0 in [(1.315,1.266),(2.676,.794)]:
      a0=unit(j,pos)
      window11(a0,.014,z+1.831,w0,1.489,48 if pos<2 else 7,5,0)
      rainCage82(a0,.021,z+1.078,w0+.056,1.538,.128,7,.132,True)
      box(a0,.091,z+1.079,w0+.071,.341,.064,228)
      if pos<2:
       for a1 in [-.309,.362]:globe81(a0+a1,.075,z+1.224,.173,.092,.142,12,10,5)
    elif k<2 or code%7 not in [1,3] and k<5:boxCage82(x,z,code,k<3,k==0)
    else:window11(x,.019,z+2.097,1.973,1.452,116,code,0)
   for d in [4.068,8.476,12.798]:
    x=unit(j,d)
    z0=z+(1.927 if k else 1.986);w=1.433 if d!=8.476 else 1.249
    tint=48 if (not k and d==4.068 and not kind)or (j+k+int(d))%7==0 else rng.choice([7,127,134,116,128])
    window11(x,.016,z0,w,1.452,tint,2*(int(x)+k),1 if k<3 else 0)
    if k<2 or (k+j)%3==1 and k<6:
     rainCage82(x,.025,z0-.719,w+.084,1.497,.231,6,.144 if k<2 else .241,k<3)
    if k<4 and (j+k)%2==0:roofEdge82(x,0,z0+.868,w+.153,.433,250)
   if k:
    for dd in [2.939,4.915,8.816,12.378]:
     if rng.random()<.122 and k!=1:engine11(unit(j,dd),.082,z+.517,k<=2)
   if k==1 or k==2:
    for a in [1.258,9.793]:
     if rng.random()>.648:
      x=unit(j,a)
      box(x,.49,z+.827,.681,.172,.678,62)
      line([(x+.181,.57,z+1.149),(x+.266,.57,z+1.347),(x+.311,.637,z+1.41)],.056,244,6)
   if k%2==0 or k==floors-1:emit0('外挑厨窗与防盗笼 · %d-%d'%(j+1,k+1),149 if k<=2 else 236)
  if kind:
   meter82(unit(j,.328),.163,base+1.214,247,1.04)
  for d,col in [(3.384,248),(8.614,247),(9.966,248),(12.906,247)]:
   if kind==0 and j==0 and d==8.614:continue
   meter82(unit(j,d),.109 if d!=9.966 else .49,base+(.877 if col==248 else 1.427),col,1.,kind and j%3==1 and col==248)
  for x in [centre-.34,centre+.519]:
   if rng.random()<.193:engine11(x,.218,base+3.362)
  for d in [5.375,8.43]:
   box(unit(j,d),.219,base+2.364,.325,.311,.417,126)
   segment((unit(j,d),.21,base+2.54),(unit(j,d),.234,base+3.877),.019,244,4)
  a=unit(j,4.992)
  if kind:
   for u in [-.367,.367]:box(a+u,.43,base+.364,.118,.491,.851,243)
   box(a,.43,base+.831,.889,.786,.132,243)
   X,Y=coords11(a,.43,location,az);coll(X,Y,.928,.761,az)
  for n in range(5):
   ht=base+2.862+n*.075
   a=(unit(j,.0),.592+U(-.04,.133),ht+U(-.149,.239))
   for t in [3.132,5.729,8.12,12.841,size]:
    b=(unit(j,t),U(.267,.718),ht+U(-.116,.221))
    spliced82(a,b,rng.uniform(.035,.389),244 if n!=3 else 7,.011+.0014*n,7)
    a=b
  coil82(unit(j,7.411),.617,base+2.922,.193)
  emit0('水表箱、黄漆箱与檐线 · %d'%(j+1),104)
