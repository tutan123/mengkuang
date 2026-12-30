# Tie the DEM to the surveyed street surface. Never replace or shift road centrelines.
start('37e · 道路接铺｜路口、停车带、坡脚','原 OSM 103195121 主街与两个路口。根据现有路面顶点和地形插值，坡率、雨水口与标线为游戏推演')
kernel=zroad
def axis(x):return -486.86+.06*(x+336)
# Branch mouths and the back edge of the parking strip are holes between independent surfaces in 08.
def grade(x,y):
 D=y-axis(x);t=abs(D)
 if t>21 or t<2.85 or x< -440 or x> -276:return -1e3
 sign=1 if D>0 else -1
 t1=axis(x)+sign*2.55
 A=kernel(x,t1)-ground(x,t1)
 atCross=max(0,min(1,(x+377.63)/1.47,(-363.62-x)/1.41),min(1,(x+306.54)/1.34,(-293.39-x)/1.4),min(1,(x+409.54)/2.22,(-394.2-x)/1.9))
 z=ground(x,y)
 # Maintain the original camber while providing dropped kerbs.
 gradient=max(0.,min(1.,(t-2.97)/.87,(16.4-t)/5.42))*atCross
 h=z+(max(.093,A)+(.034 if D<0 else -.04))*gradient-.024
 if (D< -10.4 and x>=-395 and x<=-305.9) or (D>9.3 and x>=-393 and x<=-330.72):
  b=10.844 if D<0 else 9.8
  L=axis(x)+b*sign
  h0=kernel(x,L)-ground(x,L)
  end=19.19 if sign<0 else 14.02
  h=max(h,z+h0*max(0,min(1,(end-t)/(end-b)))-.018)
 return h
def zroad(x,y,kind=False):
 if kind:return kernel(x,y,True)
 return max(kernel(x,y),grade(x,y))
for x0,x1 in [(-410,-395),(-395,-377),(-377,-363),(-363,-339),(-339,-306.54),(-306.54,-293.39)]:
 for s0 in [-1,1]:
  if s0>0 and x0==-339:continue
  startT=2.88 if x0 in [-410,-377,-306.54] else (10.417 if s0<0 else 9.36)
  gridT=[t for t in [2.88,3.48,3.94,4.62,5.65,6.8,8,9.34,9.8,10.5,10.861,11.3,11.65,12.5,13.5,14.14,15.42,16.6,18,19.43]if t>=startT]
  A=np.linspace(x0,x1,1+math.ceil((x1-x0)/.815))
  def F(x,t):
   y=axis(x)+s0*t
   return (float(x),float(y),grade(x,y))
  rowset=[[F(x,t) for t in gridT]for x in A]
  for j in range(len(A)-1):
   for i in range(len(gridT)-1):
    pts=[rowset[j][i],rowset[j+1][i],rowset[j+1][i+1],rowset[j][i+1]]
    if min(p[2]for p in pts)<-500:continue
    if max(p[2]-kernel(*p[:2]) for p in pts)<.001:continue
    floor(pts,0 if gridT[i]<9.33 or x0 in [-377,-306.54] else 2)
 finish('路面平接 '+str(x0)+' m',173)
