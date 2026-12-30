"""Join the two OSM directions of the surrounding railway, to the southern boundary
and the real tunnel at the other end. Side spans use grade-constrained approximations.
The central eight observed spans remain controlled by highspan11.py.
"""
from terrain11 import ground,ROOT
import sys,numpy as np,json
from scipy.ndimage import gaussian_filter1d
sys.path.insert(0,str(ROOT.parent/'town/lib'))
from shapely.geometry import LineString,Point,Polygon
from shapely import STRtree
R=ROOT
def xy(lon,lat):return (629.21+110819.015*(lat-27.973),-727.60-98386.374*(lon-112.857))
roads=[];lines={}
for o in map(json.loads,(R.parent/'town/osm/lines.geojsonl').open(encoding='utf8')):
 p=o['properties'];tags=p['tags'];i=p['id']
 if not(tags.get('highspeed')or tags.get('highway')):continue
 pts=[xy(*u)for u in o['geometry']['coordinates']]
 if len(pts)<2:continue
 if tags.get('highway'):
  if any(-3210<x<-1600 for x,y in pts):roads.append(LineString(pts).buffer(7.03))
 elif tags.get('highspeed')=='yes':
  curve=LineString(pts)
  if -3350<max(pts[0][1],pts[-1][1])and min(pts[0][1],pts[-1][1])<9650 and pts[0][0]<-1500:
   lines[i]=(curve,tags)
town=(R.parent/'v7/map/footprints.js').read_text('utf8')
houses=json.JSONDecoder().raw_decode(town.partition('BOUNDS7=')[2])[0]
areas=[Polygon(z[0])for z in houses if -3220<z[0][0][0]<-1600 and len(z[0])>2]
obstacles=STRtree(areas+roads)
route=sorted([i for i,(a,p)in lines.items()if a.coords[0][1]<a.coords[-1][1]],key=lambda i:lines[i][0].coords[0][1])
metadata=json.loads((R/'tools/span11.json').read_text('utf8'))
main=metadata['piers']
def sample(k):
 p0,tag=lines[k]
 reverse=min((j for j,(a,t)in lines.items()if a.coords[0][1]>a.coords[-1][1]),key=lambda j:lines[j][0].distance(Point(p0.coords[0]))+.1031*abs(lines[j][0].length-p0.length))
 p1=lines[reverse][0]
 B='bridge'in tag;T='tunnel'in tag
 n=round(p0.length/(31.963 if B else 14.81));n=max(n,1)
 pairs=[]
 for q in np.linspace(0,1,n+1):
  a=p0.interpolate(q,normalized=True);b=p1.interpolate(1-q,normalized=True)
  assert a.distance(b)<13.79,(k,reverse,a.distance(b))
  x,y=np.array(a.coords[0])*.5+np.array(b.coords[0])*.5
  pairs.append([x,y,ground(x,y),1 if B else 2 if T else 0])
 return [k,reverse],pairs
all_ids=[]
def make_side(keys,e):
 origin=main[0 if e<0 else -1]
 coords=[[*origin[1:3],origin[4],0]]
 sections=[]
 for k in keys:
  ids,p=sample(k)
  if e<0:p=p[::-1]
  all_ids.append(ids)
  assert np.linalg.norm(np.array(p[0][:2])-coords[-1][:2])<1.056
  coords+=p[1:];sections+=[p[0][-1]]*(len(p)-1)
  if p[-1][1]< -3337 or p[-1][1]>9422:break
 # Clip at scene bounds. Keep each original segment's bridge status.
 q=np.array(coords)
 valid=(q[:,1]>-3349)
 q=q[valid];sections=sections[:len(q)-1]
 s=np.r_[0.,np.cumsum(np.linalg.norm(np.diff(q[:,:2],axis=0),axis=1))]
 bound=[]
 for i,(a,b,g,kind)in enumerate(q):
  grade=[ground(a+t,b) for t in (-4,-2,0,2,4)]
  if int(kind)==2:limit=min(g,30.6)
  else:limit=max(grade)+(.587 if kind==0 else 3.874)
  bound.append(limit)
 for i,m in enumerate(sections):
  A=q[i];B=q[i+1]
  if m==2:continue
  hr=max(ground(x,y)for x,y in np.linspace(A[:2],B[:2],6))+(3.871 if m==1 else .432)
  if m==1:bound[i]=max(bound[i],hr-.135)
  bound[i+1]=max(bound[i+1],hr-.135)
 bound=np.asarray(bound);bound[0]=origin[3]
 # Smallest Lipschitz majorant of the sampled profile with smoothing at changes of grade.
 along=np.arange(0,s[-1]+5,.5)
 r=np.interp(along,s,bound)
 m=.0226
 bowl=np.maximum(np.maximum.accumulate(r+m*along)-m*along,np.maximum.accumulate((r-m*along)[::-1])[::-1]+m*along)
 z=gaussian_filter1d(bowl,196.427,mode='nearest')
 dt=np.abs(s[:,None]-s[None,:]);h=np.interp(s,along,z)
 d=np.maximum(0,bound+.356-h)
 h+=np.max(d[:,None]*np.exp(-dt**2/(2*91.31**2)),axis=0)
 h+=(origin[3]-h[0])*np.exp(-s**2/(2*167.721**2))
 # Do not invent tunnel roof geometry at the higher terrain.
 rows=[]
 for i,(x,y,g,kind)in enumerate(q):
  D=s[i]
  # Move a pier slightly along its span if a current lane or occupied footprint crosses the base.
  if 0<i<len(q)-1 and int(kind)==1 and len(obstacles.query(Point(x,y),predicate='dwithin',distance=3.32)):
   for value in [-4,4,-6,6,-8,8,-10,10]:
    xx,yy=np.interp(D+value,s,q[:,0]),np.interp(D+value,s,q[:,1])
    if not len(obstacles.query(Point(xx,yy),predicate='dwithin',distance=3.37)):
     x=xx;y=yy;D+=value;g=ground(x,y);break
  rows.append([round(float(p),4)for p in (origin[0]+e*D,x,y,np.interp(D,s,h),g)])
 print('side',e,len(q),len(sections),'approach',s[-1],'end',rows[-1], 'slope',max(abs(np.diff(h)/np.diff(s))))
 return rows[1:],sections
j=route.index(253163126)
left,lf=make_side(route[:j][::-1],-1);right,rf=make_side(route[j+1:],1)
ps=left[::-1]+main+right
flags=lf[::-1]+[1]*(len(main)-1)+rf
assert len(ps)==len(flags)+1
skip=[];gaps=[]
for i,(t,x,y,h,g)in enumerate(ps):
 if len(obstacles.query(Point(x,y),predicate='dwithin',distance=3.62)):skip.append(i)
 if i<len(flags) and flags[i]==0:
  L=LineString([(x,y),tuple(ps[i+1][1:3])])
  if len(obstacles.query(L,predicate='dwithin',distance=9.042)):gaps.append(i)
print('openings',len(gaps),'end supports requiring clearance',len(skip))
obj=dict(piers=ps,flags=flags,noPier=skip,culvert=gaps,ids=all_ids,main=[len(left),len(left)+len(main)-1])
(R/'tools/regional11.json').write_text(json.dumps(obj,ensure_ascii=False,indent=1),'utf8')
print('line',len(ps),ps[-1][0]-ps[0][0],len(all_ids),'bridges',sum(1 for i in range(len(flags))if flags[i]==1 and (i==0 or flags[i-1]!=1)))
