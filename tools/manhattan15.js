// Build the public Manhattan street templates (Blendi, MIT, 88bd649).
// Run node tools/manhattan15.js <local Manhattan- folder>. No downloads.
// Gait data derived from Ian Mason's 100STYLE, CC BY 4.0. See accompanying notices.
'use strict'
const fs=require('fs'),path=require('path'),zlib=require('zlib'),assert=require('assert')
const root=path.resolve(__dirname,'..'),src=path.resolve(process.argv[2]||path.join(root,'../../Manhattan-'))
const read=name=>fs.readFileSync(path.join(src,name),'utf8').replaceAll('\r','')
const T=require(path.join(src,'three.js'))
global.window=global;global.parts={};global.location={search:''}
const {min,max,abs,sin,cos,sqrt,PI,round,hypot,floor}=Math
function fragment(text,start,end){
 const i=text.indexOf(start),j=text.indexOf(end,i+1)
 assert(i>=0&&j>i,'Source changed at '+start+' / '+end)
 return text.slice(i,j)
}
function figures(){
 const raw=read('parts/walkers.js')
 Function(raw.replace('window.parts.walkers=walkers','window.parts.walkers={wardrobe,tailor,animator,faceRegister,faceSwatches,stride,clothingShape}'))()
 return parts.walkers
}
function random(seed){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>0)/4294967296}
function traffic(){
 const raw=read('parts/cars.js')
 const part=(a,b)=>fragment(raw,a,b)
 const build=part(' function decal(a,b,c,d,x,y,w,h){',' // Four small albedo studies')+
   part(' const matte=(rgb,rough=', ' const climate=')+
   part(' const finish=()=>({p:'," const name='SoHo fleet")+
   part(' let coat,pivot=null',' const random=k.rng(81097)')+
   part(' const patterns=[',' const colors=[')+
   part(' function form(model,mesh)',' function compactFaces(')
 return Function('T','k',`
 const templatesOnly=true;let decals
 ${build}
 return (model,far)=>{
   low=far;solid=finish();windows=finish();marks=finish();decals=finish()
   const spec=patterns[model];park(...spec,model)
   for(const shell of [solid,windows,decals])form(model,shell)
   return {spec,solid,windows,decals,joinPanels}
 }`)(T,{eco:false})
}
const people=figures(),body=traffic()
const frame=new Float32Array(people.stride*4),pose=people.animator(T,frame,{T,height:()=>0})
function makePerson(type,seed,extra={}){
 const rand=random(91351+seed*9043),o={id:seed,type,delay:rand()*2*PI}
 people.wardrobe(o,rand,new T.Color())
 return Object.assign(o,{x:0,z:0,d:1.9,v:o.speed,dir:0,heading:0,slopeX:0,slopeZ:0,ground:0,
   turn:0,lastDir:0,focusYaw:0,focusPitch:0,yieldSide:0,clearance:0,
   stepAside:0,detailed:true,wet:0,rainLift:0,gait:0,scale:1,width:1},extra)
}
function bones(type,phase,extra={}){
 const o=makePerson(type,6+type,{gait:phase,...extra})
 frame.fill(0)
 pose(o,11+phase,0,1,{x:0,y:1.54,z:3.48},0)
 assert(frame.every(Number.isFinite),'Non-finite pose '+type)
 return o
}
if(process.argv.includes('--probe')){
 for(const m of [1,0,2,5,3,9]){
  const {solid:s,windows:w,spec}=body(m,false)
  console.log(spec,s.p.length/3,s.idx.length/3,w.p.length/3,[...new Set(s.axle.filter((_,i)=>i%2===0))].slice(0,7))
 }
 for(let t=0;t<9;t++){
  const g=people.tailor(T,t,false,true)
  const o=bones(t,.4)
  console.log(t,g.attributes.position.count,g.index.count/3,'rig',new Set(g.attributes.aCloth.array.filter((_,i)=>i%4===0)).size,'portrait',frame[284],frame.slice(0,4))
 }
 console.log('rain',bones(2,.12,{wet:1,rainLift:0,umbrella:true,putAway:true}).umbrellaX)
 console.log('sit',bones(4,.12,{seat:.45,walkWeight:0,rest:true}).type)
}

