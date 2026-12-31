"""Exercise the actual local WebGL / WebGPU entry, including mode changes.
Use an isolated page for inspecting joint and axle batches. Never patch production files.
"""
from lab import *
import zlib,re,base64
import numpy as np
def data(file,key):
 text=(R/'assets'/file).read_text(encoding='utf8')
 return json.JSONDecoder().raw_decode(text.split('const '+key+'=',1)[1])[0]
def unpack(s,t):return np.frombuffer(zlib.decompress(base64.b64decode(s),47),t)
def geometry():
 fleet=data('vehicles.js','FLEET11');people=data('street15.js','MHStreet15')
 assert len(people['motion'])==9
 wardrobe=[a for a in people['units']if 0<=a.get('skin',-1)<9]
 assert len(wardrobe)==27
 for src in wardrobe:
  rig=unpack(src['v'],'<i4').reshape(-1,5)[:,3]
  assert rig.max()<=0xffffff and (rig&31).max()<17 and ((rig>>5)&31).max()<17
  assert unpack(src['i'],'<u2').max()<len(rig)
 for t,clip in enumerate(people['motion']):
  v=unpack(clip['poses'],'<i2').reshape(-1,208)
  assert sum(k for _,k in clip['start'].values())==len(v)
  assert all(m in clip['start']for m in ['walk','idle','sit'])
  assert len(clip['neutral'])==3 and len(unpack(clip['colors'],'<u2'))==432
 cars=fleet['units'];tyres=[]
 for i,unit in enumerate(cars[::3]):
  p=unpack(unit['v'],'<i2').reshape(-1,8)
  assert unpack(unit['i'],'<u4').max()<len(p)
  assert set(range(1,5)).issubset(set(p[:,7])) and (p[:,7]<=-11).sum()==8 and (p[:,7]==-1).sum()>0
  assert cars[3*i+2]['alias']==3*i+1
  for j in range(1,5):
   a=p[p[:,7]==j,:3]/unit['scale']
   mid=(a.max(axis=0)+a.min(axis=0))/2
   assert abs(mid[0]-unit['bias']-unit['axle']*(1 if j>2 else -1))<.014
   assert abs(mid[2]-unit['wheel'])<.014
   assert abs(a[:,2].min())<.009
   tyres.append(float(a[:,2].min()))
 assert len(cars)==21 and len(fleet['glass'])==14
 result=dict(outfits=len(wardrobe),cars=len(cars)//3,maxTyreGap=round(max(map(abs,tyres)),5),poseCounts=[len(unpack(o['poses'],'<i2'))//208 for o in people['motion']])
 glb=R/'project/Heling-street15.glb'
 if glb.is_file():
  b=glb.read_bytes()
  assert b[:4]==b'glTF' and int.from_bytes(b[8:12],'little')==len(b)
  lib=json.loads(b[20:20+int.from_bytes(b[12:16],'little')])
  assert len(lib['skins'])==len(lib['animations'])==9 and all(len(s['joints'])==17 for s in lib['skins'])
  assert all('bufferView' in img for img in lib['images'])
  result['glb']={k:len(lib[k])for k in ('skins','animations','images','meshes')}
 print('geometry',result,flush=True);return result

def run(b,gpu):
 # First, use the shipped page with no test hooks.
 p=start(b,1440,810,gpu,page='index.html',anchor='view-stroll15')
 ev=p.evaluate
 setup(p,False)
 assert ev("Math.hypot(cx+314.16,cy+491.539)<.1")
 out={}
 def record(tag):
  settle(p)
  p.screenshot(path=str(D/f'heling15-{gpu}-{tag}.jpg'),quality=95)
  state=ev('[motionMode11(),Math.round(cx*10)/10,Math.round(cy*10)/10,blocked7(cx,cy,.2),healthMap(),fail7]')
  assert not state[-1] and not any(state[-2][2:]),state
  out[tag]=state
 record('walk')
 for tag,cmd,extra in [
   ('pavement','stroll15 walk 0 854',''),
   ('bench','verge15 walk 0 857',''),
   ('court','rest15 walk 0 841',''),
   ('rain','stroll15 walk 2 855',''),
   ('dusk','stroll15 walk 0 1080',''),
   ('park','park11 walk 0 766',''),
   ('front','corner11 walk 0 876','cx=-328.33;cy=-493.22;heading=.016;rig11.third=true;rig11.facing=heading;rig11.distance=2.93;rig11.tilt=.148;'),
   ('face','corner11 walk 0 876','cx=-328.33;cy=-493.22;heading=.016;rig11.third=true;rig11.facing=heading;rig11.orbit=3.009;rig11.distance=1.34;rig11.tilt=.026;'),
   ('cycle','sun','rig11.third=true;rig11.distance=3.47;rig11.orbit=2.73;'),
   ('cockpit','sun','ride10.v=2.1;'),
   ('motor','motor','rig11.third=true;rig11.distance=3.4;rig11.orbit=2.73;'),
   ('car','sun',"mode11('car');rig11.third=true;rig11.distance=6.5;rig11.tilt=.23;rig11.orbit=2.38;"),
   ('traffic','sun',"mode11('car');rig11.third=false;"),
   ('coach','bus11 walk 0 817',''),
   ('night','stroll15 walk 2 1169','')]:
  to(p,cmd,'rig11.third=false;rig11.orbit=0;rig11.zoom=1;rig11.lean=0;rig11.suspension=null;'+extra,4)
  record(tag)
 print('mode checks',gpu,{name:q[0]for name,q in out.items()},flush=True)
 assert ev("traffic7.every(c=>hitsCar11(c.x,c.y,.17))")
 assert ev("DISTRICT11.seats.every(([x,y])=>blocked7(x,y,.18))")
 assert ev("!blocked7(-325.29,-493.62,.27)&&blocked7(-327.26,-490.74,.24)")
 assert not p.errors_lab,p.errors_lab
 p.close();return out

def rig_checks(b):
 f=R/'cache';f.mkdir(exist_ok=True)
 page=f/'test15.html';script=f/'test15.js'
 mark='function fleetBuild11(){'
 view=(R/'map/view.js').read_text(encoding='utf8')
 assert view.count(mark)==1
 tools15="""window.test15=()=>{
   fleetBuild11();
   const count=id=>queue11[bodyMap11.get(id)].length/16;
   let shells=0,panes=0;
   for(const u of FLEET11.units)if(u.level<2){
    const a=queue11[u.body*3+u.level],b=queue11[bodyMap11.get('mh15_glass'+u.body+'_'+u.level)];
    shells+=a.length;panes+=b.length;
    if(!a.every((v,i)=>v===b[i]))throw Error('window transform');
   }
   function submitted(draws,checkWindows){
    let count=0;
    for(const [i,b,n]of draws){
     if(i>=wheelInfo11.length)continue;
     count+=n;
     if(checkWindows&&!draws.some(([v,t,z])=>v===windowIndex15[i]&&t===b&&z===n))throw Error('window stream mismatch')
    }
    return count;
   }
   return {main:submitted(trafficDraw11,true),back:submitted(trafficRear15,true),cast:submitted(trafficCast15,false),
    shells:shells/16,panes:panes/16,posed:poseCount15,
    units:carCount11,umbrellas:count('mh15_rain'),pigeons:count('mh15_dove'),live:live7,
    lod:[0,1,2].map(i=>MHStreet15.units.filter(o=>o.skin<9&&o.level===i).reduce((n,o)=>n+count(o.id),0)),
    finite:poseRows15.subarray(0,256*poseCount15).every(Number.isFinite)&&units11.subarray(0,16*carCount11).every(Number.isFinite),
    cap:vehicleCap11,flock:shadeDoves15.map(o=>[o.x,o.y,blocked7(o.x,o.y,.105)])}
  };
 """
 script.write_text(view.replace(mark,tools15+mark),encoding='utf8')
 html=(R/'index.html').read_text(encoding='utf8')
 html,n=re.subn('src="map/view[.]js[^"]*"','src="cache/test15.js"',html)
 assert n==1
 page.write_text(html.replace('<head>','<head><base href="../">'),encoding='utf8')
 report={}
 try:
  p=start(b,928,522,0,page='cache/test15.html',anchor='view-stroll15')
  setup(p,False);ev=p.evaluate
  for phase in ['sun','shower','pause','stopped','walking','rear']:
   if phase in ('sun','shower'):to(p,'corner11 walk '+('2'if phase=='shower'else '0')+' 855','rig11.third=false;rig11.orbit=0;')
   if phase=='pause':ev('()=>{live7=false;redraw(true)}')
   if phase=='stopped':to(p,'corner11 walk 0 855','live7=true;rig11.third=false;')
   if phase=='rear':to(p,'sun',"mode11('car');rig11.third=false;rig11.orbit=.64;")
   if phase=='walking':
    ev("""()=>{const [x,y]=test15().flock[0];cx=x+.022;cy=y+.015;cz=surface7(cx,cy)[0]+1.66;
             for(let j=0;j<27;j++){sec7+=.045;test15()}redraw(true)}""")
   settle(p);s=ev('test15()');report[phase]=s
   assert s['shells']==s['panes'] and s['shells']>0 and s['finite'] and s['units']<s['cap'],s
   assert all(not q[2]for q in s['flock'])
   assert s['cast']==s['shells'] and 0<s['main']<s['cast'],s
   assert (s['back']>0)==(phase=='rear'),s
   if phase=='sun':assert s['umbrellas']==0 and s['pigeons']>0 and sum(s['lod'])>1,s
   if phase=='shower':assert s['umbrellas']>0 and not s['pigeons'],s
   if phase=='pause':assert s['posed']==0 and not s['pigeons'] and not s['umbrellas'],s
   if phase=='walking':assert math.dist(s['flock'][0][:2],report['stopped']['flock'][0][:2])>.29
  assert not p.errors_lab,p.errors_lab
  p.close()
 finally:
  script.unlink(missing_ok=True);page.unlink(missing_ok=True)
 return report
if __name__=='__main__':
 D.mkdir(exist_ok=True)
 report={'geometry':geometry()}
 with sync_playwright()as pw:
  b=chrome(pw)
  if '--rig' in sys.argv:report['rig']=rig_checks(b)
  elif '--geometry'not in sys.argv:
   for key in [1,0]:
    report[str(key)]=run(b,key)
   report['rig']=rig_checks(b)
  b.close()
 suffix='-rig' if '--rig' in sys.argv else '-geometry' if '--geometry'in sys.argv else ''
 (D/('street15-tests'+suffix+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
 print('PASS',flush=True)
