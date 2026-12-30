"""Generate the portable steering and wheel kit and neutral Cycles inspection plates."""
import bpy,math,sys
from mathutils import Vector,Matrix,Euler
from pathlib import Path
R=Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(R/'project/湘锰 · 行人骑手与座舱.blend'))
sc=bpy.context.scene
g=next(g for g in bpy.data.collections if g.name.startswith('13e'))
bpy.ops.object.select_all(action='DESELECT')
for ob in list(sc.objects):ob.hide_render=ob not in list(g.objects)
for obj in list(g.objects):
 obj.location-=Vector((1.756,1.716,.012));obj.select_set(True)
 if obj.name.startswith('mopedPointer'):
  a=1.72 if obj.location.y<0 else 2.473
  obj.rotation_euler=(Matrix.Rotation(-.7,3,'Y')@Matrix.Rotation(a,3,'Z')).to_euler()
 obj['asset_label']=obj.name
 obj.name='mopedTach' if obj.name.endswith(' · 转速') else obj.name.split(' ·')[0]
 obj['group']=obj.name
 print(obj.name,tuple(round(x,3)for x in obj.location))
sc.view_layers[0].update()
bpy.ops.export_scene.gltf(filepath=str(R/'assets/鹤岭·旅行踏板车.glb'),use_selection=True,export_format='GLB',export_yup=True,export_extras=True)
if '--proof' not in sys.argv:sys.exit(0)
sc.render.engine='CYCLES';sc.cycles.samples=28;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6
try:
 pref=bpy.context.preferences.addons['cycles'].preferences
 pref.compute_device_type='OPTIX';pref.get_devices()
 for d in pref.devices:d.use=d.type=='OPTIX'
 if any(d.use for d in pref.devices):sc.cycles.device='GPU'
except Exception as e:print(e)
sc.world.use_nodes=True
bg=sc.world.node_tree.nodes.get('Background')
bg.inputs['Strength'].default_value=.37;bg.inputs['Color'].default_value=(.734,.862,1,1)
sc.render.resolution_x=1300;sc.render.resolution_y=820;sc.render.resolution_percentage=100
sc.render.image_settings.file_format='PNG'
bpy.ops.mesh.primitive_plane_add(size=50,location=(0,0,-.001))
d=bpy.data.materials.new('影棚灰');d.diffuse_color=(.286,.298,.322,1.)
bpy.context.object.data.materials.append(d)
def aim(o,target):
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
for label,pos,power,size,h,color in [('灯箱',(1,-2.66,3.62),182,3.5,1.58,(1,.946,.895)),('天光',(-1,2.48,2.38),155,3.4,.31,(.771,.849,1)),('轮廓',(3.35,1.37,1.41),111,2.3,.62,(.899,.96,1)),('尾部',(-2.43,-1.61,1.51),82,1.76,.84,(.97,.92,.83))]:
 light=bpy.data.lights.new(label,'AREA');light.shape='RECTANGLE';light.energy=power;light.size=size;light.size_y=h;light.color=color
 ob=bpy.data.objects.new(label,light);sc.collection.objects.link(ob);ob.location=pos;aim(ob,(0,0,.64))
cam=bpy.data.cameras.new('车架校准');cam.lens=62
sc.camera=bpy.data.objects.new('车辆审查',cam);sc.collection.objects.link(sc.camera)
for name,loc in [('three',(3.56,-3.4,2.02)),('curb',(1.01,-4.34,1.45)),('rear',(-3.17,-3.68,1.92)),('clay',(3.56,-3.4,2.02))]:
 if name=='clay':
  m=bpy.data.materials.new('消光灰');m.diffuse_color=(.53,.53,.53,1.)
  m.use_nodes=True;m.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.276,.276,.276,1.)
  sc.view_layers[0].material_override=m;sc.view_settings.exposure=-.7
 sc.camera.location=loc;aim(sc.camera,(.0,.0,.706))
 sc.render.filepath=str(R/('review/moped-'+name+'.png'));bpy.ops.render.render(write_still=True)
