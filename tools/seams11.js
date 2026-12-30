// Sample actual playable surfaces at 9 cm steps. Cluster similar contacts into a single observation.
const faults=new Map(),stats=[];
open6('row10',false);start10(false);
let clip=performance.now();
for(const t of targets11){
 if(t.id==='row10')continue;
 selectRoute11(t);const a=nav11.path;
 let max=0,U=0,stepLength=0;
 for(let j=1;j<a.length;j++){
  const [x,y]=a[j-1],[u,v]=a[j],s=Math.atan2(v-y,u-x),len=Math.hypot(x-u,y-v);
  const n=Math.ceil(len/.085);
  let recent=[x,y,surface7(x,y)[0]];stepLength+=len;
  for(let i=1;i<=n;i++){
   let X=x+(u-x)*i/n,Y=y+(v-y)*i/n,h=surface7(X,Y)[0];
   let d=Math.abs(h-recent[2]);max=Math.max(max,d);
   if(d>.275){
    U++;const key=Math.round(X*.5)+','+Math.round(Y*.5);
    if(!faults.has(key)||faults.get(key).d<d)faults.set(key,{d,name:t.id,p:recent,q:[X,Y,h],s})
   }
   recent=[X,Y,h]
  }
 }
 stats.push([t.id,max,U,stepLength]);
 if(performance.now()-clip>950){await new Promise(r=>setTimeout(r,1));clip=performance.now()}
}
return {faults:[...faults.values()],stats}
