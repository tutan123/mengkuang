function passTrains11(rig){
 trainPass11=null;
 const span=DISTRICT11.rail?.viaduct;
 if(!span||!walking||!live7||cx>-738||cx<-4561)return;
 const points=span.piers,start=points[0][0],end=points.at(-1)[0];
 const period=73.4;
 for(const [forward,speed,phase] of [[1,61.42,-226],[-1,59.56,1219]]){
  const lane=-2.491*forward;
  const step=speed*period,offset=forward===1?start-227:end+227;
  const along=(phase-offset)*forward+speed*trainClock11;
  for(let u=offset+forward*((along%step+step)%step);forward>0?u<end+226:u>start-226;u+=step*forward){
   const head=highpoint11(u,lane),dist=Math.hypot(...minus11(head,[cx,cy,cz]));
   if(dist>1644)continue;
   if(!trainPass11||dist<trainPass11.dist)trainPass11={head,forward,speed,u,dist};
   for(let j=0;j<8;j++){
    const middle=u-j*forward*25.048;
    if(middle<start-21||middle>end+17)continue;
    const face=j===7?-forward:forward,A=highpoint11(middle-8.734*face,lane),B=highpoint11(middle+8.734*face,lane);
    const [dx,dy,dz]=minus11(B,A),[x,y,z]=times11(plus11(A,B),.5);
    const actual=Math.hypot(x-cx,y-cy,z-cz),lod=actual<110&&quality7===2?0:actual<[145,243,364][quality7]?1:2;
    const {put}=rig(x,y,z,Math.atan2(dy,dx),1,0,Math.atan2(dz,Math.hypot(dx,dy)));
    put('emu'+(j===0||j===7?'Cab':'Car')+lod,[0,0,0],I11,j===7?2:1);
    if((j===2||j===5)&&lod<2)put('emuPan',[2.147,0,0])
   }
  }
 }
}
