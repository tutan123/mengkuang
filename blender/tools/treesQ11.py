"""Shade trees separate pavement from courts on the modern and historic routes."""
runpartial('terraces81_11','def archTree82(','def treeLine82(')
def treeAvenueQ():
 start('48g · 路口｜果摊古树与街边电杆',refFruit)
 for i,(x,y,h,r,sx,sy) in enumerate([(-134.64,-587.783,10.839,.372,1.529,.494),(-141.61,-586.653,12.449,.36,.541,1.21),(-147.191,-585.561,12.274,.31,.175,.465),(-148.301,-578.994,13.996,.415,-1.277,2.196),(-142.826,-553.113,12.523,.283,.473,2.446),(-138.41,-544.77,14.123,.298,-1.335,.692),(-155.662,-599.432,14.355,.339,.45,-.351)]):
  archTree82(x,y,h,sx,sy,r,92541+i,qAt(x,y))
 X,Y=fruitQ['positions']['a'][:2]
 z=qAt(X,Y)
 # White double light in front of the low camera. Keep the camera's sight line.
 segment((X,Y,z-.217),(X,Y,z+7.665),.053,211,12)
 segment((X,Y,z-.231),(X,Y,z+.391),.117,211,10)
 coll(X,Y,.292,.293)
 for s in [-1,1]:
  line([(X,Y,z+5.377),(X+.511*s,Y,z+5.89),(X+.857*s,Y,z+6.53),(X+.936*s,Y,z+6.688),(X+1.194*s,Y,z+6.728),(X+1.65*s,Y,z+6.711)],.037,17,7)
  capsule(X+s*1.696,Y,z+6.713,.692,.286,.169,17,6,10,.806)
  box(X+s*1.699,Y,z+6.641,.467,.211,.059,23)
 for a in [2.177,2.663,4.77]:segment((X,Y,z+a),(X,Y,z+a+.106),.056,116,10)
 lightmap.append([X,Y,z+6.517,.769,.813,.751,9.841])
 finish('果摊前的白灯杆',259)
 # Tree beds beside the market bend.
 for j in range(5):
  x=-102.621-j*3.113;y=-581.241+j*3.96
  z=qStripFloor(x,y)+.027
  if j==0:z+=.007
  coll(x,y,1.596,1.674)
  box(x,y,z-.277,1.598,1.683,.604,82);box(x,y,z+.054,1.461,1.541,.052,67)
  plant11(x,y,4.985+qRng.uniform(-.66,.967),z+.036)
  for i in range(7):plant11(x+.431*cos(tau*i/7),y+.431*sin(tau*i/7),qRng.uniform(.197,.464),z+.053)
  finish('弯道小叶树与树池',185)
 # Sunken transfer point in the green strip east of the courts.
 def qp(x,y):return max(qGround(x,y)+.056,5.866)
 qPaving(-67.213,-49.879,-583.966,-510.871,qp,81,1.511,1.612,True,True)
 finish('沿街石面便道',584)
 for j in range(11):
  y=-513.304-6.487*j
  for a,b,width in [(-57.032,y,1.278),(-64.061,y+.236,1.546)]:
   if abs(b+571.2)<6.88 and a< -61:continue
   z=qp(a,b)+.141;L=4.026+qRng.uniform(-.946,.824)
   box(a,b,z-.319,width+.313,L+.442,.635,81)
   box(a,b,z+.01,width,L,.055,67)
   coll(a,b,width+.244,L+.107)
   for i in range(5):
    u=b+L*(i-2)/5
    for s in [-1,1]:plant11(a+s*.264,u,qRng.uniform(.426,1.011),z+.058)
   if j%3==1 and a>-61 and j!=10:archTree82(a,b,qRng.uniform(7.14,10.411),.918,-1.044,.196,612+j,z)
   else:plant11(a,b,qRng.uniform(7.681,12.361),z+.017)
  finish('树坛与缘石 · '+str(j+1),166)
 # A squashed perspective is very sensitive to the verticals here.
 polesQ=[]
 for j in range(7):
  y=-509.561-j*24.67;x=-51.073-.007*j*24.67
  z=qp(x,y)
  segment((x,y,z-.399),(x,y,z+9.294),.135,81,12)
  box(x,y,z+8.77,2.461,.133,.104,146)
  box(x,y,z+6.543,1.944,.104,.107,146)
  for s in [-1,0,1]:
   u=x+s*.967
   segment((u,y,z+8.777),(u,y,z+9.011),.067,3,6)
   for l in [8.926,9.006]:segment((u,y,z+l),(u,y,z+l+.046),.121,116,8)
  coll(x,y,.31,.31);polesQ.append((x,y,z))
 finish('电杆与横担',481)
 for j,((x,y,z),(u,t,h))in enumerate(zip(polesQ,polesQ[1:])):
  for k in range(5):
   offset0=[-.967,0,.967,-.649,.649][k];hh=9.069 if k<3 else 6.683
   path=[(x+s*(u-x)+offset0,y+s*(t-y),z+s*(h-z)+hh-(.395+.093*k)*4*s*(1-s))for s in np.linspace(0.,1.,17)]
   line(path,.012 if k<3 else .025,9,4)
 finish('街口五道架空线',195)
treeAvenueQ()
