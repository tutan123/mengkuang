"""Blender author for the public approaches, shopfronts and estate details.

The survey coordinate system is retained. Collection properties identify filmed details
and keep inferred façade, landscape and access additions distinguishable in the editor.
"""
from pathlib import Path
import bpy,bmesh,sys,numpy as np,json,random,math,gzip,base64
from math import pi,tau,sin,cos
from mathutils import Vector,Matrix
R=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(R/'tools'))
from terrain11 import ground,zroad
from regions11 import PACKS
packname=sys.argv[sys.argv.index('--package')+1] if '--package' in sys.argv else None
if packname:assert packname in PACKS
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.name='11 · 湘锰街巷 | 设施与沿街空间';sc.unit_settings.system='METRIC'
sc.render.engine='CYCLES';sc.cycles.samples=20;sc.cycles.use_denoising=True
root=bpy.data.collections.new('37 · 鹤岭街巷｜沿街与院落补模');sc.collection.children.link(root)
exec((R/'tools/mesh_tools.py').read_text(encoding='utf-8'))
random.seed(3107);U=random.uniform;pick=random.choice
materials=[
 ('沥青','54565a'),('浅水泥','b5b2a7'),('墙脚水泥','878686'),('青灰石','626565'),('道路白漆','e2e1d7'),('路面黄漆','e0ba62'),
 ('氧化不锈钢','929d9e'),('拉丝银','bbc0ba'),('铸铁','323939'),('墨灰漆','172529'),('铝扣条','dedacb'),
 ('玻璃绿','394c49'),('玻璃烟蓝','3d5062'),('半遮帘','836e5d'),('蓝灰瓷砖','aab3b3'),('咖色饰砖','75594c'),
 ('招牌红','a93030'),('深蓝门头','154685'),('邮政绿','076545'),('米白字','faf6e7'),('金色字','efc467'),
 ('红光字','ce2231'),('乳白灯','fff1c4'),('灯箱冷白','e0f4fb'),('织物红','bc2234'),('织物桔','de6629'),
 ('织物蓝','29549c'),('织物麻','e7d4b7'),('织物灰','71766f'),('篷布绿','337555'),('木色','9f724d'),
 ('旧木','775546'),('锈蚀','734437'),('果蔬叶绿','588035'),('莴笋','96b64d'),('圆椒红','ce4735'),
 ('柑桔','e28a33'),('黄梨','eacb65'),('绿塑料','398769'),('蓝塑料','2d6899'),('乳白','e5e2d7'),('胶轮','22252a'),
 ('褐红砖','974e3b'),('浅红砖','c56b50'),('砂浆','8c8477'),('红釉','913833'),('绿色招贴','23816b'),
 ('怀旧绿','6c8068'),('木窗红','754139'),('青瓦','41464a'),('紫灰瓦','666066'),('楼道背光','222729'),
 ('旧粉墙','c4ad95'),('生活黄','e6c568'),('浅灰纱','c7cbc7'),('蓝衫','4b647e'),('暗红','702d35'),('湖蓝','65a8b7'),
 ('棕色','5c483c'),('靛青','263c56'),('通行蓝','295580'),('香槟铝板','b99a76'),('磨砂','6e777a'),('暖白釉','d6cbbf'),
 ('浅红灰','ba9192'),('裙楼','585553'),('草坪','55683a'),('土坡','745e45'),('柏油补漆','45484b'),('铜质','ad7d4b'),
 ('鹅卵石','959999'),('老水墙','73736c'),('青砖','49504d'),('蓝白灯箱','d1e8db'),('黑金','352e28'),('泥灰','a89885'),
 ('红棕漆','964633'),('青绿玻璃','366375'),('玻璃暗','2c3338'),('路障黄','f8b345'),('钠灯光','ffc77e'),
 ('火烧面花岗岩','b5b0a9'),('芝麻黑','716d67'),('剁斧石','a89689'),('红色钢梁','ac2e36'),('阴面红钢','79282e'),
 ('防锈底','b55249'),('铬黄罐身','f2b51d'),('灯具','fdfcef'),('座板','835637'),('铝板白','dddfe1'),
 ('蓝色压型板','2384c0'),('蓝灰光伏','254564'),('厂房天窗','29445b'),('干草','95804c'),('暗红土','82402c'),
 ('常绿','586630'),('灰白砖','c3b59c'),('湘粉','cf9394'),('深蓝瓦','234675'),('灰白瓦脊','cdd3db'),
 ('黄砂灰','b39c7e'),('米黄粉刷','ccbaa0'),('水刷石','b7afa1'),('暖灰粉刷','b9a391'),('水泥本色','9b968b'),
 ('保温层白','d2c9b6'),('石米黄','c2af92'),('砂岩黄','cbaf8b'),('淡青灰','9ba3a2'),('靛青灰','515d68'),
 ('半光窗','647580'),('窗扇蓝','294353'),('窗扇深','242933'),('窗扇灰','4c5759'),('窗纱绿','3e5a52'),
 ('丝网银','899295'),('花纹砖','99604c'),('黄黑砖','8c694f'),('映红砖','a35b49'),('陈灰砖','877970'),
 ('浅瓦檐','78665f'),('深瓦檐','555250'),('旧油毡','4b4a47'),('水箱','b7b8b4'),('晒棚','386885'),
 ('马赛克灰','b7b3a7'),('白瓷砖','d1cfc3'),('脏白瓷','b5b5a9'),('石料铺装','797c73'),('湿润碎石','635d54'),
 ('茶色玻璃','625445'),('磨砂绿玻璃','4e6b69'),('红钢雨棚','993637'),('铝合金','b0b0a9'),('防锈绿','3a655c'),
 ('褪粉花岗石','ba8d88'),('苔斑勾缝','796461'),('古铜金','ebc378'),('站名绿','006557'),('公交绿','047b52'),
 ('涂布纸','e4e6eb'),('蓝色面纸','20669d'),('日光黄','eecc60'),('石墨蓝','2e343f'),('炭黑','151820'),
 ('枪灰','444954'),('铝灰','676b73'),('镀铬件','bec2c7'),('镀膜风挡','879fac'),('轮胎','19191c'),
 ('防滑胶','23252a'),('坐垫','283038'),('云蓝背靠','96d1de'),('反光橙','e7993d'),('刹车灯','b5161e'),
 ('绣球粉','db7583'),('月季红','ad3351'),('粉花白','fbe0c0'),('蕊黄','ead480'),('低叶绿','405c2a'),('磨灰石','827e77'),('云白石','d6d0c2'),('杉木深褐','482c21'),('金黄菊','ed8821'),('紫色野菊','a679c7'),('艾绿','586c27'),('哑光蓝','17557e'),('球场草色甲','387332'),('球场草色乙','47863e'),('跑道橡胶','9d3d32'),('白色球线','ede8da'),('人造草边','316643'),('场地黄线','cdc480'),('看台绿面','246943'),('看台黄面','d7bc45'),('看台红阶','a83832'),('排水格栅','525755'),('蓝色棚板','3372aa'),
 ('老机库红砖','975f50'),('墙脚烟熏砖','563c36'),('烧制棕红砖','824436'),('煤灰砖','704c42'),
 ('雨棚旧水泥','746e64'),('窗框蓝漆','326282'),('安全浅绿','a8c87a'),('标语墨绿','324f2a'),
 ('轨枕砼','958e80'),('老道砟','766d63'),('锈蚀轨腰','624739'),('枕下积灰','504e49'),
 ('钢板锈棕','3b302a'),('敞车墨灰','333537'),('矿砂','343333'),('车体深蓝灰','394155'),
 ('油黑锅炉','1d1e1f'),('漆红机架','943328'),('铜阀','926336'),('玻璃墨绿','243232'),
 ('壁面灰','a69988'),('晴蓝棚板','ced5d6'),('料场土','78695c'),('炉渣灰','4e4b47'),('铁路门吊橙','df7a40'),('褪红漆','d48873'),('门吊底漆','8a402c'),('氧化黄','c88732'),('旧院墙','b0a59a'),('暖墙灰','b6aa98'),
 ('红旗 · 粉红条砖','bb7873'),('红旗 · 背墙砖','9e5b54'),('红旗 · 乳白真石漆','ede5d9'),('蓝色琉璃瓦','254271'),('靛蓝收口','1b2e52'),('银灰防水层','b9b8b8'),
 ('老球场 · 绿面','5f9d78'),('老球场 · 朱红边','b34b45'),('老球场 · 水绿面','379c96'),('老球场 · 暗绿围网','31584e'),('老球场 · 砂灰标线','dbd7b7'),('老球场 · 斑驳地坪','8e8d79'),
 ('菜场 · 旧石棉板','827e73'),('菜场 · 红棚布','bc2541'),('菜场 · 天蓝收边','5086be'),('菜场 · 铅灰屋面','697780'),('菜场 · 旧苫布','a28e76'),
 ('院墙小白砖','dedbd3'),('红旗旧粉刷','a49a89'),('水泥风化','857c6e'),('青石门柱','554f4d'),('表箱黄','e0ab2e'),('绿回收箱','208766'),('水蓝铁箱','5aa3bb'),('雨棚蓝漆','356581'),('红楼砖墙','98513e'),('斑驳灰瓦','534d45'),('槭树皮','504436'),('白漆栏杆','e3dfd2'),('树荫溅泥','655848'),('巷内粗水泥','8b8274'),('苔藓斑','5c653b'),('红釉漆','922e2a'),
 ('黄砂抹墙','c2ae98'),('渗水勒脚','77705c'),('橡皮线','272626'),('院路碎砾','787772'),('积水低洼','776959'),('煤气黄漆','dc9f1b'),('水表箱蓝','2c97cb'),('湿枯叶','6f5236'),('旧锌皮','6f7571'),
 ('布棚紫','ae83b3'),('布棚碎花褐','976354'),('旧棚瓦','544f4b'),('布棚玫红','be537e'),('泛黄塑料袋','d6c7aa')
]
M=[]
for i,(name,h) in enumerate(materials):
 m=bpy.data.materials.new('鹤岭 '+str(i).zfill(2)+' '+name)
 m.use_nodes=True;nt=m.node_tree;b=nt.nodes.get('Principled BSDF')
 lin=[(int(h[j:j+2],16)/255.)**2.2 for j in (0,2,4)]+[1]
 glass=i in [11,12,77,78,111,112,113,114,115,131,132,149,198];metal=i in [6,7,8,9,10,61,69,84,85,86,87,90,91,92,93,116,124,125,133,134,138,144,145,146,147,148,184,189,190,191,192,194,195,196,197,200,203,204,205,206,214,218,223,224]
 m.diffuse_color=lin;b.inputs['Base Color'].default_value=lin
 b.inputs['Roughness'].default_value=.21 if glass else .365 if metal else .5 if i in [16,17,18,19,20,45] else .78
 b.inputs['Metallic'].default_value=.6 if metal else .09 if glass else 0
 if i in [21,22,23,73,80,88]:
  b.inputs['Emission Color'].default_value=lin;b.inputs['Emission Strength'].default_value=1.25
 if i in [0,1,2,3,15,24,25,27,32,42,43,44,49,52,63,66,67,68,71,72,81,82,83,84,85,89,94,95,96,97,98,99,100] or 101<=i<=110 or 117<=i<=130 or 161<=i<=163 or i>=179:
  nodes=nt.nodes;coord=nodes.new('ShaderNodeTexCoord');coord.location=(-780,50)
  noise=nodes.new('ShaderNodeTexNoise');noise.location=(-530,50)
  noise.inputs['Scale'].default_value=48 if i in [0,1,3] else 8
  noise.inputs['Detail'].default_value=6
  bump=nodes.new('ShaderNodeBump');bump.location=(-190,-92)
  bump.inputs['Strength'].default_value=.39;bump.inputs['Distance'].default_value=.019
  nt.links.new(coord.outputs['Object'],noise.inputs['Vector']);nt.links.new(noise.outputs['Fac'],bump.inputs['Height'])
  nt.links.new(bump.outputs['Normal'],b.inputs['Normal'])
  ramp=nodes.new('ShaderNodeValToRGB');ramp.location=(-244,322)
  for j,e in enumerate(ramp.color_ramp.elements):
   e.color=[k*(.55 if j==0 else 1.23)for k in lin[:3]]+[1]
  nt.links.new(noise.outputs['Fac'],ramp.inputs['Fac']);nt.links.new(ramp.outputs['Color'],b.inputs['Base Color'])
 M.append(m)
