"""Two independent ground models for the same place. The modern memorial and
historical garden are alternatives, not two courtyards side by side."""
from fielddata import read as read_epoch,arr as arr_epoch

def courtyard_epochs():
 old=read_epoch('v5/map/fusion.js')
 v0=arr_epoch(old['v']);tri=arr_epoch(old['f'],'u4',3)
 v4=(R.parent/'v4/map/additions.js').read_text('utf-8')
 extras=json.JSONDecoder().raw_decode(v4[v4.index('['):])[0]
 modern7,modern8=[arr_epoch(a['data'])for a in extras[:2]]
 def layer():return dict(solids=[],tops=[],garden=[])
 now,then=layer(),layer()
 rnd=random.Random(21817)
 def areas(dest,points):
  # XY projection removes risers, vertical faces and zero-area corners.
  a,b,c=np.moveaxis(points[:,:,:3].astype('f8'),1,0)
  normal=np.cross(b-a,c-a)
  ok=(abs(normal[:,2])>.000012)&(normal[:,2]**2>.45*(normal**2).sum(axis=1))
  dest['tops'].extend(points[ok,:,:3].astype('f8').round(5).tolist())
 def quad(dest,x,y,w,d,cut=0):
  a,b=w*.5,d*.5
  dest['solids'].append([[round(float(x+u),4),round(float(y+v),4)]for u,v in ([(a-cut,b),(a,b-cut),(a,-b+cut),(a-cut,-b),(-a+cut,-b),(-a,-b+cut),(-a,b-cut),(-a+cut,b)] if cut else [(a,b),(a,-b),(-a,-b),(-a,b)])])
 def seed(dest,x,y,z,h):dest['garden'].extend(round(float(n),4)for n in (x,y,z,h))
 areas(now,modern7[159036:159282].reshape(-1,3,4))
 m8=modern8[:37158].reshape(-1,3,4)
 areas(now,m8[m8[:,0,3]<3])
 for box8 in m8[m8[:,0,3]==5].reshape(-1,36,4):
  a,b=box8.min(axis=0),box8.max(axis=0)
  x,y=(a[:2]+b[:2])*.5;w,d=b[0]-a[0],b[1]-a[1]
  quad(now,x,y,w+.173,d+.173,.082)
  for j in range(2):
   for u in np.linspace(-.412,.412,8):
    seed(now,x+w*u+rnd.uniform(-.092,.092),y+(j-.5)*.569+rnd.uniform(-.072,.072),b[2]-.027,rnd.uniform(.353,.711))
  # Light at ground level is filtered by the tree canopy in the video.
  if abs(y+536)<27.7 or (abs(x+88.7146)>10.6 and y>-510):
   seed(now,x+.32,y-.128,b[2]-.16,rnd.uniform(6.73,10.88))
 for c in m8[m8[:,0,3]==16].reshape(-1,36,4):
  x,y=np.mean(c[:,:2],axis=0);quad(now,x,y,.325,.325)
 for c in m8[m8[:,0,3]==14].reshape(-1,180,4):
  a,b=c.min(axis=0),c.max(axis=0)
  quad(now,(a[0]+b[0])*.5,(a[1]+b[1])*.5,b[0]-a[0],b[1]-a[1]+.153)
 quad(now,-88.7146,-499.96,4.65,1.1)
 for sign in [-1,1]:
  for i in range(3):quad(now,-88.7146+sign*(3.16+i*.81),-499.61,.18,.18)
 # Riding kit 13e. Its contact points are calculated on the same paving as the player.
 now['mopeds']=[[-89.717,-497.69,2.932,0]]
 for x,y,a,style in now['mopeds']:
  now['solids'].append([[round(x+u*cos(a)-b*sin(a),4),round(y+u*sin(a)+b*cos(a),4)]for u,b in [(-.89,-.282),(.934,-.282),(.934,.282),(-.89,.282)]])
 # Replace the reduced 30-vertex foliage shells in the old real-time export.
 # The editable high-resolution botanical meshes remain in the Blender collection.
 for shrub in v0[v0[:,3]==45,:3].reshape(-1,30,3):
  x,y,z=shrub.mean(axis=0);dz=float(np.ptp(shrub[:,2]))
  if z>10.18:continue
  floor=7.49 if y>-526 else 7.385
  seed(then,x,y,floor-.037,min(2.18,max(.44,float(z-floor)+dz*.61)))
 for trunk in v0[v0[:,3]==53,:3].reshape(-1,30,3):
  x,y,z=trunk.mean(axis=0);seed(then,x,y,7.434,min(9.75,3.91*(z-7.32)))
 # Historical yard ramp, inner path, projected stair treads and shop pavements.
 for idx in [217,219,36,38,39,41,42,43]:
  rows=tri[v0[tri[:,0],3]==idx];areas(then,v0[rows])
 for n in range(6):
  y=-540.62-.337*n;y1=y-.337 if n<5 else -546.097
  z=round(7.38+.14758*(n+1),4)
  a,b,c,d=[[-97+x,t,z]for x,t in [(-8.08,y),(8.08,y),(8.08,y1),(-8.08,y1)]]
  then['tops'].extend([[a,b,c],[a,c,d]])
 for e in [-1,1]:
  quad(then,-97+e*6.12,-498.425,4.17,11.58,.36)
  quad(then,-97+e*5.98,-515.69,4.39,17.96,.38)
  for y in [-497,-519,-539]:quad(then,-97+e*11.83,y,.264,.264)
  for d in [6.856,4.147]:quad(then,-97+e*d,-543.226,.77,.77,.216)
 for x0,x1,y0,y1 in [(-106.24,-87.76,-562.95,-546.04),(-109.3,-84.7,-580.9,-562.94),(-119,-106,-562.95,-548.34),(-88,-75,-562.95,-548.34),
 (-81.03,-72.04,-542.33,-520.97),(-125.01,-116.01,-540.23,-518.87),(-123.31,-114.31,-515.68,-503.32),
 (-80.06,-71.44,-519.33,-497.97)]:
  quad(then,(x0+x1)*.5,(y0+y1)*.5,x1-x0,y1-y0)
 for s0 in [then,now]:
  print('epoch',len(s0['tops']),len(s0['solids']),len(s0['garden'])//4,flush=True)
 return [now,then]

epochs11=courtyard_epochs()
