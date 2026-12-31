"""Blender 5.2 --background --factory-startup --python tools/ride_blender13.py.
Uses the game's decoded buffers at metre scale. Run ride_test13.py first for the display atlas.
Manhattan- model by Blendi, MIT, original notice retained with the project and packed below.
"""
import json,base64,gzip,math
from pathlib import Path
import bpy,numpy as np
from mathutils import Matrix,Vector
R=Path(__file__).resolve().parents[1]
def asset(name):
    txt=(R/'assets'/name).read_text('utf-8')
    return json.JSONDecoder().raw_decode(txt[txt.index('{'):])[0]
kit=asset('ride13.js')
people=asset('people.js')
colors=people['colors']+kit['colors']
def unpack(s,fmt,width):
    return np.frombuffer(gzip.decompress(base64.b64decode(s)),dtype=fmt).reshape(-1,width)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.name='Heling | City cycle'
scene.unit_settings.system='METRIC'
scene.unit_settings.scale_length=1.
scene['source']=kit['source']
scene['local_axes']='X forward, Y left, Z up. Wheel radius .337 m. Reference pose at pedal phase 0.'
bpy.context.preferences.filepaths.save_version=0
def collection(name):
    c=bpy.data.collections.new(name)
    scene.collection.children.link(c)
    return c
main=collection('01 | Heling cycle')
extra=collection('02 | Street LOD & handset')
studio=collection('03 | Look development')
def empty(name,pos):
    o=bpy.data.objects.new(name,None)
    o.empty_display_size=.051
    main.objects.link(o)
    o.location=pos
    return o
origin=Vector((.323,0,0))
root=empty('Heling_cycle',(0,0,0))
turn=empty('Steering',origin)
turn.parent=root
steered={'mh_front','mh_glove','mh_bar','mh_bell','mh_mount','mh_navigator','mh_handS','mh_handH','mh_handM'}
screen=next((f for f in (R/'review/instruments13.png',R/'assets/cycle_display13.png') if f.is_file()),None)
if not screen:raise FileNotFoundError('Generate review/instruments13.png with tools/ride_test13.py first')
im=bpy.data.images.load(str(screen))
im.pack()
def finish(name,rough,metal=0,light=0,display=False):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    nt=m.node_tree
    bs=nt.nodes.get('Principled BSDF')
    bs.inputs['Roughness'].default_value=rough
    bs.inputs['Metallic'].default_value=metal
    n=nt.nodes.new('ShaderNodeTexImage' if display else 'ShaderNodeVertexColor')
    n.location=(-440,320)
    if display:n.image=im
    else:n.layer_name='Finish'
    nt.links.new(n.outputs['Color'],bs.inputs['Base Color'])
    if light:
        nt.links.new(n.outputs['Color'],bs.inputs['Emission Color'])
        bs.inputs['Emission Strength'].default_value=light
    return m
mats=[finish('01.woven',.79),finish('02.rubber',.61),finish('03.baked enamel',.26,.42),
      finish('04.alloy',.27,.78),finish('05.reflector',.19,.17,.45),
      finish('06.skin',.53),finish('07.display',.25,0,.72,True),finish('08.satin',.32,.09)]
def mat_id(name,k):
    if k in (101,102):return 6
    if k in (104,105):return 4
    if k==100:return 2
    if 106<=k<=111:return 3
    if name=='mh_portrait':return 7 if colors[k][0] in 'def' else 5
    if name in ('mh_navigator','mh_handset','mh_bell'):return 7
    return 0 if name.startswith(('mh_thigh','mh_calf','mh_jacket','mh_sleeve','mh_glove')) else 1
def basis(v):
    a=v.normalized()
    return Matrix((v,Vector((0,1,0)),Vector((-a.z,0,a.x)))).transposed()
def leg(name,p,n):
    s=1 if name.endswith('L') else -1
    hip=Vector((-.23,0,.953)); hinge=Vector((.10,0,.61)); heel=Vector((-.13,0,.225))
    ankle=Vector((-.13,0,.398+s*.163))
    d=ankle-hip
    knee=(hip+ankle)*.5+Vector((-d.z,0,d.x)).normalized()*math.sqrt(.454**2-d.length_squared/4)
    old,end,next_point,to=(hip,hinge,hip,knee) if name.startswith('mh_thigh') else (hinge,heel,knee,ankle)
    xform=basis(to-next_point)@basis(end-old).inverted()
    p=(p-np.array(old))@np.array(xform).T
    n=n@np.array(xform.inverted())
    return p,n,next_point
def display_uv(k,x,y,z):
    if k==101:return ((.5+(.021-y)/.064)*.6,.5+((x-.028)*.9297765+(z-1.179)*.3681246-.007)/.06)
    if k==102:return (.849-.290*y/.068,.5+.982*x/.1432)
    return (0.,0.)
