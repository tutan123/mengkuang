 boot7=buildGPU7;
 function additions(pass,include11){
 if(!pass)actorsDraw7();
 if(pass!==2)fleetGL11(false,pass===1);
 if(pass!==2&&$('showB').checked&&span<1900){
   G.uniform1i(loc.part,11);G.bindVertexArray(sixMesh);
   for(const [x,y,r,off,n] of SIX.ranges)if((!include11||include11(x,y,r))&&visible(x,y,r)&&!(r<5&&Math.hypot(cx-x,cy-y)>[62,95,145][quality7]&&walking))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
 }
  if(fused&&$('showB').checked&&span<2600&&visible(-97,-523,87)){
   G.uniform1i(loc.part,10);G.bindVertexArray(palaceMesh);G.drawElements(G.TRIANGLES,fi.length,G.UNSIGNED_INT,0)
  }
  if(pass!==2&&$('showR').checked){
   G.uniform1i(loc.part,3);G.bindVertexArray(groundParts);
   if(!pass){
    if(include11){
     for(const [x,y,r,off,n]of pavementTiles11)if(include11(x,y,r,2500))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
    }else G.drawElements(G.TRIANGLES,SURF.roads[0][2],G.UNSIGNED_INT,0)
   }
   if(span<1850)for(let [x,y,offset,num]of SURF.roads)if(visible(x,y,200)&&(!include11||include11(x,y,205)))G.drawElements(G.TRIANGLES,num,G.UNSIGNED_INT,offset*4);
  }
  if(historic&&office&&$('showB').checked){
   G.uniform1i(loc.part,6);G.bindVertexArray(office);G.drawArrays(G.TRIANGLES,0,older.length/4)
  }
  if(pass!==2&&$('trees').checked&&walking)renderGrovesGL11(pass);
  else if(pass!==2&&$('trees').checked&&span<2700){
   G.uniform1i(loc.part,5);G.bindBuffer(G.ARRAY_BUFFER,place);let prev=-1;
   for(let [x,y,offset,count,tall,radius7=184] of SURF.forest){
    if(!visible(x,y,radius7))continue;
    const dist=Math.hypot(cx-x,cy-y);
    const lod=walking?(dist<61&&quality7===2?2:dist<158&&quality7?1:0):(span<97&&quality7===2?2:span<310?1:0);
    const [tree,n]=canopy[lod];if(prev!==lod){G.bindVertexArray(tree);prev=lod}
    if(span>720)count=tall;
    if(!count)continue;
    G.vertexAttribPointer(2,4,G.FLOAT,false,16,offset*16);G.drawArraysInstanced(G.TRIANGLES,0,n,count);
   }
  }
  if(pass!==2&&$('showB').checked&&span<3000){
   for(let [part,mesh,n] of more){G.uniform1i(loc.part,part);G.bindVertexArray(mesh);G.drawArrays(G.TRIANGLES,0,n)}
  }
  if(latest.length){
    G.uniform1i(loc.part,4);
    for(let k of latest){
      const a=parts.get(k);if(!a||include11&&!include11(...a.bounds))continue;
      G.bindVertexArray(a.vao);G.drawElements(G.TRIANGLES,a.n,G.UNSIGNED_INT,0)
    }
  }
 }
 window.isResident11=()=>!busy.size&&!cityBusy11.size&&!queue.length&&!cityWork11.length;
 window.healthMap=()=>[latest.length,parts.size,busy.size+cityBusy11.size,queue.length+cityWork11.length,bad.size+cityBad11.size,G.getError()];

 function render(pass,pixX=0,pixY=0){
  const W=canvas.width,H=canvas.height;lighting7(W,H);
  let sx=span*Math.max(W/H,1),sy=span*Math.max(H/W,1),size=Math.max(105,Math.hypot(sx,sy/Math.sin(elev))*.67+45);
  if(walking)size=fly8.has(spot6)?Math.max(120,cz*2.15):free7()?54:90;
  G.uniform1i(loc.fused,+fused);G.uniform1i(loc.walking,+walking);G.uniform1f(G.getUniformLocation(P,'lens6'),rig11.zoom*((drive11.active||ride10.motor)&&!rig11.third?.815:spot6?SIX.poses[spot6][5]/18:1.58));G.uniform1i(loc.clay,+clay);
  // Mirror the WebGPU conservative visibility test only for perspective draws.
  // Picking still reads the full survey, as do the orthographic plans.
  const glLens11=rig11.zoom*((drive11.active||ride10.motor)&&!rig11.third?.815:spot6?SIX.poses[spot6][5]/18:1.58);
  const include11=walking&&pass!==2?volumeFilter11(false,pass===1,size,Math.max(glLens11,1.12*H/W),W,H):null;
  const co=Math.cos(heading),si=Math.sin(heading),a=Math.cos(elev),b=Math.sin(elev);
  G.uniform3f(loc.origin,cx,cy,cz);G.uniform2f(loc.scale,2/sx,2/sy);
  const basis12=[si,b*co,-a*co,-co,b*si,-a*si,0,a,b];
  G.uniformMatrix3fv(loc.view,false,basis12);
  G.uniform1f(loc.shadowSize,size);G.uniform1i(loc.pass,pass);
  G.uniform1f(loc.cutoff,cutoff);G.uniform1i(loc.historic,historic?1:0);G.uniform1i(loc.sel,active?-1:selected+1);G.uniform1i(loc.mode,$('layer').selectedIndex==1&&!shaded?0:$('layer').selectedIndex);G.uniform1i(loc.check,$('mark').checked?1:0);
  G.activeTexture(G.TEXTURE1);G.bindTexture(tex,pass==1?null:shadow);
  G.bindFramebuffer(fbo,pass==1?frame:pass==2?selectFrame:null);if(pass==1){G.enable(G.POLYGON_OFFSET_FILL);G.polygonOffset(2.,2.);}else G.disable(G.POLYGON_OFFSET_FILL);
  if(pass==1)G.viewport(0,0,quality7?2048:1024,quality7?2048:1024);else G.viewport(-pixX,-pixY,W,H);
  if(pass==2)G.clearColor(0,0,0,1);else if(walking)G.clearColor(.779,.84,.875,1);else G.clearColor(.829,.862,.826,1);
  G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
  if(!pass&&walking){G.bindVertexArray(null);G.depthMask(false);G.uniform1i(loc.part,13);G.drawArrays(G.TRIANGLES,0,3);G.depthMask(true)}
  if(pass!==2){
   const local=Number(rail8());
   if(!local&&$('showB').checked){
    G.uniform1i(loc.part,17);let bound=null;
    for(let [x,y,r,off,n,far,play,j]of streetTiles11)if(play!==4&&(play===3?fused:play===2?!fused:!play||walking)&&streetVisible11(x,y,r,far)&&(!include11||include11(x,y,r))){
     const o=cityPool11.get(cityKey11[j]);if(!o)continue;
     if(o.vao!==bound){G.bindVertexArray(o.vao);bound=o.vao}
     G.drawElements(G.TRIANGLES,n,o.small?G.UNSIGNED_SHORT:G.UNSIGNED_INT,off*(o.small?2:4))
    }
   }
   G.uniform1i(loc.part,14);G.bindVertexArray(meshes8[local]);
   for(const [x,y,r,off,n] of FLIGHTS8.geo[local].ranges)if(local||visible(x,y,r)&&(!include11||include11(x,y,r)))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
   if(local){
    last12=null;G.uniform4f(prevEye12,0,0,0,0);
    if($('trees').checked)renderGrovesGL11(pass);
    return
   }
  }
  G.uniform1i(loc.part,0);G.bindVertexArray(!walking&&$('slivers').checked?surveyLand11:land);
  let lim=size*1.8+1000;
  for(let [x,y,off,n] of tiles)if(Math.abs(cx-x)<lim&&Math.abs(cy-y)<lim&&(!include11||include11(x,y,584)))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off);
  if($('showB').checked){
    G.uniform1i(loc.part,1);const full=$('slivers').checked,street11=walking&&!historic&&pass!==2;
    G.bindVertexArray(street11?walkHouse11:full?(historic?current:houses):(historic?lightOld:lightHouses));
    if(street11){
     for(const [x,y,r,off,n]of lightTiles11)if(include11(x,y,r,ultra11?2650:2060))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
    }else G.drawElements(G.TRIANGLES,full?(historic?clean.length:triangles.length):(historic?histIndex.length:mainIndex.length),G.UNSIGNED_INT,0);
  }
  additions(pass,include11);
  if(!pass&&walking&&!rail8()&&$('showB').checked&&glazedTiles14.length){
   let blending=false;
   for(const [x,y,r,off,n,far,,j]of glazedTiles14){
    if(!streetVisible11(x,y,r,far)||(include11&&!include11(x,y,r)))continue;
    const o=cityPool11.get(cityKey11[j]);if(!o)continue;
    if(!blending){
     G.enable(G.BLEND);G.blendFuncSeparate(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA,G.ZERO,G.ONE);
     G.depthMask(false);G.uniform1i(loc.part,18);blending=true
    }
    G.bindVertexArray(o.vao);G.drawElements(G.TRIANGLES,n,o.small?G.UNSIGNED_SHORT:G.UNSIGNED_INT,off*(o.small?2:4))
   }
   if(blending){G.depthMask(true);G.disable(G.BLEND)}
  }
  if(pass===0&&carCount11&&trafficDraw11.some(([i])=>clearUnits11.has(i))){
   G.enable(G.BLEND);G.blendFuncSeparate(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA,G.ZERO,G.ONE);
   G.depthMask(false);fleetGL11(true);G.depthMask(true);G.disable(G.BLEND)
  }
  if(!pass)streetHistory12(W,H,Math.max(glLens11,1.12*H/W),basis12)
 }
 draw=()=>{
   const restore=borrowMatch11();
   try{drawScene11()}finally{restore?.()}
 };
 function drawScene11(){
   let doGPU=!!(want7&&wg7&&walking&&!clay&&!historic&&!fail7);
   const changed=doGPU!==active7;active7=doGPU;
   if(changed){dirty=true;last12=null}
   if(!doGPU&&(!last12||quality7!==2||!walking||climate10.wet<=.06||rail8()||historic||clay||
     canvas.width!==frameWidth12||Math.ceil(canvas.height*.63)!==frameHeight12||
     Math.hypot(last12.x-cx,last12.y-cy,last12.z-cz)>1.85||last12.fused!==fused)){
    last12=null;G.uniform4f(prevEye12,0,0,0,0)
   }
   const old11=beginCamera11();
   try{
   updateReach11();
   if(dirty)refresh();
   instrumentUpdate11();fleetBuild11();buildSheet11();
   if(doGPU){
    try{wg7.draw(dirty)}catch(e){failGPU7(e);doGPU=active7=false;dirty=true}
   }
   if(!doGPU){
    if((drive11.active&&!drive11.visible||ride10.bike)&&instrumentEpochGL11!==instruments11.epoch){
     G.activeTexture(G.TEXTURE8);G.bindTexture(tex,consoleGL11);
     G.texSubImage2D(tex,0,0,0,G.RGBA,G.UNSIGNED_BYTE,instruments11.screen);
     instrumentEpochGL11=instruments11.epoch;G.activeTexture(G.TEXTURE0)
    }
    maskPassGL11();if(dirty)render(1);render(0)}
   }finally{endCamera11(old11)}
   dirty=false;$('wg7').hidden=!doGPU;
   let label=doGPU?'WebGPU':load7?'载入中':want7?'GPU 待用':'WebGL';
   if($('backend7').textContent!==label){$('backend7').textContent=label;$('backend7').classList.toggle('on',doGPU)}
   frames7++;if(match11.capturing)return;
   if(!walking)ink();labels();
   $('needle').style.transform='rotate('+(heading/rad)+'deg)';
   $('here').textContent='视心海拔 '+(ground(cx,cy)+63).toFixed(1)+' m　·　视宽 '+(span*Math.max(canvas.width/canvas.height,1)).toFixed(0)+' m';
 };
 pick=(x,y)=>{
  let a=new Uint8Array(4),r=canvas.getBoundingClientRect();
  const u=clamp(Math.floor((x-r.left)*canvas.width/r.width),0,canvas.width-1),v=clamp(canvas.height-1-Math.floor((y-r.top)*canvas.height/r.height),0,canvas.height-1);
  // Single-sample ID buffer avoids mixed identifiers on antialiased edges.
  render(2,u,v);G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,a);G.bindFramebuffer(fbo,null);
  const i=a[0]+a[1]*256-1;
  if(i===65000)return view5("air");if(i>=0&&i<B.length)select(i,false);else redraw();
 };
 ready=true;
}