// Export the original tailoring shader for a one-time, local transform
// feedback pass. Solve lapels, cuffs, hair silhouettes and portrait landmarks
// in bind space. Game frames only need two-bone skinning and dye swatches.
const scratch=path.join(root,'cache/mh15')
fs.mkdirSync(scratch,{recursive:true})
const b64=v=>Buffer.from(v.buffer,v.byteOffset,v.byteLength).toString('base64')
const save=(p,d)=>fs.writeFileSync(path.join(scratch,p),JSON.stringify(d))
function tailorShader(){
 const raw=read('parts/walkers.js')
 const code=(a,b)=>fragment(raw,a,b).slice(a.length)
 const header=code('s.vertexShader=rig+clothingShape+`','`+s.vertexShader.replace')
 const tint=code("       #include <color_vertex>", "`).replace('#include <beginnormal_vertex>'")
 const bind=code("replace('#include <beginnormal_vertex>',`","`).replace('#include <begin_vertex>'")
 const fit=code("replace('#include <begin_vertex>',`",'       vec3 transformed=(localRig*vec4(rest,1.)).xyz;')
 return `#version 300 es
 precision highp float; precision highp int;
 #define FACE_FIT 1
 #define PI 3.141592653589793
 #define saturate(x) clamp(x,0.,1.)
 const mat4 viewMatrix=mat4(1.);
 in vec3 position,normal,color;
 uniform vec4 pattern[72];
 vec4 rowAt(int i){return pattern[i];}
 out vec3 bakeP,bakeN,bakeC;
 out vec2 bakeUV;
 vec3 vColor;
 ${people.clothingShape}
 ${header.replaceAll('attribute ','in ').replaceAll('varying ','')}
 void main(){
   vColor=color;
   ${tint}
   ${bind}
   ${fit}
   bakeP=rest;bakeN=bindNormal;bakeC=vColor.rgb;bakeUV=vHeadGrid;
   gl_Position=vec4(0.,0.,0.,1.);
 }`
}
const costumes=[0,1,2,3,4,5,6,7,8]
function prepare(){
 const tasks=[]
 const profile=[4,5,6,7,14,15,8,9,0]
 for(const t of costumes){
  const o=bones(t,.319)
  const sample=frame.slice();sample[284]=profile[t]
  // Choose a single sewn option for each exported block. Cloth dye and build
  // are independently varied per person, never chosen again on LOD changes.
  if(t===0)sample[283]=1
  if(t===8)sample[283]=7
  const meshes=[]
  for(let lod=0;lod<3;lod++){
   const g=people.tailor(T,t,lod===2,lod===0)
   const attr={}
   for(const [key,a] of Object.entries(g.attributes))attr[key]=[a.itemSize,b64(a.array)]
   const key='outfit'+t+'_'+lod
   save(key+'.json',{key,n:g.attributes.position.count,attr,indices:b64(g.index.array),pose:[...sample]})
   meshes.push(key)
  }
  tasks.push(...meshes)
 }
 save('work.json',{tasks,vs:tailorShader(),eyes:people.faceRegister.flatMap(x=>x.slice(0,4)),lips:people.faceRegister.flatMap(x=>x.slice(4)),neutral:people.faceSwatches.flat().map(x=>x/255),profile})
}
if(process.argv.includes('--fit'))prepare()

