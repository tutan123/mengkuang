'use strict';
const overlay=document.getElementById('ink'),ctx=overlay.getContext('2d');
function ink(){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(overlay.width!==canvas.width||overlay.height!==canvas.height){overlay.width=canvas.width;overlay.height=canvas.height}
 ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
 ctx.clearRect(0,0,w,h);
 const s=Math.sin(heading),c=Math.cos(heading),u=Math.sin(elev),v=Math.cos(elev),scale=Math.min(w,h)/span;
 function px([x,y,z]){
  let dx=x-cx,dy=y-cy;
  return [w*.5+scale*(s*dx-c*dy), h*.5-scale*((c*dx+s*dy)*u+(z-cz)*v)];
 }
 function stroke(style,k,dash=[]){ctx.strokeStyle=style;ctx.lineWidth=k;ctx.setLineDash(dash);ctx.stroke()}
 ctx.lineCap='round';ctx.lineJoin='round';
 if(span>1800||$('mark').checked){
  EDGES[2].forEach((ring,i)=>{
    ctx.beginPath();for(const [x,y] of ring)ctx.lineTo(...px([x,y,ground(x,y)]));
    stroke('#faf9e896',2.6);
    stroke(i?'#723a1c':'#144736',1.35,i?[5,3]:[9,5]);
  });
 }
 if(active||!$('showB').checked)return;
 const r=B[selected],k=px([r[4],r[5],r[6]-63+r[7]*.6]);
 function drawEdges(segments,col,dashed){
  ctx.beginPath();
  for(let j=0;j<segments.length;j+=2){
    ctx.moveTo(...px(segments[j]));ctx.lineTo(...px(segments[j+1]));
  }
  stroke('#3a21198c',3.2,dashed?[4,4]:[]);
  stroke(col,1.8,dashed?[4,4]:[]);
 }
 drawEdges(EDGES[0][selected],'#ffd174',false);
 if($('mark').checked&&EDGES[1][r[0]])drawEdges(EDGES[1][r[0]],'#e5a2ff',true);
 if(r[18]*scale<12){
  ctx.setLineDash([]);ctx.beginPath();ctx.arc(...k,8,0,Math.PI*2);
  stroke('#fffcee',4);stroke('#d65820',2);
 }
}
