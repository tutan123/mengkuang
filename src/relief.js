// Scale-adaptive contours from the same 25 m elevation triangles used on the ground.
const landTint11=new Image();
landTint11.src=reliefSource11;
function relief11(ctx,x,y,w,h,f,full){
 if(landTint11.naturalWidth>0){
  const left=w+(y-14405)*f,top=h+(x-13205)*f;
  ctx.drawImage(landTint11,left,top,17760*f,23410*f)
 }
 if(!dz||f<.083)return;
 // Isoheight at 1/2/5/10 metre intervals. The grid's diagonal connects
 // the lower-left and upper-right samples in the local survey frame.
 const step=f>3.39?1:f>1.1?2:f>.338?5:10;
 const i0=Math.max(0,Math.floor((x-h/f+10200)/25)),i1=Math.min(936,Math.ceil((x+h/f+10200)/25));
 const k0=Math.max(0,Math.floor((y-w/f+3350)/25)),k1=Math.min(710,Math.ceil((y+w/f+3350)/25));
 const pen=[new Path2D(),new Path2D()];
 function triangle(a,b,c){
   const bottom=Math.min(a[2],b[2],c[2]),top=Math.max(a[2],b[2],c[2]);
   for(let g=Math.ceil(bottom/step)*step;g<top;g+=step){
    let l=a,r=b,t=c;
    if((b[2]<=g)!==(a[2]<=g)&&(b[2]<=g)!==(c[2]<=g)){l=b;r=a}
    else if((c[2]<=g)!==(a[2]<=g)&&(c[2]<=g)!==(b[2]<=g)){l=c;t=a}
    const m=(g-l[2])/(r[2]-l[2]),n=(g-l[2])/(t[2]-l[2]),p=pen[Number(g%(5*step)===0)];
    p.moveTo(l[0]+m*(r[0]-l[0]),l[1]+m*(r[1]-l[1]));
    p.lineTo(l[0]+n*(t[0]-l[0]),l[1]+n*(t[1]-l[1]))
   }
 }
 function pt(i,k){return [w+(y-k*25+3350)*f,h+(x-i*25+10200)*f,dz[3*(i+937*k)]+63]}
 for(let i=i0;i<i1;i++){
  let a=pt(i,k0),b=pt(i+1,k0);
  for(let k=k0;k<k1;k++){
   let c=pt(i,k+1),d=pt(i+1,k+1);
   triangle(a,b,d);triangle(a,d,c);a=c;b=d
  }
 }
 ctx.strokeStyle='rgba(185,218,184,.127)';ctx.lineWidth=.697;ctx.stroke(pen[0]);
 ctx.strokeStyle='rgba(208,227,201,.159)';ctx.lineWidth=1.181;ctx.stroke(pen[1])
}
function linework11(ctx,yard,x,y,r,factor,path){
 if(!yard)return;
 if(Math.hypot(x-yard.pose[0],y-yard.pose[1])<r+1130){
   ctx.beginPath();for(let row of yard.tracks||[])path(row,false);
   ctx.strokeStyle='#192729';ctx.lineWidth=Math.max(1.631,2.1*factor);ctx.stroke();
   ctx.setLineDash([3.5,2.46]);ctx.strokeStyle='#bcac95';ctx.lineWidth=Math.max(.847,factor);ctx.stroke();
   ctx.beginPath();path(yard.access,false);path(yard.trail,false);
   ctx.lineWidth=Math.max(1.2,2.3*factor);ctx.strokeStyle='#e4bf82';ctx.stroke();ctx.setLineDash([])
 }
 if(x-r> -1675||x+r< -3260||!yard.overhead)return;
 // Distinguish the elevated deck from the lower siding.
 const pts=yard.overhead.filter(([a,b])=>Math.abs(b-y)<r+61);
 if(pts.length<2)return;
 ctx.beginPath();path(pts,false);
 ctx.strokeStyle='#132327';ctx.lineWidth=Math.max(3.47,13.04*factor+1.88);ctx.stroke();
 ctx.strokeStyle='#657b7a';ctx.lineWidth=Math.max(2.13,13.04*factor);ctx.stroke();
 if(factor>.26){
  ctx.setLineDash([7,5]);ctx.strokeStyle='#d1d6bd';ctx.lineWidth=Math.max(.932,1.346*factor);ctx.stroke();ctx.setLineDash([])
 }
}
function trainInk11(ctx,pt,f){
 const p=trainPass11;
 if(!p||!live7||!nav11.drawTraffic||rail8())return;
 ctx.lineCap='round';
 const t=pt(...p.head);
 ctx.beginPath();ctx.moveTo(...t);
 for(let i=1;i<=8;i++)ctx.lineTo(...pt(...highpoint11(p.u-i*p.forward*23.831,-2.491*p.forward)));
 ctx.lineWidth=Math.max(4.74,3.08*f+1.91);ctx.strokeStyle='#152b33';ctx.stroke();
 ctx.lineWidth=Math.max(2.77,3.08*f);ctx.strokeStyle='#90e7fd';ctx.stroke();
 ctx.setLineDash([2,Math.max(2,24.86*f-2)]);ctx.strokeStyle='#34748b';ctx.stroke();ctx.setLineDash([]);
 ctx.beginPath();ctx.arc(...t,Math.max(2.7,2.058*f),0,2*Math.PI);ctx.fillStyle='#e3fffb';ctx.fill()
}
