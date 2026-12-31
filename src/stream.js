// Runtime detail mesh residency. File URLs use the same script transport as the
// original map. Building footprints, solid obstacles and ground heights exist
// independently of these short-lived display buffers.
// HTTP/2 supports multiplexing. Keep a smaller decode queue on low-memory devices.
const networkSlots11=location.protocol==='https:'&&(navigator.deviceMemory||8)>=8?8:4;
const cityPool11=new Map(),cityBusy11=new Map(),cityBad11=new Set();
let cityWork11=[],cityTick11=0,cityBytes11=0,cityPeak11=0,cityNeeded11=new Map();
const cityKey11=DISTRICT11.chunks;
function releaseTile11(k,o){
 wg7?.drop(o.vao);
 G.deleteVertexArray(o.vao);
 for(const v of o.buffers)G.deleteBuffer(v);
 cityBytes11-=o.bytes;cityPool11.delete(k)
}
function keepBudget11(){
 const high=(ultra11?54:[13,23,35][quality7])*1048576;
 if(cityBytes11<high)return;
 const cold=Array.from(cityPool11).filter(([k])=>!cityNeeded11.has(k)).sort((a,b)=>a[1].last-b[1].last);
 for(const [k,o] of cold){
  if(cityBytes11<high*.824)break;
  releaseTile11(k,o)
 }
}
function cityFailed11(name,reason){
 cityBusy11.delete(name);cityBad11.add(name);
 msg('街区文件未能读入，请保留 assets/blocks 目录。');
 console.error('街区载入',name,reason);
 cityPump11();redraw(true)
}
function cityPump11(){
 while(cityWork11.length&&cityBusy11.size<networkSlots11){
  const name=cityWork11.shift();
  if(cityPool11.has(name)||cityBusy11.has(name)||cityBad11.has(name))continue;
  const script=document.createElement('script');
  cityBusy11.set(name,script);
  script.onload=()=>script.remove();
  script.onerror=e=>{script.remove();cityFailed11(name,e)};
  script.src='assets/blocks/'+name+'.js';
  document.head.append(script)
 }
}
window.cityTile11=async function(name,pv,pi,small){
 if(!cityBusy11.has(name))return;
 try{
  const [a,ix]=await Promise.all([unpack(pv,Float32Array),unpack(pi,small?Uint16Array:Uint32Array)]);
  const n=a.length/4,v=new Float32Array(a.length);
  for(let i=0;i<n;i++){
   v[4*i]=a[i];v[4*i+1]=a[i+n];v[4*i+2]=a[i+2*n];v[4*i+3]=a[i+3*n]
  }
  const buffers=[];bufferCapture=buffers;
  let va;
  try{va=vao(v,4,ix)}finally{bufferCapture=null}
  cityPool11.set(name,{vao:va,buffers,bytes:v.byteLength+ix.byteLength,last:cityTick11,small});
  cityBytes11+=v.byteLength+ix.byteLength;cityPeak11=Math.max(cityPeak11,cityBytes11);
  cityBusy11.delete(name);keepBudget11();cityPump11();redraw(true)
 }catch(e){cityFailed11(name,e)}
};
function refreshTile11(){
 ++cityTick11;
 const needs=new Map();
 if(!rail8()&&$('showB').checked)for(let [x,y,r,off,n,far,mode,j]of streetTiles11){
  if(mode===2&&fused||mode===3&&!fused||mode===1&&!walking)continue;
  // A small lead margin covers bicycle movement and both directions of a switchback.
  if(!streetVisible11(x,y,r+(walking?16:3),far))continue;
  const name=cityKey11[j],priority=Math.hypot(x-cx,y-cy)-Math.min(55,r)-Math.min(27,far*.05);
  if(!needs.has(name)||priority<needs.get(name))needs.set(name,priority)
 }
 cityNeeded11=needs;
 const wanted=[];
 for(const [k,priority]of needs){
   const o=cityPool11.get(k);
   if(o)o.last=cityTick11;
   else if(!cityBusy11.has(k)&&!cityBad11.has(k))wanted.push([k,priority])
 }
 cityWork11=wanted.sort((a,b)=>a[1]-b[1]).map(o=>o[0]);
 keepBudget11();cityPump11()
}
window.residency11=()=>({tiles:cityKey11.length,wanted:cityNeeded11.size,resident:cityPool11.size,bytes:cityBytes11,peak:cityPeak11,failed:[...cityBad11]});
