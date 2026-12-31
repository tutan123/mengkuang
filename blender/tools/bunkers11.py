"""Twin ends of the elevated belt. Three hopper bottoms, offset switchback steel
stair, exposed rebar, spalled ring beams, glazing and the low receiving bay."""
def frameI(x,y,w,d,h,Z,n=3,openings=True):
 for i in range(n+1):
  Y=y+d*.5-d*i/n
  for s in [-1,1]:
   X=x+s*w*.5
   startZ=fI(X,Y)
   pieI(X,Y,.598,.593,startZ-.687,h-(iron11['rearDrop'][0] if n==3 and i>1 else 0),183)
   pieI(X,Y,.914,.889,startZ-.368,startZ+.15,199)
   collI(X,Y,.748,.713)
  for k in [Z+.196,h-.236-(iron11['rearDrop'][0] if n==3 and i>1 else 0)]:
   box(x,Y,k,w+.167,.499,.449,183)
 for s in [-1,1]:
  for t in ([Z+.177] if n==3 else [Z+.177,h-.287]):box(x+s*w*.5,y,t,.476,d+.497,.492,183)
def lowI():
 x=leftI+wLI/2;y=2.6-dLI/2;w=wLI;d=dLI;h=HlI
 frameI(x,y,w-.528,d-.513,h,lI,1)
 for s in [-1,1]:
  box(x,y+s*(d/2-.263),(h+lI)*.5,w-.691,.423,h-lI-.152,181)
  box(x,y+s*(d/2-.202),h-3.709,w-.531,.491,.452,183)
  box(x,y+s*(d/2-.181),lI+.285,w-.706,.502,.548,179)
  X=x+s*(w/2-.24)
  pieI(X,y,.421,d-.441,lI-.088,h-2.36,179)
  for u in [-.379,0,.379]:
   pieI(X,y+d*u,.415,d*(.1 if u else .154),h-2.361,h-.208,179)
  box(X,y,h-.452,.443,d-.221,.752,180)
  for t in [-1,1]:
   box(X-.14*s,y+t*d*.208,h-1.435,.043,1.621,1.656,195)
   box(X+.218*s,y+t*d*.208,h-2.357,.181,1.767,.123,183)
 box(x,y,lI+.12,w,d,.348,183)
 box(x,y,h+.046,w+.88,d+.716,.189,183)
 box(x,y,h+.174,w+1.04,d+.844,.089,191)
 doneI('一号转运站｜砖间、圈梁和出檐',1024)
 # Little receiving room at the end of the descending belt.
 x,y,h,w,z=rearI[:5];d=7.75
 frameI(x,y-d*.5+.41,w-.521,d,h,z+.351,2)
 pieI(x,y-d*.46,w-.65,d-.163,z-1.11,h-.493,199)
 collI(x,y-d*.46,w-.133,d-.16)
 box(x,y-d*.46,h,w+1.059,d+1.067,.29,183)
 for m in [-1,1]:
  box(x+m*1.789,y+.703,z+3.899,1.571,.137,2.417,195)
  box(x+m*1.789,y+.784,z+2.641,1.688,.364,.117,183)
  box(x+m*1.789,y+.814,z+5.13,1.656,.217,.137,191)
 box(x,y+.788,h-3.057,w,.364,.234,183)
 doneI('后部转运站｜双窗接料间',795)
