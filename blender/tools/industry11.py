"""Spring Road. Retain the road and the 25 m DEM profile outside the footprint and
ramp approach. The detached twin-span plant is an interpretation of 220957 @ 61s.
The narrow roof beside the lot is omitted when its extent cannot be supported.
"""
start('41a · 春兰路｜蓝顶双跨厂房与入口（推定）','卫星影像 TCI 2022-10-19 的独立色块，220957 第 59、61 秒和 221006 第 26 秒右侧厂房。地坪、檐口、窗、光伏、门房和停车位为形态推演。')
def south_industrial11():
 # A break in the line of factories with a separate gated yard and retaining ledge.
 l=569.4;r=636.78;y0=-1111.3;y1=-1028.3
 z=46.31;hat=z+11.32
 foundation(l-1,y0-1,647,y1,z-.078)
 ring=[(l,y0),(l,y1),(r,y1),(r,y0)]
 inferred11.append(['S2 暂拟厂房 4 · 独立双跨',ring])
 coll((l+r)*.5,(y0+y1)*.5,r-l,y1-y0)
 box((l+r)*.5,(y0+y1)*.5,z+1.09,r-l,y1-y0,20.47,90)
 mid=(l+r)*.5
 for a,b in [(l,mid),(mid,r)]:cover11(a-.39,y0-.45,b+.39,y0-.45,b+.39,y1+.44,a-.39,y1+.44,hat+.65,91,True)
 finish('独立双跨 · 两片蓝板坡屋面、屋脊排风及光伏',801)
 # Film shows two narrow rows of punched windows and a continuous white fascia east of the driveway.
 for i in range(11):
  pitch=(r-l)/11;x=l+(i+.5)*pitch
  box(x,y1+.12,z+5.364,pitch+.01,.37,12.41,90)
  box(x,y1+.188,hat+.298,pitch+.016,.56,.92,90)
  box(x,y1+.286,z+.097,pitch,.411,1.473,82)
  for j in (0,1):
   h=z+2.096+j*5.891
   box(x,y1+.381,h,3.39,.21,1.557,9)
   box(x,y1+.49,h,3.27,.071,1.482,93 if (i+j)%3 else 112)
   box(x,y1+.503,h-.776,3.6,.337,.084,10)
   for k0 in range(3):box(x+1.097*(k0-1),y1+.56,h,.052,.08,1.49,7)
   box(x,y1+.56,h+.319,3.32,.08,.061,7)
  for j in range(7):box(x+(j-3)*.857,y1+.342,z+5.64,.032,.037,10.96,14)
  box(x-.482*pitch,y1+.328,z+5.647,.141,.21,11.317,14)
  if i%3==1:
   segment((x-.479*pitch,y1+.517,z+.188),(x-.479*pitch,y1+.517,hat+.056),.078,7,8)
   for k in range(4):box(x-.479*pitch,y1+.507,z+1.34+k*2.431,.252,.294,.067,8)
  box(x,y1+.352,z+10.716,pitch,.108,.177,7)
 finish('独立双跨 · 矩形上悬窗、压型板和收边',466)
 for a,b,s in [(l,r,1)]:
  for i in range(14):
   q=y0+3.0+5.907*i
   for side in [-1,1]:
    x=l if side<0 else r
    box(x,q,z+5.57,.486,6.006,12.572,90)
    box(x+.27*side,q,z+8.231,.132,5.823,1.833,93)
    for j in range(5):box(x+.4*side,q+(j-2)*1.162,z+8.233,.101,.041,1.869,14)
    if i in (1,6,8,12):
     box(x+.264*side,q,z+2.418,.32,4.815,5.079,8)
     box(x+.455*side,q,z+2.307,.094,4.512,4.728,60)
     box(x+1.185*side,q,z+5.016,2.811,5.76,.215,91)
     for j in range(14):box(x+.512*side,q,z+.23+j*.322,.026,4.471,.04,10)
    else:
     box(x+.281*side,q,z+2.084,.146,3.483,1.991,93)
     for j in range(4):box(x+.414*side,q+(j-1.5)*.836,z+2.092,.111,.052,2.043,7)
    box(x+.293*side,q-2.859,z+5.517,.267,.253,11.801,14)
 box(mid,y0,z+5.172,r-l+.82,.321,13.156,90)
 finish('独立双跨 · 侧墙装卸口与连续采光窗',421)
 # The level forecourt transitions down to the street at an independently fitted driveway.
 def path_y(x):return -982.-.117*(x-588)
 def elevation(x,y):
  t=-995.72
  fac=max(0,min(1,(t-y)/(t+1016.89)))
  foot=zroad(x,t)
  return max(zroad(x,y)+.021,foot+.021+(z-foot)*fac)
 def rectangular(a,b,u,w,N,M,k):
  for i in range(N):
   for j in range(M):
    x0=a+(u-a)*i/N;x1=a+(u-a)*(i+1)/N
    y0=b+(w-b)*j/M;y1=b+(w-b)*(j+1)/M
    floor([(x,y,elevation(x,y))for x,y in [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]],k)
 rectangular(l-2,y1,r+12,-1016.5,28,4,2)
 rectangular(r,y0,r+12,y1,6,22,2)
 rectangular(r+.18,-1016.5,r+11.9,-995.72,9,23,0)
 apron11(r,elevation)
 for j in range(30):
  x=l-2+(j+.5)*2.277;h=elevation(x,-1016.477)
  box(x,-1016.66,(h+37)*.5,2.363,.509,h-36.941,82)
  box(x,-1016.667,h+.05,2.283,.721,.155,3)
  if j%2==0:box(x,-1016.666,h+.634,.083,.084,1.194,8)
  if j:
   epoch=elevation(x-2.277,-1016.477)
   for dz in [.371,1.211]:segment((x,-1016.66,h+dz),(x-2.277,-1016.66,epoch+dz),.034,8,5)
 coll(600.81,-1016.56,67.2,.65)
 for x in [637.084,648.314]:
  y=-1006.51;h=elevation(x,y)
  box(x,y,h+.581,.573,.78,2.795,9)
  box(x,y,h+1.965,.721,.875,.172,90);coll(x,y,.66,.82)
  for j in range(3):box(x,y+.402,h+.157+j*.219,.57,.037,.094,79)
 for i in range(10):
  x=639.498;y=-1025.99-i*2.87
  if i not in [2,7]:
   ang=pi if i%3 else 0
   parking.append([x,y,ang,[0,2,1,2][i%4],[0,1,6,2,0][i%5]]);coll(x,y,4.48,1.952,ang)
  box(x,y+1.391,elevation(x,y+1.391)+.029,4.89,.091,.037,4)
 finish('独立双跨 · 台地挡墙、卸货带、厂门与坡道',381)
south_industrial11()
refs['millApron11']=['220957-61','春兰路 · 厂房组团','东侧独立双跨蓝顶和广场对面厂房来自视频与 10 米分辨率色带，边界、建筑尺寸和停车位按图像推演。']
