"""Measure actual animation callbacks, including the HUD, traffic and vehicles.
The GPU is fenced at the end of the interval only. Do not quote CPU submission speed as frame rate."""
from lab import *
import os,subprocess
name=sys.argv[1];args=sys.argv[2:];results={}
width=int(os.getenv('XM_W','1440'));ms=int(os.getenv('XM_SAMPLE','4200'))
height=round(width*9/16);gpu=int(os.getenv('XM_GPU','1'))
if not args:args=['sun:2','rain:2','car:2','park:2','rose11:2','sun:3','sun:1','sun:0']
with sync_playwright()as pw:
 b=chrome(pw);pg=start(b,width,height,gpu)
 try:
  ev=pg.evaluate
  for i,test in enumerate(args):
   k,q,*limit=test.split(':');q=int(q)
   if k!='car' and k not in SHOTS:raise ValueError('Unknown view '+k)
   ev("""n=>{const e=$("cap11");e.value=String(n);e.dispatchEvent(new Event("change"))}""",int(limit[0]) if limit else 0)
   ev("q=>{idleRide11();last7=Infinity;quality11(q);rig11.third=false}",q)
   to(pg,'sun'if k=='car'else k,'' if k!='car' else "mode11('car');rig11.third=false;",8)
   move=k in ['sun','rain','car','rose11','night','lane','home','park','bank','alley','plant','oldDoor']
   info=ev("""async ({move,duration})=>{
    let times=[],cpu=[],sub=[],draws=[],wrap=draw,frame=0,prev,start;
    let samples=[],origin=[cx,cy,cz],shift=heading;
    last7=performance.now();let number=0,gap=0;
    draw=()=>{
     let t=performance.now();wrap();let end=performance.now();
     if(start&&t-start>=0&&(!prev||t-prev>.24)){if(prev)times.push(t-prev);cpu.push(end-t);draws.push(wg7?.info()?.[2]||0);prev=t}
    };
    keys5.add(move?'w':'arrowleft');
    await new Promise(resolve=>{
     function run(t){
      if(!start)start=t+750;
      // Let the game handle keyboard yaw and frame pacing. No forced draws.
      if(t-start>=0)number++;
      if(t-start<duration)requestAnimationFrame(run);else resolve()
     }
     requestAnimationFrame(run)
    });
    const mid=performance.now();draw=wrap;keys5.clear();
    if(active7)await wg7.queue.onSubmittedWorkDone();else gl.finish();
    const end=performance.now();
    return {origin,end:[cx,cy,cz],yaw:heading-shift,limit:budget11.cap,times,cpu,draws,rAF:number,wall:mid-start,gpuWait:end-mid,sub:wg7?.info(),dims:[canvas.width,canvas.height],plants:window.forestStats11,
     live:live7,ultra:ultra11,health:healthMap(),jsMB:performance.memory?.usedJSHeapSize/1e6,mode:motionMode11(),error:fail7}
   }""",dict(move=move,duration=ms))
   a=info['times'];pct=lambda vals,r:round(sorted(vals)[max(0,round(r*(len(vals)-1)))],2)
   if not a:raise RuntimeError((test,info['mode'],info['error']))
   info.update(fps=round(len(a)*1000/sum(a),1),p50=pct(a,.5),p95=pct(a,.95),cpu95=pct(info['cpu'],.95),draw50=pct(info['draws'],.5),dist=round(math.dist(info['origin'],info['end']),1))
   print(test,*(str(info[k])for k in ('dims','fps','p50','p95','cpu95','draw50','dist','mode','health')),flush=True)
   results[test]=info
   (D/(name+'.json')).write_text(json.dumps(results,indent=1),encoding='utf8')
   assert not info['error'] and not any(info['health'][4:]),(test,info['error'],info['health'])
 finally:b.close()
 if pg.errors_lab:raise RuntimeError(pg.errors_lab[:3])
