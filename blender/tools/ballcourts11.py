"""Present-day end of Heling square. Keep court and body solver in one metre frame.
The pair to the west is marked by the red borders seen on both flights.
No team names or business names have been inferred."""
start('43a·48c · 鹤岭广场｜篮球场与双联绿场',refQ)
epochQ=epochs11[0]
saveQ=solids,tops
solids,tops=epochQ['solids'],epochQ['tops']
def qGrid(x1,x2,y1,y2,z,k,walk=False):
 floor([(x1,y1,z),(x2,y1,z),(x2,y2,z),(x1,y2,z)],k,walk)
def qBorder(x1,x2,y1,y2,z,w,k):
 for y in [y1,y2-w]:qGrid(x1,x2,y,y+w,z,k)
 for x in [x1,x2-w]:qGrid(x,x+w,y1+w,y2-w,z,k)
def qArc(x,y,z,r,w,k,a=-pi,b=pi,n=40):
 def aPath(k):return [(x+k*cos(u),y+k*sin(u),z)for u in np.linspace(a,b,n+1)]
 grid([aPath(r-w*.5),aPath(r+w*.5)],k)
def qFence(x,y,u,t,z,h,mesh=True):
 distance=math.hypot(u-x,t-y)
 a=math.atan2(t-y,u-x)
 count=math.ceil(distance/2.536)
 coll((x+u)*.5,(y+t)*.5,distance+.062,.106,a)
 for j in range(count+1):
  X=x+j*(u-x)/count;Y=y+j*(t-y)/count
  segment((X,Y,z-.254),(X,Y,z+h+.015),.042,218,7)
  box(X,Y,z+.059,.161,.162,.198,105)
 for k in [.155,h*.515,h]:
  segment((x,y,z+k),(u,t,z+k),.027,218,6)
 if mesh:
  # Mesh infill. Vertical strips are subpixel outside the close draw group.
  for j in np.arange(.123,distance,.146):
   X=x+j*cos(a);Y=y+j*sin(a)
   face([(X,Y,z+.164),(X,Y,z+h),(X+.013*cos(a),Y+.013*sin(a),z+h),(X+.013*cos(a),Y+.013*sin(a),z+.164)],218)
  for l in np.arange(.29,h,.154):
   face([(x,y,z+l),(x,y,z+l+.013),(u,t,z+l+.013),(u,t,z+l)],218)
def qLamp(x,y,z,a):
 segment((x,y,z-.328),(x,y,z+6.428),.083,134,10)
 segment((x,y,z-.326),(x,y,z+1.177),.122,134,10)
 box(x,y,z+.09,.353,.354,.181,71);coll(x,y,.285,.296)
 for s in [-1,1]:
  X=x+.519*cos(a)*s;Y=y+.519*sin(a)*s
  line([(x,y,z+5.773),(X,Y,z+6.054),(X,Y,z+6.321)],.039,134)
  box(X,Y,z+6.315,.393,.277,.141,8,0,a)
  box(X,Y,z+6.246,.348,.263,.046,88,0,a)
def qTeam(x,y,z,a,length,roof=True):
 st=len(v)
 for t in [-1.,1.]:
  for u in [-.199,.189]:box(t*(length*.5-.24),u,z+.194,.048,.058,.418,116)
  box(t*(length*.5-.24),.008,z+.365,.07,.494,.071,116)
  box(t*(length*.5-.24),-.209,z+.543,.054,.046,.519,116)
  if roof:box(t*(length*.5-.137),-.367,z+1.024,.057,.054,2.099,134)
 for g in range(4):box(0,g*.12-.18,z+.462,length,.103,.094,89)
 for j in range(2):box(0,-.225,z+.698+j*.124,length,.037,.098,89)
 if roof:
  box(0,-.035,z+2.145,length+.286,1.174,.089,134)
  box(0,.532,z+2.113,length+.371,.083,.181,211)
  box(0,-.357,z+1.713,length-.018,.049,.688,127)
  box(0,-.318,z+1.548,length-.158,.032,.028,16)
 to_site11(st,(x,y,0),a)
 coll(x,y,length,.737,a)
# Small-scale ramp and retaining edges support the same triangles for walking and riding.
def qStepStrip(x1,x2,y1,y2,lo,hi,k=129,alongX=False):
 p=[(x1,y1,lo),(x2,y1,hi if alongX else lo),(x2,y2,hi),(x1,y2,lo if alongX else hi)]
 floor(p,k)
 for j in range(4):
  a,b=p[j],p[(j+1)%4]
  face([a,b,(*b[:2],b[2]-1.344),(*a[:2],a[2]-1.344)],82)