// Coordinates of a pedestrian stay in the source bind space until the
// skinned result is permuted to forward, left, up on the GPU.
const readTask=f=>JSON.parse(fs.readFileSync(path.join(scratch,f),'utf8'))
const f32=b=>new Float32Array(Uint8Array.from(b).buffer)
const pack=a=>zlib.gzipSync(Buffer.from(a.buffer,a.byteOffset,a.byteLength),{level:8}).toString('base64')
const sat=x=>min(1,max(0,x)),byte=x=>round(255*sat(x))
const smooth=(l,h,x)=>{const u=sat((x-l)/(h-l));return u*u*(3-2*u)}
function outfit(t,lod){
 const key='outfit'+t+'_'+lod,job=readTask(key+'.json')
 const rig=f32(Buffer.from(job.attr.aCloth[1],'base64'))
 const uv=f32(Buffer.from(job.attr.portrait[1],'base64'))
 const D=f32(fs.readFileSync(path.join(scratch,key+'.f32')))
 const indices=new Uint16Array(Uint8Array.from(Buffer.from(job.indices,'base64')).buffer)
 const bytes=new ArrayBuffer(20*job.n),v=new Int16Array(bytes),meta=new Uint32Array(bytes)
 for(let j=0;j<job.n;j++){
  const a=j*11,k=j*10,b=j*4
  for(let i=0;i<3;i++){
   v[k+i]=round(D[a+i]*14000)
   v[k+i+3]=round(D[a+i+3]*30000)
  }
  const joint=rig[b],weight=byte(max(0,rig[b+2]))>>1,second=weight?rig[b+1]:joint,cloth=rig[b+3]
  assert(joint>=0&&joint<17&&second>=0&&second<17)
  const u=uv[j*2]*256,h=uv[j*2+1]*256
  const edge=abs(u-128)+18.6*(1-smooth(28,84,h))+8.1*smooth(132,171,h)
  const mix=(1-smooth(49,86,edge))*(1-smooth(151,182,h))*smooth(18,38,h)
  const face=D[a+9]>0&&cloth===0
  // 21 joint + swatch bits, and three fade bits. Everything fits exactly in
  // the 24-bit mantissa used by both real-time vertex formats.
  const fade=face?round(7*mix):0
  meta[j*5+3]=joint|(second<<5)|(weight<<10)|(cloth<<17)|(fade<<21)
  const color=i=>byte(Math.pow(max(0,D[a+6+i]),1/2.2))
  // Signed face UV instead of RGB; an 11-bit cell would blur the eye rims.
  const tile=round(D[a+9]*4095/1254)+round(D[a+10]*4095/1254)*4096
  meta[j*5+4]=face?(-tile-1)>>>0:color(0)+(color(1)<<8)+(color(2)<<16)
 }
 return {id:'mh15_'+t+'_'+lod,skin:t,level:lod,verts:job.n,count:indices.length,v:pack(v),i:pack(indices)}
}
function gait(t){
 const control=makePerson(t,6+t),cols=[],frames=[],start={}
 // Clothes may vary without changing the face fit or moving a body joint.
 for(let j=0;j<12;j++){
   const o=makePerson(t,j*307+21+t)
   for(let k=0;k<12;k++){
    for(let i=0;i<3;i++){
     const slot=4*k+i
     let r=(max(.0015,o.colors[slot])/max(.0015,control.colors[slot]))**.45455
     if(k===0||k===1||k===10||k===11)r=1
     if(k===1)r=([1,2,6].includes(t)?.52:.88)*[1,.988,1.019][i]
     cols.push(round(min(6,max(.085,r))*1000)/1000)
    }
   }
 }
 const profile=readTask('work.json').profile[t]
 function clip(id,n,extras){
  start[id]=[frames.length/208,n]
  for(let j=0;j<n;j++){
   const o=bones(t,j/n,extras)
   for(let k=0;k<204;k++){
    assert(abs(frame[k])<3.27,t+'/'+id+' pose out of range')
    frames.push(round(frame[k]*10000))
   }
   frames.push(round(10000*(o.umbrellaX||0)),round(10000*(o.umbrellaY||0)),round(10000*(o.umbrellaZ||0)),0)
  }
 }
 clip('walk',28,{})
 clip('idle',5,{walkWeight:0,rest:true,v:0})
 clip('sit',5,{seat:.461,walkWeight:0,rest:true,v:0})
 if(t!==6&&t!==7){
   const umbrella={putAway:true,umbrella:true,rainLift:0,wet:1}
   clip('wet',20,umbrella);clip('wait',4,{...umbrella,walkWeight:0,rest:true,v:0})
 }
 return {start,profile,neutral:people.faceSwatches[profile],colors:pack(new Uint16Array(cols.map(x=>round(x*1000)))),poses:pack(new Int16Array(frames))}
}
function makeCrowd(){
 const result={units:[],motion:[],faces:fs.readFileSync(path.join(src,'data/street-faces.webp')).toString('base64')}
 for(const t of costumes){
  result.motion.push(gait(t))
  for(let i=0;i<3;i++)result.units.push(outfit(t,i))
 }
 return result
}
if(process.argv.includes('--crowd')){
 const a=makeCrowd();console.log('wardrobe packed',JSON.stringify(a).length)
 save('people.json',a)
}

