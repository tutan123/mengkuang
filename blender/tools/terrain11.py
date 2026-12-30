"""The same DEM triangles and road heights used in the game, in metres."""
from pathlib import Path
import sys,json,numpy as np, math,re
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
from fielddata import arr,read
def raster():
 text=(ROOT.parent/'v3/review/field.js').read_text(encoding='utf-8-sig')
 return arr(re.search('ground:"([^"]+)"',text)[1],k=3)[:,0].reshape(-1,937).astype('f8')
G=raster()
def ground(x,y):
 u=max(0,min(935.99999,(x+10200)/25));v=max(0,min(709.99999,(y+3350)/25))
 i=int(u);j=int(v)
 h,b=G[j,i:i+2];c,d=G[j+1,i:i+2]
 return float(h+(b-h)*(u-i)+(c-h)*(v-j)+(d+h-b-c)*min(u-i,v-j))
P=read('v4/map/terrain.js')
V=arr(P['frag'])
T=arr(P['index'],'u4',3)
del P
m=V[T,:2]
x0=m.min(1);x1=m.max(1)
cache={}
def zroad(x,y,kind=False):
 z=ground(x,y)
 key=(int(x//12),int(y//12))
 if key not in cache:
  a,b=key[0]*12,key[1]*12
  iv=T[(x1[:,0]>=a)&(x0[:,0]<=a+12)&(x1[:,1]>=b)&(x0[:,1]<=b+12)]
  data=[]
  for i,j,k in iv:
   X,Y,Z,K=map(float,V[i])
   u,r,h=V[j,:3].astype('f8')-(X,Y,Z);s,n,g=V[k,:3].astype('f8')-(X,Y,Z)
   d=u*n-s*r
   if abs(d)<.001 or max(abs(u),abs(s),abs(n),abs(r))>130:continue
   data.append((X,Y,Z,n/d,-s/d,-r/d,u/d,h,g,int(K)))
  cache[key]=data
 mat=-1
 for X,Y,Z,l,m,n,o,p,q,K in cache[key]:
  t=(x-X)*l+(y-Y)*m;w=(x-X)*n+(y-Y)*o
  if t>=0 and w>=0 and t+w<=1:
   a=Z+t*p+w*q
   if a>z-.03 and a<z+2.6:
    if a>=z:mat=K
    z=max(a,z)
 if x>112 and x<136.3 and abs(y+1019.05)<18:z=max(z,25.37 if x>126.6 else 25.34)
 return (float(z),mat) if kind else float(z)
if __name__=='__main__':
 for x,y in [(-359.8,-491.32),(-336,-506),(130,-981),(128,-997.55)]:print(x,y,ground(x,y),zroad(x,y,True))
