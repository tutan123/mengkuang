'use strict';
const $=id=>document.getElementById(id), canvas=$('gl'), loadBox=$('loading'), PI=Math.PI, rad=PI/180;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const B=FIELD.info, ids=new Map(B.map((r,i)=>[r[0],i])), defaultID='HL-D7EA8A0BE';
const filters=[r=>true,r=>r[12].some(x=>x.startsWith("主路")),r=>r[14],r=>r[13]>5,r=>r[12].includes("狭长待核"),r=>r[19]>0,r=>DETAIL[0][r[0]]>0,r=>!DETAIL[0][r[0]],r=>REGISTER[r[0]].some(Boolean),r=>REGISTER[r[0]][2]>0,r=>REGISTER[r[0]][3]>0,r=>!REGISTER[r[0]].some(Boolean)];
let list=B,selected=ids.get(location.hash.slice(1).toUpperCase())??ids.get(defaultID);
let cx=-335,cy=-526,cz=0,span=490,heading=.48,elev=36*rad,pan=false;
const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,preserveDrawingBuffer:true});
const parked11=[],drive11={active:false,visible:false,angle:0,v:0,body:0,color:3,dist:0,turn:0,brake:false};
let ultra11=false;
let trainClock11=0,trainPass11=null;
let wait=0,ready=false,draw,pick,dz,sat,shaded=false,satLoading=false,dirty=true;
function msg(t){$('msg').textContent=t}
function redraw(change=false){
 dirty=dirty||change;
 if(ready&&!wait)wait=requestAnimationFrame(()=>{wait=0;draw()});
}
function failure(e){
 console.error(e);loadBox.hidden=false;loadBox.innerHTML='浏览器未能显示三维模型。请使用支持 WebGL 2 的新版浏览器，或<a href="index.html#check">查看平面图</a>。';
}
async function unpack(data,type){
 let b;
 if(typeof Uint8Array.fromBase64==='function')b=Uint8Array.fromBase64(data);
 else{const s=atob(data);b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i)}
 const size=new DataView(b.buffer,b.byteOffset+b.length-4,4).getUint32(0,true);
 const reader=new ReadableStream({start(c){c.enqueue(b);c.close()}}).pipeThrough(new DecompressionStream('gzip')).getReader();
 const result=new Uint8Array(size);let off=0;
 while(true){const {value,done}=await reader.read();if(done)break;result.set(value,off);off+=value.length}
 if(off!==size)throw Error('解压长度与场景文件不一致');
 return new type(result.buffer);
}
function ground(x,y){
 const u=clamp((x+10200)/25,0,935.99999),v=clamp((y+3350)/25,0,709.99999);
 const i=u|0,j=v|0,a=3*(i+j*937),h=dz[a],b=dz[a+3],c=dz[a+2811],d=dz[a+2814];
 return h+(b-h)*(u-i)+(c-h)*(v-j)+(d+h-b-c)*Math.min(u-i,v-j);
}
