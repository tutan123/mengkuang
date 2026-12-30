"""Exercise both baskets in the browser using real keys and pointer, 90 Hz game steps."""
from lab import *
import sys
name=sys.argv[1];gpu=int(sys.argv[2])
with sync_playwright()as pw:
 b=chrome(pw);pg=start(b,1440,810,gpu);setup(pg,True)
 to(pg,'court',"sceneDate11(false,false);cx=-78.327;cy=-567.424;cz=surface7(cx,cy)[0]+1.65;heading=-.248;elev=-.063;minutes7=945;time7();hud11(true);kickHUD11()",8)
 e=pg.evaluate
 def snap(tag):
  e("async()=>{hud11(true);for(let i=0;i<9;i++)draw(); if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}")
  settle(pg);pg.screenshot(path=str(D/(name+'-'+tag+'.jpg')),quality=96)
 def step(t):
  e("""t=>{for(let n=0;n<Math.round(t*90);n++){
    let dt=1/90;viewTick11(dt);rideTick10(dt);matchTick11(dt);hoopTick11(dt);suspension11(dt);update7(dt);sec7+=dt;climate10.clock+=dt
  }}""",t)
 def key(k):pg.keyboard.press(k)
 def home():return e('[cx,cy,cz,heading,elev,rig11.third]')
 def shot():return e('({p:hoops11.phase,power:hoops11.power,aim:hoops11.aim,score:hoops11.points,where:hoops11.pos,made:hoops11.scored,board:hoops11.board,rim:hoops11.rim,result:hoops11.result})')
 m=home();snap('ready')
 print('initial',m,e('[hoopZone11(),active7,fail7,fused,DISTRICT11.basket,healthMap()]'),flush=True)
 key('k');step(.33);snap('aim');assert e("hoops11.phase==='aim'")
 info=[]
 for i,t in enumerate([.656,.768,.646,.283,.656]):
  drift=e('hoops11.aim')
  if drift:
   aa='Arrow'+('Right' if drift>0 else 'Left');pg.keyboard.down(aa);step(abs(drift)/.14872);pg.keyboard.up(aa)
  pg.keyboard.down('k');step(t)
  if i==0:snap('force')
  pg.keyboard.up('k');step(.289)
  if i==0:snap('shoot')
  step(.462)
  if i in [0,2]:snap('flight'+str(i))
  step(.695)
  if i==0:snap('net')
  step(.641)
  info.append(shot());print(i,info[-1],flush=True)
  step(1.01)
 snap('result')
 assert e("hoops11.phase==='done' && hoops11.index===5 && hoops11.shots.length===5 && hoops11.goals>=1 && hoops11.goals<5")
 print(e('hoops11.shots'))
 key('Escape');assert home()==m
 e("cx=-87;cy=-570;cz=surface7(cx,cy)[0]+1.65;heading=3.065;kickHUD11();redraw(true)")
 pg.locator('#strike11').click();key('c');step(.21);snap('first')
 assert e('hoops11.phase==="aim"&&hoops11.s===-1')
 bb=pg.locator('#strike11').bounding_box();pg.mouse.move(bb['x']+9,bb['y']+12);pg.mouse.down();step(.656);pg.mouse.up();step(.88)
 assert e("hoops11.phase==='air'");snap('first2')
 step(.97);assert e("hoops11.scored")
 key('2');assert e("motionMode11()==='cycle'&&!hoops11.phase")
 key('1');step(.1);key('k');assert e("hoops11.phase==='aim'");key('w');assert e("motionMode11()==='walk'&&!hoops11.phase")
 e("sceneDate11(true,true)")
 assert e('!hoopZone11()')
 print('passes',len(pg.errors_lab),e('healthMap()'))
 assert not pg.errors_lab
 (D/(name+'.json')).write_text(json.dumps(info,ensure_ascii=False),encoding='utf8')
 b.close()
