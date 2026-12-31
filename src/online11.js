// The base scripts still load in their original dependency order. Hints do not execute code.
(()=>{
 if(location.protocol!=='https:')return;
 const note=document.getElementById('loading'),total=/*TOTAL*/0;
 let count=0,failed=false;
 function progress(e){
  if(e.target.tagName!=='SCRIPT'||!e.target.src)return;
  if(!failed)note.textContent='正在载入鹤岭镇地图　'+(++count)+' / '+total;
  if(count>=total)stop()
 }
 function stop(){
  document.removeEventListener('load',progress,true);
  document.removeEventListener('error',missing,true)
 }
 function missing(e){
  if(e.target.tagName!=='SCRIPT')return;
  failed=true;stop();note.textContent='地图数据未下载完整。';
  const retry=document.createElement('button');retry.textContent='重新载入';
  retry.onclick=()=>location.reload();note.append(retry)
 }
 document.addEventListener('load',progress,true);
 document.addEventListener('error',missing,true);
 // Do not warm the title street for other locations, slow links or Data Saver.
 const c=navigator.connection;
 if(location.hash||c?.saveData||/2g|3g/.test(c?.effectiveType||'')||navigator.deviceMemory<4)return;
 for(const url of /*WARM*/[]){
  const link=document.createElement('link');
  link.rel='preload';link.as='script';link.fetchPriority='low';link.href=url;
  document.head.append(link)
 }
})();
