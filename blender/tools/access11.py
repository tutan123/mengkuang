"""Small concrete transitions for the documented collision cliffs on old
meshes. These are playability additions, not claimed surveyed infrastructure."""
start('43c · 路肩｜通行坡面','中学东路和跃进片区V4 路源边界，跨出既有路缘的 32–51 cm 缝隙，按游戏通行需要推演衔接。')
def lowered_walk11(label,edge,L):
 def lerp(a,b,t):return tuple(x+(y-x)*t for x,y in zip(a,b))
 rows=[]
 for i,p in enumerate(edge):
  a=edge[max(0,i-1)];b=edge[min(len(edge)-1,i+1)]
  nx,ny=a[1]-b[1],b[0]-a[0];l=math.hypot(nx,ny)
  w=p[3];nx*=w/l;ny*=w/l
  x,y,h=p[:3]
  z=zroad(x+L*nx,y+L*ny)+.008
  row=[(x-.045*nx,y-.045*ny,h+.016),(x+.068*nx,y+.068*ny,h+.005)]
  for t in [.27,.59,.91,1.]:
   c=t*t*(3-2*t)*.33+t*.67
   row.append((x+nx*t*L,y+ny*t*L,h+(z-h)*c+.004))
  rows.append(row)
 for i,(a,b)in enumerate(zip(rows,rows[1:])):
  for j in range(len(a)-1):
   floor([a[j],b[j],b[j+1],a[j+1]],2)
  for j in [0,2,4]:
   p,q=a[j],b[j]
   segment((p[0],p[1],p[2]+.004),(q[0],q[1],q[2]+.004),.007,3,6)
 for r in [rows[0],rows[-1]]:
  for p,q in zip(r,r[1:]):face([p,q,(*q[:2],ground(*q[:2])-.063),(*p[:2],ground(*p[:2])-.063)],3)
 finish(label,107)
lowered_walk11('中学东路 · 混凝土坡道',[(217.226,-1025.43,21.556,1),(216.651,-1024.638,21.608,1),(215.424,-1022.717,21.791,1)],2.553)
lowered_walk11('跃进片区 · 路口缓坡',[(-480.365,-503.12,3.286,1),(-480.887,-500.45,3.107,1)],1.977)
lowered_walk11('跃进片区 · 西口缓坡',[(-508.321,-505.816,2.752,1),(-507.8,-508.486,2.911,1)],1.793)
lowered_walk11('跃进片区 · 便道东坡',[(-437.907,-498.136,4.467,1),(-438.019,-495.418,4.609,1)],1.73)
lowered_walk11('跃进片区 · 便道西坡',[(-450.813,-495.943,4.227,1),(-450.701,-498.661,4.17,1)],1.76)
lowered_walk11('跃进片区 · 街口东跨',[(-491.248,-502.476,2.931,1),(-490.725,-505.146,3.11,1),(-490.55,-506.04,3.041,1)],2.11)
lowered_walk11('跃进片区 · 街口西跨',[(-497.19,-507.37,2.943,1),(-497.371,-506.447,2.998,1),(-497.893,-503.777,2.818,1)],2.24)
