"""Browser regression for both pitch directions and all five shots, live key events, timed integration steps."""
from lab import *
import sys
name=sys.argv[1];gpu=int(sys.argv[2])
with sync_playwright()as pw:
 b=chrome(pw);pg=start(b,1440,810,gpu);setup(pg,True);to(pg,'ball','hud11(true)',6);e=pg.evaluate
 def snap(tag):
  e("async()=>{hud11(true);for(let i=0;i<9;i++)draw(); if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}")
  settle(pg);pg.screenshot(path=str(D/(name+'-'+tag+'.jpg')),quality=96)
 def step(t):
  e("""t=>{for(let n=0;n<Math.round(t*90);n++){
    let dt=1/90;viewTick11(dt);rideTick10(dt);matchTick11(dt);suspension11(dt);update7(dt);sec7+=dt;climate10.clock+=dt
  }}""",t)
 def key(k):pg.keyboard.press(k)
 home=e('[cx,cy,cz,heading,elev,rig11.third]');key('k');step(.33);snap('aim')
 assert e("kick11.state==='aim'")
 probe=[]
 for i,(a,t) in enumerate([('Left',.622),('',.288),('Right',.965),('Left',.426),('Right',.511)]):
  if a:
   pg.keyboard.down('Arrow'+a);step([.864,.47,.625,1.214,.829][i]);pg.keyboard.up('Arrow'+a)
  pg.keyboard.down('k');step(t)
  if i==0:snap('force')
  pg.keyboard.up('k');step(.67)
  if i==0:snap('shoot')
  step(.418)
  if i==0:snap('block')
  step(.597)
  info=e('({v:kick11.v0,aim:kick11.aim,ball:kick11.ball,score:kick11.goals,result:kick11.result})')
  print(i,info,flush=True);probe.append(info)
  step(1.44)
 snap('result')
 assert e("kick11.state==='done' && kick11.index===5 && kick11.history.length===5 && kick11.goals>=1 && kick11.goals<5")
 key('Escape');assert e('[cx,cy,cz,heading,elev,rig11.third]')==home
 to(pg,'standTop',"cx=192;cy=-1103;cz=24.636;hud11(true)",2);pg.locator('#strike11').click();key('c');step(.94);snap('first')
 assert e('kick11.state==="aim"&&kick11.axis<.05')
 bb=pg.locator('#strike11').bounding_box();pg.mouse.move(bb['x']+9,bb['y']+12);pg.mouse.down();step(.48);pg.mouse.up();step(.97);assert e('kick11.state==="flight"');snap('first2')
 key('2');assert e("motionMode11()==='cycle'&&!kick11.state")
 to(pg,'ball');key('k');key('w');assert e("motionMode11()==='walk'&&!kick11.state")
 print('runners',e("people7.filter(p=>p.jog).map(p=>[p.i,p.x,p.y,p.s,blocked7(p.x,p.y,.25)])"))
 print('passes',len(pg.errors_lab),e('healthMap()'))
 assert not pg.errors_lab
 (D/(name+'.json')).write_text(json.dumps(probe,ensure_ascii=False),encoding='utf8')
 b.close()
