"""Compile offline scripts. No server, external module loader or CDN."""
from pathlib import Path
import json,subprocess
R=Path(__file__).resolve().parents[1];src=R/'src'
def read(f):return (src/f).read_text(encoding='utf-8-sig')
def publish(p,s):
 dst=R/p
 tmp=dst.with_suffix(dst.suffix+'.building')
 tmp.write_text(s,encoding='utf8')
 tmp.replace(dst)
modules='third_party/mh_quality third_party/mh_hoopPhysics main sun optics shaders visibility scene stream garden fleet people15 skeleton coach_draw trains actors contact device render controls boot gis places drone collision traffic coach city input ride motion archive navigation sidewalks relief chart mini13 instruments icons rails audio travel excursion notebook compare basketball athletics deck'.split()
# Reference stills may be restored locally by stem. They are never bundled.
pictures={p.stem:'sources/'+p.name for p in sorted((R/'sources').glob('*.jpg'))}
(R/'map').mkdir(exist_ok=True)
js='"use strict";const FRAMES11='+json.dumps(pictures,ensure_ascii=False)+';\n'
if (R/'assets/pavement.js').exists():
 js+=(R/'assets/pavement.js').read_text(encoding='utf8')
 js+=f"const linksFresh11=WALKABLE11.asset==={json.loads((R/'assets/mesh.json').read_text())['blender_bytes']};\n"
js+='\n'.join(read(k+'.js')for k in modules).replace('// INCLUDE rigid.glsl',read('rigid.glsl'))
def shader(f):
 import re
 return re.sub(r'// INCLUDE ([\w.]+)',lambda m:shader(m[1]),read(f))
wg='\n'.join('const '+k+'='+json.dumps(shader(f+'.wgsl'))+';'for k,f in [
 ('WORLD7','world'),('RESOLVE7','resolve'),('CLOUD11','cloud'),('FILM11','film'),('MASK11','contact')])
subprocess.run(['node','--check'],input=js.encode('utf8'),check=True)
publish('map/view.js',js)
publish('map/gpu.js',wg)
html=read('play.html').replace('<!-- NOTEBOOK -->',read('notebook.html')).replace('</main>', read('deck.html')+'\n</main>').replace('<script src="map/view.js">','<style>\n'+read('deck.css')+read('notebook.css')+'\n</style>\n<script src="map/view.js">')
# Use the content digest so Pages clients don't mix old geometry with new logic.
import hashlib,re
def stamp(m):
 path=m[1]
 digest=hashlib.sha256((R/path).read_bytes()).hexdigest()[:12]
 return f'src="{path}?v={digest}"'
html=re.sub(r'src="((?:assets|map)/[a-zA-Z0-9_.-]+[.]js)"',stamp,html)
# Warm the nearest introductory chunks while the base survey is downloading.
warm=[p for p in json.loads(read('home11.json')) if (R/p).is_file()]
script=read('online11.js').replace('/*WARM*/[]',json.dumps(warm)).replace('/*TOTAL*/0',str(html.count('<script src=')))
html=html.replace('<script src=', '<script>'+script+'</script><script src=',1)
publish('index.html',html)
print('Built V8',len(js),len(wg))
