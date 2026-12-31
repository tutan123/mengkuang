"""Use local Chrome to test the cockpit in WebGL (0) or WebGPU (1)."""
import base64,sys
from lab import *
with sync_playwright() as pw:
 b=chrome(pw);p=start(b,1440,810,int(sys.argv[1]) if len(sys.argv)>1 else 0,anchor='cycle10')
 ev=p.evaluate;key=p.keyboard.press
 setup(p,True);to(p,'sun','rig11.third=false;rig11.orbit=0;ride10.v=4.7;ride10.odometer=7.84;rig11.spin=.971;',4)
 def shot(name):
  p.wait_for_timeout(340)
  p.screenshot(path=str(D/f'map13-{name}.jpg'),quality=93)
 def state():
  return ev("[movingMap13.stats.north,movingMap13.stats.zoom,$('mini11').classList.contains('big'),$('atlas11').open,nav11.target?.title,healthMap(),fail7]")
 print('initial',state(),flush=True)
 assert ev("MHRide13.units.length===25&&rig11.frame.cockpit13[0].length===16")
 ev("()=>{elev=.361;ride10.steer=-.48;redraw(true)}")
 settle(p)
 def tap(name):
  a=ev("n=>cycleControls13().find(h=>h.id===n)",name)
  assert a and 0<a['x']<1440 and 0<a['y']<810,(name,a)
  p.mouse.click(a['x'],a['y'])
 print('cockpit',ev('cycleControls13()'))
 shot('cockpit')
 tap('+');assert state()[1]==1
 tap('-');assert state()[1]==0
 tap('bell');assert ev("ride10.bell13>0")
 tap('map');assert state()[3]
 key('Escape')
 p.wait_for_timeout(250)
 assert not state()[3]
 q=ev("cycleControls13().find(h=>h.id==='map')")
 p.mouse.move(q['x'],q['y']);p.mouse.down();p.mouse.move(q['x']+22,q['y']+16,steps=4);p.mouse.up()
 assert not state()[3]
 ev("()=>{elev=e10;ride10.steer=0;rig11.orbit=0;redraw(true)}")
 settle(p)
 key('o');key('y');key('-');shot('north')
 assert state()[:3]==[True,-1,True],state()
 p.locator('#mini-zoom button').nth(1).click()
 p.locator('#mini-north').click()
 assert state()[:3]==[False,0,True],state()
 p.locator('#mini-open').click()
 assert state()[3]
 p.locator('#query11').fill('湘鹤医院')
 p.locator('#sites11 button').first.click()
 shot('atlas')
 p.locator('#goCard11 button').first.click()
 print('route',state(),flush=True)
 if not state()[4]:
  print(ev("[...$('goCard11').querySelectorAll('button')].map(b=>[b.textContent,b.id])"))
  raise AssertionError('target missing')
 ev('()=>{ride10.v=4.7;instrumentUpdate11();hud11(true);redraw(true)}')
 settle(p);shot('route')
 (D/'instruments13.png').write_bytes(base64.b64decode(ev("instruments11.screen.toDataURL().split(',')[1]")))
 p.locator('#mini-size').click()
 key('w')
 for w,h in [(1366,768),(1024,640),(390,844),(844,390),(1440,810)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(150)
  ev('()=>{hud11(true);redraw(true)}')
  shot(str(w))
  print(w,ev("['mini11','route11','modes11','odo11','actions11'].map(id=>{let r=$(id).getBoundingClientRect();return [id,...[r.x,r.y,r.width,r.height].map(Math.round)]})"),flush=True)
 key('c');p.wait_for_timeout(300);assert ev('rig11.third')
 key('c');key('1');p.wait_for_timeout(250);assert ev("motionMode11()==='walk'")
 key('2');key('h');p.wait_for_timeout(250)
 assert ev("motionMode11()==='cycle'&&ride10.bell13>0")
 key('5');p.wait_for_timeout(300);shot('moped')
 key('3');p.wait_for_timeout(300);shot('car')
 assert ev('cycleControls13().length===0')
 print(state(),p.errors_lab)
 assert not p.errors_lab and not any(state()[5][4:])
 b.close()
