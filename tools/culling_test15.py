"""Same-tick full-fleet vs two independent view cones. No production changes."""
from lab import *
from PIL import Image
import io,re
import numpy as np
folder=R/'cache';folder.mkdir(exist_ok=True)
js=folder/'culling15.js';page=folder/'culling15.html'
view=(R/'map/view.js').read_text(encoding='utf8')
html=(R/'index.html').read_text(encoding='utf8')
# Lock the eight-sample jitter sequence and disable the previous sample for
# both images to avoid conflating a new time sample with missing geometry.
view=view.replace('function renderGPU7(update){','function renderGPU7(update){tick11=0;prev11=null;')
view=view.replace('function carCone15(x,y,z,angle,tilt,aspect,lens){','function carCone15(x,y,z,angle,tilt,aspect,lens){if(window.allCars15)return ()=>true;')
mark='function fleetBuild11(){'
assert view.count(mark)==1
view=view.replace(mark,"""window.count15=()=>[trafficDraw11,trafficRear15,trafficCast15].map(l=>l.reduce((s,[id,b,n])=>s+(id<wheelInfo11.length?n:0),0));
"""+mark)
js.write_text(view,encoding='utf8')
page.write_text(re.sub('src="map/view[.]js[^"]*"','src="cache/culling15.js"',html.replace('<head>','<head><base href="../">')),encoding='utf8')
result=[]
try:
 with sync_playwright()as pw:
  b=chrome(pw)
  for gpu in [1,0]:
   p=start(b,1232,693,gpu,page='cache/culling15.html',anchor='view-corner11')
   setup(p,False);ev=p.evaluate
   for name,site,extra in [
     ('east','corner11 walk 0 858',''),
     ('west','stroll15 walk 0 858',''),
     ('rain','stroll15 walk 2 927',''),
     ('night','stroll15 walk 2 1167',''),
     ('ride','sun','rig11.third=true;rig11.orbit=2.08;'),
     ('car','sun',"mode11('car');rig11.third=false;"),
     ('turn','sun',"mode11('car');rig11.third=false;rig11.orbit=.93;"),
     ('mirror','motor','rig11.orbit=-.39;')]:
    to(p,site,'rig11.third=false;rig11.orbit=0;rig11.suspension=null;'+extra,4)
    def shot(full):
     ev("""full=>{window.allCars15=full;redraw(true)}""",full)
     settle(p)
     ev("""async()=>{for(let i=0;i<3;i++)draw();if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}""")
     settle(p)
     return np.asarray(Image.open(io.BytesIO(p.screenshot())).convert('RGB'),'i2'),ev('count15()')
    a,alln=shot(True);d,cut=shot(False)
    err=np.max(np.abs(a-d),axis=2)
    row={'gpu':gpu,'shot':name,'all':alln,'culled':cut,'max':int(err.max()),'changed':int((err>0).sum()),'mean':round(float(err.mean()),8)}
    result.append(row);print(row,flush=True)
    assert cut[2]==alln[2] and 0<cut[0]<=alln[0] and cut[1]<=alln[1]
    if name in ('car','turn','mirror'):assert cut[1]>0
    assert not p.errors_lab,p.errors_lab
   p.close()
  b.close()
 (D/'culling15.json').write_text(json.dumps(result,indent=2),encoding='utf8')
 assert all(d['mean']<.002 and d['changed']<1000 for d in result)
 print('PASS')
finally:
 js.unlink(missing_ok=True);page.unlink(missing_ok=True)
