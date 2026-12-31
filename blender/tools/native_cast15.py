"""Read the exact town game templates, including dual-joint skin and dyes.
Blendi: Manhattan- 88bd649 (MIT). 100STYLE motion by Ian Mason (CC BY 4.0).
Never opened in the interactive session. See cast15.py and native_layer11.py.
"""
import bpy,base64,json,zlib
import numpy as np
from pathlib import Path
from mathutils import Matrix,Vector
from functools import lru_cache
R=Path(__file__).resolve().parents[1]
def data(file,key):
 text=(R/'assets'/file).read_text(encoding='utf8')
 return json.JSONDecoder().raw_decode(text.split('const '+key+'=',1)[1])[0]
def unpack(blob,typ):
 return np.frombuffer(zlib.decompress(base64.b64decode(blob),47),typ)
street=data('street15.js','MHStreet15')
fleet=data('vehicles.js','FLEET11')
units={m['id']:m for m in street['units']}
def rgb(hexcode):return tuple((x/255.)**2.2 for x in bytes.fromhex(hexcode))+(1.,)
def group(owner,name):
 col=bpy.data.collections.new(name);owner.children.link(col);return col
@lru_cache(None)
def atlas():
 tag='湘锰 · 人像与虚构号牌'
 img=bpy.data.images.get(tag)
 if img:return img
 img=bpy.data.images.load(str(R/'cache/street15.png'));img.name=tag
 img.pack();img.filepath='//street15.png';return img
@lru_cache(None)
def material(name,base='999999',rough=.646,metal=0.,mode='solid'):
 mat=bpy.data.materials.get(name)
 if mat:return mat
 mat=bpy.data.materials.new(name);mat.use_nodes=True;mat.diffuse_color=rgb(base)
 tree=mat.node_tree;bs=tree.nodes.get('Principled BSDF')
 bs.inputs['Base Color'].default_value=rgb(base);bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
 if mode in ['cloth','skin','paint','glass']:
  bs.inputs['Coat Weight'].default_value={'cloth':.0,'skin':.023,'paint':.51,'glass':.36}[mode]
  bs.inputs['Coat Roughness'].default_value=.14
 if mode in ['cloth','skin']:
  n=tree.nodes.new('ShaderNodeVertexColor');n.layer_name='Color';n.location=(-651,170)
  tree.links.new(n.outputs[0],bs.inputs['Base Color'])
  if mode=='cloth':bs.inputs['Sheen Weight'].default_value=.055
 if mode in ['skin','plate']:
  tex=tree.nodes.new('ShaderNodeTexImage');tex.image=atlas();tex.location=(-744,-60);tex.interpolation='Linear'
  if mode=='plate':tree.links.new(tex.outputs[0],bs.inputs['Base Color'])
  else:
   mix=tree.nodes.new('ShaderNodeMixRGB');mix.location=(-321,143)
   tree.links.new(n.outputs[1],mix.inputs[0]);tree.links.new(n.outputs[0],mix.inputs[1]);tree.links.new(tex.outputs[0],mix.inputs[2])
   tree.links.new(mix.outputs[0],bs.inputs['Base Color']);bs.inputs['Subsurface Weight'].default_value=.056
   bs.inputs['Subsurface Scale'].default_value=.013
 if mode=='glass':
  bs.inputs['Transmission Weight'].default_value=.86;bs.inputs['IOR'].default_value=1.46
  tr=tree.nodes.new('ShaderNodeBsdfTransparent');tr.location=(94,443)
  mix=tree.nodes.new('ShaderNodeMixShader');mix.inputs[0].default_value=.46;mix.location=(415,207)
  out=tree.nodes.get('Material Output');out.location=(633,162)
  tree.links.new(tr.outputs[0],mix.inputs[1]);tree.links.new(bs.outputs[0],mix.inputs[2]);tree.links.new(mix.outputs[0],out.inputs['Surface'])
 if mode=='lamp':
  bs.inputs['Emission Color'].default_value=rgb(base);bs.inputs['Emission Strength'].default_value=.34
 return mat
