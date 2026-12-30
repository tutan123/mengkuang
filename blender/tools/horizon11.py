"""Rasterize an open-sky probe field from game geometry. +X north, +Y west.
The red channel is terrain, green is the first solid roof, blue is treetop height,
alpha is diffuse sky occlusion at pavement level. No imagery is stored in the map.
"""
from pathlib import Path
from fielddata import read,arr,base64,gzip,np,json,R
from terrain11 import G
import os,re,time,math
from numba import njit,prange,set_num_threads
set_num_threads(max(1,min(7,os.cpu_count()-2)))
from scipy.ndimage import gaussian_filter
st=time.time()
X0=-912.;Y0=-1592.;N=2048
@njit(cache=True)
def field11(g):
 buf=np.empty((N,N),np.float32)
 for j in range(N):
  y=(Y0+j+.5+3350)/25;t=int(y);y-=t
  for i in range(N):
   x=(X0+i+.5+10200)/25;r=int(x);x-=r
   a,b,c,d=g[t,r],g[t,r+1],g[t+1,r],g[t+1,r+1]
   buf[j,i]=a+(b-a)*x+(c-a)*y+(d+a-b-c)*min(x,y)
 return buf
@njit(cache=True)
def stamp(P,I,H,hide,mtl):
 for ti in range(len(I)):
  a,b,c=I[ti]
  if mtl:
   # Discard wires, lights, signs, glass and vegetation. Keep pitched roofs and canopies.
   k=int(P[a,3])
   if 10<k<41 or 77<=k<=80 or k==93 or 94<=k<=96:continue
  elif hide[int(P[a,3])]:continue
  x=P[a,0]-X0-.5;y=P[a,1]-Y0-.5;z=P[a,2]
  r=P[b,0]-X0-.5;t=P[b,1]-Y0-.5
  u=P[c,0]-X0-.5;v=P[c,1]-Y0-.5
  i0=max(0,math.ceil(min(x,r,u)));i1=min(N-1,int(max(x,r,u)))
  if i0>i1:continue
  j0=max(0,math.ceil(min(y,t,v)));j1=min(N-1,int(max(y,t,v)))
  if j0>j1:continue
  r-=x;u-=x;t-=y;v-=y
  det=r*v-t*u
  if abs(det)<.14:continue
  for j in range(j0,j1+1):
   for i in range(i0,i1+1):
    s=((i-x)*v-(j-y)*u)/det;w=((j-y)*r-(i-x)*t)/det
    if s>=-.0005 and w>=-.0005 and s+w<=1.0005:
     h=z+(P[b,2]-z)*s+(P[c,2]-z)*w
     H[j,i]=max(H[j,i],h)
@njit(cache=True)
def greenery(P,F):
 for p in P:
  x=p[0]-X0-.5;y=p[1]-Y0-.5;h=p[3]
  if h<2.88 or x<0 or y<0 or x>=N or y>=N:continue
  a=h*.296
  for j in range(max(0,int(y-a)),min(N,int(y+a)+2)):
   for i in range(max(0,int(x-a)),min(N,int(x+a)+2)):
    d=((i-x)**2+(j-y)**2)/(a*a)
    if d<1:
     t=p[2]+h*(.521+.477*math.sqrt(1.-d))
     F[j,i]=max(F[j,i],t)
@njit(cache=True,parallel=True,fastmath=True)
def irradiance(H,F,D,A,angles):
 for j in prange(N):
  for i in range(N):
   if H[j,i]-D[j,i]>2.1:
    A[j,i]=.63;continue
   z=D[j,i]+.83;occ=0.
   for k in range(angles.shape[0]):
    md=.0;mt=.0
    for b in range(angles.shape[1]):
     m=i+angles[k,b,0];n=j+angles[k,b,1]
     if m<0 or m>=N or n<0 or n>=N:break
     inv=1./math.sqrt(angles[k,b,2])
     md=max(md,(H[n,m]-z)*inv)
     mt=max(mt,(F[n,m]-z)*inv)
    hard=md*md/(1.+md*md)
    soft=mt*mt/(1.+mt*mt)
    occ+=hard+max(.0,soft-hard)*.538
   A[j,i]=occ/angles.shape[0]
