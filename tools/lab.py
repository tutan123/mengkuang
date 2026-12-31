"""Deterministic local Playwright renders + bench. No images spliced into the viewport."""
import sys,json,statistics,math,time,argparse
from pathlib import Path
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1]
D=R/'review'
D.mkdir(exist_ok=True)
SHOTS={
 'officeH11':'officeH11 walk 1 864','porchH11':'porchH11 walk 1 864','court82':'court82 walk 4 730','belt11':'belt11 walk 1 904',
 'steam':'steam11 walk 0 824','mainGate':'fold11 walk 0 786','steamSky':'engineAir11 drone 0 876','loft':'warehouse11 drone 0 914','p32':'warehouse11 drone 0 920','p38':'depot drone 0 887','p54':'yard8 drone 0 875','yardwalk':'station11 walk 0 873','railNight':'station11 walk 2 1123','railside':'steel11 walk 0 658','switches':'cargo11 walk 0 547','smith':'repair11 walk 0 838',
 'motor':'row10 motor 0 864','mrain':'row10 motor 2 1179','mtail':'row10 motor 0 910','mside':'row10 motor 0 810','mfront':'row10 motor 0 510','stop':'bus11 walk 0 790','plinth':'gStone11 walk 0 905','palace':'palace11 walk 0 864','porch':'porch11 walk 0 761','estate':'oldAir11 drone 0 835','square':'plazaAir11 drone 0 853',
 'rose11':'rose11 walk 0 855','brickSky':'bankSky11 drone 0 914','bank':'oldBank11 walk 0 849','oldDoor':'courtyard11 walk 0 831','alley':'blueLane11 walk 0 946','duo':'twins11 walk 0 917','mill':'millSky11 drone 0 843','avenue':'eastShop11 walk 0 832','courtSky':'westCourt11 drone 0 835','plant':'millApron11 walk 0 864',
 'airStand':'stand8 drone 0 526','ball':'stadium11 walk 0 586','standTop':'standTop11 walk 0 856','plantSide':'plantLane11 walk 0 838',
 'panel':'plantPan11 drone 0 871','fac':'officeView11 walk 0 835','fac2':'worksView11 walk 0 813','fac3':'westOffice11 drone 0 864',
 'wing':'wing11 drone 0 552','undergate':'grille11 walk 0 645','blossom':'stoneWing11 walk 0 559','recess':'shade11 walk 1 921','court':'park11 walk 0 596',
 'fan':'fan11 drone 0 566','truss':'headframe11 drone 0 602','factory':'plaza11 drone 0 883','steps':'terrace11 drone 0 552','head':'derrick11 walk 0 883','park':'park11 walk 0 529',
 'lane':'row10 walk 0 910','sun':'row10 bike 0 900','noon':'row10 bike 0 712',
 'south':'south10 walk 1 760','school':'arcade10 walk 0 558','home':'flats10 walk 0 905',
 'yard':'commune10 walk 0 942','tower':'street walk 0 834','rain':'row10 bike 2 942',
 'blue':'row10 bike 4 1098','dusk':'row10 walk 0 1045','night':'row10 bike 2 1200',
 'fog':'row10 walk 3 462','low':'row10 walk 4 545','air':'bazaar drone 0 875',
 'rail':'freight drone 0 555','hill':'field drone 1 880','air2':'orbit drone 0 975',
 'hall':'front walk 0 866','town':'depot drone 0 600','arch':'brick10 walk 0 839',
 'stall':'row10 walk 0 753','marker':'row10 walk 0 800','canopy':'row10 walk 0 501','climb':'row10 walk 0 900','stairs':'foot walk 0 777','ramp':'foot walk 0 778','above':'orbit drone 0 779','hospital':'clinic10 walk 0 481','white':'white10 walk 1 860','bikes':'lane10 walk 0 835'}
def chrome(pw):
 return pw.chromium.launch(channel='chrome',headless=True,args=['--enable-gpu','--use-angle=d3d11','--disable-background-networking','--mute-audio','--disable-renderer-backgrounding'])
def start(b,w,h,gpu=1,page='index.html',anchor='cycle10',v7=False):
 pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=1)
 pg.set_default_timeout(35000)
 pg.errors_lab=[]
 def issue(e):
  if len(pg.errors_lab)<4:print(str(e)[:550],flush=True)
  pg.errors_lab.append(str(e)[:330])
 pg.on('pageerror',issue);pg.on('console',lambda m:issue(m.text) if m.type=='error' or 'validat' in m.text.lower() or 'GL_INVALID_' in m.text else None)
 st=time.perf_counter()
 pg.goto(((R.parent/'v7' if v7 else R)/page).as_uri()+'?gpu='+str(gpu)+'#'+anchor)
 pg.wait_for_function('()=>ready&&(!location.search.endsWith("1")||active7||fail7)')
 err=pg.evaluate('fail7')
 assert not err,err
 print('startup',round(time.perf_counter()-st,2),pg.evaluate('[wg7?.info(),healthMap(),canvas.width,canvas.height]'),flush=True)
 return pg
