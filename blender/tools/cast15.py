"""Standalone editable street library. Run Blender in a new background process.
The compact runtime data is the source of truth. Pose keys below correspond
to the source's global dual-weight matrices, without an invented retarget.
"""
from pathlib import Path
import bpy,sys,math
sys.path.insert(0,str(Path(__file__).resolve().parent))
if not bpy.app.background:raise RuntimeError('Use Blender -b --factory-startup --disable-autoexec')
from native_cast15 import *
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.name='12　曼哈顿街景｜行人、车辆与路边设施'
sc.unit_settings.system='METRIC'
sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=True
sc.render.fps=28;sc.frame_start=1;sc.frame_end=28
B=R/'project'
for model in range(7):
 c=buildcar(sc.collection,model)
 print(model,c.name,len(c.objects),flush=True)
lod=group(sc.collection,'15b · 远景用车与外窗')
for model in range(7):
 c=buildcar(lod,model,1)
 for part in c.objects:part.location.x-=7.2
def rigged(col,t):
 labels=['骨盆','胸背','头颈']+[part+'.'+lr for lr in ('R','L') for part in ['股','胫','足','肩','肘','腕','衣摆与随身物']]
 key=f'mh15_{t}_0'
 arm=bpy.data.armatures.new(f'15 · 行人 {t+1:02d}')
 body=obj(col,f'15 · 行人 {t+1:02d} · 骨架',arm)
 arm.display_type='STICK';body.show_in_front=False
 bpy.context.view_layer.objects.active=body;body.select_set(True)
 bpy.ops.object.mode_set(mode='EDIT')
 locs=[[0,.924,0],[0,1.076,0],[0,1.506,.022]]
 for s in (-1,1):
  locs.extend([[s*x,y,0] for x,y in [(.094,.924),(.094,.494),(.094,.064),(.19,1.43),(.214,1.13),(.229,.854),(.222,.811)]])
 for i,(name,loc) in enumerate(zip(labels,locs)):
  bone=arm.edit_bones.new(name);bone.head=loc;bone.tail=Vector(loc)+Vector((0,.057,0))
 bpy.ops.object.mode_set(mode='OBJECT')
 body.select_set(False)
 matrix=Matrix(((0,0,1,4.33),(1,0,0,t*1.36),(0,1,0,0),(0,0,0,1)))
 body.matrix_world=matrix
 body['动作来源']='100STYLE / Ian Mason CC BY 4.0，Manhattan 步态混合'
 body['关节说明']='17 个独立驱动器，采用装配空间仿射矩阵。第 1 至 28 帧为一圈步行。'
 motion=street['motion'][t]
 P=unpack(motion['poses'],'<i2').reshape(-1,208)[:,:204].reshape(-1,17,3,4)/10000.
 # All bones are independent because the source stores final deformation
 # matrices, including parent and garment constraints.
 for bi,bname in enumerate(labels):
  bone=body.pose.bones[bname];bone.rotation_mode='QUATERNION'
  base=Matrix.Translation(Vector(locs[bi]));last=None
  for j in range(29):
   mat=Matrix(P[j%28,bi].tolist()+[[0.,0.,0.,1.]])
   l,q,s=(base.inverted()@mat@base).decompose()
   if last and last.dot(q)<0:q.negate()
   last=q.copy()
   bone.location=l;bone.rotation_quaternion=q;bone.scale=s
   for attr in ('location','rotation_quaternion','scale'):
    bone.keyframe_insert(data_path=attr,frame=j+1,group=bname)
 body.animation_data.action.name='15 · 步态 '+str(t+1)
 for level in range(3):
  name=f'mh15_{t}_{level}';m=skin(name)
  ob=obj(col,name,m);ob.parent=body;ob['模板']=name
  if level:
   ob.hide_render=True;ob.hide_viewport=True
  _,_,_,a,b,w,*_=skindata(name)
  for bi,label in enumerate(labels):
   gr=ob.vertex_groups.new(name=label)
   weights=np.rint(((a==bi)*(1-w)+(b==bi)*w)*127).astype('i4')
   for k in np.unique(weights):
    if k:gr.add(np.flatnonzero(weights==k).tolist(),float(k/127),'REPLACE')
  mod=ob.modifiers.new('曼哈顿 · 双关节','ARMATURE');mod.object=body
