"""Multi-scale shrubs, arching grasses and juvenile foliage. Combined indexed batches.
Keep leaf normals coherent within each face rather than reusing a solid crown."""
def garden11(i):
 name,j=[('shrub_02',0),('shrub_02',1),('periwinkle_plant',1),('periwinkle_plant',0)][i]
 a,b,f=read(name,j)[0];a/=max(a[:,2]);a[:,2]-=.021
 base=a[a[:,2]<.087].mean(0) if (a[:,2]<.087).any()else np.zeros(3)
 a[:,:2]-=base[:2];a[:,:2]*=.84 if i==1 else 1.08
 x,t=reduce('灌木茎叶',a,f,[789,650,519,696][i])
 c=np.clip(.568*x[:,2]+rng.uniform(-.112,.371,len(x)),0,1)
 c=np.where(x[:,2]<.16,-1,c)
 pts=[x];tri=[t];tones=[c]
 def batch(vv,indices,k):
  # vv is n x q x 3
  n,q=vv.shape[:2]
  F=(np.array(indices)[None]+(np.arange(n)*q+sum(len(x)for x in pts))[:,None,None]).reshape(-1,3)
  pts.append(vv.reshape(-1,3));tri.append(F);tones.append(k.ravel())
 if i<2:
  n=[1520,1180][i]
  phi=rng.uniform(0,np.pi*2,n)
  slope=rng.uniform(-.638,1.,n)
  radius=(.55 if i else .629)*rng.uniform(.168,1,n)**.264
  r=radius*np.sqrt(1-slope*slope)
  height=.411+slope*radius*.884+.044*np.sin(7*phi)
  p=np.column_stack([r*np.cos(phi),r*np.sin(phi),height])
  p[:,0]*=1.1 if not i else .892
  p[:,1]*=.822 if not i else 1.084
  ang=phi+rng.uniform(-1.5,1.5,n)
  inc=rng.uniform(-.263,1.,n)+slope*.412
  span=rng.uniform(.071,.139,(n,1))
  U=span*np.column_stack([np.cos(ang)*np.cos(inc),np.sin(ang)*np.cos(inc),np.sin(inc)])
  V=span*np.column_stack([-np.sin(ang),np.cos(ang),rng.uniform(-.432,.39,n)])*rng.uniform(.361,.632,(n,1))
  # Fan out the outside of each stem, the leaf tip bends down.
  vtx=np.stack([p-.75*U,p-.123*U+.984*V,p-.159*U-.96*V,p+.731*U-[0,0,.033]],axis=1)
  tint=np.clip(.098+height*.59+(.34*(radius-.254))+rng.uniform(-.249,.209,n),.046,1.)
  batch(vtx,[[0,1,2],[2,1,3]],np.clip(tint[:,None]*[.648,.852,.985,1.073],.036,1.))
 else:
  # Tapered meadow grass in small fans. Root vertices are set into the soil.
  n=121 if i==2 else 139
  r=np.sqrt(rng.uniform(.011,1,n))*(.691 if i==2 else .524)
  angle=rng.uniform(.0,np.pi*2,n)
  p=np.column_stack([r*np.cos(angle),r*np.sin(angle),np.full(n,-.041)])
  angle+=rng.uniform(-1.831,1.84,n)
  D=np.column_stack([np.cos(angle),np.sin(angle),np.zeros(n)])
  U=np.column_stack([-D[:,1],D[:,0],np.zeros(n)])*rng.uniform(.013,.051,(n,1))
  lift=np.column_stack([np.zeros((n,2)),rng.uniform(.377,1.004,n)*(1-r*.702)])
  bend=rng.uniform(.149,.582,(n,1))*D
  leaves=np.stack([p-U,p+U,p-.756*U+.346*lift+.094*bend,p+.755*U+.346*lift+.094*bend,p+.661*lift+.362*bend-.439*U,p+.661*lift+.362*bend+.439*U,p+.89*lift+.692*bend-.261*U,p+.89*lift+.692*bend+.261*U,p+.946*lift+bend],axis=1)
  k=rng.uniform(.433,.957,(n,1))
  batch(leaves,[[0,1,2],[1,3,2],[2,3,4],[3,5,4],[4,5,6],[5,7,6],[6,7,8]],k*[.21,.297,.477,.57,.681,.72,.814,.918,1.])
 emit(('灌木' if i<2 else '草花')+' · '+str(i%2),np.concatenate(pts),np.concatenate(tri),np.concatenate(tones),(i*2,2,0))
for i in range(4):garden11(i)