// Rigid meshes retain the game's compact interleaved format. Convert source
// x-right / y-up / minus-z forward into the town's +x forward / +z up.
function rigid(g,xyz,get,scale=8000){
 const {position:p,normal:n}=g.attributes,indices=g.index.array
 const v=new Int16Array(p.count*8)
 for(let j=0;j<p.count;j++){
  const a=xyz(p.getX(j),p.getY(j),p.getZ(j),j,false)
  const b=xyz(n.getX(j),n.getY(j),n.getZ(j),j,true),size=hypot(...b)||1
  for(let k=0;k<3;k++){
   assert(Number.isFinite(a[k])&&abs(a[k])*scale<32767,'mesh bounds')
   v[j*8+k]=round(a[k]*scale);v[j*8+3+k]=round(30000*b[k]/size)
  }
  const [swatch,tag]=get(j);v[j*8+6]=swatch;v[j*8+7]=tag
 }
 return {verts:p.count,count:indices.length,scale,v:pack(v),i:pack(new Uint32Array(indices))}
}
function umbrellas(){
 const raw=read('city/walkers.js')
 const block=fragment(raw,' function umbrellaBatch(){','   const g=new T.BufferGeometry()')
 const p=Function('k','const {abs,min,max,cos,sin,PI}=Math;'+block+'return {vertices,indices,colors,panels}};return umbrellaBatch()')({T})
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p.vertices,3))
 g.setIndex(p.indices);g.computeVertexNormals()
 // The source stem runs from y=-1.024 to +.047, with the grip at -.930.
 return {id:'mh15_rain',...rigid(g,(x,y,z,j,n)=>[z,x,y+(n?0:.93)],j=>[p.panels[j*2]<0?9:p.colors[j*3]<.81?1:0,0])}
}
function publishCrowd(){
 const a=makeCrowd()
 a.units.push(umbrellas(),dove15(),rider15(a,2,true,'mh15_cycleHead'),rider15(a,2,false,'mh15_head'),rider15(a,6,false,'mh15_keeper'))
 const file=path.join(root,'assets/street15.js')
 fs.writeFileSync(file,'// Manhattan street templates © 2026 Blendi (MIT). 100STYLE © Ian Mason (CC BY 4.0).\nconst MHStreet15='+JSON.stringify(a)+';\n')
 console.log('street',a.units.length,fs.statSync(file).size)
}
if(process.argv.includes('--build')||process.argv.includes('--people'))publishCrowd()

