// Start linking while image decoding and typed array inflation run.
function prepareProgram11(g){
 const parallel=g.getExtension('KHR_parallel_shader_compile'),program=g.createProgram();
 const shaders=[];
 for(const [type,source] of [[g.VERTEX_SHADER,vert],[g.FRAGMENT_SHADER,frag]]){
  const s=g.createShader(type);g.shaderSource(s,source);g.compileShader(s);
  g.attachShader(program,s);shaders.push(s)
 }
 g.linkProgram(program);g.flush();
 return async function(){
  if(parallel){
   // Avoid a driver round-trip on each shader before linking the program.
   while(!g.isContextLost()&&!g.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR)){
    await new Promise(done=>setTimeout(done,16))
   }
  }
  const ok=g.getProgramParameter(program,g.LINK_STATUS);
  const details=ok?'':shaders.map(s=>g.getShaderInfoLog(s)).join(' ')+' '+g.getProgramInfoLog(program);
  for(const shader of shaders){g.detachShader(program,shader);g.deleteShader(shader)}
  if(!ok)throw Error(details);
  return program
 }
}
async function main(){
 if(!gl)throw Error('WebGL 2 unavailable');
 const program11=prepareProgram11(gl);
 const faces15=MHStreet15.image=new Image();
 faces15.src='data:image/webp;base64,'+MHStreet15.faces;MHStreet15.faces='';
 const gait15=Promise.all([faces15.decode(),...MHStreet15.motion.map(async m=>{
  [m.poses,m.colors]=await Promise.all([unpack(m.poses,Int16Array),unpack(m.colors,Uint16Array)])
 })]);
 loadBox.textContent='正在展开地形、建筑与植被…';
 let open=location.hash;const cover=new Image();cover.src=SURF.land;await cover.decode();const art=new Image();art.src=ART_SRC;await art.decode();
 const skin=await Promise.all(TILES7.map(async src=>{let i=new Image();i.src=src;await i.decode();return i}));
 TILES7.length=0;
 const data=await Promise.all([unpack(FIELD.ground,Float32Array),unpack(FIELD.houses,Float32Array),unpack(FIELD.index,Uint32Array),unpack(FIELD.roads,Float32Array),land9(cover),unpack(SURF.palette,Uint8Array),unpack(SURF.frag,Float32Array),unpack(SURF.index,Uint32Array),unpack(SURF.veg,Float32Array),unpack(OLD.data,Float32Array),Promise.all(EXTRA.map(p=>unpack(p.data,Float32Array))) ,unpack(TOWN.v,Float32Array),unpack(TOWN.f,Uint32Array),unpack(SIX.v,Float32Array),unpack(SIX.f,Uint32Array)]);
 const extra8=await Promise.all(FLIGHTS8.geo.map(async e=>[await unpack(e.v,Float32Array),await unpack(e.f,Uint32Array)]));
 // Ground contact is loaded at startup. Rendering meshes arrive on demand.
 for(const layer of [DISTRICT11,...DISTRICT11.epochs]){
  layer.tops=[];layer.survey=await unpack(layer.walkTriangles,Float64Array);delete layer.walkTriangles
 }
 const district=null;
 FLIGHTS8.geo[0].ranges=FLIGHTS8.geo[0].ranges.filter(r=>!DISTRICT11.disabled.includes(r[3]));
 // School elevations were remodelled on the original cadastral outlines, including their returns.
 SIX.ranges=SIX.ranges.filter(r=>(r[3]<57060||r[3]>=244848)&&r[3]!==264180&&r[3]!==2547642);
 // The six-bay shop return is one entire legacy mesh, including its solid
 // green placard. Leave V7 as the fallback when the arcade pack is absent.
 if(DISTRICT11.ranges.some(r=>r[6]===4&&Math.abs(r[0]+307)<2&&Math.abs(r[1]+498)<2)){
  SIX.ranges=SIX.ranges.filter(([x,y,,off,n])=>!(off===3474546&&n===4320&&Math.abs(x+306.148)<.02&&Math.abs(y+498.256)<.02));
  // Keep the marking at the end of the parking aisle. Vacate the car and its
  // matching collision box together, leaving the pharmacy threshold accessible.
  const atDoor14=SIX.ranges.find(r=>r[3]===3349854&&r[4]===7734);
  if(atDoor14)atDoor14[4]=30;
 }
 const [weights,seeds,horizon]=await Promise.all([unpack(HABITAT11.coeff,Uint8Array),unpack(HABITAT11.seeds,Int16Array),unpack(HORIZON11.sky,Uint8Array)]);
 HORIZON11.sky=horizon;
 HABITAT11.coeff=weights;HABITAT11.seeds=seeds;
 const forest=await Promise.all(FOREST11.map(async m=>{
  const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,m.bits===4?Uint32Array:Uint16Array)]);
  const a=new Float32Array(v.length);for(let j=0;j<v.length;j++)a[j]=v[j]/23800;
  m.v=m.i='';return [a,i instanceof Uint32Array?i:new Uint32Array(i)]
 }));
 if(PEOPLE11.colors.length!==100||MHRide13.colors.length>156)throw Error('骑行材质表版本不匹配');
 PEOPLE11.colors.push(...MHRide13.colors);
 PEOPLE11.units.push(...MHRide13.units,...MHStreet15.units,...FLEET11.glass);
 await gait15;
 // One mip chain for the supplied faces and fictional local number plates.
 const atlas15=document.createElement('canvas');atlas15.width=1254;atlas15.height=1942;
 const ctx15=atlas15.getContext('2d',{alpha:false});ctx15.drawImage(faces15,0,0);
 for(let i=0;i<32;i++){
  const g=ctx15,ev=i>=24,code=ev?'D'+String(17548+9723*(i-24)):('K7P3X96W25ESU8TRJN3G55LF'[i]+String(1007+(3517*i)%8691));
  g.save();g.translate(i%4*313,1254+(i>>2)*86);g.fillStyle=ev?'#89dc96':'#174898';g.fillRect(0,0,313,86);
  if(ev){const v=g.createLinearGradient(0,0,0,86);v.addColorStop(0,'#e2f0e6');v.addColorStop(1,'#73d482');g.fillStyle=v;g.fillRect(0,0,313,86)}
  g.fillStyle=g.strokeStyle=ev?'#142f29':'#eff5ec';g.lineWidth=2.6;g.strokeRect(5,5,303,76);
  g.textAlign='center';g.textBaseline='middle';g.font='700 65px "Microsoft YaHei", sans-serif';
  g.fillText('湘',30,44,38);g.fillText('C',69,44,34);g.beginPath();g.arc(96,42,5.5,0,Math.PI*2);g.fill();
  for(let n=0;n<code.length;n++)g.fillText(code[n],106+194*(n+.5)/code.length,44,ev?27:32);
  g.restore()
 }
 MHStreet15.image=atlas15;
 const vehicles=await Promise.all([...FLEET11.units,...PEOPLE11.units].map(async m=>{
   if(m.alias!=null)return null;
   if(m.skin!==undefined){
    const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,Uint16Array)]);
    m.v=m.i='';
    const meta=new Int32Array(v.buffer,v.byteOffset,v.byteLength/4),a=new Float32Array(m.verts*8);
    for(let j=0;j<m.verts;j++){
     const q=j*8,b=j*10;
     a[q]=v[b]/14000;a[q+1]=v[b+1]/14000;a[q+2]=v[b+2]/14000;
     a[q+3]=meta[j*5+3];a[q+4]=meta[j*5+4];
     a[q+5]=v[b+3]/30000;a[q+6]=v[b+4]/30000;a[q+7]=v[b+5]/30000
    }
    return [a,new Uint32Array(i)]
   }
   const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,Uint32Array)]);
   m.v=m.i='';const a=new Float32Array(v.length),metric=m.scale||8000;
   for(let j=0;j<v.length;j+=8){
    a[j]=v[j]/metric;a[j+1]=v[j+1]/metric;a[j+2]=v[j+2]/metric;
    a[j+3]=v[j+6];a[j+4]=v[j+7];a[j+5]=v[j+3]/30000;a[j+6]=v[j+4]/30000;a[j+7]=v[j+5]/30000;
   }
   if(m.flex)for(const [k,delta]of m.flex)a[k*8+4]=delta;
   return [a,i]
 }));
 for(const [j,m] of FLEET11.units.entries())if(m.alias!=null)vehicles[j]=vehicles[m.alias];
 loadBox.textContent='正在准备街景与光照…';
 const leaf=await unpack(LEAVES7,Float32Array);
 init(...data,art,skin,leaf,extra8,forest,vehicles,district,await program11());
 for(let o of FLIGHTS8.geo){o.v=o.f=''}
 for(const [obj,names] of [[FIELD,['ground','houses','index','roads']],[SIX,['v','f']],[TOWN,['v','f']],[SURF,['frag','index','veg','palette']]])for(const name of names)if(typeof obj[name]==='string')obj[name]='';resize();setup();route();
 if(typeof WALKABLE11!=='undefined'&&linksFresh11){bakedWalk11=await unpack(WALKABLE11.mask,Uint8Array);WALKABLE11.mask=''}
 populate7();setupDeck11();
 const force=new URLSearchParams(location.search).get('gpu');
 if(force==='1')await switch7();
 loadBox.hidden=true;draw();requestAnimationFrame(animate7);
 // Default to an immediately playable first frame. Compile the preferred
 // renderer in the background without holding up the start button.
 if(!force&&navigator.gpu&&(navigator.deviceMemory||8)>=8&&!wg7&&!want7)void switch7();
}
