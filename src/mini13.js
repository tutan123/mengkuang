// Manhattan city/minimap.js, Blendi (MIT). Local projection is east = -Y, south = -X.
// See src/third_party/Manhattan-LICENSE.txt. Reuse the original symbols, clipping,
// field of view, player and destination marks, compass and control behaviour.
const movingMap13=(()=>{
const {min,max,abs,cos,sin,atan2,hypot,round,floor,ceil,PI}=Math,TAU=2*PI
const clamp=(n,a,b)=>max(a,min(n,b))

const styles={
  place:['#ffd992','M-5 -2L0 -5 5 -2M-5 4H5M-4 -1H4M-3 0V2.5 M0 0V2.5 M3 0V2.5'],
  garden:['#a7edb9','M0 -5L-3 -1H-2L-4 2.5H4L2 -1H3Z M0 2V5'],
  train:['#b6dafa','M-3 3H3Q4 3 4 1V-3Q4 -5 2 -5H-2Q-4 -5 -4 -3V1Q-4 3 -3 3 M-4 -1H4 M-2 1H-1.8M2 1H1.8 M-2 3L-3.5 5 M2 3L3.5 5'],
  bike:['#9be2ff','M-3.7 .2a2.35 2.35 0 1 0 .1 0 M3.8 .2a2.35 2.35 0 1 0 .1 0 M-3.8 2.4L-1.6 -1.8 1 2.4H-3.7M1 2.4L2.5 -2M2 -4H3L4 2M-2.8 -2H2.6'],
  pier:['#9be8ef','M0 -5V-3 M-3 -1V-3H3V-1 M-3 3L-5 0L0 -1L5 0L3 3 M-5 4Q-3 5 -1 4Q1 3 3 4L5 4'],
  tower:['#ffd992','M-4 5H4 M-3 5V-1H-1.5V-3H1.5V-1H3V5 M0 -3V-6 M0 1V3'],
  camera:['#ffcf9a','M-5 4V-3H-2L-1 -4H1L2 -3H5V4Z M0 -1.7a2.4 2.4 0 1 0 .1 0']
}

 const root=$('mini11'),canvas=$('compass11'),c=canvas.getContext('2d',{alpha:false})
 const compass=$('mini-north'),size=$('mini-size'),stats={north:null,zoom:0},paths={},texts=new Map(),occupied=[]
 let width,height,ratio,large=false,zoom=0,orientSetting='auto',turn=0,current=null
 for(const key in styles)paths[key]=new Path2D(styles[key][1])
 const font='600 11.5px "Microsoft YaHei UI",sans-serif'
 function toggleSize(){
   large=!large
   root.classList.toggle('big',large)
   size.setAttribute('aria-label',large?'收起小地图':'展开小地图')
   size.setAttribute('aria-pressed',String(large))
   size.title=large?'收起小地图 (O)':'展开小地图 (O)'
 }
 function toggleNorth(){
   orientSetting=stats.north?'follow':'north'
 }
 function magnify(direction){
   zoom=clamp(zoom+direction,-3,3)
   stats.zoom=zoom
 }
 function dot(x,y,r,fill,stroke,line=1){
   c.beginPath();c.arc(x,y,r,0,TAU)
   if(fill){c.fillStyle=fill;c.fill()}
   if(stroke){c.lineWidth=line;c.strokeStyle=stroke;c.stroke()}
 }
 function textw(s){
   let w=texts.get(s)
   if(w===undefined){if(texts.size>320)texts.clear();w=c.measureText(s).width;texts.set(s,w)}
   return w
 }
 function free(x,y,w,h,mark=true){
   if(x-w<2||x+w>width-2||y-h<2||y+h>height-2)return false
   for(const box of occupied)if(abs(box[0]-x)<w+box[2]&&abs(box[1]-y)<h+box[3])return false
   if(mark)occupied.push([x,y,w,h])
   return true
 }
 function label(s,x,y,a,col='#f4f5ee',edge='#102228ee'){
   c.save();c.translate(x,y);c.rotate(a)
   c.strokeStyle=edge;c.lineWidth=3.55;c.strokeText(s,0,0)
   c.fillStyle=col;c.fillText(s,0,0);c.restore()
 }
 function display(x,z,a,n,scale,guide,heading,cam,journey,sea){
   const d=current,follow=!n
   const lookAhead=follow?(journey==='drive'?.156:.092):0
   const X=width*.5,Y=height*(.5+lookAhead)
   const cs=cos(a),sn=sin(a),sx=scale*cs,sz=scale*sn
   // Same affine projection for streets, the route, field of view and
   // destination. The chase camera may be well behind the vehicle.
   const u=(A,B)=>X+sx*(A-x)-sz*(B-z)
   const v=(A,B)=>Y+sz*(A-x)+sx*(B-z)
   c.setTransform(ratio,0,0,ratio,0,0);c.globalAlpha=1;c.setLineDash([])
   c.lineCap='round';c.lineJoin='round'
   c.fillStyle=sea?'#143a4a':'#253a40';c.fillRect(0,0,width,height)
   const visible=d&&max(abs(d.x-x),abs(d.z-z))*d.scale<d.size*.38&&d.scale/scale<1.5
   if(visible){
      c.save();c.translate(X,Y);c.rotate(a)
      const w=d.size*scale/d.scale
      c.drawImage(d.image,(d.x-x)*scale-w*.5,(d.z-z)*scale-w*.5,w,w)
      c.restore()
   }
   c.font=font;c.textAlign='center';c.textBaseline='middle'
   occupied.length=0
   occupied.push([X,Y,17,17],[18,18,20,21],[width-16,16,16,16],[35,height-12,36,12])
   if(large)occupied.push([width-16,height-33,16,35])
   const stamp=guide&&guide.goal

   const tone='#54deff'
   const pt=(b,a)=>[u(-a,-b),v(-a,-b)]
   if(!rail8()){
    trainInk11(c,pt,scale)
    if(live7&&nav11.drawTraffic){
     for(const t of traffic7)dot(...pt(t.x,t.y),1.74,'#dbe9ea','#233d44',.65)
     for(const t of people7)dot(...pt(t.x,t.y),1.08,'#a4d3ae')
    }
   }
   if(stamp&&nav11.path.length>1&&!nav11.arrived){
    c.beginPath()
    for(let j=nav11.cursor;j<nav11.path.length-1;j++){
     c.moveTo(...(j===nav11.cursor?[X,Y]:pt(...nav11.path[j])))
     c.lineTo(...pt(...nav11.path[j+1]))
    }
    c.strokeStyle='#061e33';c.lineWidth=6.8;c.stroke()
    for(let gap=0;gap<=1;gap++){
     c.beginPath();c.setLineDash(gap?[3,5]:journey==='walk'?[1,5.2]:[])
     c.lineWidth=4.25;c.strokeStyle=gap?'#ffcb78':tone
     for(let j=nav11.cursor;j<nav11.path.length-1;j++)if(Number(nav11.gaps.includes(j))===gap){
       c.moveTo(...(j===nav11.cursor?[X,Y]:pt(...nav11.path[j])))
       c.lineTo(...pt(...nav11.path[j+1]))
     }
     c.stroke()
    }
    c.setLineDash([])
    if(nav11.next)dot(...pt(...nav11.next),4.1,'#f2fbff','#077799',1.45)
   }
   if(stamp){
      const goal=stamp
      const px=u(goal.x,goal.z),py=v(goal.x,goal.z),rx=px-X,ry=py-Y
      const mx=rx<0?X-11:width-X-11,my=ry<0?Y-19:height-Y-10
      let edge=min(1,mx/(abs(rx)+.01),my/(abs(ry)+.01))
      let tx=X+edge*rx,ty=Y+edge*ry
      if(ty<32&&(tx<34||tx>width-32)){edge*=.70;tx=X+rx*edge;ty=Y+ry*edge}
      if(large&&ty>height-65&&tx>width-33){edge*=.82;tx=X+rx*edge;ty=Y+ry*edge}
      if(hypot(rx,ry)>9){
        occupied.push([tx,ty-4,13,14])
        if(edge<.996){
          c.save();c.translate(tx,ty);c.rotate(atan2(rx,-ry))
          c.beginPath();c.moveTo(0,-9);c.lineTo(6.5,2);c.lineTo(-6.5,2);c.closePath()
          c.lineWidth=2.4;c.strokeStyle='#102a35';c.stroke();c.fillStyle=tone;c.fill();c.restore()
        }else{
          dot(tx,ty,3,tone,'#1a2e31',1.45)
          c.strokeStyle='#122425';c.lineWidth=2.75;c.beginPath();c.moveTo(tx,ty);c.lineTo(tx,ty-10);c.stroke()
          dot(tx,ty-9,7.27,tone,'#13262f',1.91);dot(tx,ty-9,3.19,'#173642')
        }
      }
   }
   let points=0,labeled=false,cap=large?10:width<156?2:5
   function pin(x,z,type,title,small=false){
     const px=u(x,z),py=v(x,z),r=small?7.45:9.32
     if(!free(px,py,r+2,r+2))return
     const color=styles[type][0]
     dot(px,py,r+1.32,'#15232ad9')
     dot(px,py,r,color,'#071c2c',1.52)
     c.save();c.translate(px,py)
     c.lineWidth=1.32;c.strokeStyle='#132d37';c.stroke(paths[type])
     c.restore()
     points++
     if(title&&(!labeled||large)&&width>175){
        const w=textw(title),lx=px>width*.54?px-r-w*.5-4:px+r+w*.5+4
        if(free(lx,py,w*.5+1,8)){
          label(title,lx,py,0,color);labeled=true
        }
     }
   }

   if(!rail8()){
    for(const p of targets11){
     if(points>=cap)break
     if(p.id!==nav11.target?.id)pin(-p.y,-p.x,kind(p),p.title)
    }
    if(large&&points<cap)for(const [a,b]of DISTRICT11.cycles||[]){
     if(points>=cap)break
     pin(-b,-a,'bike','',true)
    }
   }
   // Field of view is independent of the direction of travel. An orbit
   // or rear-facing check keeps the arrow pointing down the road.
   c.save();c.translate(X,Y)
   c.rotate(cam+a)
   const spread=clamp((68/Math.max(.75,rig11.zoom))*.0095,.32,.86),radius=clamp(width*.256,31,74)
   const g=c.createRadialGradient(0,0,3,0,0,radius)
   g.addColorStop(0,'#b1ffff94');g.addColorStop(1,'#7cffff00')
   c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,radius,-PI*.5-spread,-PI*.5+spread);c.fill();c.restore()
   c.save();c.translate(X,Y);c.rotate(heading+a)
   const halo=c.createRadialGradient(0,0,7,0,0,20)
   halo.addColorStop(0,'#102a3ccc');halo.addColorStop(1,'#102a3c00');dot(0,0,20,halo)
   c.beginPath();c.moveTo(0,-11);c.lineTo(7.6,7);c.lineTo(0,4);c.lineTo(-7.6,7);c.closePath()
   c.lineWidth=5;c.strokeStyle='#10212a';c.stroke();c.lineWidth=2.29;c.strokeStyle='#fffef4';c.stroke()
   c.fillStyle='#16c8cc';c.fill()
   c.beginPath();c.moveTo(0,-10.2);c.lineTo(0,4);c.lineTo(7.32,6.51);c.closePath();c.fillStyle='#038693';c.fill()
   c.restore()
   // Plotted scale in local units, true north from the rotated city grid.
   if(width>152){
     const n=[5,10,20,25,50,100,200,500,1000,2000].filter(m=>m*scale<=54).pop()||5
     let dist=meters11(n)
     c.save();c.font='600 9.5px "Segoe UI", sans-serif'
     const w=round(n*scale),pad=c.measureText(dist).width
     c.beginPath();c.roundRect(6,height-20,13+w+pad,15,6)
     c.fillStyle='#102124cf';c.fill()
     c.fillStyle=c.strokeStyle='#e3edeb';c.textAlign='left';c.lineWidth=1.3
     c.fillText(dist,10,height-12.2);c.beginPath()
     c.moveTo(14+pad,height-14);c.lineTo(14+pad,height-11);c.lineTo(14+pad+w,height-11)
     c.lineTo(14+pad+w,height-14);c.stroke();c.restore()
   }
   const spin=round((a-0)*1800/PI)/10
   if(spin!==turn){turn=spin;compass.style.setProperty('--needle',spin+'deg')}
   if(stats.north!==n){
     compass.title=n?'跟随方向 (Y)':'北向朝上 (Y)'
     compass.setAttribute('aria-label',n?'跟随方向':'北向朝上')
     compass.setAttribute('aria-pressed',String(n));stats.north=n
   }
 }

 function kind(p){
  const s=p.title+p.type
  if(/站|铁路|列车|轨道|机车/.test(s))return 'train'
  if(/园|树|林|绿|草|田|山/.test(s))return 'garden'
  if(/单车|自行车/.test(s))return 'bike'
  if(/水|湖|塘/.test(s))return 'pier'
  if(/塔|井架|烟囱|大厦|门吊/.test(s))return 'tower'
  if(/航拍|视角|全景/.test(s))return 'camera'
  return 'place'
 }
 function symbol(ctx,p,a,b,r){
  const type=kind(p)
  ctx.save();ctx.translate(a,b);ctx.scale(r/9,r/9)
  ctx.fillStyle=styles[type][0];ctx.strokeStyle='#132d37';ctx.lineWidth=1.6
  ctx.beginPath();ctx.arc(0,0,9.3,0,TAU);ctx.fill();ctx.stroke()
  ctx.lineWidth=1.35;ctx.stroke(paths[type]);ctx.restore()
 }
 function draw(){
  if(!nav11.mini||!walking||deck11.intro)return
  width=canvas.clientWidth;height=canvas.clientHeight
  if(width<8||height<8)return
  ratio=clamp((devicePixelRatio||1)*1.55,1.2,2)
  const w=round(width*ratio),h=round(height*ratio)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const mode=motionMode11(),follow=ride10.bike||drive11.active||coach11.aboard
  const north=orientSetting==='north'||orientSetting==='auto'&&!follow
  const yaw=drive11.active?-drive11.angle:-heading
  const cam=-(heading+(rig11.orbit||0))
  const a=north?0:-yaw,x=-cy,z=-cx
  const normal=rig11.drone?clamp(126/(max(0,cz-ground(cx,cy))+230),.065,.54):drive11.active?.522:ride10.bike?.784:1.04
  const scale=clamp(normal*1.46**zoom,.045,2.6)
  // Keep the corner pixels valid at every bearing. Snapping aerial scale
  // avoids repainting thousands of outlines on every metre of ascent.
  const s=rig11.drone?2**(round(Math.log2(scale)*5)/5):scale
  const key=[!!rail8(),$('slivers').checked,!!fused,large,width,height,s,ratio].join('/')
  if(!current||current.key!==key||max(abs(current.x-x),abs(current.z-z))*s>59){
   const size=ceil(hypot(width,height)+152+height*.34)
   const image=new OffscreenCanvas(ceil(size*ratio),ceil(size*ratio))
   const ctx=image.getContext('2d',{alpha:false});ctx.scale(ratio,ratio)
   chartBase11(ctx,cx,cy,size,size,s,false)
   current={image,x,z,size,scale:s,key}
  }
  const goal=nav11.target
  const guide=!rail8()&&goal?{goal:{x:-goal.y,z:-goal.x}}:null
  display(x,z,a,north,s,guide,yaw,cam,mode,false)
 }
 function command(key){
  if(!nav11.mini)return
  if(key==='y')toggleNorth()
  else if(key==='o')toggleSize()
  else magnify(key==='-'?-1:1)
  draw()
 }
 compass.onclick=()=>command('y')
 size.onclick=()=>command('o')
 const controls=root.querySelectorAll('#mini-zoom button')
 controls[0].onclick=()=>command('-');controls[1].onclick=()=>command('+')
 return {draw,command,symbol,kind,stats}
})();
