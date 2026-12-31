"""Playwright checks at the actual pharmacy entrance, with the production renderers."""
from lab import *
import io
from PIL import Image, ImageChops

def run14(browser,gpu):
    p=start(browser,1440,810,gpu,anchor='view-corner11')
    ev=p.evaluate
    setup(p,False)
    assert ev('DISTRICT11.ranges.filter(r=>r[6]===4).length===1 && !SIX.ranges.some(r=>r[3]===3474546)')
    out={'backend':'WebGPU' if gpu else 'WebGL'}
    shot='shop14-'+str(gpu)+'-'
    for label,x,y,angle,tilt,weather,tm,lens in [
        ('front',-321,-493,-.28,-.189,0,858,1.13),
        ('door',-312.71,-493.79,-.197,-.086,0,828,1.05),
        ('side',-308.62,-493.58,-.85,-.009,1,804,.989),
        ('rain',-315.11,-493.21,-.211,-.097,2,1142,1.08),
        ('shoe',-309.57,-497.19,-.088,-.065,0,871,1.)]:
        to(p,f'corner11 walk {weather} {tm}',f'rig11.third=false;rig11.orbit=0;cx={x};cy={y};cz=surface7(cx,cy)[0]+1.66;heading={angle};elev={tilt};rig11.zoom={lens};rig11.suspension=null;rig11.lean=0',6)
        live=ev('()=>[blocked7(cx,cy,.29),hitsCar11(cx,cy,.265),healthMap().slice(2).every(n=>n===0),fail7]')
        print(shot+label,live,flush=True)
        assert live==[False,False,True,''],live
        p.screenshot(path=str(D/(shot+label+'.jpg')),quality=94)
        if label=='side':
            rgb=lambda:Image.open(io.BytesIO(p.screenshot())).convert('RGB')
            after=rgb()
            ev('()=>{const g=DISTRICT11.ranges.find(r=>r[6]===4);window.removed14=g[4];g[4]=0; redraw(true)}')
            settle(p)
            before=rgb()
            ev('()=>{DISTRICT11.ranges.find(r=>r[6]===4)[4]=window.removed14; delete window.removed14;redraw(true)}')
            settle(p)
            delta=ImageChops.difference(before,after).convert('L')
            out['pane_pixels']=sum(delta.histogram()[5:])
            assert out['pane_pixels']>1200,out
        if label=='door':
            out['walk']=ev("""()=>{
              const x=cx,y=cy,z=cz;roam7(6.99,0);
              const at=[cx,cy,cz];
              const stops=blocked7(cx+.36,cy,.29);
              roam7(-3.6,0);
              return {start:[x,y,z],at,stops,back:[cx,cy,cz]}
            }""")
            walk=out['walk']
            print(walk,flush=True)
            assert walk['stops'] and walk['at'][0]-x>4.4 and walk['back'][0]<walk['at'][0]-3.4
        if label=='front':
            ev('()=>{h10=heading; e10=elev}')
            stats=measure(p,36)
            out['mean_ms']=round(statistics.mean(stats['ms']),3)
            out['median_ms']=round(statistics.median(stats['ms']),3)
    assert not p.errors_lab,p.errors_lab
    p.close()
    print(out,flush=True)
    return out

if __name__=='__main__':
    with sync_playwright() as pw:
        b=chrome(pw)
        try:
            report=[run14(b,i) for i in (list(map(int,sys.argv[1:])) or [1,0])]
            (D/'shop14.json').write_text(json.dumps(report,indent=2))
        finally:b.close()
