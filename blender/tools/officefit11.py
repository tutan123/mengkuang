"""Shared metric reconstruction of the old Heli office canopy, using three
video poses from the walking approach. No coordinates are extracted from people
or from personal contact details. Neither absolute scale nor survey grade is known.
"""
from math import *
from pathlib import Path
import json
origin=(-548.47,389.77,3.281)
angle=-pi*.5+.023
def place(u,v,z=0):
 return origin[0]+u*cos(angle)-v*sin(angle),origin[1]+u*sin(angle)+v*cos(angle),origin[2]+z
# Annotate in 596 x 335.25. Fit in native coordinates before rotating into the map.
views=[
 (152.84,[.7,-26.2,.84,1.56,-.165],dict(tl=(228,186),tr=(386,191),bl=(228,207),br=(384,210),p0=(242,207),p1=(238,278),eye=(372,240),l0=(221,241),l1=(221,282),r0=(361,246),r1=(360,282),ramp=(236,296),s0=(364,128),edge=(304,136),roof=(128,143),pillar=(185,139),under=(297,225))),
 (154.42,[.5,-23.6,.86,1.55,-.162],dict(tl=(223,184),tr=(404,189),bl=(222,205),br=(401,209),p0=(236,207),p1=(232,278),eye=(371,237),l0=(217,244),l1=(216,281),r0=(360,247),r1=(361,280),s0=(365,129),edge=(305,134),roof=(125,143),pillar=(184,137),under=(293,222))),
 (159.94,[.1,-13.8,1.12,1.57,-.173],dict(tl=(164,161),tr=(444,170),bl=(162,193),br=(442,202),p0=(189,195),p1=(178,315),eye=(385,242),l0=(146,245),l1=(136,326),r0=(365,252),r1=(365,319),s0=(379,92),edge=(296,132),roof=(91,133),pillar=(157,131),under=(285,215)))]
def anchors(param):
 w,h,H,left,base,p,l,r,stone,s,sg,depth,x0,lvl,y0,post,hh,ox,oy=param
 return dict(tl=(left,0,H),tr=(left+w,0,H),bl=(left,0,h),br=(left+w,0,h),p0=(left+p,.685,h),p1=(left+p,.685,base),eye=(ox,.108,oy),l0=(l,-.521,stone),l1=(l,-.521,.149),r0=(r,-.521,stone),r1=(r,-.521,.149),ramp=(-3.641,-3.6,0),s0=(s,.273,sg),edge=(x0,depth,lvl),roof=(y0,depth+.741,lvl-.357),pillar=(post,depth,lvl),under=(x0,depth,hh))
def solve():
 import numpy as np
 from scipy.optimize import least_squares
 base=[10.8,4.74,6.02,-4.74,.46,.869,-4.927,3.963,2.406,4.844,10.142,11.736,2.55,13.29,-14.77,-8.97,4.649,4.876,2.977]
 weight=[.477,.241,.33,.369,.098,.133,.394,.356,.127,.319,.627,1.934,.361,.584,2.278,1.672,.219,.264,.273]
 def residual(q,det=False):
  xyz=q[:len(base)];f=q[len(base)];out=list((xyz-base)/np.array(weight));out.append((f-372)/63)
  points=anchors(xyz);projections=[]
  for (sec,start,match),cam in zip(views,q[len(base)+1:].reshape(-1,5)):
   x,y,z,a,e=cam
   out.extend((cam-start)/np.array([3,6,.891,.189,.26]))
   row={}
   for name,(u,v)in match.items():
    X,Y,Z=np.array(points[name])-[x,y,z]
    D=X*cos(a)+Y*sin(a)
    d=max(.5,D*cos(e)-Z*sin(e))
    r=298+f*(X*sin(a)-Y*cos(a))/d-u
    s=167.625-f*(Z*cos(e)+D*sin(e))/d-v
    out.extend([r/2.179,s/2.179]);row[name]=round(hypot(r,s),2)
   projections.append(row)
  return projections if det else out
 fit=least_squares(residual,base+[372]+[u for _,c,_ in views for u in c],loss='soft_l1',max_nfev=499)
 q=fit.x
 doc={'origin':origin,'az':angle,'anchor':'HL-4E0DDF9D0 / southern approach, indicative','footprint':'west approach beside HL-214B27FB5, partial overlap HL-4E0DDF9D0, ground controls absent','shape':q[:len(base)].round(5).tolist(),'cameras':[]}
 print('shape',q[:len(base)].round(2),flush=True)
 for (sec,_,_),det,(x,y,z,a,e)in zip(views,residual(q,True),q[len(base)+1:].reshape(-1,5)):
  camera=[*place(x,y,z),a+angle,e,q[len(base)]/298.]
  print(sec,np.round([x,y,z,a,e,q[len(base)]],3),'world',np.round(camera,3),np.median(list(det.values())),max(det.values()))
  doc['cameras'].append(dict(sec=sec,clip='iron',camera=np.round(camera,6).tolist(),relative=np.round([x,y,z,a,e],5).tolist(),frameWidth=596,median=np.median(list(det.values())),fit=det))
 Path(__file__).with_name('office11.json').write_text(json.dumps(doc,ensure_ascii=False,indent=1),'utf8')
if __name__=='__main__':solve()
