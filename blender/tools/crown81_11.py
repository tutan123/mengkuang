"""Winter crown silhouette estimated on the 21, 28, 30 and 33 s views.
The surveyed stems are specified as centre-lines in metres. The attached
secondary branches are illustrative. Split fine twigs for a shorter draw limit.
"""
def winter81(path,seed=211,radius=.21,tips=13,scale=1.,label='落叶乔木',root=True):
 rng=random.Random(seed)
 U=rng.uniform
 pts=[Vector(p) for p in path]
 x,y,z=pts[0]
 if root:coll(x,y,radius*2.24,radius*2.24)
 a=len(pts)-1
 limbs=[];thin=[]
 def tube(pts,r1,r2,m=7):
  line(pts,lambda j:r2+(r1-r2)*(1.-j/(len(pts)-1))**.811,236,m)
 def twig(base,angle,level,length,r,depth,spread):
  # Alternating forks weaken on the sheltered side of a drooping branch.
  count=[3,3,5,7][depth]
  ps=[base]
  elev=level
  for j in range(count):
   angle+=U(-.245,.245);elev=min(1.69,elev+U(-.211,.232)+spread)
   d=Vector((cos(angle)*cos(elev),sin(angle)*cos(elev),sin(elev)))
   ps.append(ps[-1]+d*(length/count)*U(.78,1.239))
  (limbs if depth>=2 else thin).append((ps,r,max(.0053,r*.266),max(3,2+depth)))
  if depth==0:
   if rng.random()<.546:
    t=angle+1.618*U(-1.,1.)
    thin.append(([ps[1],ps[2]+Vector((cos(t)*.127,sin(t)*.127,.126))*scale],r*.617,.00477,3))
   return
  for j,sgn in enumerate([1,0,-1]if depth>1 or rng.random()<.503 else [0,1]):
   idx=count if not sgn else rng.randint(2,count-1)
   turn=sgn*U(.429,1.229) if sgn else U(-.31,.31)
   grow=.043+(.11 if not sgn else .228)
   slope=max(-.34,min(1.61,elev+U(-.54,.359)+grow))
   twig(ps[idx],angle+turn,slope,length*(U(.52,.698) if sgn else U(.574,.88)),r*U(.436,.63),depth-1,spread*.539)
 for i in range(tips):
  t=.331+.662*(i+U(.126,.826))/tips
  j=int(t*a);base=pts[j].lerp(pts[j+1],t*a-j)
  theta=.417+2.4*i+U(-.529,.53)
  slope=U(-.23,.49)+t*.493
  length=scale*U(2.024,3.297)*(1.31-.545*t)
  twig(base,theta,slope,length,radius*(1.-.639*t)*U(.293,.56),3,U(.013,.065))
 line(pts,lambda j:radius*(1.029-.958*(j/a)**1.54)*(1.3 if j==0 else U(.939,1.061)),236,12)
 if root:
  for i in range(6):
   t=tau*i/6
   tube([Vector((x,y,z+radius*3.)),Vector((x+radius*cos(t),y+radius*sin(t),z+.196)),Vector((x+radius*2.872*cos(t+.12),y+radius*2.872*sin(t+.12),z-.07))],radius*.508,.024)
 for p in limbs:tube(*p)
 finish(label+' · 枝干',178,smooth=1)
 for p in thin:tube(*p)
 finish(label+' · 末梢',83,smooth=1)
start('47d · 红旗 81｜院墙后双树',rainRef11+' 前景树干据多帧遮挡和庭院空间定位，树冠分叉为近似。')
winter81([w81(*p)for p in [(4.658,13.44,-.391),(4.578,13.56,1.361),(4.244,13.36,3.016),(4.091,13.419,4.081),(3.881,13.417,5.496),(3.681,13.544,7.712),(3.446,13.269,9.54),(3.236,13.44,10.711),(2.837,13.092,12.33),(2.174,12.972,13.545),(1.758,13.126,14.69),(1.142,13.06,15.886)]],3051,.223,19,1.025,'院中偏树')
winter81([w81(*p)for p in [(5.34,17.991,-.449),(5.28,17.987,1.619),(5.169,18.046,3.126),(5.18,17.904,3.923),(5.095,18.14,5.454),(5.132,18.23,7.504),(4.893,17.927,8.694),(4.739,17.943,9.516),(4.289,18.331,10.785),(4.34,18.51,11.732),(3.699,18.72,12.534),(3.552,19.,13.89)]],6843,.185,22,1.101,'门后伞冠')
for coords in [[(5.18,17.903,3.862),(6.261,17.405,5.205),(7.147,17.544,5.822),(8.173,17.58,6.116),(9.127,17.243,6.034),(10.118,17.19,5.779)],[(5.095,18.14,5.454),(5.873,18.21,7.003),(6.616,18.019,7.853),(7.649,17.784,9.04),(8.766,17.63,9.521)],[(3.236,13.44,10.711),(2.646,13.414,11.076),(1.19,13.27,11.593),(.392,13.11,11.684),(-.77,13.085,11.338)]]:
 wire81(coords,lambda i:.087*(1-i/(len(coords)+.047)),236,7)
finish('门前侧枝',142,smooth=1)