def mesh(name,p,f,n,materials,slots=None,col=None,uv=None):
 # Direct arrays avoid thousands of per-corner Python allocations.
 m=bpy.data.meshes.new(name);p=np.asarray(p,'f4');f=np.asarray(f,'i4')
 assert np.isfinite(p).all() and f.min()>=0 and f.max()<len(p)
 m.vertices.add(len(p));m.vertices.foreach_set('co',p.ravel())
 m.loops.add(f.size);m.loops.foreach_set('vertex_index',f.ravel())
 m.polygons.add(len(f));m.polygons.foreach_set('loop_start',np.arange(0,f.size,3,dtype='i4'))
 m.update(calc_edges=True)
 for ma in materials:m.materials.append(ma)
 if slots is not None:m.polygons.foreach_set('material_index',np.asarray(slots,'i4').ravel())
 if col is not None:
  a=m.color_attributes.new('Color','BYTE_COLOR','POINT')
  a.data.foreach_set('color_srgb',np.asarray(col,'f4').ravel())
 if uv is not None:
  u=m.uv_layers.new(name='UVMap')
  u.data.foreach_set('uv',np.asarray(uv[f],'f4').ravel())
 if n is not None:
  n=n/np.maximum(1e-6,np.linalg.norm(n,axis=1)[:,None])
  assert np.isfinite(n).all()
  m.polygons.foreach_set('use_smooth',np.ones(len(f),'?'))
  m.normals_split_custom_set_from_vertices(n.tolist())
 return m
def obj(c,name,m):
 ob=bpy.data.objects.new(name,m);c.objects.link(ob);return ob
@lru_cache(None)
def skindata(key):
 src=units[key]
 blob=zlib.decompress(base64.b64decode(src['v']),47)
 f=unpack(src['i'],'<u2').reshape(-1,3).astype('i4')
 xyz=np.frombuffer(blob,'<i2').reshape(-1,10);meta=np.frombuffer(blob,'<i4').reshape(-1,5)
 tag=meta[:,3];v=meta[:,4];q=np.maximum(-1-v,0)
 p=xyz[:,:3]/14000.;n=xyz[:,3:6]/30000.
 tex=np.column_stack((q&4095,q>>12))/4095
 xy=tex*4%1
 def smooth(x):
  t=np.clip(x,0.,1.);return t*t*(3-2*t)
 side=np.abs(xy[:,0]-.5)+.067*smooth((xy[:,1]-.738)/.19)
 ratio=(1-smooth((side-.195)/.145))*smooth((xy[:,1]-.063)/.197)*(1-smooth((xy[:,1]-.806)/.147))
 uv=tex.copy();uv[:,1]=1-uv[:,1]*1254/1942
 C=np.c_[np.stack([(v>>k)&255 for k in [0,8,16]],axis=1)/255,ratio]
 return p,n,f,tag&31,(tag>>5)&31,((tag>>10)&127)/127,(tag>>17)&15,v<0,C,uv
def skin(key,pose=None):
 p,n,f,A,B,w,slot,face,C0,uv=skindata(key);C=C0.copy()
 if pose is not None:
  pose=np.array(pose);m=pose[:204].reshape(17,3,4)
  t=m[A]+(m[B]-m[A])*w[:,None,None]
  p=np.einsum('ijk,ik->ij',t,np.c_[p,np.ones(len(p))])
  n=np.einsum('ijk,ik->ij',t[:,:,:3],n)
  color=pose[204:252].reshape(12,4)
  C[:,:3]*=color[slot,:3];C[face,:3]=pose[252:255]
 else:
  t=units[key].get('profile',units[key]['skin'])
  if t!=9:C[face,:3]=np.array(street['motion'][t]['neutral'])/255
 materials=[material('15 · 棉织与附件','4d5457',.73,0.,'cloth')]
 if np.any(face):materials.append(material('15 · 人像','b98872',.518,0.,'skin'))
 # Blender rejects zero-area triangles in deformed accessories when UVs split.
 x,y,z=p[f].transpose(1,0,2)
 valid=(np.linalg.norm(np.cross(y-x,z-x),axis=-1)>1e-11)
 f=f[valid]
 m=mesh(key,p,f,n,materials,face[f].all(axis=1).astype('i4'),C.clip(0,1),uv if face.any() else None)
 return m
