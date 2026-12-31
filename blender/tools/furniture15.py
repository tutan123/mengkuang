"""Shared 1:1 Manhattan fixture profiles, Blendi, MIT. Town survey supplies sites.
Executed by district11.py for both the survey park and street courtyards.
"""
# Packed positions are integer 10 micrometre units. Keep the seat horizontal
# and adjust each of the four legs to the actual local ground independently.
fitlib15=json.loads((R/'tools/street15.json').read_text(encoding='utf8'))
def fixture15(kind,loc,a,S=(1,1,1),offset=(0,0,0),tints=()):
 src15=fitlib15[kind]
 pts=[transform(*(offset[j]+u*S[j]*.00001 for j,u in enumerate(q)),loc,a) for q in src15['p']]
 flip=math.prod(S)<0
 for i,j,h,m in src15['f']:
  face([pts[h],pts[j],pts[i]]if flip else[pts[i],pts[j],pts[h]],m if m>=0 else tints[(-m-1)%len(tints)])
def install15(x,y,z,a,w,kind,slats,terrain=True):
 loc=x,y,z
 metal=kind=='dot'
 seat=kind=='seven'
 width=w/(2.078 if kind=='fair' else 1.98 if seat else 2.28)
 ht=1.016 if metal else .911
 sign=-1 if metal else 1
 fixture15(kind,loc,a,(width,sign,ht),tints=slats)
 for s in [-1,1]:
  u=s*(1.098 if metal else .763 if seat else 1.013)*width
  for d in ([1]if metal else[-1,1]):
   X,Y,_=transform(u,0 if metal else d*.212,0,loc,a)
   q=max(-.36,min(.168,zroad(X,Y)-z)) if terrain else 0.
   h=.364 if metal else .452 if seat else .272
   fixture15('pedestal'if metal else'leg'if seat else'arch',loc,a,(width,d,ht-q/h),(u,0,q))
