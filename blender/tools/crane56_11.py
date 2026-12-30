"""Additional independent resection and plan readings of the east service strip."""
from survey_rail11 import *
ss=json.loads((R/'tools/railsolve11.json').read_text('utf8'))
par=ss['geometry']
L=par['mainL']/2;W=par['mainW']/2;S=par['whiteW']/2;E=L+par['extraL'];b=par['lowH'];H=par['cornice']
D=np.array([1280,720])
marks2=[(E,S,b,502,464),(E,-S,b,440,453),(E,.0,b+par['slope'],467,446),(E,S,.13,501,553),(E,-S,.13,444,532),
(L,S,b,697,424),(L,W,H,712,418),(-L,W,H,853,395),(L,W,4.33,710,477),(-L,W,.22,853,469),
(E,11.89,4.09,537,512),(L,11.89,4.09,739,468),(-.97,11.89,4.29,816,447)]
for j,(x,y)in enumerate([(728,417),(745,414),(760,411),(775,409),(789,406),(802,405),(815,402),(829,400),(841,397)]):marks2.append((L-2*L*(j+1)/10,W,H,x,y))
for j,(x,y)in enumerate([(531,459),(554,452),(580,447),(602,443),(624,438),(643,434),(662,431),(680,427)]):marks2.append((E-(E-L)*(j+1)/9.,S,b,x,y))
m=np.array(marks2)
prior=np.array(camera(88,103,28,35,0,17,63))
def residual2(cam):
 points=project(m[:,:3],cam,D)-m[:,3:]
 return np.r_[(cam-prior)/[21,21,7,.23,.15,.013,.142],points.ravel()/3.24]
cam=least_squares(residual2,prior,loss='soft_l1').x
d=np.linalg.norm(project(m[:,:3],cam,D)-m[:,3:],axis=1)
print('camera',cam,'in fit',np.median(d),np.percentile(d,90),d.round(1))
for c,z,pts in [(cam,0,[(182,487),(357,465),(411,451),(132,491),(524,450),(642,449),(213,650),(310,634),(555,612),(661,589)]),
 (cam,6.68,[(177,441),(354,422),(405,412),(147,431)]),
 (ss['views'][2]['cam'],0,[(1,399),(59,364),(116,329),(154,301),(209,279),(254,256),(356,219),(411,198),(708,572),(646,554),(938,413),(851,437)]),
 (ss['views'][2]['cam'],6.73,[(1,318),(60,293),(114,271),(149,259)])]:
 print(z,[(p,back(*p,z,c,D).round(2).tolist())for p in pts])
(R/'tools/angle56_11.json').write_text(json.dumps(dict(frame='221006-56',cam=cam.tolist(),marks=m.tolist(),median=float(np.median(d)),p90=float(np.percentile(d,90))),indent=1),'utf8')
