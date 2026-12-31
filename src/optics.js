// Full-frame lens settings. The source matching camera owns its own exposure.
const optics11={focus:9,fstop:4,ev:0,depth:false,auto:true,locked:false,capturing:false,busy:false};
const budget11={cap:0,next:0,on:false,controller:null,res:1,advised:'',last:0};
function refreshBudget11(){
 const b=budget11;
 b.controller=b.on?XMQuality11.adapt(['low','balanced','high'][quality7]):null;
 b.res=1;b.last=0;
}
function adaptFrames11(t){
 const b=budget11,c=b.controller;
 if(!c||!b.on)return;
 if(!walking||deck11.intro||!ready||document.hidden||document.querySelector('dialog[open]')||
    optics11.locked||optics11.busy||match11.capturing||!$('cameraPanel11').hidden||
    !live7||!linksReadyForFrame11()){
  c.reset();return
 }
 const next=c.tick(t);
 if(next&&next!==b.res){b.res=next;b.last=t;resize();displaySettings11()}
}
function linksReadyForFrame11(){
 return window.isResident11?.()??false
}
function lensUniforms11(lens){
 const o=optics11;
 return match11.capturing||!walking?[0,0,0,0]:[o.auto?-1:o.focus,o.depth?o.fstop:0,o.ev,18*lens]
}
function updateOptics11(){
 const o=optics11;
 $('focusOut11').textContent=o.auto?'中央':(o.focus<10?o.focus.toFixed(1):Math.round(o.focus))+' m';
 $('fOut11').textContent='ƒ/'+o.fstop.toFixed(1);
 $('evOut11').textContent=(o.ev>0?'+':'')+o.ev.toFixed(1);
 $('focus11').disabled=o.auto||!o.depth;
 $('focusMode11').checked=o.auto;
 $('depth11').checked=o.depth;
 $('fstop11').disabled=!o.depth;
 $('focusMode11').disabled=!o.depth;
 $('depthGroup11').hidden=!active7;
 $('focused11').hidden=!active7||!o.depth||!o.auto||deck11.panel!=='cameraPanel11';
 $('lampFreeze11').checked=o.locked;$('thaw11').hidden=!o.locked;
}
function useAutoLevel11(value,manual=true){
 budget11.on=!!value;$('elastic11').checked=budget11.on;
 if(manual)try{localStorage.setItem('xm.v8.adaptive',budget11.on?'1':'0')}catch{}
 refreshBudget11();resize();displaySettings11()
}
function playTime11(){
 return !optics11.busy&&!optics11.locked
}
function clearLens11(){
 Object.assign(optics11,{focus:9,fstop:4,ev:0,depth:false,auto:true,locked:false});
 $('focus11').value=Math.round(100*Math.log(9/.55)/Math.log(250/.55));
 $('fstop11').value=40;$('ev11').value=0;
 updateOptics11();redraw(true)
}
function startLens11(){
 const o=optics11;
 const limit=$('cap11');
 try{const n=Number(localStorage.getItem('xm.v8.frameCap'));if([0,20,30,60,90,120].includes(n))budget11.cap=n}catch{}
 limit.value=String(budget11.cap);
 limit.onchange=()=>{
  budget11.cap=+limit.value;budget11.next=0;
  try{localStorage.setItem('xm.v8.frameCap',limit.value)}catch{}
 };
 $('elastic11').onchange=e=>useAutoLevel11(e.target.checked);
 $('depth11').onchange=e=>{o.depth=e.target.checked;updateOptics11();redraw(true)};
 $('lampFreeze11').onchange=e=>{o.locked=e.target.checked;if(o.locked){idleRide11();bootUp11(true)}updateOptics11();kickHUD11();redraw(true)};
 $('focusMode11').onchange=e=>{o.auto=e.target.checked;updateOptics11();redraw(true)};
 $('focus11').oninput=e=>{o.focus=.55*Math.pow(250/.55,+e.target.value/100);updateOptics11();redraw(true)};
 $('fstop11').oninput=e=>{o.fstop=+e.target.value*.1;updateOptics11();redraw(true)};
 $('ev11').oninput=e=>{o.ev=+e.target.value*.1;updateOptics11();redraw(true)};
 $('resetOptics11').onclick=clearLens11;
 $('capture4k11').onclick=()=>captureLarge11();
 $('thaw11').onclick=()=>{o.locked=false;updateOptics11();kickHUD11();redraw(true)};
 let pref='';
 try{pref=localStorage.getItem('xm.v8.adaptive')||''}catch{}
 const glid=gl.getExtension('WEBGL_debug_renderer_info');
 const info={gpu:glid?gl.getParameter(glid.UNMASKED_RENDERER_WEBGL):'',threads:navigator.hardwareConcurrency||0,memory:navigator.deviceMemory||0,size:gl.getParameter(gl.MAX_TEXTURE_SIZE),coarse:matchMedia('(pointer:coarse)').matches};
 budget11.advised=XMQuality11.recommend(info);
 // Automatically tune only when no explicit quality has been selected.
 const auto=(prefs11.get('adapt')??(pref||(!prefs11.has('level')?'1':'0')))==='1';
 if(auto&&!prefs11.has('level'))quality11(['low','balanced','high'].indexOf(budget11.advised));
 useAutoLevel11(auto,false);clearLens11()
}
async function captureLarge11(){
 const o=optics11;
 if(o.busy||!ready||match11.capturing)return;
 if(!active7&&Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS))<3840)return toast11('本机分辨率受限，可保存当前画面');
 const old=[quality7,ultra11,live7],useGpu=active7;
 const button=$('capture4k11');o.busy=true;button.disabled=true;button.textContent='正在取景…';
 try{
  const settle=async()=>{await new Promise(r=>requestAnimationFrame(r));if(active7)await wg7.queue.onSubmittedWorkDone()};
  const start=performance.now();live7=false;
  // Wait for geometry and LOD bins while retaining the exact pose and simulation time.
  do{draw();await settle()}while(!linksReadyForFrame11()&&performance.now()-start<8000);
  if(!linksReadyForFrame11())throw Error('资源仍在准备，请稍候再试');
  quality7=2;ultra11=true;o.capturing=true;
  canvas.width=3840;canvas.height=2160;dirty=true;
  // Submit taps without advancing the clock. Read back within the final frame
  // before WebGPU presents and invalidates the swap chain.
  for(let j=0;j<(useGpu?8:1);j++){
   draw();
   if(useGpu&&!active7)throw Error('本机暂时无法使用 WebGPU 进行 4K 取景');
   if(useGpu)await wg7.queue.onSubmittedWorkDone()
  }
  const source=active7?$('wg7'):canvas;
  const blob=await new Promise(r=>{draw();source.toBlob(r,'image/png')});
  if(!blob||source.width!==3840||source.height!==2160)throw Error('显存或画布空间不足，请保存当前画面');
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='湘锰_取景_'+Date.now()+'_3840x2160.png';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),8000);toast11('已导出 3840 × 2160 静帧')
 }catch(e){toast11(e.message)}
 finally{
  [quality7,ultra11,live7]=old;
  o.capturing=o.busy=false;button.disabled=false;button.textContent='4K 静帧';
  resize();redraw(true);displaySettings11()
 }
}
