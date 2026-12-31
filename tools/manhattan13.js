// Offline asset conversion. Run with node tools/manhattan13.js <Manhattan- folder>.
// Source geometry: Blendi (MIT), city/bikes.js, city/cyclePortrait.js and city/walkerProps.js at 88bd649.
// No Three.js runtime or New York survey files are needed by the game.
'use strict'
const fs=require('fs'), path=require('path'), zlib=require('zlib'), assert=require('assert')
const root=path.resolve(__dirname,'..'),src=path.resolve(process.argv[2]||path.join(root,'../../Manhattan-'))
const read=name=>fs.readFileSync(path.join(src,name),'utf8').replaceAll('\r','')
const T=require(path.join(src,'three.js'))
global.window=global
require(path.join(src,'city/bikes.js'))
// Source-edition procedural portrait and ventilated helmet. Do not request the optional binary.
global.CityAssets={cycleHead:false}
require(path.join(src,'city/cyclePortrait.js'))
const portrait=new T.Group()
CityCyclePortrait({T},portrait)
const cap=portrait.children[0]
assert(cap?.geometry&&cap.position.y>1.4)
const phones=read('city/walkerProps.js')
const begin=phones.indexOf('function travelPhones(k)'),end=phones.indexOf(' const material=',begin)
assert(begin>0 && end>begin && end-begin<8000)
// Extract only the original bevels, camera barrels, flash, glass and chassis.
const phone=Function('k','const {cos,sin,PI}=Math;'+phones.slice(begin,end)+'return g}\nreturn travelPhones(k)')({T})
const palette=Array(156).fill('191f24'),units=[]
// 100 enamel, 101 cycle dash, 102 navigator, 103 handset, 104 headlamp,
// 105 red reflector, 106-111 alloy, 112+ sRGB colours of the source meshes.
palette.splice(0,12,'20787e','0d181b','0e2029','315765','d8faff','b42d23','cbc9be','8d9297','696e72','3b4449','ca953c','dce2e8')
let count=12
const linear=new T.Color()
// Select the shared 144 body swatches from all components up front. A single
// gradient on the glove must not exhaust the palette before the face is read.
function quantize(meshes){
 const samples=new Map()
 for(const g of meshes){
  const c=g.attributes.color
  for(let i=0;i<c.count;i++){
   const hex=linear.setRGB(c.getX(i),c.getY(i),c.getZ(i)).getHexString()
   samples.set(hex,(samples.get(hex)||0)+1)
  }
 }
 const candidates=Array.from(samples,([hex,hits])=>{
  const rgb=parseInt(hex,16)
  return {hex,r:rgb>>16,g:rgb>>8&255,b:rgb&255,hits:1+Math.log(hits),dist:Infinity}
 })
 let best=candidates.reduce((a,b)=>a.hits>b.hits?a:b)
 while(count<palette.length&&best){
  const picked=best
  palette[count++]=picked.hex
  best=null
  let top=0
  for(const v of candidates){
   v.dist=Math.min(v.dist,(v.r-picked.r)**2+(v.g-picked.g)**2+(v.b-picked.b)**2)
   const weight=v.dist*v.hits
   if(weight>top){top=weight;best=v}
  }
 }
}
function match(rgb){
 const hex=linear.setRGB(...rgb).getHexString()
 let id=palette.indexOf(hex,12)
 if(id>=12&&id<count)return id+100
 if(count<156){palette[count]=hex;return 100+(count++)}
 let min=1e8
 for(let j=12;j<count;j++){
  const p=parseInt(palette[j],16),v=parseInt(hex,16)
  const d=((p>>16)-(v>>16))**2+((p>>8&255)-(v>>8&255))**2+((p&255)-(v&255))**2
  if(d<min){min=d;id=j}
 }
 return id+100
}
const pack=a=>zlib.gzipSync(Buffer.from(a.buffer),{level:9}).toString('base64')
const triple=(att,i)=>[att.getX(i),att.getY(i),att.getZ(i)]
const centers={rear:[-.533,0,.337],front:[.533,0,.337],crank:[-.05,0,.306],
 left:[-.05,.108,.469],right:[-.05,-.108,.143],bar:[.323,0,0],glove:[.323,0,0],
 handH:[.206,.244,0],handM:[.206,.244,0],handS:[.206,.244,0],bell:[.356,-.095,0]}
const parts={1:'rear',2:'front',3:'crank',4:'left',5:'right',12:'bar',19:'bar',20:'bar',23:'bell',
 32:'jacket',36:'left',37:'right',44:'glove',45:'sleeve',46:'thighL',47:'thighR',48:'calfL',49:'calfR',
 50:'handH',52:'glove',53:'handM',54:'handS'}
