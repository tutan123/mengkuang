# Shared offline geometry builder. Executed by the Blender authors in their module namespace.
objects=[];units=[];parts=[];v=[];f=[];ix=[]
def face(t,k):
 a=len(v);v.extend(t);f.append(tuple(range(a,a+len(t))));ix.append(k)
def grid(rows,k,wrap=False,flip=False):
 for i in range(len(rows)-1):
  a,b=rows[i],rows[i+1]
  for j in range(len(a) if wrap else len(a)-1):
   l=(j+1)%len(a)
   pts=[a[j],b[j],b[l],a[l]]
   if flip:pts.reverse()
   face(pts,k(i,j)if callable(k)else k)
def emit(name,component=0,smooth=1,origin=(0,0,0),uv_scale=.72):
 if not v:return
 pivot=Vector(origin)
 mesh=bpy.data.meshes.new(name)
 mesh.from_pydata([Vector(p)-pivot for p in v],[],f);mesh.update()
 for m in M:mesh.materials.append(m)
 mesh.polygons.foreach_set('material_index',np.asarray(ix,'i4'))
 bm=bmesh.new();bm.from_mesh(mesh)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000022)
 bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
 if smooth:
  for fa in bm.faces:fa.smooth=True
  for e in bm.edges:
   e.smooth=e.is_manifold and e.calc_face_angle(.0)<.674 and e.link_faces[0].material_index==e.link_faces[1].material_index
 uv=bm.loops.layers.uv.new('UV 面投影')
 for fa in bm.faces:
  x,y,z=map(abs,fa.normal)
  axes=(1,2)if x>max(y,z)else(0,2)if y>z else(0,1)
  for loop in fa.loops:
   p=loop.vert.co;loop[uv].uv=(p[axes[0]]/uv_scale,p[axes[1]]/uv_scale)
 bm.to_mesh(mesh);bm.free();mesh.update()
 ob=bpy.data.objects.new(name,mesh);group.objects.link(ob)
 ob.location=offset+pivot
 ob['装配件']=component
 ob['比例']='m'
 objects.append(ob)
 v.clear();f.clear();ix.clear()
def line(points,r,k,n=7,closed=False):
 rows=[];last=None
 pts=[Vector(p)for p in points];span=len(pts)
 for j,P in enumerate(pts):
  prev=pts[(j-1)%span] if j or closed else P
  nxt=pts[(j+1)%span] if j<span-1 or closed else P
  aim=(nxt-prev).normalized()
  if last is None:
   last=aim.cross(Vector((0,0,1)if abs(aim.z)<.9 else(0,1,0))).normalized()
  U=(last-aim*aim.dot(last)).normalized();V=aim.cross(U);last=U
  rad=r if not callable(r)else r(j)
  rows.append([P+rad*(U*cos(i*tau/n)+V*sin(i*tau/n))for i in range(n)])
 if closed:rows.append(rows[0])
 else:face(rows[0],k);face(rows[-1][::-1],k)
 grid(rows,k,True)
def box(x,y,z,w,d,h,k,bev=.0,rot=.0):
 pts=[]
 for u in [-1,1]:
  for t in [-1,1]:
   for j in [-1,1]:pts.append(Vector((x+j*w*.5*cos(rot)-t*d*.5*sin(rot),y+j*w*.5*sin(rot)+t*d*.5*cos(rot),z+u*h*.5)))
 for indices in [(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]:
  face([pts[j]for j in indices],k)
def capsule(x,y,z,w,d,h,k,rows=8,num=14,shape=.574):
 fun=lambda q:math.copysign(abs(q)**shape,q)
 points=[]
 for a in np.linspace(-pi*.5,pi*.5,rows+1):
  points.append([(x+w*.5*fun(cos(a)*cos(tau*j/num)),y+d*.5*fun(cos(a)*sin(tau*j/num)),z+h*.5*fun(sin(a)))for j in range(num)])
 grid(points,k,True)
def curve(controls,x):
 # nonuniform monotone cubic Hermite interpolation
 i=1
 while i<len(controls)-1 and controls[i][0]<x:i+=1
 x0,v0=controls[i-1];x1,v1=controls[i]
 def slope(j):
  return (controls[j][1]-controls[j-1][1])/(controls[j][0]-controls[j-1][0])
 def deriv(j):
  if j==0:return slope(1)
  if j==len(controls)-1:return slope(j)
  l,r=slope(j),slope(j+1)
  return 0 if l*r<=0 else 2*l*r/(l+r)
 q=max(0,min(1,(x-x0)/(x1-x0)));t=q*q*(3-2*q)
 return v0*(1-t)+v1*t+q*(1-q)*(x1-x0)*(deriv(i-1)*(1-q)-deriv(i)*q)
def frame(purpose,name):
 global group
 group=bpy.data.collections.new(purpose+' · '+name)
 sc.collection.children.link(group)
def write_unit(label,body,level,info):
 # Export a split-normal, material-aware index. The native .blend remains fully editable.
 vertices=[];indices=[];known={}
 for o in objects:
  mesh=o.data;mesh.calc_loop_triangles()
  pivot=o.location-offset
  pos=[v.co+pivot for v in mesh.vertices];group=o['装配件']
  normals=mesh.corner_normals
  for tr in mesh.loop_triangles:
   mat=tr.material_index
   for j,k in zip(tr.vertices,tr.loops):
    n=normals[k].vector
    key=tuple(round(f*info.get('scale',8000))for f in pos[j])+tuple(round(f*30000)for f in n)+(mat,group)
    if key not in known:known[key]=len(vertices);vertices.append(key)
    indices.append(known[key])
 v=np.array(vertices,dtype='i4')
 assert abs(v).max()<32768
 pack=lambda a:base64.b64encode(gzip.compress(a.tobytes(),6,mtime=0)).decode()
 info.update(name=label,level=level,body=body,v=pack(v.astype('<i2')),i=pack(np.asarray(indices,dtype='<u4')),count=len(indices),verts=len(vertices))
 print(label,'LOD',level,info['verts'],len(indices)//3,'tri',flush=True)
 units.append(info)
