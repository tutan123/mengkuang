"""Red Flag Lane. A through-building portal on the surveyed centreline.
CMAB 576-573 coordinates, split from the previously continuous 137 m footprint.
Dimensions & entry alignment estimated in survey81_11.py. Origin is the arch centre.
"""
rainRef11='雨天闲逛湘潭锰矿之都 BV1kL4y1G7iQ 21.17、28.64、30、33.15 秒。门柱可辨红旗村 81 栋，地图点离原小屋 10.15 米。主楼由 576-573 地块、通道方向与 4 帧透视推定，未实测。'
rain81=json.loads((R/'tools/gate81_11.json').read_text('utf8'))
GX,GY=rain81['origin'];GZ=19.62
G81=rain81['geometry']
rk81='HL-CDE5AAC81'
def w81(u,v0,z=0):return(GX+v0,GY+u,GZ+z)
def b81(u,v0,z,w,d,h,k,r=0):box(*w81(u,v0,z),d,w,h,k,0,r)
def c81(u,v0,w,d):coll(*w81(u,v0)[:2],d,w)
def t81(text,u,v0,z,w,h,k,thick=.024,far=105):lettering(text,*w81(u,v0,z),w,h,k,-pi/2,thick,far)
def f81(rows,k,walk=True):floor([w81(*p)for p in rows],k,walk)
def wire81(rows,thick,k,n=6):line([w81(*p)for p in rows],thick,k,n)
def globe81(x,y,z,a,b,h,k,nn=12,nv=8):
 rows=[]
 for phi in np.linspace(-pi*.4997,pi*.4997,nv+1):
  rows.append([(x+a*cos(phi)*cos(t),y+b*cos(phi)*sin(t),z+h*sin(phi))for t in np.arange(nn)*(tau/nn)])
 grid(rows,k,True)