if __name__=='__main__':
 d=read('v8/assets/district.js')
 for i,z,_ in d['adjust']:G[i//937,i%937]=z
 D=field11(G);H=D.copy();F=D.copy()
 text=(R.parent/'v3/review/field.js').read_text(encoding='utf8')
 def get(name,kind,k):return arr(text.partition(name+':"')[2].partition('"')[0],kind,k)
 P=get('houses','f4',5);I=get('index','u4',3)
 info=json.JSONDecoder().raw_decode(text.partition('info:')[2])[0]
 retired=set(re.findall('HL-[A-F0-9]+',(R.parent/'v4/map/slivers.js').read_text(encoding='utf8')))|set(d['splits'])
 hidden=np.zeros(65536,dtype=np.bool_)
 for i,t in enumerate(info):
  if t[0]in retired:hidden[i+1]=True
 stamp(P,I,H,hidden,False)
 del text,P,I
 P=arr(d.pop('v'));I=arr(d.pop('i'),'u4',3)
 stamp(P,I,H,hidden,True)
 del P,I
 print('solid heights',D.min(),D.max(),H.max(),int(((H-D)>2).sum()),round(time.time()-st,2),flush=True)
 tips=np.vstack([arr(read('v4/map/terrain.js')['veg']),read('v7/map/scene.js')['plants']])
 for i,x,y in read('v7/map/geod-data.js')['clip']:
  if i<len(tips)and abs(tips[i,0]-x)+abs(tips[i,1]-y)<.03:tips[i,3]=0.
 x,y=tips[:,:2].T
 erase=((x>563)&(x<653)&(y<-992)&(y>-1116))|((x>-190.61)&(x<-12)&(y>-477.46)&(y<-389.3))|((x>-137)&(x<-25)&(y>-390)&(y<-283))|((x>470)&(x<1100)&(y<-980)&(y>-1270))
 tips=tips[~erase]
 woods=arr(read('v8/assets/habitat.js')['seeds'],'i2')/[10,10,150,80]
 seeds=np.vstack([tips,woods,d['plants']]).astype('f4')
 greenery(seeds,F)
 print('canopy',int(((F-D)>2).sum()),F.max(),round(time.time()-st,2),flush=True)
 t=np.arange(24)*np.pi/12
 steps=np.array([1.39,2.,3.08,4.24,5.62,7.51,10.24,13.61,17.4,22.,28.57,37.52,46.45,59.,74.38,91.5,117.,144.,173.,205.])
 ix=np.rint(np.outer(np.cos(t),steps));iy=np.rint(np.outer(np.sin(t),steps))
 probes=np.stack([ix,iy,ix*ix+iy*iy],axis=-1).astype(np.int32)
 q=np.zeros_like(H);irradiance(H,F,D,q,probes)
 oc=gaussian_filter(q,.791)
 encode=lambda h:np.clip(np.rint((h+16.)*1.6666666667),0,255).astype(np.uint8)
 data=np.stack([encode(D),encode(H),encode(F),np.clip(np.rint(oc*63),0,63).astype(np.uint8)*4],axis=2)
 out=R/'assets/horizon.js';s=base64.b64encode(gzip.compress(data.tobytes(),compresslevel=5,mtime=0)).decode('ascii')
 out.write_text("const HORIZON11={sky:'"+s+"'};",encoding='ascii')
 print('probe field',data.shape,'in',round(time.time()-st,2),'sec',out.stat().st_size,flush=True)
 for x,y in [(-360,-491),(-334,-502),(-87,-426),(145,-1060),(749,-921),(641,-999)]:
  j=y-int(Y0);i=x-int(X0)
  print(x,y,*(round(float(a[j,i]),3)for a in [D,H,F,oc]))