// Passenger vehicles use original near and far templates including panel
// welding. The licence plate patch is kept; no Manhattan curb signs or NYC
// taxi emblems are attached to Hunan's road users.
const models15=[
 [1,4.595,1.808,1.464,'三厢轿车'],[0,4.574,1.87,1.702,'城市越野'],
 [2,4.094,1.73,1.491,'两厢车'],[5,4.837,1.847,2.107,'厢式货车'],
 [3,4.62,1.811,1.558,'旅行车'],[9,4.611,1.824,1.452,'电动轿车'],
 [7,4.703,1.826,1.426,'运动轿车']
]
const palette15=['d6d8d9','233341','12161a','b9c0c1','212425','858e91','d7e8ed','991812','efbb46','214276','7bb69a','191c20','101319','292827','eee8d9','e13524','607484','40454a','ab4721','986749','453930','102637','aba294','76cdec','2d3132']
function tone15(s,i,glass){
 const tag=s.f[4*i+3],r=s.uv[3*i],g=s.uv[3*i+1],b=s.uv[3*i+2]
 if(glass)return s.f[4*i+2]>.54?16:1
 if(tag>.62&&tag<1.01)return 0
 if(tag===-1||tag===-8)return tag===-8?15:7
 if(tag===-10||tag===-11)return 2
 if(tag===-2)return 14
 if(tag===-3)return 6
 if(tag===-5)return 8
 if(tag===5)return 3
 if(tag===4)return 5
 if(s.f[4*i]>=.80&&r<.019&&g<.02&&b<.022)return r<.004?2:4
 const c=new T.Color(r,g,b).getHexString()
 let j=palette15.indexOf(c)
 if(j<0){
  if(palette15.length>=253){
   let e=1e4
   for(let k=24;k<palette15.length;k++){
    const p=new T.Color('#'+palette15[k]),d=(p.r-r)**2+(p.g-g)**2+(p.b-b)**2
    if(d<e){e=d;j=k}
   }
  }else{j=palette15.length;palette15.push(c)}
 }
 return j
}
function automobile15(k,lod){
 const [model,length,width,height,name]=models15[k]
 const far=lod>0,{spec,solid,windows,decals,joinPanels}=body(model,far)
 const sx=length/spec[0],sy=width/spec[1],sz=height/spec[2]
 const set=new Set()
 for(let j=0;j<solid.p.length/3;j++)if(solid.axle[2*j]>0)set.add(-solid.axle[j*2+1])
 const rear=min(...set),front=max(...set)
 assert(set.size===2&&rear<0&&front>0)
 const axle=.5*(front-rear)*sx,bias=.5*(front+rear)*sx
 const wheel=(.145+max(...solid.axle.filter((x,i)=>i%2===0)))*sz,track=(spec[1]*.5-(model===5?.181:.133))*sy
 const meta={name,length,width,height,axle,bias,track,wheel,body:k,level:lod,source:model}
 function geometry(s,glass){
  const geo=new T.BufferGeometry(),g=s.p,joints=[],paint=[]
  const rot=(x,y,z)=>[-z,-x,y]
  for(let j=0;j<g.length;j+=3){
   const i=j/3
   let id=0
   const hub=s.axle[2*i],pivot=-s.axle[2*i+1]
   if(hub>0)id=(pivot>0?3:1)+(g[j]<0?1:0)
   else if(s.f[i*4+3]>=1.7&&s.f[i*4+3]<2.4)id=-1
   paint.push(tone15(s,i,glass));joints.push(id)
  }
  if(!glass&&!far){
   for(let j=0;j<decals.p.length;j+=12){
    if(abs(decals.uv[j/3*2]-2/512)>.0001||abs(decals.uv[j/3*2+1]-(1-127/2048))>.001)continue
    const first=g.length/3,X=[],Z=[]
    for(let n=0;n<4;n++){X.push(decals.p[j+3*n]);Z.push(decals.p[j+3*n+1])}
    const mean=a=>a.reduce((x,s)=>x+s,0)/a.length
    // Thin plate, laid out on the original number box. ID -11 through -14
    // carries the four UV corners, with outward legibility at both ends.
    for(let n=0;n<4;n++){
     const idx=j+n*3,v=decals.p[idx+2],side=Math.sign(-v)
     const t=(X[n]-mean(X))*-side
     g.push(mean(X)+Math.sign(X[n]-mean(X))*.212/sy,mean(Z)+Math.sign(Z[n]-mean(Z))*.067/sz,v-side*.005)
     paint.push(model===9?10:9);joints.push(-11-(t>0?1:0)-(Z[n]>mean(Z)?0:2))
     s.f.push(.325,0,0,0)
    }
    s.idx.push(first,first+1,first+2,first,first+2,first+3)
   }
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(g,3))
  geo.setAttribute('mcFinish',new T.Float32BufferAttribute(s.f,4));geo.setIndex(s.idx)
  geo.computeVertexNormals()
  if(!glass&&!far)joinPanels(geo)
  return rigid(geo,(x,y,z,j,normal)=>{
   if(normal)return rot(x/sy,y/sz,z/sx)
   if(joints[j]>0){
    // Keep tyre diameter round as each source shell is fitted to local spaces.
    const cx=-s.axle[j*2+1];z=-(cx*sx+(-z-cx)*sz)
   }else z*=sx
   return rot(x*sy,(y+.145)*sz,z)
  },j=>[paint[j],joints[j]])
 }
 const shell={...meta,...geometry(solid,false)},glass={id:'mh15_glass'+k+'_'+lod,...geometry(windows,true)}
 console.log('fleet',k,lod,round(wheel*1000),shell.count/3,glass.count/3)
 return {shell,glass}
}
function publishFleet(){
 const units=[],glass=[]
 for(let i=0;i<models15.length;i++){
  const hi=automobile15(i,0),low=automobile15(i,1)
  const {v,i:index,...small}=low.shell
  units.push(hi.shell,low.shell,{...small,level:2,alias:3*i+1})
  glass.push(hi.glass,low.glass)
 }
 const file=path.join(root,'assets/vehicles.js')
 const result={colors:palette15,units,glass}
 fs.writeFileSync(file,'const FLEET11='+JSON.stringify(result)+';\n')
 console.log('vehicle pack',palette15.length,fs.statSync(file).size)
}
if(process.argv.includes('--build')||process.argv.includes('--fleet'))publishFleet()