def rigid(unit):
 a=unpack(unit['v'],'<i2').reshape(-1,8)
 f=unpack(unit['i'],'<u4').reshape(-1,3).astype('i4')
 return a[:,:3]/unit['scale'],a[:,3:6]/30000.,a[:,6],a[:,7],f
def canopy():
 p,n,k,j,f=rigid(units['mh15_rain']);mat=[material('15 · 伞面','244d48',.495),material('15 · 折缝','2a5650',.54),material('15 · 伞骨','4b5356',.405,.71)]
 return mesh('mh15_rain',p,f,n,mat,np.minimum(k[f[:,0]],2))
def plateUV(uvtag,code,electric):
 row=6+(code//4)%2 if electric else code//4
 uv=np.column_stack((code%4*313+1+311*((-uvtag-11)%2),1255+row*86+84*((-uvtag-11)//2)))/[1254,1942]
 uv[:,1]=1-uv[:,1];return uv
@lru_cache(None)
def carmat(k):
 if k==0:return material('12 · 清漆','d6d8d9',.218,.19,'paint')
 if k in (1,16):return material('15 · 玻璃 '+str(k),'758692' if k==1 else '4b6373',.097,.022,'glass')
 if k in (9,10):return material('15 · 湘C 号牌','184e93',.342,.13,'plate')
 metal=.81 if k in (3,5) else .04
 mode='lamp' if k in (14,15,6,7) else 'solid'
 return material('15 · 车用 '+str(k),fleet['colors'][k],.198 if metal>.7 else .831 if k in (2,4,24) else .279 if mode=='lamp' else .52,metal,mode)
def buildcar(parent,model,lod=0):
 info=fleet['units'][3*model+lod];p,n,k,j,f=rigid(info)
 c=group(parent,'12.'+str(model)+'.'+str(lod)+' '+info['name'])
 c['来源']='Manhattan- / parts/cars.js, Blendi MIT';c['轴距']=2*info['axle'];c['轮距']=2*info['track'];c['半径']=info['wheel']
 # Keep body paint in slot zero for the local per-instance finishes.
 tags=j[f[:,0]];tones=k[f[:,0]]
 ids=np.where(tags>0,tags,np.where(tags== -1,5,np.where(tags<= -11,6,np.where(np.isin(tones,[6,7,8,14,15]),7,0))))
 labels=['车身与座舱','右后轮','左后轮','右前轮','左前轮','驾驶员','号牌','灯组','外窗']
 for key,title in enumerate(labels):
  if key==8:
   p,n,k,j,f=rigid(fleet['glass'][2*model+lod]);faces=f
  else:faces=f[ids==key]
  if not len(faces):continue
  pts,inv=np.unique(faces.ravel(),return_inverse=True)
  F=inv.reshape(-1,3);P=p[pts];N=n[pts];T=k[pts];J=j[pts]
  tri=T[F[:,0]].astype('i4')
  colors=[0]+sorted(set(map(int,tri))-{0})
  M=[carmat(a)for a in colors]
  ix=np.zeros(256,'i4');ix[colors]=np.arange(len(colors))
  pivot=np.zeros(3)
  if 1<=key<=4:
   pivot=np.array([(1 if key>=3 else -1)*info['axle']+info['bias'],(1 if key%2==0 else -1)*info['track'],info['wheel']])
  uv=plateUV(J,model,model==5) if key==6 else None
  m=mesh(info['name']+' · '+title,P-pivot,F,N,M,ix[tri],uv=uv)
  ob=obj(c,info['name']+' · '+title,m)
  ob.location=Vector(pivot)+Vector((0,model*3.25,0))
  ob['装配件']=key if 1<=key<=4 else 0;ob['部位']=title
  if key==6:ob['车牌模型']=model
 if not lod:assert len(c.objects)==9,(info['name'],[x.name for x in c.objects])
 return c
def relabel15(source,number):
 m=source.data.copy();model=source['车牌模型']
 p,n,k,j,f=rigid(fleet['units'][model*3])
 plate=f[j[f[:,0]]<= -11]
 uv=plateUV(j[plate].reshape(-1),number,model==5)
 m.uv_layers[0].data.foreach_set('uv',np.asarray(uv,'f4').ravel())
 return m
