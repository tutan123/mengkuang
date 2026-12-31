// Ride along the bridge datum, solving orientation between the two bogies of
// each car. A 25 m chord, never elapsed time, determines coupler spacing.
function highpoint11(u,side=0){
 const a=DISTRICT11.rail.viaduct.piers;
 let lo=0,hi=a.length-1;
 while(hi>lo+1){let m=(lo+hi)>>1;if(a[m][0]>u)hi=m;else lo=m}
 const [t,x,y,z]=a[lo],[v,X,Y,Z]=a[hi],dx=X-x,dy=Y-y,d=v-t,w=(u-t)/d;
 return [x+w*dx-side*dy/d,y+w*dy+side*dx/d,z+w*(Z-z)]
}
// Project onto the twin track. The interaction is available beside the route,
// including approaches beyond the modelled junction. No timetable is asserted.
function railContext11(){
 const coach=coachContext11();if(coach)return coach;
 if(!walking||deck11.intro||!free7()||excursion11.on||rail8()||cx> -1170||cx< -3180)return null;
 if(!ride10.bike&&!drive11.active&&Math.hypot(cx+1305.93,cy+472.69)<20.5)
  return {label:'试听汽笛　H',action:bell11,key:'h'};
 if(cx> -1720)return null;
 const ps=DISTRICT11.rail?.viaduct?.piers;
 if(!ps||cy<ps[0][2]+35||cy>ps.at(-1)[2]-108)return null;
 let a=0,b=ps.length-1;
 while(b>a+1){let j=(a+b)>>1;if(ps[j][2]>cy)b=j;else a=j}
 const [t,x,y,z]=ps[a],[T,X,Y,Z]=ps[b],q=(cy-y)/(Y-y);
 if(Math.abs(x+(X-x)*q-cx)>141)return null;
 const u=t+(T-t)*q;
 const p=live7?trainPass11:null,off=p?(p.u-u)*p.forward:1e5;
 if(p&&off> -306&&off<292)
   return {label:(off< -15?'列车将至 · '+Math.ceil(-off/p.speed)+' 秒':'列车通过 · '+Math.round(p.speed*3.6)+' km/h'),key:'k'};
 return {label:'等下一班车　K',key:'k',action:()=>{
  if(!live7)$('live7').click();
  trainClock11=(u+226)/61.42-4.966;
  trainPass11=null;redraw(true)
 }}
}
