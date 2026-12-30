"""High-speed viaduct near Heling. Both lines are OSM coordinates.
Piers fitted to the far-field profile, with the original calibrated camera fixed.
The result is scene scaffolding, not an as-built bridge survey.
"""
from survey_rail11 import *
from terrain11 import ground
from scipy.optimize import least_squares
from math import hypot
import sys
sys.path.insert(0,str(R.parent/'town/lib'))
from shapely.geometry import LineString,Polygon,Point
a=np.array([-1307.4,-513.2,-1.714]);ra=.4329
c,s=cos(ra),sin(ra)
def world(lon,lat):
 return ((lat-27.973)*110819.015+629.21,-727.6-(lon-112.857)*98386.374)
def station(x,y,z):return((x-a[0])*c+(y-a[1])*s,-(x-a[0])*s+(y-a[1])*c,z-a[2])
paths={}
for o in map(json.loads,(R.parent/'town/osm/lines.geojsonl').open(encoding='utf8')):
 i=o['properties']['id']
 if i in (253163126,912769969,103195116):paths[i]=LineString([world(*q)for q in o['geometry']['coordinates']])
u=paths[253163126];v=LineString(list(paths[912769969].coords)[::-1])
assert len(u.coords)==len(v.coords)
axis=LineString((np.array(u.coords)+np.array(v.coords))*.5)
origin=axis.project(axis.intersection(paths[103195116]))
def point(t):return axis.interpolate(t+origin).coords[0]
def query(t):return np.array([point(q)for q in t])
cam=json.loads((R/'tools/railsolve11.json').read_text('utf8'))['views'][2]['cam']
x=np.array([455,549,643,738,834,935,1035,1131])/3+560
y=np.array([92,97,100,104,108,112,116,118])/3+64
def errors(p):
 t,d,h,b=p
 q=np.arange(len(x))*d+t
 k=np.array([station(*point(tt),h+b*tt)for tt in q])
 return project(k,cam,sizes[2])-np.c_[x,y]
def fun(p):return np.r_[errors(p).ravel()/1.57,(p[1]-32.6)/.743,(p[3]+.009)/.005]
fit=least_squares(fun,[-49.4,32.6,22.5,-.015]).x
t,d,h,b=fit
# End the bridge at the two actual OSM vertices. Adjust the length of distant
# spans and keep the main filmed array at the solved pitch.
T0=-origin;T1=axis.length-origin
print('fit',fit,'in-frame px',np.linalg.norm(errors(fit),axis=1).round(2),T0,T1)
ts=list(np.linspace(T0,t,round((t-T0)/d)+1))+list(np.arange(1,len(x))*d+t)
ts+=list(np.linspace(ts[-1],T1,round((T1-ts[-1])/d)+1)[1:])
# Check GBA/CMAB clearance at each pier base.
raw=(R.parent/'v7/map/footprints.js').read_text('utf8')
def get(k):return json.JSONDecoder().raw_decode(raw.partition(k+'=')[2])[0]
homes={}
for k,z in zip(get('KEYS9'),get('BOUNDS7')):
 if -2300<z[0][0][0]<-1950 and -2061<z[0][0][1]<-196:
  p=Polygon(z[0]);dist=p.distance(axis)
  if dist<13:
   homes[k]=p
   print('building',k,round(dist,2),round(axis.project(p.centroid)-origin,1),round(p.area,1))
def clash(tt):
 return min([p.distance(Point(point(tt)))for p in homes.values()]+[30])
for i,tt in enumerate(ts):
 if clash(tt)<3.73:
  new=next((tt+q for u in np.arange(.5,8.01,.5)for q in (u,-u) if clash(tt+q)>3.76),None)
  if new:print('adjust pier',tt,new);ts[i]=new
# The deck has a gentle valley beyond the last measured span. Blend at the
# west abutment to meet the DEM. Do not extrapolate the image slope into the hill.
def high(t):
 u=max(0.,min(1.,(t-103.)/(T1-103.)))
 return h+b*t+u*u*(3.-2*u)*8.437
P=[]
for tt in ts:
 x1,y1=point(tt);g=ground(x1,y1);z0=high(tt)
 P.append([round(float(k),4)for k in (tt,x1,y1,z0,g)])
 if z0-g<5.7 or abs(tt)<70:print('low or near',P[-1], 'clearance',round(z0-g,1),'closest',round(clash(tt),2))
(R/'tools/span11.json').write_text(json.dumps(dict(frame='221006-54',osm=[253163126,912769969],clicks=np.c_[x,y].tolist(),fit=fit.tolist(),pixelError=errors(fit).tolist(),length=axis.length,origin=origin,piers=P),indent=1),'utf8')