font=bpy.data.fonts.load('C:/Windows/Fonts/simhei.ttf',check_existing=True)
offset=Vector((0,0,0));solids=[];tops=[];sprouts=[];refs={};ref='';series=[];lightmap=[];disabled=[];retired11=[];offsets11=[];facades11=[];adjust=[];inferred11=[];splits11={};parking=[];beds=[]
box_local=box
def start(name,source):
 global group,ref
 group=bpy.data.collections.new(name);root.children.link(group)
 group['取证说明']=ref=source
 print(name,flush=True)
def segment(a,b,d,k,n=7):line([a,b],d,k,n)
def coll(x,y,w,d,rot=0):
 a=cos(rot);b=sin(rot)
 solids.append([[round(x+a*j*w*.5-b*u*d*.5,4),round(y+b*j*w*.5+a*u*d*.5,4)]for j,u in [(-1,-1),(1,-1),(1,1),(-1,1)]])
def floor(points,k,walk=True):
 if not walk:face(points,k)
 if walk:
  for i in range(1,len(points)-1):
   face([points[j]for j in [0,i,i+1]],k)
   tops.append([[round(float(c),5) for c in points[j]]for j in [0,i,i+1]])
def finish(name,range=182,loc=(0,0,0),az=0,smooth=0):
 if not v:return
 a,b=cos(az),sin(az)
 if az or loc!=(0,0,0):
  for j,(x,y,z) in enumerate(v):v[j]=(a*x-b*y+loc[0],b*x+a*y+loc[1],z+loc[2])
 center=np.round((np.max(v,axis=0)+np.min(v,axis=0))*.5,4)
 emit(name,smooth=smooth,origin=center)
 ob=objects[-1];ob['参考']=ref;ob['显示半径']=range
