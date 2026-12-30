// Stable triangle groups. The map view and ID picking still draw the complete index
// buffer. Runtime visibility only removes whole groups outside the protected frustum.
function divideGeometry11(points,stride,indices,extent,stop=indices.length){
 const rows=new Map(),index=new Int32Array(stop/3),areas=[];
 for(let i=0;i<stop;i+=3){
  const a=indices[i]*stride,b=indices[i+1]*stride,c=indices[i+2]*stride;
  const x=points[a]+points[b]+points[c],y=points[a+1]+points[b+1]+points[c+1];
  const key=Math.floor(x/(extent*3))*8192+Math.floor(y/(extent*3));
  let row=rows.get(key);
  if(!row){
   row=[1e6,1e6,-1e6,-1e6,0,areas.length,0,1e6,-1e6];rows.set(key,row);areas.push(row)
  }
  row[0]=Math.min(row[0],points[a],points[b],points[c]);row[1]=Math.min(row[1],points[a+1],points[b+1],points[c+1]);
  row[2]=Math.max(row[2],points[a],points[b],points[c]);row[3]=Math.max(row[3],points[a+1],points[b+1],points[c+1]);
  row[7]=Math.min(row[7],points[a+2],points[b+2],points[c+2]);row[8]=Math.max(row[8],points[a+2],points[b+2],points[c+2]);
  row[4]+=3;index[i/3]=row[5]
 }
 const grouped=new Uint32Array(stop),ranges=[];let at=0;
 for(const r of areas){
  ranges.push([(r[0]+r[2])*.5,(r[1]+r[3])*.5,.5*Math.hypot(r[2]-r[0],r[3]-r[1])+1.8,at,r[4],r[7],r[8]]);
  r[6]=at;at+=r[4]
 }
 for(let j=0;j<index.length;j++){
  let r=areas[index[j]],p=r[6];grouped[p]=indices[j*3];grouped[p+1]=indices[j*3+1];grouped[p+2]=indices[j*3+2];r[6]+=3
 }
 indices.set(grouped);
 return ranges
}
function volumeFilter11(mirror,shadow,extent,lens,w,h){
 const a=Math.cos(heading)*(mirror?-1:1),b=Math.sin(heading)*(mirror?-1:1);
 const tangent=Math.min(3.2,1/Math.max(.19,mirror?.749:lens));
 const radiusScale=Math.sqrt(1+tangent*tangent),steep=Math.abs(elev)>.594||rig11.drone||fly8.has(spot6);
 const casterReach=extent*1.53+Math.min(222,57+extent*1.4);
 const eyeX=cx,eyeY=cy;
 return (x,y,r,range=Infinity)=>{
  const dx=x-eyeX,dy=y-eyeY,rr=dx*dx+dy*dy;
  if(shadow)return rr<=(casterReach+r)**2;
  if(rr>(range+r)**2)return false;
  if(steep&&(!mirror||rr<(r+106)**2))return true;
  const f=dx*a+dy*b;
  return f> -r-12&&Math.abs(dx*b-dy*a)<f*tangent+r*radiusScale+17
 }
}
// Add a conservative sphere to a streamed wall batch. Some source cells contain
// outliers crossing several streets, so do not use the nominal tile size alone.
function radius11(v,stride=5){
 let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
 for(let i=0;i<v.length;i+=stride){
  l=Math.min(l,v[i]);r=Math.max(r,v[i]);b=Math.min(b,v[i+1]);t=Math.max(t,v[i+1])
 }
 return [(l+r)/2,(t+b)/2,Math.hypot(r-l,t-b)*.5+3.3]
}