// Preserve the profile, joinery, armrests and fasteners, without transferring
// the Manhattan site list. These templates are placed by the local Blender map.
function streetFurniture15(){
 const a=read('city/benches.js'),b=read('city/furniture.js')
 const {park,parkFoot,dot,pedestal}=Function(fragment(a,'const {cos','const live=new WeakMap()')+';return {park,parkFoot,dot,pedestal}')()
 const library={}
 function add(name,g,mat){
  const p=g.attributes.position.array,c=g.attributes.color?.array,u=g.attributes.uv?.array
  const out=library[name]??={p:[],f:[]},base=out.p.length
  for(let j=0;j<p.length;j+=3)out.p.push([p[j],p[j+2],p[j+1]].map(t=>round(t*1e5)))
  let I=g.index?.array||Array.from({length:p.length/3},(_,i)=>i)
  for(let i=0;i<I.length;i+=3){
   let x=I[i],y=I[i+1],z=I[i+2],k=mat
   if(new Set([x,y,z].map(j=>out.p[base+j].join())).size<3)continue
   if(!k){
    const r=c[x*3],t=c[x*3+1],h=c[x*3+2]
    const wood=r===t&&t===h&&u[x*2+1]>.37&&!['dot','pedestal'].includes(name)
    k=wood?-1-Math.min(8,Math.floor((1-u[x*2+1])*512/38)):r>.7?7:r>.37?6:r<.09?8:116
   }
   out.f.push([base+x,base+z,base+y,k])
  }
 }
 for(const settee of [true,false]){
  add(settee?'seven':'fair',park(T,true,settee))
  add(settee?'leg':'arch',parkFoot(T,true,settee))
 }
 add('dot',dot(T,true,true));add('pedestal',pedestal(T,true))
 // The cylindrical sorters use the source's actual 12-sided openings and
 // lid dimensions. Keep our own colour codes and omit New York decals.
 const bin=fragment(b,'   function bin(m,seed){','      if(m===2||m===3){')
 const housing=fragment(b,'      if(m===2||m===3){','      const body=m===5?')
 for(let mode of [2,3]){
   const name=mode===2?'blue':'green',mark=mode===2?26:18
   let flipped=false,shift=0
   const chrome=6,slate=8,soot=9
   function unit(id,x,y,z,w,h,d,col){
    const shape=id==='box'?new T.BoxGeometry():new T.CylinderGeometry(1,1,1,12,1,id==='o12')
    shape.scale(w,h,d).translate(x,y+shift,z)
    if(flipped)shape.rotateY(PI)
    add(name,shape,col===0x117aba||col===0x14834f?mark:col)
   }
   const scope={geom:{o12:'o12'},chrome,slate,soot,detail:false,skin:unit,item:unit,
    cyl:(x,y,z,r,h,c)=>unit('c12',x,y,z,r,h,r,c),box:(...p)=>unit('box',...p),
    local:(x,y,z,angle,fn)=>{flipped=!!angle;shift=y;fn();flipped=false;shift=0},
    face(){},PI,H:PI/2,A:null,cells:{},scale:new T.Vector3(),mat4:new T.Matrix4(),
    push:()=>unit('c12',0,.991,0,.114,.01,.114,soot)}
   const code=bin+housing+' } return bin'
   Function(...Object.keys(scope),code)(...Object.values(scope))(mode,0)

  }
 const file=path.join(root,'tools/street15.json')
 fs.writeFileSync(file,JSON.stringify(library)+'\n')
 console.log('street fixtures',Object.entries(library).map(([k,v])=>[k,v.f.length]))
}
if(process.argv.includes('--fixtures')||process.argv.includes('--build'))streetFurniture15()