function emit(id,center,v,f){
 const a=new Int16Array(v.length*8),scale=20000,flex=[]
 for(let i=0;i<v.length;i++){
  const [p,n,c,t]=v[i],l=Math.hypot(...n)||1
  for(let j=0;j<3;j++){
   let x=Math.round(scale*(p[j]-center[j]))
   assert(Math.abs(x)<=32767&&Number.isFinite(n[j]),id)
   a[8*i+j]=x;a[8*i+3+j]=Math.round(30000*n[j]/l)
  }
  a[i*8+6]=c;a[i*8+7]=t
  if(v[i][4])flex.push([i,v[i][4]])
 }
 // Remove zero-area caps after quantization, before the Web and glTF exports.
 const keep=[]
 for(let t=0;t<f.length;t+=3){
  const i=8*f[t],j=8*f[t+1],k=8*f[t+2]
  const x=a[j]-a[i],y=a[j+1]-a[i+1],z=a[j+2]-a[i+2]
  const u=a[k]-a[i],w=a[k+1]-a[i+1],q=a[k+2]-a[i+2]
  if(y*q!==w*z||z*u!==x*q||x*w!==u*y)keep.push(f[t],f[t+1],f[t+2])
 }
 f=keep
 assert(f.length&&f.length%3===0&&v.length)
 units.push({flex:flex.length?flex:undefined,id:'mh_'+id,position:center,scale,v:pack(a),i:pack(new Uint32Array(f)),tris:f.length/3})
}
function bake(g,variant){
 const {position:p,normal:n,color:c,rackPart,paint,phonePart}=g.attributes
 const group=new Map(),arr=g.index.array
 const bend=new Map()
 if(g.userData.controls){
  // Reuse the original squeeze and thumb poses. Their supports are disjoint.
  // The vertex spare float holds three signed millimetre offsets, sign selects the lever.
  g.userData.controls(0,1,true)
  const rest=p.array.slice()
  for(const [pressure,age] of [[1,1],[0,.094]]){
   g.userData.controls(pressure,age,true)
   for(let k=0;k<p.count;k++){
    let packed=0
    for(const j of [1,0,2]){
     const d=Math.round((p.array[3*k+j]-rest[3*k+j])*1000)
     assert(Math.abs(d)<128)
     packed=packed*256+128+d
    }
    if(packed!==0x808080){assert(!bend.has(k));bend.set(k,pressure?packed:-packed)}
   }
  }
  g.userData.controls(0,1,true)
 }
 for(let j=0;j<arr.length;j+=3){
  const tag=rackPart?.getX(arr[j])||0
  const name=variant||parts[tag]||'frame'
  if(!group.has(name))group.set(name,{v:[],f:[],seen:new Map()})
  const {v,f,seen}=group.get(name)
  for(let a=j;a<j+3;a++){
   const k=arr[a]
   {
    const [x,y,z]=triple(p,k),[u,b,w]=triple(n,k),rgb=triple(c,k)
    let point=[z,x,y+(tag===10?.012:0)],norm=[w,u,b],mat=match(rgb)
    if(phonePart){
     point=[y,-x,z];norm=[b,-u,w]
     if(phonePart.getX(k)===2)mat=variant==='handset'?103:102
     else if(phonePart.getX(k)===1)mat=106
    }else if(variant==='portrait')mat=match(rgb)
    else if(tag===19)mat=101
    else if(paint?.getX(k))mat=100
    else if(tag===11&&point[0]>.75&&point[2]>.88)mat=104
    else if(tag<32&&rgb[0]>.45&&rgb[1]<.09&&point[0]<-.55)mat=105
    else if(tag===20&&point[1]<-.05&&rgb[0]>.36&&rgb[0]>rgb[2]*1.6)mat=110
    else if(tag===20||tag===23||tag<12&&rgb[0]>.182&&Math.abs(rgb[0]-rgb[2])<.071)
      mat=rgb[0]>.34?106:107
    // The engine stores a flat material index per triangle.
    if(a===j)group.get(name).face=mat
    const ix=k*256+group.get(name).face
    if(!seen.has(ix)){seen.set(ix,v.length);v.push([point,norm,group.get(name).face,tag,bend.get(k)])}
    f.push(seen.get(ix))
   }
  }
 }
 for(const [id,{v,f}] of group)emit(id,centers[id]||[0,0,0],v,f)
}
const player=CityBikes.parked(T,true,false,true),parked=CityBikes.parked(T,true)
const curb=CityBikes.parked(T,false),far=CityBikes.parked(T,false,true)
quantize([player,parked,curb,far,cap.geometry,phone])
bake(phone,'navigator');bake(phone,'handset')
bake(player)
bake(cap.geometry,'portrait')
bake(parked,'parked')
bake(curb,'curb')
bake(far,'far')
// Adapter clamped around the stem. Phone bottom rests on the two rubber lips.
const v=[],f=[]
function detail(geo,center,rotation,mat){
 const mesh=geo.index?geo.toNonIndexed():geo
 mesh.rotateY(rotation);mesh.translate(...center)
 for(let k=0;k<mesh.attributes.position.count;k++){
  f.push(v.length);v.push([triple(mesh.attributes.position,k),triple(mesh.attributes.normal,k),mat,0])
 }
}
const rubber=match([.022,.028,.033])
detail(new T.CylinderGeometry(.022,.022,.026,20),[.356,.132,1.125],0,109)
detail(new T.BoxGeometry(.023,.022,.097),[.382,.132,1.158],.616,109)
const loc=[.415,.132,1.209],tilt=-.55,cp=Math.cos(tilt),sp=Math.sin(tilt)
function pad(x,y,z,l,w,h,m){
 detail(new T.BoxGeometry(l,w,h),[loc[0]+x*cp+z*sp,loc[1]+y,loc[2]-x*sp+z*cp],tilt,m)
}
pad(0,0,-.013,.09,.069,.012,rubber)
for(let s of [-1,1]){
 pad(-.01,s*.038,-.006,.044,.006,.017,109)
 pad(-.010,s*.036,.004,.037,.005,.004,rubber)
 pad(-.075,s*.019,-.004,.005,.014,.017,rubber)
}
emit('mount',[.323,0,0],v,f)
const kit={source:'Manhattan- 88bd649 / Blendi / MIT',loc,tilt,head:[cap.position.z,cap.position.x,cap.position.y],colors:palette.slice(0,count),units}
const dst=path.join(root,'assets/ride13.js')
fs.writeFileSync(dst,'// Blendi, MIT. See src/third_party/Manhattan-LICENSE.txt.\nconst MHRide13='+JSON.stringify(kit)+';\n')
console.log(units.map(a=>a.id+':'+a.tris).join(' '),count,fs.statSync(dst).size)