def portal_house81():
 start('47a · 红旗村｜双梯窗与穿楼通道',rainRef11)
 rng=random.Random(811695)
 A=G81;s=A['step'];h=A['entry'];w=A['opening'];roof=A['first']+4*s+1.742
 L,R1=-14.057,12.934
 y=-12.156;low=-1.063
 # The raw ring is retained in the overhead survey. A real 3.62 m passage remains open in collision.
 for u,b in [(L,-w/2),(w/2,R1)]:
  blockmass11(rk81,GX+y,GX-.236,GY+u,GY+b,GZ+low,GZ+h,226)
 b81((L+R1)/2,(y-.236)/2,(h+roof)/2,R1-L,-y-.236,roof-h,226)
 for q in [L+.112,R1-.112]:
  b81(q,y/2,roof+.154,.242,-y+.201,.537,226)
  b81(q,y/2,roof+.439,.31,-y+.293,.079,71)
 for r in [.0,y]:
  b81((L+R1)/2,r,roof+.23,R1-L,.23,.486,226)
  b81((L+R1)/2,r,roof+.525,R1-L+.198,.422,.136,71)
 b81((L+R1)/2,y/2,roof-.028,R1-L,-y,.153,123)
 for u in [-A['left'],A['right']]:
  b81(u,-7.11,roof+1.101,3.716,4.571,2.308,226)
  b81(u,-7.11,roof+2.333,4.281,5.197,.179,3)
  b81(u,-4.812,roof+1.194,1.191,.03,1.067,51)
  for r in range(4):b81(u-.457+r*.307,-4.768,roof+1.19,.06,.041,1.151,7)
 for i in range(15):
  u=L+.961+i*1.793
  b81(u,-.087,roof-.281,.276,.062,.126,9)
  b81(u,-.059,roof-.377,.326,.148,.05,71)
 finish('主楼楼体、楼梯间、檐口通风洞',1496)
 # Different widths each side of the stair lights are intentional.
 spans=[(-12.438,1.95),(-9.955,1.696),(-8.036,1.041),(-3.526,1.049),(-.772,2.393),(1.871,1.682),(4.461,1.061),(9.738,1.307),(11.538,1.236)]
 def pane(u,z,size,hh,seed,grade=True):
  barred=seed%8 in (0,3,6)
  b81(u,-.176,z,size+.207,.128,hh+.211,228)
  for side in [-1,1]:
   b81(u+side*(size/2+.058),-.037,z,.071,.409,hh+.096,226)
  b81(u,-.127,z,size+.064,.063,hh+.063,237)
  count=4 if size>2.09 else 3 if size>1.17 else 2
  for j in range(count):
   a=u+size*((j+.5)/count-.5)
   b81(a,-.091,z,size/count-.031,.034,hh-.032,rng.choice([111,112,114,131,132,78]))
   if rng.random()<.12:b81(a,-.061,z+hh*.173,size/count-.066,.018,hh*.567,rng.choice([62,116,128]))
   if j:b81(a-size/(count*2),-.061,z,.033,.075,hh,237)
  if barred or abs(u)>5:b81(u,-.053,z+hh*.266,size,.091,.037,237)
  b81(u,.037,z-hh*.5-.06,size+.29,.549,.118,226)
  b81(u,.089,z+hh*.5+.127,size+.396,.692,.183,226)
  b81(u,.024,z+hh*.5+.022,size+.046,.179,.047,71)
  b81(u,.426,z+hh*.5+.081,size+.404,.031,.069,71)
  if barred and grade:
   n=round(size/.158)
   for i in range(n+1):b81(u+size*(i/n-.5),.228,z,.02,.044,hh+.031,6)
   for p in [-.471,-.261,.28,.46]:b81(u,.231,z+hh*p,size+.061,.058,.026,6)
 for j in range(5):
  z=A['first']+j*s
  for i,(u,width)in enumerate(spans):
   pane(u,z,width,1.497 if i%3 else 1.614,i+7*j)
  for i,u in enumerate([-11.142,-4.368,2.983,8.836,12.782]):
   b81(u,-.1,z+.154,.337,.301,s+.009,226)
  # Stair flights glazed continuously with horizontal landing strips.
  for u in [-A['left'],A['right']]:
   a=z-.036
   b81(u,-.089,a,2.19,.369,s,226)
   for l in range(3):
    for q in [0,1]:
     r=(.244 if q else -.25)*s
     b81(u+(l-1)*.608,.154,a+r,.585,.063,1.467,rng.choice([112,114,131,112]))
   for l in range(4):b81(u+(l-1.5)*.607,.207,a,.031,.116,s+.008,237)
   for z0 in [a,a+s/2]:b81(u,.211,z0,1.967,.123,.061,237)

  for i,u in enumerate([-3.577,2.979,-10.652,9.962]):
   if i!=0 and (i+3*j)%5!=1:continue
   if not i and j in [0,4]:continue
   a0=len(v);engine11(0,0,z-1.024,1);to_site11(a0,(GX+.068,GY+u,GZ),-pi*.5)
  if j%2:finish('白瓷砖外廊 · 百叶、防雨板与封窗 %d'%j,392)
 for j,x in enumerate([-13.118,-7.275,-2.462,1.162,5.934,12.558]):
  wire81([(x,-.139,roof+.149),(x,.347,roof-.354),(x,.347,4.615),(x,.67,4.255)],.048,128,8)
  for k in range(9):b81(x,.349,5.211+k*1.617,.138,.127,.044,6)
 finish('立面排水和空调铜管',457)
 # Through entrance with a recessed covered walk on both sides.
 for u in [-11.18,-7.747,-4.545,4.031,7.612,10.739]:
  pane(u,1.827,2.114,1.621,int(u)+14)
 b81((L+R1)/2,.338,4.008,R1-L+.341,1.39,1.636,226)
 b81((L+R1)/2,.323,4.872,R1-L+.691,1.459,.167,226)
 b81((L+R1)/2,1.041,3.197,R1-L+.438,.11,.106,71)
 b81(0,1.037,3.732,3.462,.398,.589,9)
 b81(0,1.243,3.732,3.371,.031,.53,51)
 t81('文明社区　人人参与',0,1.271,3.732,3.263,.359,21,.011,81)
 for u in [-4.172,2.209]:
  b81(u,1.066,4.103,.633,.076,.577,106)
  b81(u,1.121,4.083,.572,.046,.525,16)
 for u in [-5.961,-.14,6.477]:
  point=w81(u,.037,5.091)
  ang=-pi/2
  m=len(v);engine11(0,0,0,1);to_site11(m,point,ang)
 for u in [-5.988,-3.12,2.997,4.829,7.662]:
  b81(u,.388,5.234,.743,.273,.597,232 if u<-4 or u>5 else 230)
  for j in range(3):b81(u,.538,5.391-.146*j,.476,.013,.036,71)
 for i in range(6):
  z=max(19.749 if i==5 else 19.624,zroad(GX-2.431*i,GY)+.03)-GZ
  b81(0,-1.155-2.001*i,3.046,w+.1,.142,.131,71)
  if i%3==0:b81(0,-1.155-2.001*i,2.935,.762,.203,.082,22)
  for u in [-w/2,w/2]:
   b81(u,-1.271-2.001*i,z+.332,.053,1.986,.657,71)
   if i in [0,3]:b81(u,-1.271-2.001*i,z+1.521,.068,.62,.911,116)
 finish('楼下过道、街道公告与横向灯箱',247)
 # Facade returns, rear and blind gable.
 for j in range(6):
  z=A['first']+(j-1)*s if j else 1.872
  for i in range(10):
   u=door_shift11(i,26.412,10)
   if not j and abs(u)<2.6:continue
   mark=len(v);window11(u,0,z,1.372 if i%3 else 1.718,1.531,116,i+j,0)
   if i%4==j%3:engine11(u+.506,0,z-.969,0)
   to_site11(mark,(GX+y,GY-.5,GZ),pi/2)
  for u in [L,R1]:
   for r in (-2.49,-9.046):
    mark=len(v);window11(0,0,z,1.159,1.601,116,j,0)
    to_site11(mark,(GX+r,GY+u,GZ),0 if u>0 else pi)
 finish('红旗 · 后墙窗台与山墙',276)
 refs[rk81]=['rain-30','红旗村 81 栋 · 入口推定',rainRef11]
