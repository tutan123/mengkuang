"""Build editable CC0 branch/leaf crown LODs and packed, instanced offline browser meshes.
Blender 5.2 -b --factory-startup -t 6 --python-exit-code 1 -P tools/flora.py
"""
import bpy, bmesh, numpy as np, json,gzip,base64
from pathlib import Path
R=Path(__file__).resolve().parents[1]
T=R.parent/'v3/textures'
sc=bpy.context.scene
sc.name='11　街景植被｜米'
sc.unit_settings.system='METRIC'
sc['来源']='Poly Haven / tree_small_02, shrub_02, periwinkle_plant · CC0. LOD 与叶片簇重建'
for ob in list(sc.objects):bpy.data.objects.remove(ob,do_unlink=True)
bpy.context.preferences.filepaths.save_version=0
bpy.context.preferences.filepaths.file_preview_type="NONE"
rng=np.random.default_rng(7828)
materials=[]
for k,clr in enumerate(('654f37','304427','3b522a','435d2d','536938','6b8038','819343','91a150','b5b75f','6c7552')):
 name='树皮' if not k else '叶片 '+str(k)
 m=bpy.data.materials.new('11 · '+name);m.use_nodes=True
 s=m.node_tree.nodes.get('Principled BSDF')
 s.inputs['Base Color'].default_value=m.diffuse_color=tuple((n/255.)**2.2 for n in bytes.fromhex(clr))+(1.,)
 s.inputs['Roughness'].default_value=.81 if not k else .49
 if k:s.inputs['Subsurface Weight'].default_value=.023
 materials.append(m)
def read(name,index=0):
 a=json.loads((T/name/(name+'.gltf')).read_bytes());data=(T/name/(name+'.bin')).read_bytes()
 def get(n):
  ac=a['accessors'][n];b=a['bufferViews'][ac['bufferView']]
  assert 'byteStride' not in b
  count={'VEC2':2,'VEC3':3,'SCALAR':1}[ac['type']]
  return np.frombuffer(data,{5126:'<f4',5123:'<u2',5125:'<u4'}[ac['componentType']],count*ac['count'],b.get('byteOffset',0)+ac.get('byteOffset',0)).reshape(-1,count)
 def cv(g):
  t=get(g)
  return t[:,[0,2,1]]*np.array((1,-1,1),dtype='f4')
 return [(cv(x['attributes']['POSITION']),cv(x['attributes']['NORMAL']),get(x['indices']).reshape(-1,3).astype(np.int32))for x in a['meshes'][index]['primitives']]
def obj(name,v,f):
 m=bpy.data.meshes.new(name)
 m.from_pydata(v.tolist(),[],f.tolist());m.update()
 o=bpy.data.objects.new(name,m);sc.collection.objects.link(o);return o
def reduce(name,v,f,n):
 o=obj(name,v,f)
 bm=bmesh.new();bm.from_mesh(o.data)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00012)
 bm.to_mesh(o.data);bm.free()
 mod=o.modifiers.new('轻量化','DECIMATE')
 mod.ratio=min(1,n/max(1,len(o.data.polygons)))
 mod.use_collapse_triangulate=True
 eo=o.evaluated_get(bpy.context.evaluated_depsgraph_get())
 me=eo.to_mesh();me.calc_loop_triangles()
 v=np.empty((len(me.vertices),3),np.float32);f=np.empty((len(me.loop_triangles),3),np.int32)
 me.vertices.foreach_get('co',v.ravel());me.loop_triangles.foreach_get('vertices',f.ravel())
 eo.to_mesh_clear()
 bpy.data.objects.remove(o,do_unlink=True)
 if len(f)>n*1.12:
  # Some source shells are double sided and share non-manifold edges. Weld voxel
  # clusters and remove coincident triangles left after Blender's QEM simplifier.
  def collapse(scale):
   mult=np.where(v[:,2]<.31,.36,1.)[:,None]
   g=np.round(v/(scale*mult)).astype(np.int64)
   index=(g[:,0]*32768+g[:,1])*32768+g[:,2]+(mult[:,0]<1)*2**49
   _,j=np.unique(index,return_inverse=True)
   tf=j[f]
   a,b,c=np.sort(tf,axis=1).T;ok=np.flatnonzero((a!=b)&(b!=c))
   _,take=np.unique(((a[ok]*65536+b[ok])*65536+c[ok]),return_index=True)
   count=np.bincount(j);p=np.column_stack([np.bincount(j,weights=x)/count for x in v.T])
   return p,tf[ok[take]]
  a,b=.0001,.102
  for _ in range(9):
   m=(a+b)/2;vv,ff=collapse(m)
   if len(ff)>n:a=m
   else:b=m
  v,f=vv,ff
 return v,f