def settle(pg):
 pg.wait_for_function('()=>!dirty&&healthMap().slice(2).every(x=>x===0)')
 pg.evaluate('async()=>{if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}')
def setup(pg,hud=False,q=2):
 ev=pg.evaluate
 if not hud and not ev("document.body.classList.contains('frame7')"):pg.keyboard.press('f')
 ev("""([q,hud])=>{last7=Infinity;if(!hud)$('leave7').style.opacity='0';
 if(quality7!==q){$('quality7').selectedIndex=quality7=q;resize()}}""",[q,hud])
 settle(pg)
def to(pg,k,extra='',warm=2):
 pg.evaluate("""([site,mode,w,t,more])=>{
  keys5.clear();open6(site,false);if(free7())start10(mode==='bike'||mode==='motor',mode==='motor');
  setClimate10(+w);minutes7=+t;time7();Object.assign(climate10,target10);climate10.wet=typeof wetness11==='function'?wetness11(climate10.rain):Math.min(1,1.4*climate10.rain);
  sec7=1;traffic7.slice(0,5).forEach((o,i)=>{o.x=[-392,-331,-310,-289,-319][i];o.y=center7(o.x)-o.dir*1.61;if(typeof roadLanes11!=="undefined"&&roadLanes11[o.route11]){o.m=nearestLane11(roadLanes11[o.route11],o.x,o.y)[0];snapLane11(o)}});
  window.h10=heading;window.e10=elev;if(more)(0,eval)(more);redraw(true)
 }""",SHOTS.get(k,k if ' ' in k else 'row10 walk 0 837').split()+[extra])
 settle(pg)
 pg.evaluate("""async n=>{for(let i=0;i<n;i++){draw();if(active7&&i%4===3)await wg7.queue.onSubmittedWorkDone()}if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}""",warm)
 settle(pg)
def measure(pg,n):
 return pg.evaluate("""async n=>{
  const r=[],cpu=[];let begin=performance.now();
  for(let j=0;j<n;j++){
   const a=performance.now();sec7+=1/60;climate10.clock+=1/60;update7(1/60);heading=h10+.11*Math.sin(j*.132);dirty=true;draw();
   const b=performance.now();cpu.push(b-a);
   if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish();
   r.push(performance.now()-a)
  }
  return {ms:r,cpu:cpu,avg:n*1000/(performance.now()-begin),width:canvas.width,height:canvas.height,info:wg7?.info()}
 }""",n)
def lab():
 ps=argparse.ArgumentParser()
 ps.add_argument('prefix');ps.add_argument('shots',nargs='*',default=['lane','sun','school','home','south','tower','rain','night','air','rail'])
 for k,v in [('width',1440),('gpu',1),('bench',0),('warm',2),('q',2)]:ps.add_argument('--'+k,type=int,default=v)
 for k in ('v7','hud'):ps.add_argument('--'+k,action='store_true')
 ps.add_argument('--extra',default='')
 a=ps.parse_args()
 with sync_playwright()as pw:
  b=chrome(pw)
  pg=start(b,a.width,int(a.width*9/16),a.gpu,v7=a.v7)
  setup(pg,a.hud,a.q)
  log={}
  for k in a.shots:
   pg.evaluate('k=>window.labShot11=k',k);to(pg,k,a.extra,a.warm)
   out=D/(a.prefix+'-'+k.split()[0]+'.jpg')
   pg.screenshot(path=str(out),quality=96)
   print(k,pg.evaluate('[spot6,active7,fail7,cx,cy,cz,elev,heading,wg7?.info(),healthMap()]'),flush=True)
   assert pg.evaluate('!fail7&&Number(active7)==='+str(a.gpu))
   assert not pg.errors_lab,pg.errors_lab[:2]
   if a.bench:
    p=measure(pg,a.bench);log[k]=p
    print('GPU sync',round(p['avg'],2),'median ms',round(statistics.median(p['ms']),2),'cpu',round(statistics.median(p['cpu']),2),flush=True)
    (D/(a.prefix+'-perf.json')).write_text(json.dumps(log,indent=1),encoding='utf8')
  b.close()
if __name__=='__main__':lab()
