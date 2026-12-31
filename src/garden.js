// This module is inside init(). Visibility lists are shared by WebGL and WebGPU.
// The high-detail branch scaffold and the height-normalized leaf clumps are indexed once.
const specimen11=forest11.map(([a,i])=>[vao(a,4,i),i.length]);
// A reduced sample of the original leaf scaffold, plus an actual tapered trunk.
{
 const p=[],t=[];
 function stem(x,y,z,u,v,h,r){
  let a=p.length/4;
  for(let f=0;f<2;f++)for(let j=0;j<4;j++){
   const angle=j*Math.PI/2,w=f?r*.43:r;
   p.push((f?u:x)+Math.cos(angle)*w,(f?v:y)+Math.sin(angle)*w,f?h:z,-1)
  }
  for(let i=0;i<4;i++){let j=(i+1)%4;t.push(a+i,a+j,a+j+4,a+i,a+j+4,a+i+4)}
 }
 stem(0,0,-.06,.045,.021,.631,.037);
 stem(.024,.012,.26,-.12,-.069,.61,.023);
 const [leaf]=forest11[0],count=leaf.length/4;
 // The last 299 sets of four vertices in LOD0 are photoscan-derived clusters.
 for(let j=0;j<299;j+=5){
   let base=count-299*4+j*4,a=p.length/4,mean=[0,0,0];
   for(let k=0;k<4;k++)for(let c=0;c<3;c++)mean[c]+=leaf[4*(base+k)+c]*.25;
   for(let k=0;k<4;k++){
    for(let c=0;c<3;c++)p.push(mean[c]+(leaf[4*(base+k)+c]-mean[c])*1.816);
    p.push(leaf[4*(base+k)+3])
   }
   t.push(a,a+1,a+2,a+1,a+3,a+2)
 }
 specimen11.push([vao(new Float32Array(p),4,new Uint32Array(t)),t.length])
}
// A separate low-cost volumetric shrub. Without this level, a planted slope went
// completely bare when the near periwinkle and shrub meshes were culled.
{
 const p=[],idx=[];
 for(let j=0;j<4;j++){
  const phi=j*2.04,u=j===0?0:.353*Math.cos(phi),v=j===0?0:.296*Math.sin(phi);
  const h=j===0?.972:.631+.17*Math.sin(j*3.77),radius=j===0?.429:.308;
  const base=p.length/4;p.push(u,v,h,.861-j*.057);
  for(let t=0;t<5;t++){
   const a=phi+t*1.25664;
   p.push(u+Math.cos(a)*radius,v+Math.sin(a)*radius,.24+h*.168+.116*Math.sin(a*3.),.369+.262*Math.sin(a*4.12));
  }
  p.push(u,v,-.067,.12);
  for(let t=0;t<5;t++){
   let a=base+1+t,b=base+1+(t+1)%5;
   idx.push(base,a,b,b,a,base+6)
  }
 }
 specimen11.push([vao(new Float32Array(p),4,new Uint32Array(idx)),idx.length])
}
// A hand-built trunk has several measured tips. Only attach the scanned
// foliage to them. A second trunk underneath each tip would hang in the air.
for(const j of [0,1,2]){
 const [p,id]=forest11[j],over=[];
 for(let i=0;i<id.length;i+=3){
  if(p[4*id[i]+3]>=0&&p[4*id[i+1]+3]>=0&&p[4*id[i+2]+3]>=0)over.push(id[i],id[i+1],id[i+2])
 }
 specimen11.push([vao(p,4,new Uint32Array(over)),over.length])
}
const floraCapacity11=51100;
const streamTrees11=new Float32Array(floraCapacity11*4),plantGroups11=Array.from({length:13},()=>[]);
const treeGL11=G.createBuffer();
G.bindBuffer(G.ARRAY_BUFFER,treeGL11);G.bufferData(G.ARRAY_BUFFER,streamTrees11.byteLength,G.DYNAMIC_DRAW);
for(const [v] of specimen11){G.bindVertexArray(v);G.enableVertexAttribArray(2);G.vertexAttribDivisor(2,1)}
G.bindVertexArray(null);
let floraState11=[],floraEdition11=0,drawnGL11=-1;
const beds11=[],plantRanges11=[];
function plantBed11(x,y,h=1){
 if(Math.abs(x+635.64)<40.1&&Math.abs(y+364.962)<19.5)return;
 if(Math.abs(x-153)<89&&Math.abs(y+1106)<43.5)return;
 if(!blocked7(x,y,.083)&&!surface7(x,y)[1])beds11.push([x,y,surface7(x,y)[0]-.017,h]);
}
function landscaping11(){
 let a=270208,rand=()=>((a=(Math.imul(1664525,a)+1013904223)>>>0)/4294967296);
 function bed(x,y,dx,dy,n,width,lo,hi){
  for(let i=0;i<n;i++){
   let w=rand()-.5,t=(i+rand())/n;
   plantBed11(x+t*dx+width*w,y+dy*t+width*(rand()-.5),lo+(hi-lo)*rand())
  }
 }
 // Grade-school forecourt, hospital sign, apartment verges, and the tree pits off the avenue.
 bed(-587,-333,11,.21,19,.43,.32,.87);
 bed(-586,-397,8,.41,21,.82,.42,1.16);
 bed(-265,-604,17.2,-.07,41,.76,.36,.95);
 bed(-246,-591,-3,.028,15,.66,.12,.47);
 bed(147,-420,.13,19,38,.73,.18,.77);
 bed(158,-436,.4,12,42,1.4,.21,.83);
 bed(-200,-309,16,.39,33,1.2,.23,.88);
 bed(-577,-614,18,.92,29,1.4,.21,.84);
 bed(-126,-717,7,.14,22,1.1,.14,.77);
 bed(132,-1038,.17,13,34,.66,.28,.65);
 bed(-377,-483,-21,-1.41,57,.72,.19,.66);
 for(let j=0;j<railPlant8;j++){
  const i=j*4,x=plants[i],y=plants[i+1],h=plants[i+3];
  if(h<2.4||h>14.7||Math.abs(x+160)>740||Math.abs(y+650)>540)continue;
  if(Math.abs(y-center7(x))<4.61&&Math.abs(x+336)<88)continue;
  const n=Math.floor(3+rand()*6);
  for(let k=0;k<n;k++){
    const ph=rand()*6.283,r=.226+.29*rand();
    plantBed11(x+r*Math.cos(ph),y+r*Math.sin(ph),.082+.23*rand())
  }
 }
}
landscaping11();
const treeCells11=new Map();
function assign11(x,y,z,h,tip=false){
 if(h<.066)return;
 // One V7 shrub intersects the front stair on the north return.
 if(x> -307.3&&x< -306.94&&y> -497.54&&y< -497.1&&h<1.05)return;
 const a=Math.floor(x/48),b=Math.floor(y/48),key=4096*a+b;
 let cell=treeCells11.get(key);
 if(!cell){cell=[48*a+24,48*b+24,[]];treeCells11.set(key,cell)}
 cell[2].push(x,y,z,tip?-h:h)
}
for(let j=0;j<railPlant8;j++){const k=j*4;assign11(plants[k],plants[k+1],plants[k+2],plants[k+3])}
for(let t of beds11)assign11(...t);
for(let [x,y,z,h] of DISTRICT11.plants)if(!onTrack(x,y,h>2.16?3.4:1.32))assign11(x,y,z,h,h>=2.2&&z-ground(x,y)>3.289);
{
 const a=HABITAT11.seeds;
 for(let i=0;i<a.length;i+=4){
  const x=a[i]*.1,y=a[i+1]*.1,h=a[i+3]/80;
  if(DISTRICT11.packages?.includes('square')&&((x>-39.6&&x< -16.87&&y>-636&&y< -505)||(x>-155.331&&x< -51&&y>-652&&y< -514)))continue;
  if(Math.abs(x)<690&&Math.abs(y+500)<668&&blocked7(x,y,.37))continue;
  assign11(x,y,a[i+2]/150,h);
  const key=key7(x,y);
  if(!wild11.has(key))wild11.set(key,[]);
  wild11.get(key).push(x,y,Math.min(.276,h*.0203))
 }
 for(let [k,t]of wild11)wild11.set(k,new Float32Array(t))
}
const railCell11=plants.subarray(railPlant8*4);
const smooth11tree=(a,b,d)=>Math.max(0,Math.min(1,(d-a)/Math.max(1,b-a)));
let foliageFloats11=0;
const order11=[8,0,1,2,9,9,6,7,8,9,10,10,11],caps11=[2080,379,139,33,316,418,748,536,33400,10800,456,98,38];
function forestList11(){
 const rail=rail8(),zoom=rig11.zoom,aspect=canvas.width/canvas.height;
 if(floraState11.length&&rail===floraState11[0]&&quality7===floraState11[1]&&
   Math.hypot(cx-floraState11[2],cy-floraState11[3],cz-floraState11[4])<.51&&
   Math.abs(heading-floraState11[5])<.051&&Math.abs(elev-floraState11[6])<.052&&spot6===floraState11[7]&&fused===floraState11[8]&&zoom===floraState11[9]&&aspect===floraState11[10]&&ultra11===floraState11[11])return;
 floraState11=[rail,quality7,cx,cy,cz,heading,elev,spot6,fused,zoom,aspect,ultra11];floraEdition11++;
 for(const a of plantGroups11)a.length=0;
 const aerial=fly8.has(spot6)||rig11.drone||!free7()&&cz-ground(cx,cy)>12;
 const radius=aerial?(ultra11?1281:[518,766,1084][quality7]):(ultra11?793:[258,392,579][quality7]);
 const f=Math.cos(heading),g=Math.sin(heading),p=Math.cos(elev),q=Math.sin(elev);
 const qScale=[.51,.79,1.06][quality7];
 // Use the screen diagonal plus a margin for wind and cached camera movement.
 // Preserve wide views in mirrors, during rail travel and in the driving camera.
 const lens=zoom*(spot6?SIX.poses[spot6][5]/18:1.58);
 const cone=(rail||drive11.active||ride10.motor||ultra11) ? .414 :
  Math.max(.414,Math.cos(Math.atan(Math.hypot(1,aspect)/Math.max(1.12,lens*aspect))+.127));
 function scan(a,exclusive=false){
  for(let i=0;i<a.length;i+=4){
   const x=a[i],y=a[i+1],z=a[i+2],h=Math.abs(a[i+3]),X=x-cx,Y=y-cy,Z=z+.55*h-cz;
   if(h<.06||!exclusive&&fused&&Math.abs(x+97)<29&&y< -491&&y> -583)continue;
   const d=Math.sqrt(X*X+Y*Y+Z*Z),dp=(X*f+Y*g)*p-Z*q;
   if(d>radius+h)continue;
   const shadowOnly=dp<cone*d-h-4.4;
   if(shadowOnly&&d>Math.min(radius,Math.max(54,Math.abs(cz)*1.85)))continue;
   const scale=h*qScale/(.48+d),bias=Math.abs(Math.sin(7.18*x+.413*y));
   let m=h<2.2?(h<.38?(bias<.46?6:7):(bias<.41?4:5)):0;
   if(m===0){
    if(!shadowOnly&&scale>.335&&quality7===2)m=3;
    else if(scale>.141&&!shadowOnly&&quality7)m=2;
    else if(scale>.062||scale>.131&&shadowOnly)m=1;
    if(shadowOnly)m=Math.min(1,m)
   }else if(scale<(h<.38?.012:.0181)||shadowOnly&&d>16.){
    if(h<.328||scale<.00314||d>403||shadowOnly&&d>44)continue;
    m=9
   }
   if(m===0&&((d>144&&scale<.056)||d>211))m=8;
   if(m===8){
    if(d>372&&bias>.989-.407*smooth11tree(372,radius,d))continue;
   }
   if(a[i+3]<0){
    if(d>301&&bias>.66)continue;
    m=shadowOnly?10:scale>.213&&quality7>0?12:scale>.072?11:10
   }
   const order=order11,caps=caps11;
   while(plantGroups11[m].length>=caps[m]*4&&m!==order[m])m=order[m];
   if(plantGroups11[m].length>=caps[m]*4)continue;
   plantGroups11[m].push(x,y,z,h)
  }
 }
 if(rail){scan(railCell11)}else{
  if(Math.abs(cx+97)<radius+50&&Math.abs(cy+533)<radius+70)scan(DISTRICT11.epochs[+fused].garden,true);
  const off=Math.ceil((radius+38)/48),xx=Math.floor(cx/48),yy=Math.floor(cy/48);
  const nearby=[];
  for(let x=xx-off;x<=xx+off;x++)for(let y=yy-off;y<=yy+off;y++){
   let cell=treeCells11.get(x*4096+y);if(!cell)continue;
   const d=(cell[0]-cx)**2+(cell[1]-cy)**2;
   if(d<(radius+52)**2)nearby.push([d,cell[2]])
  }
  nearby.sort((a,b)=>a[0]-b[0]);for(const [,plants]of nearby)scan(plants)
 }
 let count=0;plantRanges11.length=0;
 for(let j=0;j<plantGroups11.length;j++){
  const batch=plantGroups11[j];if(!batch.length)continue;
  if(count+batch.length/4>floraCapacity11)continue;
  streamTrees11.set(batch,count*4);plantRanges11.push([j,count,batch.length/4]);count+=batch.length/4
 }
 foliageFloats11=count*4;
 window.forestStats11=plantGroups11.map(a=>a.length/4);
}
// In shadow maps the leaf tip detail is subpixel. The colour pass still
// chooses the original near-camera meshes. All variants share a trunk pivot.
function canopyMesh11(j,shadow){
 if(!shadow||ultra11)return shadow&&j===3?2:j;
 return j===3?2:j===2?1:j===1?0:j===12?11:j===11?10:j
}
function renderGrovesGL11(pass){
 forestList11();
 G.uniform1i(loc.part,5);G.bindBuffer(G.ARRAY_BUFFER,treeGL11);
 if(drawnGL11!==floraEdition11){if(foliageFloats11)G.bufferSubData(G.ARRAY_BUFFER,0,streamTrees11,0,foliageFloats11);drawnGL11=floraEdition11}
 for(const [j,base,count]of plantRanges11){
  if(pass&&j>=6&&j<=8)continue;
  const [vao,n]=specimen11[canopyMesh11(j,pass)];
  G.bindVertexArray(vao);G.vertexAttribPointer(2,4,G.FLOAT,false,16,base*16);
  G.drawElementsInstanced(G.TRIANGLES,n,G.UNSIGNED_INT,0,count)
 }
}