pack=lambda array:base64.b64encode(gzip.compress(array.tobytes(),7,mtime=0)).decode()
models=[]
def emit(name,v,f,tones,off):
 ind=np.unique(f.ravel())
 remap=np.zeros(len(v),np.int32);remap[ind]=np.arange(len(ind))
 f=remap[f];v=v[ind];tones=tones[ind]
 assert np.percentile(np.linalg.norm(v[f[:,0]]-v[f[:,1]],axis=1),95)<.31,(name,"oversized triangle")
 o=obj(name,v,f);o.location=off
 for m in materials:o.data.materials.append(m)
 hues=np.where(tones[f[:,0]]<0,0,1+np.clip(tones[f[:,0]]*8,0,7).astype('i4')).astype('i4')
 o.data.polygons.foreach_set('material_index',hues)
 o.data.polygons.foreach_set('use_smooth',hues==0)
 o['LOD源']=name;o['标准树高/m']=1.
 geom=np.clip(np.round(np.column_stack([v,tones])*23800),-32767,32767).astype('<i2')
 fi=f.astype('<u2' if len(v)<65536 else '<u4')
 models.append(dict(name=name,v=pack(geom),i=pack(fi),bits=fi.dtype.itemsize,n=len(fi)*3))
 print(name,len(v),len(f),flush=True)
def norm(v):
 return v/(np.linalg.norm(v,axis=-1,keepdims=True)+1.e-7)
tree=read('tree_small_02')
for a,b,ix in tree:
 a/=4.533
 a[:,1]+=.151*np.clip((a[:,2]-.15)*1.6,0,1)
 a[:,0]*=1.042
 a[:,1]*=.902
 a[:,2]-=.0065
# Preserve scan-derived scaffold. Finer leaves follow surface tangent frames sampled by area.
trunk,branch=tree[2],tree[0]
wood=np.concatenate([branch[0],trunk[0]])
faces=np.concatenate([branch[2],trunk[2]+len(branch[0])])
woods=reduce('合并树干',wood,faces,9550)
leaf,ln,ix=tree[1]
rng.shuffle(ix:=ix.copy())
candidates=ix[:150000];e=leaf[candidates]
areas=np.linalg.norm(np.cross(e[:,1]-e[:,0],e[:,2]-e[:,0]),axis=1)
sel=rng.choice(len(e),25400,replace=False,p=np.sqrt(areas)/(np.sqrt(areas).sum()))
q=e[sel];xyz=q.mean(axis=1)
N=norm(ln[candidates[sel]].mean(axis=1))
D=norm(q[:,1]-q[:,0]);E=norm(np.cross(N,D));D=norm(np.cross(E,N))
shade=np.clip((xyz[:,2]-.59)*.62+np.linalg.norm(xyz[:,:2],axis=1)*1.22+rng.uniform(-.24,.29,len(xyz))+.22,.0,1.)
for lod,(twigs,n,r0)in enumerate([(300,299,.112),(1290,1780,.055),(4350,6830,.027),(9550,19600,.0168)]):
 w,t=reduce('枝干'+str(lod),*woods,twigs) if lod<3 else woods
 # Each successive level retains the preceding sample positions.
 r=rng.uniform(.53,1.35,(n,1))*r0
 a=xyz[:n];u=D[:n]*r;v=E[:n]*r;h=N[:n]*r
 if lod==3:
  group=[a-u,a-.25*u+.544*v,a-.25*u-.544*v,a+.453*u+.38*v,a+.453*u-.38*v,a+u-.28*h]
  index=[[0,1,2],[1,3,2],[2,3,4],[5,4,3]]
 else:
  group=[a-u,a-.137*u+.71*v,a+.127*u-.672*v,a+u-.306*h]
  index=[[0,1,2],[1,3,2]]
 vv=np.column_stack(group).reshape(-1,3)
 ff=(np.asarray(index)[None]+(np.arange(n)*len(group)+len(w))[:,None,None]).reshape(-1,3)
 tt=np.concatenate([-np.ones(len(w)),np.repeat(shade[:n],len(group))])
 emit('乔木 · '+str(lod),np.concatenate([w,vv]),np.concatenate([t,ff]),tt,(2*lod,0,0))
exec((R/'tools/undergrowth11.py').read_text(encoding='utf8'))
(R/'assets/forest.js').write_text('const FOREST11='+json.dumps(models,ensure_ascii=False,separators=(',',':'))+';',encoding='utf8')
bpy.ops.wm.save_as_mainfile(filepath=str(R/'project/湘锰 · 街树与花灌木.blend'),compress=True)