col=group(sc.collection,'15a · 人物｜近中远三档 · 步行循环')
for t in range(9):rigged(col,t)
props=group(sc.collection,'15c · 休息点与街道生活')
ob=obj(props,'mh15_rain',canopy());ob.location=(4.69,12.761,1.257)
clip=json.load((R/'cache/assembly11.json').open(encoding='utf8'))
pose=next(clip['posing'][str(i)]for i,p in enumerate(clip['stuff'])if p[0]=='mh15_dove')
ob=obj(props,'mh15_dove',skin('mh15_dove',pose));ob.matrix_world=Matrix(((0,0,1,5.07),(1,0,0,11.97),(0,1,0,0),(0,0,0,1)))
# Authoring templates for the long benches, end arches and sorters.
f=[];ix=[];v=[];from math import sin,cos
def face(p,k):
 f.append(tuple(range(len(v),len(v)+3)));ix.append(k);v.extend(p)
def transform(a,b,c,loc,az):
 return (loc[0]+a*cos(az)-b*sin(az),loc[1]+a*sin(az)+b*cos(az),loc[2]+c)
exec((R/'tools/furniture15.py').read_text(encoding='utf-8'))
colors=data('blocks.js','DISTRICT11')['colors']
def finish15(title):
 slots=list(sorted(set(ix)))
 mats=[material('15 · 街具 '+str(i),colors[i],.364 if i in [6,7,8,9,116]else .714,.55 if i in [6,7,8,9,116] else .026)for i in slots]
 ob=obj(props,title,mesh(title,v,f,None,mats,[slots.index(j)for j in ix]))
 f.clear();ix.clear();v.clear()
 return ob
for j,kind in enumerate(['fair','seven','dot']):
 install15(0,0,0,-math.pi/2,1.92,kind,[89,31,89,30,89,31,89],False)
 finish15('街椅 · '+kind).location=(4.29,14.5+2.65*j,0)
for j,kind in enumerate(['green','blue']):
 fixture15(kind,(0,0,0),-math.pi/2,(.84,.84,1.))
 finish15('分类桶 · '+kind).location=(4.69,21.4+j*.84,0)
sc.frame_set(1)
bpy.context.view_layer.update()
for o in col.objects:
 if o.type=='MESH' and o.name.endswith('_0'):
  g=o.evaluated_get(bpy.context.evaluated_depsgraph_get())
  pp=np.asarray([g.matrix_world@Vector(x)for x in g.bound_box])
  assert pp[:,2].max()>1.38 and pp[:,2].max()<2.26 and -.3<pp[:,2].min()<.28,(o.name,pp)
text=bpy.data.texts.new('来源与编辑')
text.write('左列为远景车型，中列为分件高精度车型，右列为九组人物和街道设施。\n人物集合默认仅开启近景，按空格检查步行。各车轮原点位于轮轴，号牌为虚构。\nBlendi Manhattan- 88bd649 (MIT). Poses adapted from Ian Mason 100STYLE (CC BY 4.0) https://www.ianxmason.com/100style/ https://creativecommons.org/licenses/by/4.0/\n')
text.write((R/'src/third_party/Manhattan-LICENSE.txt').read_text(encoding='utf8'))
sc.world=bpy.data.worlds.new('鹤岭 · 资产对照')
sc.world.color=(.58,.64,.69)
for scr in bpy.data.screens:
 for area in scr.areas:
  if area.type=='VIEW_3D':
   vs=area.spaces.active;vs.region_3d.view_location=(1.8,6.57,.748);vs.region_3d.view_distance=11.2
   vs.region_3d.view_rotation=Vector((-1,.27,-.33)).to_track_quat('-Z','Y')
   vs.shading.color_type='MATERIAL';vs.overlay.show_relationship_lines=False;vs.overlay.show_bones=False
bpy.context.preferences.filepaths.save_version=0
bpy.context.preferences.filepaths.file_preview_type='NONE'
bpy.ops.wm.save_as_mainfile(filepath=str(B/'Heling-street15.blend'),compress=True)
print('library',len(sc.objects),'meshes',len(bpy.data.meshes),'rigs',len(bpy.data.armatures),'packed',atlas().packed_file is not None,flush=True)
if '--glb' in sys.argv:
 bpy.ops.export_scene.gltf(filepath=str(B/'Heling-street15.glb'),export_format='GLB',use_visible=True,export_animations=True,export_frame_range=True,export_yup=True,export_apply=False,export_extras=True)
