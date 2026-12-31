"""Long open shed, water-stained trusses, chimney and surface detail.
The extent of intact roof behind the crossing belt is estimated."""
def longShedI():
 start('49c · 合力｜敞口料棚和后场',refI)
 _,_,_,_,_,Y,x,w,*_=rearI
 a=x-w*.5;b=x+w*.5
 top=iron11['roof'][0]
 steps=np.linspace(Y,-198.61,18)
 def lift(u):return top-1.53*u*u
 def pair(u,y,z=0):return (x+w*u*.5,y,lift(u)+z)
 for j,y in enumerate(steps):
  for s in [-1,1]:
   X=x+w*.5*s;Z=fI(X,y)
   pieI(X,y,.558,.672,Z-.476,top-1.774,183)
   pieI(X,y,.997,1.152,Z-.124,Z+1.897,180 if j%7==0 else 199)
   pieI(X,y,.973,.782,top-2.461,top-1.933,183)
   box(X,y,top-1.887,.972,.978,.127,191)
   collI(X,y,1.,1.154)
   segment((X,y,top-2.072),(X-s*.683,y,top-1.397),.069,191)
   if j:
    y0=steps[j-1]
    for r in [3.021,8.262]:
     if s>0 and r<4:continue
     box(X,(y0+y)/2,r,.391,y0-y,.524,199)
    if j%4==2:
     for m in [-1,1]:
      segment((X,y if m<0 else y0,1.39),(X,y0 if m<0 else y,8.263),.049,191)
  # Shallow bow-string roof with a cambered upper chord, flat tie and a
  # double-angle Warren web. The backlights between bays are intentional.
  for side in [-.078,.078]:
   line([pair(k,y+side,-.144) for k in np.linspace(-1,1,17)],.069,191,5)
   segment((a,y+side,top-1.987),(b,y+side,top-1.987),.069,191,5)
  for i in range(16):
   p=-1+i/8;t=p+.125
   segment((x+w*(p if i%2 else t)*.5,y,top-1.996),pair(t if i%2 else p,y,-.119),.064,146,5)
   if i%2==0:
    segment((x+w*p*.5,y,top-1.967),pair(p,y,-.129),.052,191,6)
    box(x+w*p*.5,y,top-1.946,.264,.225,.311,192)
  if j%4==3 or j==len(steps)-1:doneI('钢桁架和透光侧窗 '+str(j+1),583)
 for j in range(17):
  y=steps[j];t=steps[j+1]
  for k in range(16):
   l=-1.+k/8;r=l+.125
   if (k,j)not in [(0,1),(2,8),(0,12),(14,5),(7,14),(15,9),(9,5)]:
    face([pair(l,y),pair(l,t),pair(r,t),pair(r,y)],253 if (k+3*j)%11 else 225)
   segment(pair(l,y,-.063),pair(l,t,-.063),.061,191,5)
  for s in [-1,1]:
   X=x+w*.5*s
   segment(pair(s,y,-.067),pair(s,t,-.067),.074,191)
   face([pair(s,y),pair(s,t),pair(s,t,-.228),pair(s,y,-.228)],182)
  if j%4==3 or j==16:doneI('料棚瓦面、天窗缺口和檩条 '+str(j+1),1008)
 # Retaining wall and debris bays on the far side.
 for n in range(14):
  y=steps[n+2]
  for s in [-1,1]:
   X=x+s*(w/2+1.81)
   if n in [1,6,11] and s>0:continue
   L=steps[n+1]-y;z=fI(X,y+L/2)
   pieI(X,y+L*.5,.466,L+.01,z-.826,z+1.833,182 if s<0 else 183)
   collI(X,y+L*.5,.461,L)
 doneI('堆场混凝土挡墙',573)
 # Skinny inspection stair visible behind one portal.
 Y=steps[0]-.522;X=b-.711
 for s in [-1,1]:
  segment((X+s*.274,Y,-1.384),(X+s*.274,Y,top-.53),.033,191,6)
 for j in range(45):segment((X-.29,Y,-1.019+j*.314),(X+.29,Y,-1.019+j*.314),.021,191,5)
 doneI('检修挂梯',135)
 # Stack visible behind the entrance fascia.
 x,y,t=iron11['chimney'];base=fI(x,y)
 def circle(r,z):return [(x+r*cos(a),y+r*sin(a),z) for a in np.arange(28)*tau/28]
 grid([circle(r,z)for r,z in [(2.97,base-.538),(2.856,base+3.),(2.19,t-24),(1.382,t-.486),(1.46,t),(.93,t),(.926,t-2.513)]],180,True)
 collI(x,y,5.54,5.59)
 for z in [t-2.517,t-9.638,t-16.5]:
  r=1.494+.037*(t-z)
  line(circle(r+.426,z),.082,191,7,True)
  line(circle(r+.426,z+.848),.042,191,6,True)
  for i in range(14):
   a=tau*i/14
   segment((x+(r+.426)*cos(a),y+(r+.426)*sin(a),z),(x+(r+.426)*cos(a),y+(r+.426)*sin(a),z+.837),.024,191,5)
   segment((x+r*cos(a),y+r*sin(a),z-.314),(x+(r+.426)*cos(a),y+(r+.426)*sin(a),z),.053,191,5)
 doneI('烟道砖筒与检修平台',1240)
longShedI()