def lettering(label,x,y,z,w,h,k,az=0,thick=.012,far=135):
 # Local sign faces point toward +Y. Glyphs stay editable as native font objects.
 if not label:return
 fontdata=bpy.data.curves.new(label,'FONT')
 fontdata.body=label;fontdata.font=font;fontdata.align_x='CENTER';fontdata.align_y='CENTER'
 fontdata.resolution_u=2;fontdata.extrude=thick*.5;fontdata.fill_mode='BOTH'
 fontdata.materials.append(M[k])
 obj=bpy.data.objects.new('招牌 · '+label,fontdata);group.objects.link(obj)
 obj.rotation_euler=(pi*.5,0,az+pi);obj.location=(x,y,z);obj['参考']=ref;obj['显示半径']=far
 series.append((obj,w,h))
def apply_type():
 bpy.context.view_layer.update()
 for ob,w,h in series:
  mn=np.array(ob.bound_box).min(axis=0);mx=np.array(ob.bound_box).max(axis=0)
  sca=(w/max(.01,mx[0]-mn[0]),h/max(.01,mx[1]-mn[1]),1.)
  ob.scale=sca;ob.location-=ob.rotation_euler.to_matrix()@Vector(((mx+mn)*.5)*sca)
 bpy.context.view_layer.update()
