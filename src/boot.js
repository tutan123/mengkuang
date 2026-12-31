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
 PEOPLE11.units.push(...MHRide13.units);
 const vehicles=await Promise.all([...FLEET11.units,...PEOPLE11.units].map(async m=>{
   const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,Uint32Array)]);
   m.v=m.i='';const a=new Float32Array(v.length),metric=m.scale||8000;
   for(let j=0;j<v.length;j+=8){
    a[j]=v[j]/metric;a[j+1]=v[j+1]/metric;a[j+2]=v[j+2]/metric;
    a[j+3]=v[j+6];a[j+4]=v[j+7];a[j+5]=v[j+3]/30000;a[j+6]=v[j+4]/30000;a[j+7]=v[j+5]/30000;
   }
   if(m.flex)for(const [k,delta]of m.flex)a[k*8+4]=delta;
   return [a,i]
 }));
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
