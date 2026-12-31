// A comparison uses the live renderer. Source frames are only DOM elements inside
// the notebook. Player position, movement, lighting and save slot are never changed.
const matches11={
 'iron-152_84':[-569.532549,392.720006,5.309866,-0.139785,-0.243787,1.121492,1,864],
'iron-154_42':[-568.857273,392.219754,5.335686,-0.127331,-0.242477,1.121492,1,864],
'iron-159_94':[-561.895619,389.592978,5.074956,-0.0649,-0.299138,1.121492,1,864],
 'iron-312':[-598.881378,373.329925,2.192866,-2.07627,-0.306265,1.200742,1,865],
'iron-317':[-601.053301,368.944389,2.227479,-1.972154,-0.310481,1.200742,1,865],
'iron-306':[-594.323969,376.039143,2.007456,-2.642748,-0.101519,1.200742,1,865],
'iron-282':[-576.965094,384.278743,2.645992,-2.656129,-0.177013,1.170387,1,865],
'iron-222':[-579.600078,381.998965,2.649379,-2.400025,-0.253752,1.170387,1,865],
'iron-266_65':[-563.517814,391.97292,2.309996,-2.664138,-0.075569,1.170387,1,865],
 '221006-47_16':[-115.665708,-558.612147,9.253103,-2.19108,-0.027463,1.553163,0,835,1.7777777777777777,false],
'221006-48_38':[-117.010357,-559.514524,9.320395,-2.237069,-0.024599,1.553163,0,835,1.7777777777777777,false],
 '221006-13_18':[-65.791053,-444.197591,81.307061,-1.62142,0.489677,1.645223,0,929,1.7777777777777777,false],
'221006-14_26':[-67.372297,-459.108328,79.554051,-1.614061,0.488974,1.645223,0,929,1.7777777777777777,false],
'220957-64_05':[-273.673373,-733.838677,103.292675,1.106315,0.179174,1.740579,0,929,1.7777777777777777,false],
 'rain-79':[139.088282,-916.852871,24.069346,2.347618,-0.007013,1.639156,4,730],
 'rain-87':[137.643795,-915.701468,22.426642,2.864217,-0.113331,1.639156,4,730],
 'rain-91':[136.467887,-915.732572,22.528113,2.071876,0.012863,1.639156,4,730],
 'rain-94':[135.243198,-913.167277,21.698374,1.860234,-0.00968,1.639156,4,730],
 'rain-97':[136.857837,-912.703956,21.631924,1.870156,-0.037161,1.639156,4,730],
 'rain-106':[134.66382,-901.718845,21.227593,1.610039,-0.026167,1.639156,4,730],
 'rain-39':[186.407309,-923.5756,23.337014,3.1105544,-0.1153353,1.8258974,4,730],
 'rain-48':[177.619061,-923.180201,23.907859,3.1164801,-0.0175904,1.8258974,4,730],
 'rain-49':[176.951234,-923.15044,23.655351,3.2197282,-0.0811863,1.8258974,4,730],
 'rain-58':[170.700658,-923.921488,23.350283,3.2555588,-0.0430047,1.8258974,4,730],
 'rain-21_17':[205.583781,-907.952244,21.228977,2.706191,-.047497,2.109052,4,730],
 'rain-28_64':[201.456213,-903.057469,21.573345,2.921416,-.094957,2.109052,4,730],
 'rain-30':[201.165575,-903.138712,21.536921,3.045781,-.193277,2.109052,4,730],
 'rain-33_15':[202.070172,-903.19501,21.361151,2.985179,-.363983,2.109052,4,730]
};
for(const [k,pose]of Object.entries(matches11)){
 SIX.poses['align-'+k]=[...pose.slice(0,5),pose[5]*18]
}
const match11={serial:0,source:null,capturing:null,visible:false};
function borrowMatch11(){
 const src=match11.capturing;if(!src)return null;
 const temp='align-'+src,v=matches11[src],camera=SIX.poses[temp];
 const saved=[spot6,walking,cx,cy,cz,heading,elev,minutes7,span,clay,rig11.zoom,rig11.frame,drive11.active,drive11.visible,ride10.motor,ride10.bike,live7];
 const weather={...climate10},epoch=fused;
 if(typeof v[9]==='boolean')fused=v[9];
 spot6=temp;walking=true;[cx,cy,cz,heading,elev]=camera;
 minutes7=v[7];span=82;clay=false;live7=false;
 drive11.active=drive11.visible=ride10.motor=ride10.bike=false;
 const frameAspect=v[8]||16/9;
 // The shader uses the horizontal field of view. For wider windows the centre
 // is cropped to the source aspect after rendering, without stretching either image.
 rig11.zoom=Math.min(1,frameAspect*canvas.height/canvas.width);
 [climate10.cloud,climate10.rain,climate10.mist,climate10.wind]=settings10[v[6]];
 climate10.wet=wetness11(climate10.rain);
 return ()=>{
  [spot6,walking,cx,cy,cz,heading,elev,minutes7,span,clay,rig11.zoom,rig11.frame,drive11.active,drive11.visible,ride10.motor,ride10.bike,live7]=saved;
  fused=epoch;Object.assign(climate10,weather)
 }
}
function resetMatch11(){
 ++match11.serial;
 const active=!!match11.capturing;
 match11.capturing=null;match11.visible=false;
 $('aligned11').hidden=true;$('match11').disabled=false;
 $('match11').textContent='对齐机位';$('diptych11').hidden=!story11.frame&&!story11.links.length;
 $('matchLens11').removeAttribute('src');
 if(active&&ready)redraw(true)
}
function offerMatch11(key){
 resetMatch11();match11.source=key;
 $('matchControls11').hidden=!(matches11[key]&&FRAMES11[key]&&$('showB').checked)
}
function splitMatch11(){
 const x=+$('matchCut11').value;
 $('matchField11').style.setProperty('--split11',x+'%');
 $('matchCut11').setAttribute('aria-valuetext','原片占 '+x+'%')
}
function alignedSnap11(src,frame){
 const ratio=matches11[src][8]||16/9,h=Math.min(frame.height,Math.floor(frame.width/ratio)),w=Math.floor(h*ratio);
 const im=document.createElement('canvas');im.width=w;im.height=h;
 im.getContext('2d',{alpha:false}).drawImage(frame,Math.floor((frame.width-w)*.5),Math.floor((frame.height-h)*.5),w,h,0,0,w,h);
 return im.toDataURL('image/jpeg',.972)
}
async function requestMatch11(){
 if(match11.visible){resetMatch11();return}
 const src=match11.source,serial=++match11.serial,button=$('match11');
 if(!(matches11[src]&&FRAMES11[src])||!$('detail7').open)return;
 const next=()=>new Promise(r=>requestAnimationFrame(r));
 const stale=()=>serial!==match11.serial||!$('detail7').open;
 button.textContent='正在取景…';button.disabled=true;
 const original=$('matchRef11');original.src=FRAMES11[src];
 try{
  await original.decode();if(stale())return;
  match11.capturing=src;dirty=true;draw();
  const deadline=performance.now()+21000;
  for(let still=0;still<3;){
   await next();if(stale())return;
   const [,,requests,queue,bad]=healthMap();
   if(bad||performance.now()>deadline)throw Error('取景分块未就绪');
   if(!dirty&&!requests&&!queue)still++;else still=0;
   draw()
  }
  for(let n=0;n<6;n++){
   if(stale())return;
   draw();if(active7&&n===3)await wg7.queue.onSubmittedWorkDone()
  }
  if(stale())return;
  const frame=active7?$('wg7'):canvas;
  $('matchLens11').src=alignedSnap11(src,frame);
  $('matchField11').style.aspectRatio=String(matches11[src][8]||16/9);
  $('matchNote11').textContent=frameTitle11(src)+'　·　'+(active7?'WebGPU':'WebGL')+' 实时取景　·　位置推定';
  $('matchCut11').value=50;splitMatch11();
  $('diptych11').hidden=true;$('aligned11').hidden=false;
  match11.visible=true;button.textContent='返回并排';
  $('detail7').scrollTop=0
 }catch(e){if(!stale()){button.textContent='重新取景';console.warn('场景对照未完成',e)}}
 finally{
  if(serial===match11.serial){match11.capturing=null;button.disabled=false;redraw(true)}
 }
}
$('match11').onclick=requestMatch11;
$('matchCut11').oninput=splitMatch11;
$('detail7').addEventListener('close',resetMatch11);