portal_house81()

def other_homes81():
 start('47c · 红旗村｜红旗院西行楼群',rainRef11+' 沿 576-571 细分原长条，东侧转身防盗窗、雨篷为类型推演，远段保持原轮廓。')
 for n,(l,r,u,t,stories,k)in enumerate([(151.36,162.13,-886.728,-831.591,6,227),(151.44,160.287,-828.75,-783.895,3,228)]):
  z=np.mean([ground(a,b)for a in [l,r]for b in [u,t]])
  h=z+3.071*stories+.663
  blockmass11(rk81,l,r,u,t,z-1.984,h,k)
  xc=(l+r)/2;yc=(u+t)/2;a=r-l;b=t-u
  box(xc,yc,h+.104,a+.677,b+.541,.287,71)
  box(xc,yc,h+1.343,a*.426,5.123,2.448,k)
  for e in [-1,1]:
   box(xc+e*a*.5,yc,h+.44,.241,b,.679,k)
   box(xc,yc+e*b*.5,h+.44,a,.244,.677,k)
  finish('白楼身后 · %d 层体块'%stories,886)
  for e in [-1,1]:
   loc=(xc+e*a*.5,yc,z);ang=-pi*.5*e
   for j in range(stories):
    m=round(b/3.219)
    for i in range(m):
     X=door_shift11(i,b,m);Z=2.177+j*3.062
     if i%6==3 and j==0:
      box(X,.039,1.288,1.599,.134,2.914,9)
      box(X,.58,2.856,2.491,1.236,.16,71)
     else:
      window11(X,0,Z,1.764 if i%3 else 1.281,1.572,7,i+j,0)
      if (i+j)%4==2:engine11(X+1.116,0,Z-.697,0)
      if i%3==0 and j<3:
       guard11(X,.42,Z-.862,1.821,1.609,.42,8)
   for i in range(5):
    x=door_shift11(i,b,5)
    segment((x,.198,.311),(x,.198,h-z+.29),.059,116,7)
   finish('老楼的格窗、板檐与室外管线',227,loc,ang)
  for e in [-1,1]:
   for j in range(stories):
    for x in [-2.4,1.874]:window11(x,0,2.165+j*3.069,1.31,1.748,6,j,0)
   finish('红旗村 · 山墙',174,(xc,yc+b*.5*e,z),0 if e>0 else pi)
other_homes81()
