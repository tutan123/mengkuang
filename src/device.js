// Native WebGPU camera renderer. Map picking, historical overlays and fallback remain on GL.
async function buildGPU7(){
 const adapter=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'});
 if(!adapter||adapter.info?.isFallbackAdapter)throw Error('浏览器未提供 WebGPU 适配器');
 const dev=await adapter.requestDevice(),q=dev.queue;
 const screen=$('wg7'),ctx=screen.getContext('webgpu'),fmt=navigator.gpu.getPreferredCanvasFormat();
 ctx.configure({device:dev,format:fmt,alphaMode:'opaque'});
 dev.lost.then(e=>failGPU7(e.message||'设备已断开'));
 dev.onuncapturederror=e=>failGPU7(e.error.message);
 dev.pushErrorScope('validation');
 const B=GPUBufferUsage,T=GPUTextureUsage,st=GPUShaderStage;
 function buffer7(data,usage){
  const capacity=Math.max(4,Math.ceil(data.byteLength/4)*4);
  const b=dev.createBuffer({size:capacity,usage:usage|B.COPY_DST,mappedAtCreation:true});
  new Uint8Array(b.getMappedRange()).set(new Uint8Array(data.buffer,data.byteOffset,data.byteLength));b.unmap();return b
 }
 const u=buffer7(new Float32Array(48),B.UNIFORM),flora=buffer7(streamTrees11,B.VERTEX);let drawnGPU11=-1;
 const wheels11=buffer7(units11,B.VERTEX);
 const bones15=buffer7(poseRows15,B.STORAGE);
 const moving=dev.createBuffer({size:arr7.byteLength,usage:B.VERTEX|B.COPY_DST});
 const vp=new Map(),ip=new Map();
 function cache(pool,key,how){
  if(!pool.has(key))pool.set(key,buffer7(key,how));return pool.get(key)
 }
 function drop(v){
  const m=sources7.get(v);if(!m)return;
  if(vp.has(m.a)){vp.get(m.a).destroy();vp.delete(m.a)}
  if(ip.has(m.i)){ip.get(m.i).destroy();ip.delete(m.i)}
 }
 const mod=dev.createShaderModule({code:WORLD7.replace('CONFLICT',String(ids.get('HL-FA0FB7DE5')+1))}),post=dev.createShaderModule({code:RESOLVE7}),stratus=dev.createShaderModule({code:CLOUD11}),lab11=dev.createShaderModule({code:FILM11});
 for(let m of [mod,post,stratus,lab11]){
  let log=await m.getCompilationInfo();let errs=log.messages.filter(x=>x.type==='error');
  if(errs.length)throw Error(errs.map(x=>x.lineNum+' '+x.message).join(' / '))
 }
 function texture(w,h,format='rgba8unorm',layers=1,levels=1){
  return dev.createTexture({size:[w,h,layers],format,mipLevelCount:levels,usage:T.TEXTURE_BINDING|T.RENDER_ATTACHMENT|(format.startsWith('depth')?0:T.COPY_DST)})
 }
 function image7(im){
  let t=texture(im.width,im.height);q.copyExternalImageToTexture({source:im},{texture:t},[im.width,im.height]);return t
 }
 const atlas=texture(256,256),cover7=image7(cover),sign=image7(art),skins=texture(768,768,'rgba8unorm',skin.length,10);
 q.writeTexture({texture:atlas},pal,{bytesPerRow:1024},[256,256]);
 for(let i=0;i<skin.length;i++){
  let im=skin[i];
  for(let m=0;m<10;m++){
   let size=Math.max(1,768>>m);let c=new OffscreenCanvas(size,size),ct=c.getContext('2d');
   ct.drawImage(im,0,0,size,size);q.copyExternalImageToTexture({source:c},{texture:skins,mipLevel:m,origin:[0,0,i]},[size,size]);im=c
  }
 }
 const faces15=texture(1254,1942,'rgba8unorm',1,9);
 for(let i=0;i<9;i++){
  const w=1254>>i,h=1942>>i;
  const c=new OffscreenCanvas(w,h);c.getContext('2d').drawImage(MHStreet15.image,0,0,w,h);
  q.copyExternalImageToTexture({source:c},{texture:faces15,mipLevel:i},[w,h])
 }
 const horizonTex11=texture(2048,2048);
 q.writeTexture({texture:horizonTex11},HORIZON11.sky,{bytesPerRow:8192},[2048,2048]);
 const horizonView11=horizonTex11.createView();
 const hb=HABITAT11,bioCover=texture(hb.size,hb.rows||hb.size);q.writeTexture({texture:bioCover},hb.coeff,{bytesPerRow:4*hb.size},[hb.size,hb.rows||hb.size]);
 let shadow7=texture(2048,2048,'depth32float');
 const sampler=dev.createSampler({addressModeU:'repeat',addressModeV:'repeat',magFilter:'linear',minFilter:'linear',mipmapFilter:'linear',maxAnisotropy:4});
 const comparison=dev.createSampler({compare:'less-equal',minFilter:'linear',magFilter:'linear'});
 const uniforms=dev.createBindGroupLayout({entries:[{binding:0,visibility:st.VERTEX|st.FRAGMENT,buffer:{}},{binding:1,visibility:st.VERTEX,buffer:{type:"read-only-storage"}}]});
 const textures7=dev.createBindGroupLayout({entries:[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(binding=>({binding,visibility:st.FRAGMENT,...(binding<5||binding>=7?{texture:{viewDimension:binding===3?'2d-array':'2d',sampleType:binding===4?'depth':'float'}}:{sampler:{type:binding===5?'filtering':'comparison'}})}))});
 const layout=dev.createPipelineLayout({bindGroupLayouts:[uniforms,textures7]}),shadowLayout=dev.createPipelineLayout({bindGroupLayouts:[uniforms]});
 function bind(layout,r){return dev.createBindGroup({layout,entries:r.map((resource,binding)=>({binding,resource}))})}
 // Preintegrate light and transmittance. Reuse optical depth until cloud cover or the sun moves.
 const side11=1280, dome11=texture(side11,side11);
 const skyPass=dev.createRenderPipeline({layout:'auto',vertex:{module:stratus,entryPoint:'vs'},fragment:{module:stratus,entryPoint:'fs',targets:[{format:'rgba8unorm'}]}});
 const field11=dev.createTexture({dimension:'3d',size:[64,64,64],format:'r8unorm',usage:T.TEXTURE_BINDING|T.COPY_DST});
 let seed11=270249;const a11=new Uint8Array(64**3);
 for(let i=0;i<a11.length;i++){seed11=(Math.imul(seed11,1664525)+1013904223)|0;a11[i]=seed11>>>24}
 q.writeTexture({texture:field11},a11,{bytesPerRow:64,rowsPerImage:64},[64,64,64]);
 const trilinear=dev.createSampler({addressModeU:'repeat',addressModeV:'repeat',addressModeW:'repeat',magFilter:'linear',minFilter:'linear'});
 const skyU=buffer7(new Float32Array(8),B.UNIFORM);
 const skyIn=bind(skyPass.getBindGroupLayout(0),[field11.createView(),trilinear,{buffer:skyU}]);
 let previousSky=[-5,-5,-5,-5,-1],lastSkyTick=-999;
 const rearColor=texture(608,192,'rgba16float'),rearNormal=texture(608,192),rearZ=texture(608,192,'depth32float');
 const backU=buffer7(new Float32Array(48),B.UNIFORM);
 const gu=bind(uniforms,[{buffer:u},{buffer:bones15}]),guBack=bind(uniforms,[{buffer:backU},{buffer:bones15}]),worldIn11=[atlas.createView(),cover7.createView(),sign.createView(),skins.createView({dimension:'2d-array'}),shadow7.createView(),sampler,comparison,dome11.createView()];
 const contactView11=texture(1152,1152).createView();
 const maskVbo11=buffer7(sheet11.points,B.VERTEX);
 const maskShader11=dev.createShaderModule({code:MASK11});
 const add11={operation:'add',srcFactor:'one',dstFactor:'one'};
 const maskPipeline11=dev.createRenderPipeline({layout:'auto',primitive:{topology:'triangle-strip'},
  vertex:{module:maskShader11,entryPoint:'vs',buffers:[{arrayStride:48,stepMode:'instance',
   attributes:[0,1,2].map(i=>({shaderLocation:i,offset:16*i,format:'float32x4'}))}]},
  fragment:{module:maskShader11,entryPoint:'fs',targets:[{format:'rgba8unorm',blend:{color:add11,alpha:add11}}]}});
 const dashScreen11=dev.createTexture({size:[640,400],format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.COPY_DST|T.RENDER_ATTACHMENT});
 let dashEpoch11=-1;
 let gt=bind(textures7,[...worldIn11,rearColor.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]),gtBack=bind(textures7,[...worldIn11,atlas.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]);
 const pipes={},building11=[];
 const pipeline11=(slot,spec)=>building11.push(dev.createRenderPipelineAsync(spec).then(pipe=>{pipes[slot]=pipe}));
 for(let depth of [false,true])for(let k of [0,3,4,5,6,8]){
  if(depth&&!k)continue;
  let stride=k===6?4:k;
  let buffers=k?[{arrayStride:stride*4,attributes:[{shaderLocation:0,format:'float32x3',offset:0},{shaderLocation:1,format:stride===4?'float32':'float32x2',offset:stride===3?0:12}]}]:[];
  if(k===6)buffers.push({arrayStride:16,stepMode:'instance',attributes:[{shaderLocation:2,format:'float32x4',offset:0}]});
  if(k===8){
   buffers[0].attributes.push({shaderLocation:3,format:'float32x3',offset:20});
   buffers.push({arrayStride:64,stepMode:'instance',attributes:[4,5,6,7].map(shaderLocation=>({shaderLocation,format:'float32x4',offset:(shaderLocation-4)*16}))})
  }
  if((k===4||k===8)&&!depth)pipeline11(k===4?24:23,{layout,
    vertex:{module:mod,entryPoint:k===4?'vs':'vehicle',buffers},
    fragment:{module:mod,entryPoint:k===4?'shopGlass14':'windscreen',targets:[
      {format:'rgba16float',writeMask:7,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'zero',dstFactor:'one'}}},
      {format:'rgba8unorm',writeMask:0}]},
    depthStencil:{format:'depth32float',depthWriteEnabled:false,depthCompare:'less-equal'}});
  pipeline11(k+(depth?10:0),{layout:depth?shadowLayout:layout,
    vertex:{module:mod,entryPoint:k===8?(depth?'vehicleCast':'vehicle'):depth?(k===6?'castTree':'shadowVertex'):(k===6?'tree':k?'vs':'screen'),buffers},
    fragment:depth?undefined:{module:mod,entryPoint:k?'paint':'background',targets:[{format:'rgba16float'},{format:'rgba8unorm'}]},
    depthStencil:{format:'depth32float',depthWriteEnabled:!!k,depthCompare:'less-equal',depthBias:depth?1:0,depthBiasSlopeScale:depth?1.45:0}})
 }
 const screen11=(module,entryPoint,format='rgba16float')=>dev.createRenderPipelineAsync({layout:'auto',vertex:{module,entryPoint:'vs'},fragment:{module,entryPoint,targets:[{format}]}});
 const [film,bloom11,blur11,end11]=await Promise.all([screen11(post,'fs'),screen11(lab11,'bloom'),screen11(lab11,'diffuse'),screen11(lab11,'finish',fmt),...building11]);
 const bilinear11=dev.createSampler({magFilter:'linear',minFilter:'linear'});
 let near11,wide11,gb11,gd11,ge11,prev11=null,hist11=[],idx11=0,tick11=0;
 const offsets11=[[.0,-.1667],[-.25,.1667],[.25,-.3889],[-.375,-.05556],[.125,.27778],[-.125,-.27778],[.375,.05556],[-.4375,.38889]].map(([x,y])=>[x+.0546875,y]);
 let error=await dev.popErrorScope();if(error)throw Error(error.message);
 let color,zbuf,normals,gpost,w=0,h=0,initialized=false,draws=0;
 function renderGPU7(update){
  const shadowSide11=Math.min(dev.limits.maxTextureDimension2D,ultra11?4096:[1024,1536,2048][quality7]);
  if(shadow7.width!==shadowSide11){
   shadow7.destroy();shadow7=texture(shadowSide11,shadowSide11,'depth32float');
   worldIn11[4]=shadow7.createView();
   gt=bind(textures7,[...worldIn11,rearColor.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]);
   gtBack=bind(textures7,[...worldIn11,atlas.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]);
   update=true;prev11=null
  }
  if(canvas.width!==w||canvas.height!==h){
   w=screen.width=canvas.width;h=screen.height=canvas.height;
   normals?.destroy();normals=texture(w,h);color?.destroy();zbuf?.destroy();color=texture(w,h,'rgba16float');zbuf=texture(w,h,'depth32float');
   prev11=null;idx11=0;
   for(let t of hist11)t.destroy();near11?.destroy();wide11?.destroy();
   hist11=[texture(w,h,'rgba16float'),texture(w,h,'rgba16float')];
   near11=texture(Math.ceil(w/4),Math.ceil(h/4),'rgba16float');wide11=texture(Math.ceil(w/16),Math.ceil(h/16),'rgba16float');
   gpost=hist11.map((_,i)=>bind(film.getBindGroupLayout(0),[color.createView(),zbuf.createView(),{buffer:u},normals.createView(),bilinear11,hist11[1-i].createView()]));
   let io11=(t,p,others=[])=>bind(p.getBindGroupLayout(0),[t.createView(),bilinear11,{buffer:u},...others]);
   gb11=hist11.map(t=>io11(t,bloom11));gd11=io11(near11,blur11);
   ge11=hist11.map(t=>io11(t,end11,[near11.createView(),wide11.createView(),zbuf.createView()]));update=true
  }
  const {day,warm,light:[x,y,z]}=itsSun11(),d=Math.hypot(x,y);
  let lens=rig11.zoom*(spot6?SIX.poses[spot6][5]/18:1.58);
  if((drive11.active||ride10.motor)&&!rig11.third)lens=.815*rig11.zoom;
  const eye11=[cx,cy,cz,Math.max(1.12,lens*w/h),Math.cos(heading),Math.sin(heading),Math.cos(elev),Math.sin(elev)];
  const reuse=quality7===2&&prev11&&prev11.site===spot6&&prev11.season===season11&&prev11.quality===quality7&&Math.abs(prev11.day-day)<.11&&Math.abs(prev11.time-minutes7)<22&&
   prev11.cam.every((t,i)=>Math.abs(t-eye11[i])<(i<3?3.17:.165))&&Math.abs(climate10.cloud-prev11.cloud)<.17;
  const jit=quality7===2?offsets11[tick11%8]:[0,0];
  const agl11=Math.max(1.7,cz-(rail8()?0:ground(cx,cy)));
  const extent11=(fly8.has(spot6)||rig11.drone||agl11>11.)?clamp(86+agl11*1.89,94,642):free7()?(ultra11?86:54):90;
  const uniforms11=new Float32Array([...eye11,x,y,z,extent11,-y/d,x/d,0,0,-z*x/d,-z*y/d,d,0,day,warm,climate10.cloud,climate10.rain,w,h,climate10.clock,quality7,rail8()?-1:+fused+2*Number(ride10.bike),climate10.mist,climate10.wind,climate10.wet,
   ...(prev11?.cam||eye11),...jit,reuse?1:0,quality7===2?tick11%8:0,...lensUniforms11(lens)]);
  if(coach11.aboard&&coach11.view!==2&&Math.hypot(cx-coach11.unit.x,cy-coach11.unit.y)<2.968)uniforms11[28]+=4;
  uniforms11[15]=sheet11.x;uniforms11[19]=sheet11.y;
  q.writeBuffer(u,0,uniforms11);
  const mirrors=!!(rig11.frame&&(drive11.active&&!drive11.visible||ride10.motor&&!rig11.third));
  if((mirrors||ride10.bike)&&dashEpoch11!==instruments11.epoch){
    q.copyExternalImageToTexture({source:instruments11.screen},{texture:dashScreen11},[640,400]);
    dashEpoch11=instruments11.epoch
   }
  if(mirrors){
   const r=rig11.frame,dx=-Math.cos(r.face),dy=-Math.sin(r.face),v=uniforms11.slice();
   if(ride10.motor)v.set([r.x+dx*1.09,r.y+dy*1.09,r.foot+1.261-r.slope,2.12,dx,dy,Math.cos(.051),Math.sin(.051)]);
   else v.set([r.x+dx*1.86,r.y+dy*1.86,r.foot+1.367-r.slope*1.86,2.525,dx,dy,Math.cos(.065),Math.sin(.065)]);
   v.set([608,192,climate10.clock,1],24);v.set([0,0,-2,0],40);q.writeBuffer(backU,0,v)
  }
  prev11={season:season11,site:spot6,cam:eye11,day,time:minutes7,cloud:climate10.cloud,quality:quality7};
  if(poseCount15)q.writeBuffer(bones15,0,poseRows15,0,poseCount15*256);
  if(carCount11)q.writeBuffer(wheels11,0,units11,0,carCount11*16);
  let dyn=actorsDraw7(true);
  if(dyn?.length)q.writeBuffer(moving,0,dyn);
  if($('trees').checked){
   forestList11();if(drawnGPU11!==floraEdition11){if(foliageFloats11)q.writeBuffer(flora,0,streamTrees11,0,foliageFloats11);drawnGPU11=floraEdition11}
  }
  const cmd=dev.createCommandEncoder();
  const maskPass=cmd.beginRenderPass({colorAttachments:[{view:contactView11,loadOp:'clear',storeOp:'store',clearValue:[0,0,0,0]}]});
  if(sheet11.n){
   q.writeBuffer(maskVbo11,0,sheet11.points,0,sheet11.n*12);
   maskPass.setPipeline(maskPipeline11);maskPass.setVertexBuffer(0,maskVbo11);maskPass.draw(4,sheet11.n)
  }
  maskPass.end();
  const attachment=view=>({view,loadOp:'clear',storeOp:'store',clearValue:[.34,.45,.52,1]});
  const skyKey=[x,y,z,climate10.cloud,quality7];
  if(skyKey.some((v,i)=>Math.abs(v-previousSky[i])>(i===3?.012:.045))&&(Math.abs(climate10.clock-lastSkyTick)>.09||!initialized||!Number.isFinite(last7)||quality7!==previousSky[4])){
   q.writeBuffer(skyU,0,new Float32Array([x,y,z,climate10.cloud,0,0,quality7,side11]));
   const cloudpass=cmd.beginRenderPass({colorAttachments:[attachment(dome11.createView())]});
   cloudpass.setPipeline(skyPass);cloudpass.setBindGroup(0,skyIn);cloudpass.draw(3);cloudpass.end();
   previousSky=skyKey;lastSkyTick=climate10.clock
  }
  draws=0;
  function pass7(sh,mirror=false){
   const traffic15=sh?trafficCast15:mirror?trafficRear15:trafficDraw11;
   const include11=volumeFilter11(mirror,sh,extent11,eye11[3]*h/w,w,h);
   const clip11=ultra11?2475:([1008,1408,1932][quality7]);
   const rp=cmd.beginRenderPass({colorAttachments:sh?[]:[attachment((mirror?rearColor:color).createView()),attachment((mirror?rearNormal:normals).createView())],depthStencilAttachment:{view:(sh?shadow7:mirror?rearZ:zbuf).createView(),depthClearValue:1,depthLoadOp:'clear',depthStoreOp:'store'}});
   rp.setBindGroup(0,mirror?guBack:gu);if(!sh)rp.setBindGroup(1,mirror?gtBack:gt);
   let last,kind;
   function mesh(v,part,n,off=0,count=1,base=0){
    const m=sources7.get(v),k=part===18?24:(part===5?6:m.stride)+(sh?10:0);
    if(k!==kind){kind=k;rp.setPipeline(pipes[k])}
    if(last!==v){
     rp.setVertexBuffer(0,cache(vp,m.a,B.VERTEX));
     if(m.i)rp.setIndexBuffer(cache(ip,m.i,B.INDEX),m.i.BYTES_PER_ELEMENT===2?'uint16':'uint32');last=v
    }
    if(part===5)rp.setVertexBuffer(1,flora,base*16);
    if(m.i)rp.drawIndexed(n,count,off,0,part===5?0:part);else rp.draw(n,count,off,part===5?0:part);draws++
   }
   function trees(){
    if(!$('trees').checked)return;
    for(const [j,base,count]of plantRanges11){
     if(sh&&j>=6&&j<=8)continue;
     const [v,n]=specimen11[canopyMesh11(j,sh)];mesh(v,5,n,0,count,base)
    }
   }
   // Coalesce only adjacent index spans with identical geometry and shader part.
   // No reordering across objects or material passes.
   let batchVAO=null,batchPart=0,batchStart=0,batchCount=0;
   function flushRanges(){
    if(batchCount)mesh(batchVAO,batchPart,batchCount,batchStart);
    batchCount=0
   }
   function range(v,part,n,off){
    if(batchCount&&batchVAO===v&&batchPart===part&&batchStart+batchCount===off){
     batchCount+=n;return
    }
    flushRanges();batchVAO=v;batchPart=part;batchStart=off;batchCount=n
   }
   const showB=$('showB').checked;
   const local=Number(rail8());
   if(!local&&$('showB').checked)for(let [x,y,r,off,n,far,mode,j]of streetTiles11){
    if(mode===4||mode===2&&fused||mode===3&&!fused||mode===1&&!walking)continue;
    if(streetVisible11(x,y,r,far)&&include11(x,y,r)){
     const tile=cityPool11.get(cityKey11[j]);if(tile)range(tile.vao,17,n,off)
    }
   }
   for(const [x,y,r,off,n]of FLIGHTS8.geo[local].ranges)if(local||visible(x,y,r)&&include11(x,y,r))range(meshes8[local],14,n,off);
   flushRanges();
   if(local){
    trees()
    if(!sh){rp.setPipeline(pipes[0]);rp.draw(3)}
    rp.end();return
   }
   if(showB){
    if(carCount11){
     rp.setPipeline(pipes[sh?18:8]);
     for(const [i,offset,n]of traffic15){
       if(clearUnits11.has(i))continue;
       const [vao,amount]=trafficMesh11[sh&&i<wheelInfo11.length&&i%3===0?i+1:i],m=sources7.get(vao);
       rp.setVertexBuffer(0,cache(vp,m.a,B.VERTEX));
       rp.setVertexBuffer(1,wheels11,offset*64);
       rp.setIndexBuffer(cache(ip,m.i,B.INDEX),'uint32');
       rp.drawIndexed(amount,n,0,0,0);draws++
     }
     last=kind=null
    }
    if(dyn?.length&&(!sh||quality7===2)){rp.setPipeline(pipes[sh?15:5]);rp.setVertexBuffer(0,moving);rp.draw(dyn.length/5,1,0,12);last=null;kind=null}
    for(const [a,b,r,off,n]of SIX.ranges){
     if(!include11(a,b,r)||!visible(a,b,r)||r<5&&Math.hypot(cx-a,cy-b)>[62,95,145][quality7])continue;
     if(!sh&&!mirror&&(a-cx)*Math.cos(heading)+(b-cy)*Math.sin(heading)<-r-9&&Math.abs(elev)<.36)continue;
     range(sixMesh,11,n,off)
    }
    flushRanges();
    if(fused&&visible(-97,-523,87))mesh(palaceMesh,10,fi.length);
    for(let [part,obj,n]of more)mesh(obj,part,n);
    for(let key of latest){let a=parts.get(key);if(a&&include11(...a.bounds))mesh(a.vao,4,a.n)}
    for(const [u,v,r,j,n]of lightTiles11)if(include11(u,v,r,clip11))range(walkHouse11,1,n,j)
   }
   if($('showR').checked){
    if(!sh)for(const [u,v,r,j,n]of pavementTiles11)if(include11(u,v,r,clip11))range(groundParts,3,n,j);
    for(let [a,b,off,num]of SURF.roads)if(visible(a,b,200)&&include11(a,b,205))range(groundParts,3,num,off)
   }
   flushRanges();trees();
   for(let [a,b,off,n]of tiles)if(include11(a,b,584,clip11))range(land,0,n,off/4);
   flushRanges();
   if(!sh){
    rp.setPipeline(pipes[0]);rp.draw(3);
    if(!local&&showB)for(const [x,y,r,off,n,far,,j]of glazedTiles14){
     if(!streetVisible11(x,y,r,far)||!include11(x,y,r))continue;
     const o=cityPool11.get(cityKey11[j]);if(o)mesh(o.vao,18,n,off)
    }
    for(const [i,offset,n]of traffic15)if(clearUnits11.has(i)){
     const [vao,amount]=trafficMesh11[i],m=sources7.get(vao);
     rp.setPipeline(pipes[23]);rp.setVertexBuffer(0,cache(vp,m.a,B.VERTEX));
     rp.setVertexBuffer(1,wheels11,offset*64);rp.setIndexBuffer(cache(ip,m.i,B.INDEX),'uint32');
     rp.drawIndexed(amount,n);draws++
    }
   }
   rp.end()
  }
  if(update||!initialized||live7&&quality7===2){pass7(true);initialized=true}
  if(mirrors)pass7(false,true);
  pass7(false);
  function fullScreen11(out,pipeline,group){
   const rp=cmd.beginRenderPass({colorAttachments:[attachment(out.createView())]});
   rp.setPipeline(pipeline);rp.setBindGroup(0,group);rp.draw(3);rp.end();draws++
  }
  fullScreen11(hist11[idx11],film,gpost[idx11]);
  if(quality7>0){
   fullScreen11(near11,bloom11,gb11[idx11]);fullScreen11(wide11,blur11,gd11);
  }
  fullScreen11(ctx.getCurrentTexture(),end11,ge11[idx11]);
  idx11=1-idx11;tick11++;
  q.submit([cmd.finish()])
 }
 return {draw:renderGPU7,drop,queue:q,info:()=>[adapter.info.vendor,adapter.info.architecture,draws,vp.size,ip.size]};
}
