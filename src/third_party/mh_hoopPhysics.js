/* Based on city/hoopPhysics.js in https://github.com/tutan123/Manhattan- @88bd649.
Local API name adapted. Court coordinates are converted in basketball.js.
MIT License

Copyright (c) 2026 Blendi

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
'use strict'
// Local court coordinates in metres. Only the initial throw is solved.
// There is no steering or attraction to the hoop once the ball is live.
;(()=>{
const {abs,min,max,sqrt,sin,cos,exp,round}=Math
const H=1/300,G=9.81,R=.12,ring=.235,tube=.012
const drag=.0185,lift=.0028,airSpin=exp(-.12*H)
const clamp=(x,a,b)=>max(a,min(b,x))
function smooth(a,b,t){
 const s=clamp((t-a)/(b-a),0,1)
 return s*s*(3-2*s)
}
function spin(v){return min(19,9.2+v*1.18)*min(1,v/1.5)}
window.XMHoopPhysics=function({floor=()=>0,onEvent=()=>{},court,wet=0}={}){
 // Local adaptation: geometry comes from the same fitted layout as the Blender
 // export. Both rims have a 2 metre setback and an uncovered runoff zone.
 const Z=-court.rim,A=court.halfWidth+.97,B=court.halfLength+1.5
 const Y=floor(0,Z)+3.05
 const b={x:0,y:floor(0,-3.05)+2,z:-3.05,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,
   age:0,made:false,bounces:0,asleep:true,net:0,out:false}
 let active=false,rolling=false,loaded=false,pocket=false,bank=0
 const events={rim:-1,floor:-1,board:-1,post:-1,fence:-1}

 // Invert the actual free-flight integrator in the vertical shot plane.
 // Fix arrival time from the requested distance and a descending arc.
 // Yaw and power errors are applied *after* solving the centered launch.
 function velocity(p,yawError=0,powerError=0){
   const x=-p.x,z=Z-p.z,d=sqrt(x*x+z*z),h=Y-p.y
   const ticks=round(max(.42,sqrt(2*max(0,h+1.16*d)/G))/H),t=ticks*H
   let u=d/t,v=h/t+G*t*.5
   for(let pass=0;pass<4;pass++){
     let ax=u,ay=v,w=spin(u),X=0,S=0
     for(let i=0;i<ticks;i++){
       const f=drag*sqrt(ax*ax+ay*ay),a=-f*ax-lift*w*ay,c=-G-f*ay+lift*w*ax
       X+=H*(ax+H*.5*a);S+=H*(ay+H*.5*c)
       ax+=H*a;ay+=H*c;w*=airSpin
     }
     u+=(d-X)*1.1/t;v+=(h-S)*1.1/t
   }
   const c=cos(yawError),s=sin(yawError),scale=max(0,1+powerError)
   const speed=d>.00001?max(0,u)*scale/d:0
   return {x:(c*x-s*z)*speed,y:v*scale,z:(s*x+c*z)*speed}
 }
 function launch(p,v){
   b.x=p.x;b.y=p.y;b.z=p.z;b.vx=v.x;b.vy=v.y;b.vz=v.z
   const u=sqrt(v.x*v.x+v.z*v.z),w=u>.0001?spin(u)/u:0
   b.wx=-v.z*w;b.wy=0;b.wz=v.x*w
   b.age=b.bounces=b.net=bank=0
   active=true;rolling=loaded=pocket=b.made=b.asleep=b.out=false
   for(const k in events)events[k]=-1
   return b
 }

 // Ball-inflated bounds reject remote objects. Narrow phase uses the
 // closest point on a box, capsule axis or the actual circular rim.
 const shapes=[]
 function shape(kind,e,mu,type,x,y,z,X,Y,Z,r=0){
   const dx=X-x,dy=Y-y,dz=Z-z,rad=R+r,side=rad+(type===2?ring:0)
   shapes.push({kind,e,mu,type,x,y,z,X,Y,Z,dx,dy,dz,rad,inv:1/(dx*dx+dy*dy+dz*dz||1),
     left:min(x,X)-side,right:max(x,X)+side,low:min(y,Y)-rad,high:max(y,Y)+rad,
     near:min(z,Z)-side,far:max(z,Z)+side})
 }
 function pipe(x,y,z,X,Y,Z,r){shape('post',.48,.44,1,x,y,z,X,Y,Z,r)}
 for(const end of [-1,1]){
   const z=end*court.rim,h=floor(0,z)+3.05,foot=floor(0,end*court.foot)
   shape('rim',.69,.28,2,0,h,z,0,h,z,tube)
   shape('board',.75,.29,0,-.90,h-.15,end*(court.rim+.38),.90,h+.90,end*(court.rim+.455))
   shape('rim',.54,.38,0,-.101,h-.082,end*(court.rim+.218),.101,h+.005,end*(court.rim+.38))
   pipe(0,foot,end*court.foot,0,foot+1.78,end*court.foot,.116)
   pipe(0,foot+1.78,end*court.foot,0,h+.35,end*court.foot,.089)
   pipe(0,h+.342,end*court.foot,0,h+.342,end*(court.rim+.455),.074)
   pipe(0,h-.59,end*court.foot,0,h+.285,end*(court.rim+.565),.052)
 }
 // The two filmed end stands face an open forecourt; no invisible side panels.
 const ground={kind:'floor',e:.779-.055*wet,mu:.49-.193*wet}
 let hit,until,nx,ny,nz,penetration
 function pick(q,t,u,v,w,d){
   if(t>=until||u*b.vx+v*b.vy+w*b.vz>=-1e-8)return
   until=t;hit=q;nx=u;ny=v;nz=w;penetration=max(0,-d)
 }
 function sweep(q,speed){
   let t=0
   for(let i=0;i<32&&t<until;i++){
     const x=b.x+t*b.vx,y=b.y+t*b.vy,z=b.z+t*b.vz
     let u,v,w,inside=false
     if(q.type===2){
       const h=z-q.z,a=sqrt(x*x+h*h)
       inside=a<ring
       const m=a>.000001?1-ring/a:0
       u=a>.000001?x*m:ring;v=y-q.y;w=h*m
     }else if(q.type===1){
       const h=clamp(((x-q.x)*q.dx+(y-q.y)*q.dy+(z-q.z)*q.dz)*q.inv,0,1)
       u=x-q.x-h*q.dx;v=y-q.y-h*q.dy;w=z-q.z-h*q.dz
     }else{
       const X=clamp(x,min(q.x,q.X),max(q.x,q.X)),Z=clamp(z,min(q.z,q.Z),max(q.z,q.Z))
       u=x-X;w=z-Z
       if(q.type===3){
         const h=floor(X,Z)
         v=y-clamp(y,h+q.lintel,h+6.096)
       }else v=y-clamp(y,q.y,q.Y)
     }
     const len=sqrt(u*u+v*v+w*w),d=len-q.rad
     if(len<1e-10)return
     u/=len;v/=len;w/=len
     if(d<1e-6){
       if(inside&&u*b.vx+v*b.vy+w*b.vz>=0&&speed>1e-6){
         // A fast diameter crossing can leave one lip and touch the
         // opposite lip in this very substep. Continue across the gap.
         t+=.00002/speed
         continue
       }
       pick(q,t,u,v,w,d);return
     }
     // Convex bodies admit a separating tangent plane. The inner
     // rim is concave so advance there by safe signed distance instead.
     const rate=inside?speed:-(u*b.vx+v*b.vy+w*b.vz)
     if(rate<1e-8)return
     t+=d/rate
   }
 }
 function slope(x,z){
   const a=(floor(x-.035,z)-floor(x+.035,z))/.07,c=(floor(x,z-.035)-floor(x,z+.035))/.07
   ny=1/sqrt(1+a*a+c*c);nx=a*ny;nz=c*ny
 }
 function first(dt){
   hit=null;until=dt+1e-10
   const X=b.x+b.vx*dt,S=b.y+b.vy*dt,Z=b.z+b.vz*dt
   const left=min(b.x,X),right=max(b.x,X),low=min(b.y,S),high=max(b.y,S),near=min(b.z,Z),far=max(b.z,Z)
   if(!rolling&&low<Y-2.64){
     slope(b.x,b.z)
     const d=(b.y-floor(b.x,b.z))*ny-R,rate=-(nx*b.vx+ny*b.vy+nz*b.vz)
     if(rate>1e-8)pick(ground,max(0,d/rate),nx,ny,nz,d)
   }
   if(left> -5.17&&right<5.17&&near> -6.83&&far<6.83)return
   const speed=sqrt(b.vx*b.vx+b.vy*b.vy+b.vz*b.vz)
   for(let i=0;i<shapes.length;i++){
     const q=shapes[i]
     if(q.right<left||q.left>right||q.high<low||q.low>high||q.far<near||q.near>far)continue
     sweep(q,speed)
   }
 }

 // Normal bounce plus a friction impulse at the actual contact point.
 // A hollow sphere has I/(m R²)=2/3. Slip at the patch includes spin.
 function bounce(){
   const speed=-(nx*b.vx+ny*b.vy+nz*b.vz)
   const e=hit.e*smooth(.44,1.37,speed),j=speed*(1+e)
   const u=b.vx+speed*nx-R*(b.wy*nz-b.wz*ny)
   const v=b.vy+speed*ny-R*(b.wz*nx-b.wx*nz)
   const w=b.vz+speed*nz-R*(b.wx*ny-b.wy*nx)
   const slip=sqrt(u*u+v*v+w*w),k=min(.4,hit.mu*j/max(.00001,slip))
   b.vx+=j*nx-k*u;b.vy+=j*ny-k*v;b.vz+=j*nz-k*w
   const rot=k*1.5/R
   b.wx+=rot*(ny*w-nz*v);b.wy+=rot*(nz*u-nx*w);b.wz+=rot*(nx*v-ny*u)
   const push=.000003+penetration
   b.x+=nx*push;b.y+=ny*push;b.z+=nz*push
   if(hit===ground){
     if(speed>.33)b.bounces++
     if(e*speed<.26)rolling=true
   }else if(rolling&&b.vy>.14)rolling=false
   const kind=hit.kind
   if(speed>.33&&b.age-events[kind]>.044){
     events[kind]=b.age
     onEvent(kind,speed,b.x,b.y,b.z)
   }
 }
 function advance(t){
   if(!b.made&&b.vy<0&&b.y>=Y&&b.y+t*b.vy<=Y){
     // Resolve the actual plane crossing before any later contact.
     // The *whole ball* must fit through the metal throat at this instant.
     const at=(Y-b.y)/b.vy,x=b.x+at*b.vx,z=b.z+at*b.vz
     const clear=ring-tube-R+.000002
     if(x*x+(z-Z)*(z-Z)<=clear*clear){
       pocket=b.made=true
       onEvent('made',-b.vy,x,Y,z)
     }
   }
   b.x+=b.vx*t;b.y+=b.vy*t;b.z+=b.vz*t
   if(!b.out&&(abs(b.x)>A+R||abs(b.z)>B+R)){
     b.out=true
     onEvent('out',sqrt(b.vx*b.vx+b.vy*b.vy+b.vz*b.vz),b.x,b.y,b.z)
   }
 }
 function travel(){
   let t=H
   for(let i=0;i<6&&t>1e-9;i++){
     first(t)
     if(!hit){advance(t);return}
     advance(min(t,until));t-=until
     bounce()
   }
 }
 function roll(){
   slope(b.x,b.z)
   // Ground reaction removes the normal component. The shell's inertia
   // absorbs 40% of the force down the slope. Rolling resistance and a
   // small deadband keep a stopped ball from vibrating indefinitely.
   const s=nx*b.vx+ny*b.vy+nz*b.vz-G*ny*H*.6
   b.vx-=s*nx;b.vy-=s*ny+G*H*.6;b.vz-=s*nz
   const speed=sqrt(b.vx*b.vx+b.vy*b.vy+b.vz*b.vz)
   const fade=max(0,1-H*(.532+.056*speed)/max(.0001,speed))
   b.vx*=fade;b.vy*=fade;b.vz*=fade
   const yaw=(b.wx*nx+b.wy*ny+b.wz*nz)*(1-4*H)
   b.wx=(ny*b.vz-nz*b.vy)/R+nx*yaw
   b.wy=(nz*b.vx-nx*b.vz)/R+ny*yaw
   b.wz=(nx*b.vy-ny*b.vx)/R+nz*yaw
   if(speed<.017&&abs(yaw)<.12){
     b.vx=b.vy=b.vz=b.wx=b.wy=b.wz=0
     b.asleep=true
   }else travel()
   if(rolling){
     slope(b.x,b.z)
     b.y=floor(b.x,b.z)+R/ny
   }
 }
 function tick(){
   b.age+=H
   if(rolling){roll();return}
   const u=b.vx,v=b.vy,w=b.vz,f=drag*sqrt(u*u+v*v+w*w)
   let ax=-f*u+lift*(b.wy*w-b.wz*v),ay=-G-f*v+lift*(b.wz*u-b.wx*w)
   let az=-f*w+lift*(b.wx*v-b.wy*u)
   // The net can act only after a valid make. A tapered, dissipative
   // pocket checks the horizontal throw and releases below the cord ends.
   if(pocket){
     const depth=Y-b.y,dz=b.z-Z
     b.net=smooth(0,.164,depth)*smooth(.554,.34,depth)
     if(depth>.554||depth<-.04)pocket=false
     if(b.net){
       if(!loaded&&depth>.063){loaded=true;onEvent('net',abs(v),b.x,b.y,b.z)}
       ax-=b.net*(32*u+132*b.x)
       ay-=b.net*5.2*v
       az-=b.net*(32*w+132*dz)
     }
   }
   const k=.5*H
   b.vx+=ax*k;b.vy+=ay*k;b.vz+=az*k
   travel()
   if(!rolling){b.vx+=ax*k;b.vy+=ay*k;b.vz+=az*k}
   const loss=airSpin*(1-.97*H*b.net)
   b.wx*=loss;b.wy*=loss;b.wz*=loss
 }
 function step(dt){
   if(!active||!Number.isFinite(dt)||dt<=0)return b
   bank+=dt
   while(bank>=H-1e-12&&!b.asleep){bank-=H;tick()}
   if(b.asleep){b.age+=bank;bank=0}
   return b
 }
 return {ball:b,launch,velocity,step}
}
})()
