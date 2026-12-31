"""Bake the Manhattan garment cuts and face landmark fit using local WebGL2."""
from pathlib import Path
import base64, json, subprocess, sys
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1]
C=R/'cache'/'mh15'
def load(name):return json.loads((C/name).read_text('utf8'))
if __name__=='__main__':
 src=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else R.parent.parent/'Manhattan-'
 cmd=['node',str(R/'tools'/'manhattan15.js'),str(src)]
 subprocess.run(cmd+['--fit'],check=True)
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-gpu','--use-angle=d3d11','--disable-background-networking'])
  p=b.new_page()
  job=load('work.json')
  p.evaluate("""({vs,eyes,lips,neutral})=>{
   const gl=document.createElement('canvas').getContext('webgl2')
   const pr=gl.createProgram()
   function attach(type,s){
    const sh=gl.createShader(type)
    gl.shaderSource(sh,s);gl.compileShader(sh)
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    gl.attachShader(pr,sh)
   }
   attach(gl.VERTEX_SHADER,vs)
   attach(gl.FRAGMENT_SHADER,'#version 300 es\\nprecision highp float;out vec4 c;void main(){c=vec4(.0);}')
   gl.transformFeedbackVaryings(pr,['bakeP','bakeN','bakeC','bakeUV'],gl.INTERLEAVED_ATTRIBS)
   gl.linkProgram(pr)
   if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
   gl.useProgram(pr)
   const loc=s=>gl.getUniformLocation(pr,s)
   gl.uniform4fv(loc('uPupilFit[0]'),eyes)
   gl.uniform4fv(loc('uLipFit[0]'),lips)
   gl.uniform3fv(loc('uNeutral[0]'),neutral)
   gl.enable(gl.RASTERIZER_DISCARD)
   window.fit=({key,n,attr,pose})=>{
    gl.uniform4fv(loc('pattern[0]'),pose)
    const buffers=[]
    for(const [name,[size,data]] of Object.entries(attr)){
     const i=gl.getAttribLocation(pr,name);if(i<0)continue
     const buf=gl.createBuffer();buffers.push(buf)
     gl.bindBuffer(gl.ARRAY_BUFFER,buf)
     gl.bufferData(gl.ARRAY_BUFFER,Uint8Array.from(atob(data),x=>x.charCodeAt(0)),gl.STATIC_DRAW)
     gl.vertexAttribPointer(i,size,gl.FLOAT,false,0,0)
     gl.enableVertexAttribArray(i)
    }
    const target=gl.createBuffer()
    gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,target)
    gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,n*44,gl.STREAM_READ)
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,target)
    gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,n);gl.endTransformFeedback()
    const data=new Uint8Array(n*44)
    gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,data)
    const check=new Float32Array(data.buffer)
    if(gl.getError()!==gl.NO_ERROR||!check.every(Number.isFinite)||!check.some(x=>x>.8))throw Error(key)
    gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null)
    for(const buf of [...buffers,target])gl.deleteBuffer(buf)
    let word=''
    for(let i=0;i<data.length;i+=16384)word+=String.fromCharCode(...data.subarray(i,i+16384))
    return btoa(word)
   }
  }""",job)
  for name in job['tasks']:
   blob=p.evaluate('job=>window.fit(job)',load(name+'.json'))
   (C/(name+'.f32')).write_bytes(base64.b64decode(blob))
  b.close()
 print('Fitted',len(job['tasks']),'Manhattan templates')
 if '--fit-only' not in sys.argv:subprocess.run(cmd+['--build'],check=True)
