"""Both directions, real keyboard/touch switch, gain and pitch automation, survey, seven new entry views."""
from lab import *
name=sys.argv[1];gpu=int(sys.argv[2])
with sync_playwright()as pw:
 b=chrome(pw);pg=start(b,1440,810,gpu);setup(pg,True);e=pg.evaluate
 def snap(tag):
  e("async()=>{hud11(true);for(let i=0;i<7;i++)draw(); if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}")
  settle(pg);pg.screenshot(path=str(D/(name+'-'+tag+'.jpg')),quality=95)
 def key(k):pg.keyboard.press(k)
 e("live7=true")
 to(pg,'steam11 walk 0 814','hud11(true)',5);snap('steam')
 assert e('railContext11()?.key')=='h'
 key('h');pg.wait_for_function("audio11.on&&audio11.ring>0")
 print('whistle',e('[audio11.ring, audio11.ctx.state]'))
 for tag in ['railgate11','lifting11','eastStore11','level11','viaduct11']:
  to(pg,tag+' walk 0 831','hud11(true)',4)
  print(tag,e('[cx,cy,cz,blocked7(cx,cy,.31),railContext11()?.label,trainPass11?.u]'))
  assert e("(!blocked7(cx,cy,.31)&&!fail7)")
  snap(tag)
 e("trainClock11=35;draw();hud11(true)")
 assert e('railContext11()?.action!==undefined')
 key('k')
 print('armed',e('[trainClock11,railContext11()?.label]'))
 assert e('trainClock11<4')
 for c,tag in [(1.04,'out'),(4.676,'cross'),(7.24,'tail'),(19.1,'return')]:
  e('c=>{trainClock11=c;draw();soundTick11();hud11(true)}',c);snap(tag)
  g=e("[trainPass11?.dist,trainPass11?.forward,railContext11()?.label,audio11.railBass.gain.gain.value,audio11.railPitch.flt.frequency.value,audio11.railPan.pan.value]")
  print(tag,g)
  assert e("trainPass11!==null&&trainPass11.forward==="+str(1 if c<12 else -1))
  if tag=='cross':assert g[3]>.015
 e("trainClock11=40;draw();hud11(true)");pg.locator('#strike11').click()
 assert e("trainClock11<4")
 key('l');assert e('!audio11.on')
 key('m');snap('topo')
 e("centerChart11(-1650,-560,.586)");snap('railchart');key('Escape')
 for tag in ['speedAir11','trainAir11','bridgeSouth11','gateAir11','craneAir11','railEast11']:
  to(pg,tag+' air 0 837','trainClock11=4.667;hud11(true)',6);snap(tag)
  print(tag,e('[spot6,active7,fail7,trainPass11?.dist,$("source8").getAttribute("href")]'))
  assert e("!fail7&&$('source8').getAttribute('href')!=='#'")
 b.close()
