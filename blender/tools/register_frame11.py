"""Recover a plausible camera from correspondences. The height model and image clicks
are estimates, not survey. Store pixel errors (positive = game right/down)."""
from pathlib import Path
import numpy as np
from scipy.optimize import least_squares
import math,json
def project(P,c,w=1280,h=720):
 x,y,z,a,b,l=c
 u,v,t=(P[:,:3]-np.array([x,y,z])).T
 d=math.cos(a)*u+math.sin(a)*v
 f=(l*w/36)/(d*math.cos(b)-t*math.sin(b))
 return np.stack((w*.5+f*(u*math.sin(a)-v*math.cos(a)),h*.5-f*(d*math.sin(b)+t*math.cos(b))),axis=1)
def fit(P,initial,sd,name):
 P=np.asarray(P)
 def fun(c):return np.concatenate((((project(P,c)-P[:,3:5])/P[:,5:]).ravel(),(c-initial)/sd))
 result=least_squares(fun,initial,loss='soft_l1',f_scale=2.)
 c=result.x
 Q=project(P,c)
 err=Q-P[:,3:5]
 print(name,'fit',np.round(c,4),'median',np.median(np.linalg.norm(err,axis=1)).round(1))
 for x,y in zip(P,np.round(err)):print(x[:3],x[3:5],y)
 return dict(initial=initial,scales=sd,points=P.tolist(),pose=c.tolist(),pixel_deltas=err.tolist(),median=float(np.median(np.linalg.norm(err,axis=1))))
# Observed corners from 221006 t=8. Lower uncertainty for upper hall roof and tanks.
old=[[-103.14,-456.7,25.83,249,427,14],[-79.53,-456.7,25.83,426,481,12],[-79.53,-444.82,25.83,512,407,15],[-103.14,-444.82,25.83,338,363,17],
 [-106.85,-456.52,23.5,218,398,18],[-73.82,-456.52,23.5,514,510,18],[-73.82,-444.89,23.5,645,400,27],[-73.82,-456.52,9.15,514,616,23],
 [-106.85,-414.46,22.86,483,272,27],[-98.73,-414.46,22.86,534,286,23],[-77.12,-449.32,26.51,608,390,14],[-77.223,-452.98,26.51,579,402,13],
 [-112.13,-475.37,14.36,54,508,36],[-68.37,-475.37,14.36,412,706,36],
 [-150.351,-465.49,17,40,359,58],[-150.38,-432.711,17,343,235,55],[-92.763,-389.28,18.61,682,289,43],[-70.82,-389.28,18.61,811,307,54]]
calibrated=[[-101.81,-459.71,24.76,249,427,11],[-79.43,-459.71,24.76,426,481,11],[-79.43,-444.92,24.76,512,407,10],[-101.81,-444.92,24.76,338,363,10],
 [-106.85,-456.52,23.5,218,398,12],[-73.82,-456.52,23.5,514,510,11],[-73.82,-431.91,22.62,645,400,13],[-73.82,-456.52,9.15,514,616,11],
 [-106.85,-414.46,22.86,483,272,12],[-98.73,-414.46,22.86,534,286,12],[-76.238,-437.719,26.03,608,390,11],[-76.126,-441.617,26.03,579,402,11],
 [-112.13,-475.37,14.36,54,508,24],[-68.37,-475.37,14.36,412,706,24],
 [-150.351,-465.49,17,40,359,47],[-150.38,-406.7,17,343,235,24],[-94.12,-389.52,18.886,682,289,14],[-70.89,-389.52,18.886,811,307,14]]
if __name__=='__main__':
 res=fit(old,[-35,-502,53,2.37,.35,25],[35,35,13,.45,.21,6],'221006-8')
 new=fit(calibrated,[-35,-502,53,2.37,.35,25],[35,35,13,.45,.21,6],'221006-8')
 out=Path(__file__).resolve().parents[1]/'review/registration11.json'
 out.write_text(json.dumps({'221006-8':new,'prior':res},indent=2),encoding='utf8')