// Blendi's four-joint rock dove. Use the same vertex stream as walkers so
// that feet, pecking and direction are identical in GL, GPU and shadow views.
function dove15(){
 const code=read('city/birds.js')
 const gen=Function('T','const {PI,sin,cos,abs,hypot,min,max,atan2}=Math,tau=2*PI;'+
  fragment(code,'  const surface=()=>','  function mallard(male)')+
  fragment(code,'  function rockDove(i){','  function slider(i)')+
  fragment(code,'  function geometry(data,coat){','  function assemble(parts)')+
  'rockDove(0);return geometry(body,false)')
 const g=gen(T),{position:p,normal:n,color:c,wildJoint:j}=g.attributes
 const bytes=new ArrayBuffer(p.count*20),v=new Int16Array(bytes),meta=new Int32Array(bytes)
 for(let i=0;i<p.count;i++){
  for(let k=0;k<3;k++){
   v[i*10+k]=round(14000*p.array[i*3+k])
   v[i*10+k+3]=round(30000*n.array[i*3+k])
   const b=byte(Math.pow(c.array[i*3+k],1/2.2))
   meta[i*5+4]|=b<<(k*8)
  }
  meta[i*5+3]=j.array[i]
 }
 return {id:'mh15_dove',skin:9,level:0,count:g.index.count,verts:p.count,v:pack(v),i:pack(new Uint16Array(g.index.array))}
}

// Use the same fitted portrait in walk, close orbit, bicycle and ball modes.
// The helmet shell, collar and webbing come from the local cyclePortrait.js.
// The source's fallback face and overpainted eyelids are not drawn underneath.
function rider15(all,t,withHelmet,id){
 const src=all.units.find(m=>m.id==='mh15_'+t+'_0')
 const raw=zlib.gunzipSync(Buffer.from(src.v,'base64')),tri=zlib.gunzipSync(Buffer.from(src.i,'base64'))
 const shorts=new Int16Array(raw.buffer,raw.byteOffset,raw.byteLength/2)
 const words=new Int32Array(raw.buffer,raw.byteOffset,raw.byteLength/4)
 const indices=new Uint16Array(tri.buffer,tri.byteOffset,tri.byteLength/2)
 const records=[],faces=[],back=new Map()
 const add=(i)=>{
  if(back.has(i))return back.get(i)
  const u=i*10,j=i*5+3,swatch=(words[j]>>17)&15
  const out=records.length
  records.push([shorts[u+2]-round(14000*(withHelmet?.012:.025)),shorts[u],shorts[u+1]-round(14000*(withHelmet?1.536:1.526)),
   shorts[u+5],shorts[u+3],shorts[u+4],swatch<<17,words[j+1]])
  back.set(i,out);return out
 }
 for(let i=0;i<indices.length;i+=3){
  const f=indices.subarray(i,i+3)
  if(f.every(j=>(words[j*5+3]&31)===2))faces.push(...Array.from(f,add))
 }
 if(withHelmet){
  let script=fragment(read('city/cyclePortrait.js'),'const {PI,abs',' function exact(buffer)')
  script=script.replace(fragment(script,'   // The original atlas resolves',' // No uncapped opening'),' }\n')
  script=script.replace(fragment(script,' // No uncapped opening',' const geom=new T.BufferGeometry()'),'')
  const g=Function('T',script+'return geom}return equipment(T)')(T)
  const {position:p,normal:n,color:c}=g.attributes
  const base=records.length
  for(let j=0;j<p.count;j++){
   let code=0
   for(let k=0;k<3;k++)code|=byte(c.array[j*3+k]**(1/2.2))<<(8*k)
   records.push([round(p.getZ(j)*14000),round(p.getX(j)*14000),round(p.getY(j)*14000),round(30000*n.getZ(j)),round(30000*n.getX(j)),round(30000*n.getY(j)),0,code])
  }
  for(const index of g.index.array)faces.push(index+base)
 }
 const b=new ArrayBuffer(20*records.length),a=new Int16Array(b),m=new Int32Array(b)
 records.forEach((r,j)=>{a.set(r.slice(0,6),10*j);m[j*5+3]=r[6];m[j*5+4]=r[7]})
 return {id,skin:10,profile:t,level:0,count:faces.length,verts:records.length,v:pack(a),i:pack(new Uint16Array(faces))}
}
