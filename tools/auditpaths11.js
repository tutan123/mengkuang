const samples=[],rejects=[],blocked=[],lost=[];
let mark=performance.now();
const checkpoints=['row10','millApron11','oldBank11','park11','courtyard11'];
for(const from of targets11.filter(t=>checkpoints.includes(t.id))){
 for(const to of targets11){
  if(from===to)continue;
  dateFor11(to.id,false);
  const route=routeFrom11(from.x,from.y,to);
  for(let id of route.gaps){
   const [a,b]=route.path.slice(id,id+2),hits=[];
   let prior=surface7(...a)[0],steps=Math.ceil(Math.hypot(...minus11xy(a,b))/.2);
   for(let i=0;i<=steps;i++){let x=a[0]+(b[0]-a[0])*i/steps,y=a[1]+(b[1]-a[1])*i/steps;
     let h=surface7(x,y)[0];if(blocked7(x,y,.331)||Math.abs(h-prior)>.425)hits.push([x,y,prior,h]);prior=h
   }
   rejects.push([from.id,to.id,id,a,b,hits.length,hits[0],hits.at(-1)]);
  }
  if(blocked7(to.x,to.y,.331))blocked.push(to.id);
  samples.push([from.id,to.id,route.path.length,route.gaps.length]);
  if(performance.now()-mark>1600){await new Promise(r=>setTimeout(r,1));mark=performance.now()}
 }
}
return {blocked,rejects,samples}
