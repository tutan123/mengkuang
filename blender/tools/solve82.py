"""Subpixel or metric accuracy is NOT implied. Picked at 600 x 337.5 in rain.
Multi-view fit: stepped apartments constrain cameras, which constrain tree spacing
and the depth of the shed row. The physical datum is an inferred corner.
"""
import numpy as np, json, math
from math import cos,sin,pi
from pathlib import Path
from scipy.optimize import least_squares
R=Path(__file__).resolve().parent
ang=math.atan2(3.686,74.512)
def world(t):
 x,y,z=t
 return 130.61+cos(ang)*x-sin(ang)*y,-915.716+sin(ang)*x+cos(ang)*y,z
# Points on utility boxes, stair fins, window guards, tables, canopies and trunks.
refs={
 'q':(.09,.06,23.078),'side':(.013,.06,20.179),'first':(.456,.329,21.433),'fp':(.38,.338,21.948),
 'blue':(.396,3.384,21.563),'white':(.43,.683,23.426),'foot':(.484,1.766,23.37),'head':(.485,1.746,24.494),
 'loop':(.432,.224,25.13),'top':(.631,1.763,26.162),'ac':(.558,3.895,23.927),'box':(.324,5.334,22.63),
 'side0':(.627,7.203,20.187),'table':(.812,4.992,21.068),
 'door':(1.073,6.355,22.875),'grille':(.393,6.355,23.221),'doorA':(.461,6.809,23.961),
 'yellow':(.372,8.614,21.595),'meter':(.786,9.966,21.053),
 'g1':(.512,9.362,21.533),'y2':(.377,12.91,21.61),'blueA':(.389,18.29,20.624),
 'door2':(1.073,21.261,22.422),'gate2':(.746,22.111,19.834),'box2':(.342,20.275,22.15),
 'yellow2':(.395,23.517,21.144),'blue2':(.785,24.87,20.609),'y3':(.374,27.814,21.235),
 'stair2':(.304,21.261,25.608)
}
obs={
79: [[10.6,-5.4,23.014,2.362,.106],
 {'white':(-9,205),'foot':(62,205),'head':(60,152),'ac':(142,181),'blue':(125,313),'box':(233,248),
  'door':(282,241),'grille':(280,215),'doorA':(301,220),'yellow':(358,262),'meter':(388,267),'y2':(414,252),'blueA':(455,257),
  'door2':(507,208),'box2':(489,211),'yellow2':(525,221),'y3':(545,218)}],
87:[[5.1,-1.376,22.188,2.573,-.131],
 {'q':(166,194),'first':(199,311),'fp':(198,266),'head':(285,76),'foot':(289,147),'ac':(375,116),'blue':(367,288),
  'box':(489,210),'loop':(182,24),'table':(511,300),'door':(570,203),'grille':(571,163),'doorA':(576,170)}],
91:[[5.051,2.3,21.741,2.013,.117],
 {'box':(126,156),'table':(135,260),'door':(198,152),'side0':(222,289),'grille':(191,118),'doorA':(216,124),
 'yellow':(278,207),'meter':(308,223),'y2':(333,205),'blueA':(365,212),'box2':(393,166),
 'door2':(407,169),'gate2':(419,226),'yellow2':(417,185),'blue2':(426,202),'y3':(432,184),
 'tree1':(483,218),'tree2':(498,207),'end':(568,193)}],
94:[[4.968,5.11,21.539,1.982,.103],
 {'side0':(36,303),'yellow':(141,186),'meter':(186,211),'g1':(154,179),'y2':(218,197),'blueA':(257,211),
 'box2':(295,151),'door2':(314,152),'gate2':(321,224),'yellow2':(323,182),'blue2':(329,208),'y3':(335,180),
 'tree1':(387,215),'tree2':(404,206),'end':(464,199)}],
97:[[4.816,8.049,21.429,1.936,.091],
 {'yellow':(4,189),'meter':(90,223),'y2':(148,195),'blueA':(204,219),'box2':(261,158),
 'door2':(279,158),'gate2':(278,237),'yellow2':(294,193),'blue2':(302,214),'y3':(311,192),
 'tree1':(365,229),'tree2':(381,221),'end':(449,213)}],
106:[[4.483,18.65,21.137,1.734,.086],
 {'gate2':(57,276),'yellow2':(89,177),'blue2':(116,209),'y3':(141,181),'tree1':(231,245),'tree2':(266,223),'shed':(488,282),'end':(345,206)}]}
terms={'tree1':[2.609,26.,19.367],'tree2':[2.722,31.9,19.293],'shed':[8.742,21.16,19.476],'end':[8.411,55.4,18.812]}
f=541.8
x0=np.array([f,*sum(terms.values(),[]),*sum([p for p,k in obs.values()],[])])
def unpack(x):
 f=x[0];L=1+len(terms)*3
 pts={**refs,**dict(zip(terms,x[1:L].reshape(-1,3)))}
 return f,pts,dict(zip(obs,x[L:].reshape(-1,5)))
def errors(x):
 f,pts,poses=unpack(x)
 for t,v in poses.items():
  d,u,z,a,e=v
  for k,m in obs[t][1].items():
   x1,y1,z1=pts[k];dx=x1-d;dy=y1-u;dz=z1-z
   b=dx*cos(a)+dy*sin(a)
   s=f/max(.3,b*cos(e)-dz*sin(e))
   pr=np.array([300+(dx*sin(a)-dy*cos(a))*s,168.75-(dz*cos(e)+b*sin(e))*s])
   yield t,k,pr-np.array(m)
def score(x):
 prior=(x-x0)/np.array([67.,*([1.23,4.192,.245]*2+[.729,1.863,.078]),1.73,6.,.45,*sum([([1.26,.548,.113,.142,.139] if t==79 else [1.26,1.934,.174,.139,.129]) for t in obs],[])])*5.
 e=[]
 for t,k,r in errors(x):
  scale=1. if k in terms or k in ('loop','table','gate2','side0','grille')else 1
  e.extend(r*scale)
 return np.r_[prior,e]
solution=least_squares(score,x0,loss='soft_l1',f_scale=5.16,max_nfev=840).x
f,pts,poses=unpack(solution)
d={'clip':'BV1kL4y1G7iQ','pickWidth':600,'f':f,'estimated':{k:world(pts[k])for k in terms},'cameras':[]}
print(np.round(f,3),{k:np.round(a,2).tolist()for k,a in d['estimated'].items()})
for sec,q in poses.items():
 err=[(k,np.linalg.norm(r))for t,k,r in errors(solution)if t==sec]
 a=np.array([t for _,t in err])*1.6
 v=[*world(q[:3]),q[3]+ang,q[4],f/300.]
 d['cameras'].append(dict(sec=sec,camera=np.round(v,6).tolist(),fitPx=float(np.median(a)),maxPx=float(np.max(a)),worst=err[np.argmax(a)][0]))
 print(sec,np.round(v,3),np.round([np.median(a),np.max(a)],1),err[np.argmax(a)][0])
(R/'court82.json').write_text(json.dumps(d,indent=1),'utf8')
