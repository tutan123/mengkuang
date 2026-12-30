# Inferred approach from existing yard geometry. Survey points remain fixed.
start('37a · 湘锰中学｜接坡与踏步','飞书 220926 圆池与教学楼，西侧高差由原平台与 DEM 实测模型差值计算，衔接做法推演')
def approach():
 left,mid,right=130.12,132.44,134.29
 bottom,top=-980.8,-997.59
 peak=25.373
 def s(x,v):return zroad(x,bottom)+.025+(peak-zroad(x,bottom)-.025)*(v-bottom)/(top-bottom)
 for j in range(22):
  y=bottom+(top-bottom)*j/22;b=bottom+(top-bottom)*(j+1)/22
  floor([(x,v,s(x,v))for x,v in [(left,y),(mid,y),(mid,b),(left,b)]],2 if j%4==2 else 1)
  for x in [left,mid]:
   face([(x,y,s(x,y)),(x,b,s(x,b)),(x,b,ground(x,b)-.12),(x,y,ground(x,y)-.12)],3)
  segment((left,b,s(left,b)),(mid,b,s(mid,b)),.006,3,4)
  for x in [left+.222,mid-.222]:
   segment((x,y,s(x,y)+.002),(x,b,s(x,b)+.002),.021,4,5)
 foot=-991.38;low=zroad(mid,foot)+.069
 for j in range(12):
  y=foot+j*(top-foot)/12;b=foot+(j+1)*(top-foot)/12
  z=low+(j+1)*(peak-low)/12
  floor([(mid,y,z),(right,y,z),(right,b,z),(mid,b,z)],1)
  face([(mid,y,z),(right,y,z),(right,y,z-.24),(mid,y,z-.24)],3)
  face([(right,y,z),(right,b,z),(right,b,ground(right,b)-.08),(right,y,ground(right,y)-.08)],2)
  for t in [.062,.097]:segment((mid,y-t,z+.003),(right,y-t,z+.003),.008,8,5)
  if j in [0,11]:box((mid+right)*.5,y-.162,z+.006,right-mid-.012,.065,.009,5)
 # Keep the low side wing shown beside the school in the oblique shot.
 coll(125.234,-1000.171,8.51,5.81)
 floor([(132.76,top,peak),(right,top,peak),(right,-1001.36,25.37),(132.76,-1001.36,25.37)],1)
 face([(right,top,peak),(right,-1001.36,25.37),(right,-1001.36,23.64),(right,top,23.5)],2)
 finish('教学楼前场｜十二级台阶与 16.8 米缓坡')
 for x in [left+.055,mid-.047,right-.051]:
  first=bottom if x<mid else foot
  h=lambda y:s(x,y) if x<mid else low+(peak-low)*(y-foot)/(top-foot)
  n=14 if x<mid else 6
  for j in range(n+1):
   y=first+j*(top-first)/n
   segment((x,y,h(y)-.03),(x,y,h(y)+.928),.029,6,8)
   segment((x,y,h(y)-.07),(x,y,h(y)+.073),.061,8,9)
  for z in [.23,.678,.935]:
   segment((x,first+.13,h(first)+z),(x,top-.14,h(top)+z),.029 if z>.8 else .019,7,10)
  coll(x,(first+top)*.5,.1,abs(first-top)+.15)
 finish('不锈钢双层扶手与踢脚',88)
 # Earth-retaining skirt under the model's raised concrete deck.
 for x0,x1,y in [(111.98,127.06,-1001.04),(126.6,130.18,-997.54),(134.29,136.28,-997.54),(112,126.9,-1037.05)]:
  box((x0+x1)*.5,y,24.37,x1-x0,.19,1.921,2)
  box((x0+x1)*.5,y+.01,25.331,x1-x0,.235,.108,1)
  for x in np.arange(x0+.55,x1,.91):box(x,y+.001,24.36,.075,.213,2,3)
  coll((x0+x1)/2,y,x1-x0,.194)
 finish('平台挡土墙与水泥压边',116)
approach()
