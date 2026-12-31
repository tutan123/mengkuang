"""Playwright: board with K, cycle the three passenger cameras and hail return."""
from lab import *
tag=sys.argv[1]
with sync_playwright()as pw:
 b=chrome(pw)
 p=start(b,1424,801,int(sys.argv[2]),anchor='view-bus11')
 ev=p.evaluate
 setup(p,True)
 ev("""()=>{
 last7=Infinity;sec7=0;open6('bus11',false);start10(false);minutes7=911;time7();
 setClimate10(0);Object.assign(climate10,target10);climate10.wet=0;
 window.advance11=(n)=>{
   for(let k=0;k<Math.round(n*30);k++){sec7+=1/30;update7(1/30);rig11.idle+=1/30}
   hud11(true);redraw(true)
 };
 advance11(0)
 }""")
 def shot(name,js=''):
  ev('()=>{'+js+';hud11(true);redraw(true)}')
  settle(p)
  ev('async()=>{draw();if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish()}')
  settle(p)
  p.screenshot(path=str(D/f'{tag}-{name}.jpg'),quality=94)
  print(name,ev('[motionMode11(),cx,cy,cz,coach11.view,coach11.unit?.state,coach11.unit?.v,coachContext11()?.label]'),flush=True)
 key=p.keyboard.press
 shot('sign')
 key('k');shot('entry','advance11(.78)')
 assert ev('coach11.aboard')
 key('f')
 shot('seat','advance11(3.05)')
 key('c');shot('right','advance11(9.35)')
 key('c');shot('rear','advance11(7.64)')
 shot('front','coach11.pan=2.872;coach11.tilt=-.232;coachCamera11()')
 shot('high','coach11.pan=1.416;coach11.tilt=.381;coachCamera11()')
 key('c');shot('rain','setClimate10(2);Object.assign(climate10,target10);climate10.wet=.83;advance11(2.79)')
 key('k')
 assert ev('coach11.request')
 shot('alight','advance11(23)')
 assert ev("!coach11.aboard&&motionMode11()==='walk'&&!blocked7(cx,cy,.32)")
 shot('second','heading=-.162;elev=.16')
 shot('end','placeFree11(...coachStop11(2,-1).foot,-.64);start10(false);setClimate10(0);Object.assign(climate10,target10);climate10.wet=0')
 key('k');shot('return','advance11(8)')
 assert ev('coach11.aboard&&coach11.unit.stop.d===-1')
 shot('back','advance11(174)')
 assert ev("!coach11.aboard&&motionMode11()==='walk'&&Math.hypot(cx+124.45,cy+490)<4.5")
 print('PASS',p.errors_lab)
 assert not p.errors_lab,p.errors_lab
 b.close()