def greenQ():
 X,Y,w,d,_=geoQ['pair'];x=X-w;y=Y-d;z=5.814
 qStepStrip(x-1.401,X+1.012,y-1.073,Y+1.113,z-.033,z-.033,81)
 qStepStrip(x-1.401,X+1.012,Y+1.113,Y+5.885,z-.033,5.58)
 qStepStrip(x-5.101,x-1.401,y-1.073,Y+1.113,5.397,z-.033,81,True)
 for c in [x,x+w*.5]:
  a=c+.103;b=c+w*.5-.103
  qGrid(a,b,y,Y,z,216,True)
  qGrid(a+.958,b-.921,y+.873,Y-.81,z+.011,215)
  qBorder(a+.939,b-.908,y+.856,Y-.803,z+.017,.047,219)
  qBorder(a+.197,b-.23,y+.205,Y-.214,z+.019,.022,219)
  qLamp((a+b)*.5,y-.463,z,0)
  qTeam((a+b)*.5,y-.465,z-.034,0,4.232)
  for i in range(4):
   tx=(a,b)[i%2]+(.482 if i%2==0 else -.481);ty=(y,Y)[i//2]+(.367 if i<2 else -.367)
   box(tx,ty,z+.106,.104,.106,.207,211)
  # White hoops in the turf and one small centre pole. Purpose unconfirmed.
  for u,v0 in ((.24,.72),(.78,.25),(.28,.25)):
   X1=a+u*(b-a);Y1=y+v0*(Y-y)
   line([(X1-.111,Y1,z),(X1-.111,Y1,z+.194),(X1+.111,Y1,z+.194),(X1+.111,Y1,z)],.0116,211,5)
 finish('双联绿场｜红边、替补凳与白棚',495)
 for t in [x-.107,X+.087,x+w*.5]:qFence(t,y-.174,t,Y+.183,z,1.278,t!=x+w*.5)
 for j in [y-.122,Y+.137]:
  qFence(x-.1,j,x+6.05,j,z,1.184)
  qFence(x+7.858,j,x+w*.5-1.412,j,z,1.184)
  qFence(x+w*.5+1.656,j,X+.084,j,z,1.184)
 qLamp(x-.115,Y+.326,z,pi/2);qLamp(x+w*.5,Y-.687,z,pi/2)
 qTeam(x-.874,Y-9.024,z-.048,-pi/2,5.817)
 finish('双联绿场｜三道网栏、出入口',165)
 qStepStrip(x-1.401,X+1.012,-559.452,y-1.073,6.502,z-.033,81)
 for j in [x+3.866,x+12.04,x+21.449]:
  y1=-553.664
  base=6.146
  box(j,y1,base-.203,6.424,7.185,.633,82)
  box(j,y1,base+.134,6.228,6.976,.104,67)
  for t in [-1,1]:
   box(j+t*3.156,y1,base+.186,.149,7.176,.12,81)
   box(j,y1+3.512*t,base+.186,6.425,.152,.12,81)
  coll(j,y1,6.309,7.061)
  for t in range(7):
   X1=j+qRng.uniform(-2.683,2.683);Y1=y1+qRng.uniform(-2.47,2.476)
   epochQ['garden'].extend([X1,Y1,base+.129,qRng.uniform(.312,.973)])
  for t in [-1,1]:
   X1=j+1.517*t;Y1=y1+1.136*t
   epochQ['garden'].extend([X1,Y1,base+.158,qRng.uniform(5.748,8.336)])
 finish('场间树坛与坡道',398)
greenQ()
def basketballCourt():
 global basket11
 X,Y,W,H,_=geoQ['court'];x=X-W*.5;y=Y-H*.5;z=6.674
 RIM=W*.5-1.871
 basket11=dict(x=x,y=y,z=z,rim=RIM,halfWidth=H*.5,halfLength=W*.5,foot=RIM+2.)
 qStepStrip(x-14.214,x+14.203,y-10.396,y+10.379,z-.036,z-.036,129)
 qStepStrip(x-14.214,x+14.203,y+10.379,y+12.293,z-.036,6.308,81)
 qStepStrip(x-14.214,x+14.203,y-15.386,y-10.396,6.381,z-.036,81)
 qStepStrip(x-17.97,x-14.214,y-10.396,y+10.379,5.86,z-.036,81,True)
 qStepStrip(x+14.203,x+18.503,y-10.396,y+10.379,z-.036,6.946,81,True)
 qGrid(x-W*.5,x+W*.5,y-H*.5,y+H*.5,z,216,True)
 X1=x-W*.5+.611;X2=x+W*.5-.611
 qGrid(X1,X2,y-7.502,y+7.502,z+.009,217)
 qBorder(X1,X2,y-7.502,y+7.502,z+.019,.058,219)
 qGrid(x-.025,x+.025,y-7.529,y+7.529,z+.021,219)
 qArc(x,y,z+.02,1.781,.05,219)
 for s in [-1,1]:
  mid=x+s*RIM;out=mid+s*2.;board=mid+s*.4175;h=z+3.05
  e=x+s*(W*.5-.627);free=e-s*5.468;facing=pi if s==1 else 0
  qGrid(min(e,free),max(e,free),y-2.431,y+2.431,z+.013,216)
  qBorder(min(e,free),max(e,free),y-2.431,y+2.431,z+.025,.051,219)
  qArc(free,y,z+.028,1.798,.043,219,facing-pi/2,facing+pi/2)
  qArc(mid,y,z+.022,1.26,.045,219,facing-pi/2,facing+pi/2)
  eA=1.344
  qArc(mid,y,z+.024,6.721,.051,219,facing-eA,facing+eA,81)
  xx=mid-s*6.721*cos(eA)
  for u in [-1,1]:
   Y1=y+u*6.721*sin(eA)
   qGrid(min(xx,e),max(xx,e),Y1-.026,Y1+.026,z+.022,219)
   for i in [1,2,3,4]:qGrid(free+s*i-.023,free+s*i+.023,y+u*2.517-.064,y+u*2.517+.064,z+.021,219)
  box(out,y,z-.067,.941,.952,.214,105)
  coll(out,y,.426,.46)
  for a,b,L,thick in [(z,z+1.78,0,.116),(z+1.78,h+.35,0,.089),(h+.342,h+.342,1.545,.074),(h-.59,h+.285,1.435,.052)]:
   segment((out,y,a),(out-s*L,y,b),thick,218,12)
  for u in [-1,1]:
   segment((out,y,h+.358),(board+s*.068,y+u*.767,h+.611),.031,218,7)
   segment((out,y,h+.01),(board+s*.069,y+u*.736,h-.036),.028,218,7)
  # Match 1.80 x 1.05 m backboard, .47 m internal hoop, height & bracket to physics.
  box(board,y,h+.375,.075,1.8,1.05,115)
  for w,d,height,mat,offset in [(1.8,1.05,h+.375,211,.04),(.591,.454,h+.231,211,.052)]:
   for l in [-1,1]:
    box(board-s*offset,y+l*(w-.044)*.5,height,.018,.044,d,mat)
    box(board-s*offset,y,height+l*(d-.044)*.5,.019,w,.044,mat)
  box(mid+s*.299,y,h-.044,.162,.202,.088,84)
  def net(a,r,d):return (mid+r*cos(a),y+r*sin(a),h-d)
  line([net(k*tau/40,.235,0)for k in range(40)],.012,25,7,True)
  for t in range(12):
   for side in [-1,1]:
    line([net((t+j*.5*side)*tau/12,.235-.024*min(3,j),.096*j)for j in range(5)],.0047,211,4)
  for i in range(2):line([net(j*tau/24,.161,.352+i*.034)for j in range(24)],.005,211,4,True)
  box(out,y,z+.669,.308,.313,1.21,218)
  for r in [.311,1.087]:box(out,y,z+r,.312,.322,.047,211)
 finish('蓝绿半场与红色禁区｜两座篮球架',486)
 for u in [y-9.777,y+9.723]:
  for x0 in [x-11.672,x-4.025,x+4.025,x+11.672]:
   if x0>x+10 and u<y:continue
   qTeam(x0,u,z-.023,0 if u<y else pi,4.914,False)
  for x0 in [x-7.937,x+7.937]:qLamp(x0,u,z,.0)
 # Absence of a full-height fence on the flight is preserved. Leave space behind the posts.
 for u in [x-13.685,x+13.686]:
  for a in [-1,1]:
   for t in range(2):
    box(u+a*.124*t,y+a*5.465,z-.086-.106*t,.534,6.99,.217,82)
 finish('球场四角球灯和条凳',256)
basketballCourt()
def qMast():
 x,y,height=geoQ['pole'];z=qGround(x,y)+.211
 box(x,y,z-.315,3.583,3.711,.892,82);box(x,y,z+.222,2.429,2.437,.376,105)
 coll(x,y,3.436,3.643)
 grid([[(x+r*cos(a),y+r*sin(a),z+h)for a in np.arange(22)*(tau/22)]for r,h in [(.659,.042),(.639,3.716),(.44,24.419),(.301,height)]],10,True)
 for h in [3.097,8.639,14.58,20.536,height-8.411,height-4.711,height-.411]:
  r=.74-h*.009
  segment((x,y,z+h),(x,y,z+h+.091),r,116,16)
 for i in range(3):
  a=tau*i/3
  X=x+.711*cos(a);Y=y+.711*sin(a)
  box(X,Y,z+height-4.342,.384,.796,6.463,127,0,a)
  for h in [-2.256,-6.477]:segment((x,y,z+height+h),(X,Y,z+height+h),.059,6,7)
 segment((x,y,z+height-.191),(x,y,z+height+4.967),.067,134,7)
 finish('广场东南侧通信杆',991)
qMast()
solids,tops=saveQ
