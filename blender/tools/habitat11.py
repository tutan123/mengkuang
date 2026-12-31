"""Classify the already downloaded 10 m field data. Export cover coefficients and sampled
tree positions. No RGB satellite image is fed into the game. EPSG:32649 to town metres.
"""
from pathlib import Path
import sys,json,gzip,base64,math
R=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(R.parent/'town/lib'))
import numpy as np,pyproj,shapely as S
from PIL import Image
from scipy.ndimage import gaussian_filter,zoom
from scipy.spatial import cKDTree
from terrain11 import G,read,arr
def pack(v):return base64.b64encode(gzip.compress(v.tobytes(),compresslevel=6,mtime=0)).decode()
raw=R.parent/'town/source1'
field=np.load(R.parent/'v3/field/cover.npy')
meta=json.loads((raw/'visual.json').read_text(encoding='utf8'))
utm=pyproj.Transformer.from_crs('EPSG:4326',meta['epsg'],always_xy=True)
rgb=np.asarray(Image.open(raw/'S2_20221019_UTM49N.png'))
d=read('v8/assets/district.js')
j=read('v7/map/geod-data.js')
for i,z,_ in d['adjust']:G[i//937,i%937]=z
def raster():
 x,y=np.mgrid[-3252:2700:6,-2920:1880:6].astype('f8')
 lon=112.857-(y+727.6)/98386.374;lat=27.973+(x-629.21)/110819.015
 tx,ty=utm.transform(lon,lat)
 i=np.clip(((meta['north']-ty)/10).astype(int),0,len(rgb)-1)
 j=np.clip(((tx-meta['west'])/10).astype(int),0,rgb.shape[1]-1)
 rgbtile=rgb[i,j,:3].astype('f4')/255.
 r,g,b=np.moveaxis(rgbtile,2,0)
 classes=field[np.rint((x+10200)/10).astype(int),np.rint((14400-y)/10).astype(int)]
 greenness=(2*g-r-b)/(r+g+b+.046)
 lush=(g-r)/(g+r+.01)
 built=(classes==50)
 forest=(classes==10)
 soil=np.clip(.54+(r-g)*4.63+(r-b)*.64,0,1)
 humidity=np.clip(.53+(b-r)*2.11+(b-g)*1.3,.1,1.)
 plant=np.clip((.76-1.1*r+.28*(classes==30)+.24*forest+1.49*greenness)*.68+.42*lush,.0,1.)
 shade=np.clip(.97-1.97*r+.19*(classes==10)+greenness*.96,.0,1.)
 stone=np.clip((b-.23)*2.17+.24*built+.46*(b-g),0,1)
 mask=(classes==80)|(classes==90)
 # Separate woodland and understory likelihood. A single shadow cannot justify a tree.
 canopy=np.clip(.119+forest*.68+.36*shade+.71*greenness+.35*lush-.82*stone-.32*built,0,1)
 canopy[mask]=0
 canopy=np.where((x>590)&(x<980)&(y<-717)&(y>-1028),canopy*.18,canopy)
 weights=np.stack([np.maximum(plant,canopy*.84),soil,stone,shade],axis=2)
 weights[mask,:]=[.47,.07,.1,.86]
 weights=gaussian_filter(weights,(.77,.77,0))
 return np.rint(np.clip(weights,0,1)*31).astype('u1')*8,gaussian_filter(canopy,.85)
weights,chance=raster()
print('field coefficients',weights.shape,flush=True)
# Archive bodies, interpreted sheds, access lanes, aprons, station and track surfaces exclude planting.
source=(R.parent/'v7/map/footprints.js').read_text(encoding='utf8')
ring=json.JSONDecoder().raw_decode(source.partition('BOUNDS7=')[2])[0]
polys=[S.Polygon(q[0],q[1:])for q in ring if len(q[0])>2]
polys+=[S.Polygon(q)for q in d['solids']+d.get("cleared",[])]
polys+=[S.Polygon(q[0],q[1:])for *_,q in j['water'] if len(q[0])>2]
polys+=[S.LineString(q).buffer(8.97 if k=='highway' else 5.1,quad_segs=2)for k,i,x,y,u,v,lines in j['roads']+d['rail'].get('roads',[]) if x<2730 and y<1900 and u> -3272 and v> -2940 for q in lines if len(q)>1]
polys.extend([S.box(*q) for q in [
 (107,-934,197,-823),(-66,-635,-31,-499),(-144,-679,-63,-576),
 (-790,-720,-99,-237),(-329,-820,-75,-572),(-158,-633,292,-283),(-687,-447,-479,-211),
 (12,-1156,282,-941),(562,-1011,955,-672),(558,-1127,661,-980),(650,-1305,880,-981),(880,-1260,998,-1012),
 (-254,-437,-104,-158),(-341,-1022,-64,-660),(47,-176,76,-131)]])
polys.append(S.Polygon([(-1307.4+.907751*x-.419511*y,-513.2+.419511*x+.907751*y)for x,y in [(-154,-65),(171,-65),(171,55),(-154,55)]]))
if d.get('rail',{}).get('access'):polys.append(S.LineString(d['rail']['access']).buffer(4.18))
if d.get('rail',{}).get('hoist'):polys.append(S.Polygon([(-927.75+.889*x-.458*y,-298.64+.458*x+.889*y)for x,y in [(-38,-32),(96,-32),(96,39),(-38,39)]]))
for path in d.get('rail',{}).get('reserve',[]):polys.append(S.LineString(path).buffer(4.546,quad_segs=2))
if d.get('rail',{}).get('overhead'):polys.append(S.LineString(d['rail']['overhead']).buffer(9.273,quad_segs=3))
tree=S.STRtree(polys)
p=read('v4/map/terrain.js');s=read('v7/map/scene.js')
pts=np.vstack([arr(p['veg']),np.array(s['plants']),np.array(d['plants'])])
pts=pts[(pts[:,3]>2.4)&(pts[:,0]>-3272)&(pts[:,0]<2710)&(pts[:,1]>-2930)&(pts[:,1]<1890)]
old=cKDTree(pts[:,:2]);print('canopy exclusion',len(polys),len(pts),flush=True)
del s,p
rng=np.random.default_rng(63021)
# Stratified samples, about 210 added trees/ha in suitable woodland. Sub-metre saplings
# are inhabited only near the routes by the dedicated district model.
def scatter(chance,x0,seed):
 # Independent streams leave the original eastern town's random sequence intact.
 rng=np.random.default_rng(seed)
 ix,iy=np.indices(chance.shape);k=np.where(rng.random(chance.shape)<(.964*chance**1.32))
 x=(ix[k]+rng.uniform(.063,.939,len(k[0])))*6+x0
 y=(iy[k]+rng.uniform(.063,.939,len(k[0])))*6-2920
 h=3.67+chance[k]*4.86+rng.uniform(-1.43,3.18,len(x))
 return np.stack([x,y,h],axis=1)
lst=np.vstack([scatter(chance[192:],-2100,63021),scatter(chance[:192],-3252,51547)])
print('seeds',len(lst),flush=True)
mask=old.query(lst[:,:2])[0]>2.15+lst[:,2]*.216
mask[tree.query(S.points(lst[:,:2]),predicate='dwithin',distance=lst[:,2]*.231+.66)[0]]=False
x,y,h=lst[mask].T
u=(x+10200)/25.;v=(y+3350)/25.;i=u.astype(int);j=v.astype(int);u-=i;v-=j
a,b,c,t=G[j,i],G[j,i+1],G[j+1,i],G[j+1,i+1]
z=a+(b-a)*u+(c-a)*v+(t+a-b-c)*np.minimum(u,v)
m=np.argsort(np.floor(x/96)*1024+np.floor(y/96))
values=np.c_[x,y,z-.075,h][m]
v=np.rint(values*[10,10,150,80])
assert np.max(abs(v))<32768
data=dict(x=-3252,y=-2920,size=800,rows=992,stride=6,coeff=pack(weights),count=len(v),seeds=pack(v.astype('<i2')))
file=R/'assets/habitat.js'
file.write_text('const HABITAT11='+json.dumps(data,separators=(',',':'))+';',encoding='ascii')
print('stored',len(v),file.stat().st_size,flush=True)