def make(u):
    name=u['id']
    other=name in ('mh_parked','mh_curb','mh_far','mh_handset')
    a=unpack(u['v'],'<i2',8)
    p=a[:,:3].astype(float)/u.get('scale',8000)
    n=a[:,3:6].astype(float)
    k=a[:,6]
    t=unpack(u['i'],'<u4',3)
    pos=Vector(u.get('position',(0,0,0)))
    pitch=0.
    if name.startswith(('mh_thigh','mh_calf')):
        p,n,pos=leg(name,p,n)
    elif name=='mh_portrait':
        pos=Vector(kit['head'])
        pitch=.026
    elif name=='mh_navigator':
        pos=Vector(kit['loc'])
        pitch=kit['tilt']
    n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1.e-8)
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(p.tolist(),[],t.tolist())
    mesh.update()
    assert not mesh.validate(),name
    mesh.polygons.foreach_set('use_smooth',np.ones(len(t),dtype=bool))
    mesh.normals_split_custom_set_from_vertices(n.tolist())
    color=mesh.color_attributes.new(name='Finish',type='BYTE_COLOR',domain='POINT')
    lut=np.array([[int(hex_[i:i+2],16)/255 for i in (0,2,4)]+[1.] for hex_ in colors],dtype='f')
    color.data.foreach_set('color_srgb',lut[k].ravel())
    slots={}
    ids=[]
    for c in k[t[:,0]]:
        mi=mat_id(name,int(c))
        if mi not in slots:
            slots[mi]=len(slots)
            mesh.materials.append(mats[mi])
        ids.append(slots[mi])
    mesh.polygons.foreach_set('material_index',np.array(ids,dtype=np.int32))
    if 6 in slots:
        uv=mesh.uv_layers.new(name='Display')
        tex=np.array([display_uv(int(id_),*xyz) for id_,xyz in zip(k,p)],dtype='f')
        uv.data.foreach_set('uv',tex[t].ravel())
    obj=bpy.data.objects.new(name,mesh)
    (extra if other else main).objects.link(obj)
    obj.parent=None if other else (turn if name in steered else root)
    obj.location=pos-origin if name in steered else pos
    obj.rotation_euler.y=pitch
    if 'flex' in u:
        obj.shape_key_add(name='Rest')
        for label,sign in [('Squeeze',1),('Bell',-1)]:
            offsets=[(j,abs(d)) for j,d in u['flex'] if d*sign>0]
            if not offsets:continue
            key=obj.shape_key_add(name=label,from_mix=False)
            for j,d in offsets:
                key.data[j].co+=Vector([((d>>s&255)-128)*.001 for s in (0,8,16)])
    return obj
for u in kit['units']:make(u)
extra.hide_render=True
extra.hide_viewport=True
readme=bpy.data.texts.new('READ ME | 鹤岭镇骑行')
readme.write('X 车头 / Y 左侧 / Z 向上，单位米。Steering 控制车把及前轮转向。mh_glove 与 mh_bar 的 Squeeze 为刹车，mh_glove 的 Bell 为按铃。\n')
readme.write('第二个集合含近中远三档路边自行车和手持手机。手机、码表显示为游戏内导航截图，实时数据见网页版。\n')
readme.write('Manhattan- 88bd649. Adapted bicycle, rider and phone geometry, procedural helmet and portrait, local phone clamp and map.\n')
readme.write((R/'src/third_party/Manhattan-LICENSE.txt').read_text('utf-8'))
def studio_item(data,loc,target):
    ob=bpy.data.objects.new(data.name,data)
    studio.objects.link(ob)
    ob.location=loc
    ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler()
    return ob
scene.world=bpy.data.worlds.new('Overcast')
scene.world.color=(.15,.165,.18)
for i,(loc,watts,size) in enumerate([((3.,-3.,4.),425,3.),((-2,3,4),530,2.5),((0,-2,1),52,2)]):
    lamp=bpy.data.lights.new(f'Studio light {i}','AREA')
    lamp.energy=watts
    lamp.shape='DISK'
    lamp.size=size
    studio_item(lamp,loc,(0,0,.88))
cam=bpy.data.cameras.new('Cycle')
cam.lens=61
scene.camera=studio_item(cam,(2.36,-4.23,1.82),(0,0,.86))
scene.render.resolution_x=1200
scene.render.resolution_y=960
scene.render.resolution_percentage=100
scene.render.engine='CYCLES'
scene.cycles.samples=8
scene.cycles.use_denoising=True
scene.render.film_transparent=True
for screen_ in bpy.data.screens:
    for a in screen_.areas:
        if a.type=='VIEW_3D':
            viewport=a.spaces.active
            viewport.clip_start=.003
            viewport.region_3d.view_distance=3.35
            viewport.region_3d.view_location=(0,0,.84)
            viewport.region_3d.view_rotation=scene.camera.rotation_euler.to_quaternion()
            viewport.shading.color_type='VERTEX'
            viewport.overlay.show_extras=False
            viewport.overlay.show_floor=False
            viewport.overlay.show_axis_x=False
            viewport.overlay.show_axis_y=False
bpy.context.view_layer.objects.active=root
bpy.context.view_layer.update()
(R/'project').mkdir(exist_ok=True)
(R/'review').mkdir(exist_ok=True)
scene.render.filepath='//../review/cycle13-studio.png'
bpy.ops.wm.save_as_mainfile(filepath=str(R/'project/Heling-cycle13.blend'),compress=True)
for ob in main.objects:ob.select_set(True)
glb=R/'assets/Heling-cycle13.glb'
bpy.ops.export_scene.gltf(filepath=str(glb),export_format='GLB',use_selection=True,export_animations=False,export_yup=True,export_extras=True,export_copyright=kit['source'])
if '--preview' in __import__('sys').argv:
    bpy.ops.render.render(write_still=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(glb))
for name in ('mh_front','mh_navigator','mh_bar','mh_glove','mh_bell','Steering','mh_portrait'):
    assert bpy.data.objects.get(name),name
assert 'Bell' in bpy.data.objects['mh_glove'].data.shape_keys.key_blocks
assert abs(bpy.data.objects['mh_front'].dimensions.z-.674)<.002
assert 'Display' in bpy.data.objects['mh_navigator'].data.uv_layers or bpy.data.objects['mh_navigator'].data.uv_layers.active
print('Re-imported cycle GLB, wheel diameter, pose keys, steering and UVs OK',glb.stat().st_size)
