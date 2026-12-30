"""Build fillets along disconnected walk pavers and fill triangle holes.
The sloped proxy is always the visible surface. Do not change capsule step height.
"""
start('43d · 路肩｜站区引路与街巷接坡','原有 V4 道路网格路肩和人行道收口。按实体可行走坡率与原地形裁接，非实测。')
def riser11():
 # Map coordinates measured by the pedestrian-route seam audit.
 jobs=[(-482.32,-493.36),(-493.4,-491.57),(-499.98,-493.19),(-510.38,-495.66),
  (-533.02,-501.26),(-593.97,-506.64),(-613.08,-500.93),(-627.4,-497.11),(-673.73,-487.74),
  (-1258.12,-298.74),(-1252.14,-293.55)]
 step=.224
 for n,(X,Y) in enumerate(jobs):
  # Use a maximum slope envelope of surrounding pavement, then taper to meet DEM.
  # Padding extends 1.1m beyond the active edge into the original geometry.
  N=23;x=np.arange(-N,N+1)*step+X;y=np.arange(-N,N+1)*step+Y
  old=np.array([[kernel(float(a),float(b))for b in y]for a in x])
  d=old.copy()
  for it in range(14):
   v=np.pad(d,1,mode='edge')
   for u,w in [(-1,-1),(0,-1),(1,-1),(-1,0),(1,0),(-1,1),(0,1),(1,1)]:
    d=np.maximum(d,v[1+u:len(x)+1+u,1+w:len(y)+1+w]-.187*step*math.hypot(u,w))
  dd=d-old
  blend=np.clip((4.921-np.maximum(np.abs(x-X)[:,None],np.abs(y-Y)[None,:]))/1.85,0.,1.)
  g=old+dd*blend-.033
  def p(i,j):return (float(x[i]),float(y[j]),float(g[i,j]))
  for i in range(len(x)-1):
   for j in range(len(y)-1):
    if np.max((g-old)[i:i+2,j:j+2])<.009:continue
    floor([p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],105 if n<9 else 0)
  finish('慢行接坡与路口补面 %02d'%(n+1),163)
riser11()