def hopperI():
 b=rightI;w=wRI;d=dRI
 x=b-w/2;y=2.76-d/2;H=hI;h=hBinI;D=iron11['rearDrop'][0]
 frameI(x,y,w-.499,d-.496,H,h,3)
 for s in [1,-1]:
  Y=y+(d*.5-.202)*s
  T=H if s>0 else H-D
  pieI(x,Y,w-.656,.347,h,H-6.14,199)
  pieI(x,Y,w-.762,.372,H-6.163,T-.213,179)
  for q in [H-3.2,H-6.031]:box(x,Y,q,w-.517,.422,.347,183)
  # Off-white cast panels with tie holes, lower sill and horizontal cold joints.
  for t in np.arange(h+.41,H-6.,1.317):box(x,Y+s*.179,t,w-.563,.034,.031,82)
  for i in range(8):
   box(x+(i-3.5)*(w-.61)/8,Y+s*.18,(H-6.14+h)*.5,.016,.032,H-6.141-h,103)
  X=x+s*(w*.5-.222)
  pieI(X,y,.404,d-.561,h,H-6.107,199)
  for m in range(3):
   y0=y+d*.5-.248-(m+.5)*(d-.496)/3
   top=H if m==0 else H-D
   pieI(X,y0,.416,(d-.492)/3,H-6.118,top-2.487,180)
   for t in [-1,1]:pieI(X,y0+t*(d-.484)/8,.416,(d-.51)/12,top-2.491,top-.293,181)
   box(X,y0,top-.424,.422,(d-.481)/3,.834,180)
   box(X-s*.189,y0,top-1.751,.118,3.041,1.625,195)
   box(X+s*.217,y0,top-2.487,.194,3.761,.114,191)
   for j in range(1,9):box(X+.119*s,y0+(j-4.5)*.387,top-1.671,.047,.048,1.657,191)
   for t in [-1,1]:box(X+s*.081,y0,top-1.688+t*.433,.055,3.213,.047,191)
  box(X,y,H-6.167,.531,d-.271,.329,183)
  for t in np.arange(h+.46,H-6.,1.37):box(X+s*.211,y,t,.042,d-.31,.038,82)
  for j in range(18):
   Y=y+(j-8.5)*.971
   box(X+s*.208,Y,(H-6.14+h)*.5,.038,.023,H-6.141-h,2)
   for k in range(5):box(X+s*.235,Y,h+.73+k*1.446,.061,.067,.081,146)
 # Lower section of the roof sits a full storey below the front tower.
 endY=y+d/2-.24-(d-.496)/3
 pieI(x,endY,w-.69,.258,H-D-.113,H-.284,180)
 box(x,(endY+y+d/2)*.5,H,w+.22,y+d/2-endY+.273,.181,183)
 box(x,endY-(d-.496)/3,H-D,w+.212,2*(d-.496)/3+.513,.212,183)
 box(x,y,h-.211,w+.246,d+.147,.436,183)
 pieI(x,y,w-.726,d-.617,H-6.966,H-6.399,195)
 # Understructure and three separate pyramidal discharge hoppers.
 for m in range(3):
  Y=y+(1-m)*(d-.541)/3.
  def sq(r,t):return [(x+j*r,Y+u*r,h-t)for j,u in ((1,1),(-1,1),(-1,-1),(1,-1))]
  grid([sq((w-.69)/2,.329),sq(1.048,1.73),sq(1.026,1.958),sq(1.172,2.067)],182,True)
  box(x,Y,h-2.224,2.278,2.247,.294,192)
  for side in [-1,1]:
   box(x+side*(w*.5-.263),Y,h-2.859,.625,d/3+.21,.473,183)
   box(x,Y+side*(d-.544)/6,h-2.864,w+.058,.534,.451,183)
 # Right hand dwarf inspection enclosure with barred opening.
 box(x-w*.29,2.416,h-1.619,1.48,.326,2.492,182)
 box(x-w*.29,2.619,h-1.28,.934,.076,1.322,195)
 for i in [-1,0,1]:
  box(x-w*.29+i*.312,2.663,h-1.28,.036,.026,1.346,191)
  box(x-w*.29,2.669,h-1.28+i*.327,.962,.033,.031,191)
 doneI('二号料仓｜错层红砖、混凝土挂板和三只料斗',1204)
 for m in range(3):
  X=b+.763;y0=-9.544+.119*m
  sign=(-1)**m
  H0=h-2.615+3.816*m
  y1=y0-2.004*sign;y2=y0+2.004*sign
  box(X,y1,H0-.086,1.594,1.396,.179,191)
  for s in [-1,1]:
   segment((X+s*.498,y1,H0-.075),(X+s*.498,y2,H0+3.739),.067,191)
   segment((X+s*.469,y1,H0+.989),(X+s*.469,y2,H0+4.82),.026,191)
  for i in range(20):
   t=(i+.57)/20
   Y=y1+(y2-y1)*t;u=H0+3.816*t
   box(X,Y,u,.969,.219,.047,192)
   if i%4==0:
    for side in [-1,1]:box(X+side*.46,Y,u+.47,.043,.046,1.047,191)
  if m==2:box(X,y2,H0+3.76,1.556,1.149,.149,191)
  for s in [-1,1]:segment((X+.708,y1+.47*s,H0-.1),(b,y1+.47*s,H0-.748),.033,191)
  for i in range(3):
   box(X+.77,y1,H0+.238+.345*i,.044,1.369,.044,191)
   box(X+.77,y1+(i-1)*.64,H0+.492,.042,.042,.967,191)
 doneI('锈蚀外梯｜三折、平台及撑杆',366)
lowI();hopperI()
