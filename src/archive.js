
main().catch(failure);




(()=>{
const modal=$('immersive'),c=$('sphere'),state=$('loading360');
let g,P,t,yaw=0,pitch=0,fov=64,spot='',current='',drag=null;
const cache={},views={air:[.56,-.53,59],axis:[-.02,.095,56],alley:[-.265,.068,61],back:[2.92,.045,62]};
function boot(){
 g=c.getContext('webgl2',{alpha:false,depth:false,antialias:false});
 if(!g)throw Error();
 P=g.createProgram();
 for(const [stage,source]of [[g.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(uv,0.,1.);}`],[g.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;uniform vec4 lens;uniform sampler2D panorama;out vec4 color;
 void main(){
   vec3 d=normalize(vec3(uv.x*lens.x,uv.y*lens.y,1.));
   float z=d.z*cos(lens.w)-d.y*sin(lens.w);
   float y=d.y*cos(lens.w)+d.z*sin(lens.w);
   vec2 p=vec2(.5+(atan(d.x,z)+lens.z)/6.2831853,.5-asin(clamp(y,-1.,1.))/3.14159265);
   color=textureLod(panorama,p,0.);
 }`]]){
  const sh=g.createShader(stage);g.shaderSource(sh,source);g.compileShader(sh);
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(P,sh)
 }
 g.linkProgram(P);g.useProgram(P);t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
 for(let [k,v]of [[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
}
function draw360(){
 if(!g||!modal.open||current!==spot)return;
 let s=Math.min(2,devicePixelRatio||1,3840/c.clientWidth),w=Math.round(c.clientWidth*s),h=Math.round(c.clientHeight*s);
 if(!w||!h)return;
 if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
 let y=Math.tan(fov*Math.PI/360)/Math.max(1,.89*h/w);
 g.uniform4f(g.getUniformLocation(P,'lens'),y*w/h,y,yaw,pitch);g.drawArrays(g.TRIANGLES,0,3);
}
function error360(){state.hidden=false;state.textContent='全景加载失败。可点击右上方“展开图”直接查看。'}
function show(k,img){
 if(k!==spot)return;
 try{
 if(!g)boot();
 if(img.width>g.getParameter(g.MAX_TEXTURE_SIZE)){
   const small=document.createElement('canvas');small.width=4096;small.height=2048;small.getContext('2d').drawImage(img,0,0,4096,2048);img=small;
 }
 g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,img);
 current=k;state.hidden=true;c.style.opacity=1;draw360()
 }catch(e){error360()}
}
window.panoReady=(k,data)=>{
 let im=new Image();im.onload=()=>{cache[k]=im;show(k,im)};im.onerror=error360;im.src=data;
};
function open(k){
 if(!modal.open)modal.showModal();
 spot=k;[yaw,pitch,fov]=views[k];$('flat360').href='../v5/review/360-'+k+'.jpg';
 for(let e of modal.querySelectorAll('[data-spot]'))e.classList.toggle('on',e.dataset.spot===k);
 if(cache[k]){show(k,cache[k]);return}
 state.textContent='加载 6K 全景…';state.hidden=false;c.style.opacity=.2;
 let s=document.createElement('script');s.src='data/v5/pano-'+k+'.js';s.onload=()=>s.remove();s.onerror=error360;document.head.append(s);
}
for(let e of modal.querySelectorAll('[data-spot]'))e.onclick=()=>open(e.dataset.spot);
$('enter360').onclick=()=>open(mode5==='now'?'air':mode5);
$('exit360').onclick=()=>{modal.close();if(spot!==mode5)view5(spot)};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
c.onpointermove=e=>{
 if(!drag)return;
 let factor=fov*.01745/c.clientHeight;
 yaw-=(e.clientX-drag[0])*factor;pitch=clamp(pitch+(e.clientY-drag[1])*factor,-1.48,1.48);
 drag=[e.clientX,e.clientY];draw360()
};
c.onpointerup=c.onpointercancel=()=>drag=null;
c.onwheel=e=>{e.preventDefault();fov=clamp(fov+e.deltaY*.038,28,91);draw360()};
new ResizeObserver(draw360).observe(c);
})();