def save():
 apply_type()
 path=R/'project'/('湘锰 · '+(PACKS[packname][0] if packname else '街巷与院落细节')+'.blend')
 bpy.context.preferences.filepaths.save_version=0
 bpy.context.preferences.filepaths.file_preview_type="NONE"
 bpy.ops.wm.save_as_mainfile(filepath=str(path),compress=True)
 dg=bpy.context.evaluated_depsgraph_get();ranges=[];verts=[];inds=[];tally=0;vertexBase=0
 # Emit only front faces of the font in the realtime path. The Blender file keeps the extrusion.
 for ob in list(root.all_objects):
  q=ob.evaluated_get(dg);mesh=q.to_mesh()
  mesh.calc_loop_triangles()
  if not mesh.loop_triangles:q.to_mesh_clear();continue
  pts=np.empty(len(mesh.vertices)*3,'f4')
  mesh.vertices.foreach_get('co',pts)
  mat=np.asarray(q.matrix_world);pts=pts.reshape(-1,3)@mat[:3,:3].T+mat[:3,3]
  ixs=np.empty(len(mesh.loop_triangles)*3,'i4');ms=np.empty(len(mesh.loop_triangles),'i4')
  mesh.loop_triangles.foreach_get('vertices',ixs);mesh.loop_triangles.foreach_get('material_index',ms)
  ixs=ixs.reshape(-1,3)
  if ob.type=='FONT':
   normals=np.empty(len(ms)*3,'f4');mesh.loop_triangles.foreach_get('normal',normals)
   ixs=ixs[normals.reshape(-1,3)[:,2]>.97]
   ms=np.full(len(ixs),M.index(ob.data.materials[0]),dtype='i4')
  if not len(ixs):q.to_mesh_clear();continue
  keys=ixs*256+ms[:,None]
  if ob.type=='MESH' and ob.users_collection[0].name.startswith(('43b','43a','43s','46g','46j','47d','47e','47n','48f','48g','48c')) and np.any(ms>=144):
   # Pack octahedral corner normals into the unused .0 .. .25 fraction of the
   # material field. The town vertex stride and flat material numbers stay stable.
   loops=np.empty(len(ixs)*3,'i4')
   mesh.loop_triangles.foreach_get('loops',loops)
   ns=np.empty(len(mesh.loops)*3,'f4')
   mesh.corner_normals.foreach_get('vector',ns)
   n=ns.reshape(-1,3)[loops]@np.linalg.inv(mat[:3,:3])
   n/=np.maximum(np.abs(n).sum(axis=1)[:,None],1e-6)
   octa=n[:,:2].copy()
   fold=n[:,2]<0
   octa[fold]=(1.-np.abs(octa[fold,::-1]))*np.where(octa[fold]<0,-1.,1.)
   u,r=np.rint((octa*.5+.5)*127).clip(0,127).astype('i8').T
   unique,back=np.unique(keys.ravel().astype('i8')*65536+128*r+u+1,return_inverse=True)
   V=np.column_stack([pts[unique//16777216],unique%16777216/65536]).astype('<f4')
  else:
   unique,back=np.unique(keys.ravel(),return_inverse=True)
   V=np.column_stack([pts[unique//256],unique%256]).astype('<f4')
  a,b=V[:,:2].min(0),V[:,:2].max(0);x,y=(a+b)*.5
  ranges.append([round(float(x),3),round(float(y),3),round(float(np.linalg.norm(a-b))*.5+1,2),tally,len(back),ob['显示半径'],4 if ob.users_collection[0].name.startswith('49z') else 3 if ob.users_collection[0].name.startswith('43h') else 2 if ob.users_collection[0].name.startswith('43a') else int(ob.users_collection[0].name.startswith('42'))])
  verts.append(V);inds.append((back+vertexBase).astype('<u4'))
  tally+=len(back);vertexBase+=len(V);q.to_mesh_clear()
 pack=lambda a:base64.b64encode(gzip.compress(a.tobytes(),compresslevel=5,mtime=0)).decode()
 data=dict(cleared=globals().get('cleared11',[]),vendors=globals().get('marketPeople11',[]),shades=globals().get('marketShade11',[]),basket=globals().get('basket11',{}),rail=globals().get("station11",{}),v=pack(np.concatenate(verts)),i=pack(np.concatenate(inds)),ranges=ranges,epochs=epochs11,solids=solids,tops=tops,plants=sprouts,sources=refs,lights=lightmap,disabled=disabled,adjust=adjust,inferred=inferred11,splits=splits11,retired=retired11,offsets=offsets11,facades=facades11,plates=replacedcards11,doors=doors11,lifts=lifts11,seats=chairs11,stroll=stroll11,mopeds=globals().get('courtyardMopeds11',[]),cycles=heroBikes11,parking=parking,beds=beds,colors=[m[1]for m in materials])
 (R/'cache').mkdir(exist_ok=True)
 out=R/'cache'/(packname+'.js') if packname else R/'assets/district.js'
 out.write_text('const DISTRICT11='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';',encoding='utf-8')
 print('district',len(ranges),'meshes',sum(len(v)for v in verts),'vertices',tally//3,'triangles',len(tops),'collision planes',len(solids),'solid regions',out.stat().st_size,'bytes',flush=True)
# Keep previously authored details independent of changes to the park and verge generators.
rng11=json.loads((R/'tools/block_states11.json').read_text())
def runpartial(file,startAt,end):
 src=(R/'tools'/(file+'.py')).read_text(encoding='utf8')
 i=src.index(startAt) if startAt else 0
 j=src.index(end,i) if end else len(src)
 exec(compile(src[i:j],file+'.py','exec'),globals())
if packname not in [None,'core']:
 root.name='47 · '+PACKS[packname][0]
 runpartial('avenue11','def transform(','def tower(')
 runpartial('factory11',None,'def factory_front(')
 runpartial('quarter11',None,None);retired11.clear()
 runpartial('square11','def blockmass11(','def oldcap11(')
 epochs11=[dict(tops=[],solids=[],garden=[]),dict(tops=[],solids=[],garden=[])]
 lifts11=[];chairs11=[];stroll11=[];heroBikes11=[]
 random.seed(45175)
sources=PACKS[packname][1].split() if packname else [s for _,files in PACKS.values()for s in files.split()]
for source in sources:
 file=R/'tools'/(source+'.py')
 if source in rng11:
  version,sequence,gauss=rng11[source];random.setstate((version,tuple(sequence),gauss))
 if file.exists():exec(compile(file.read_text(encoding='utf8'),str(file),'exec'))
save()
