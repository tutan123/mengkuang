// Same instanced vehicle pass as the other road users. Keep aperture glass in the
// transparent pass so shadows, pedestrians and shopfronts remain visible through it.
const clearUnits11=new Set(['mopedGlass','coachGlass','coachDoorGlass',...FLEET11.glass.map(v=>v.id)].map(n=>bodyMap11.get(n)));
function coachDraw11(actor,machine){
 for(const [x,y,z,a,i] of coach11.boards){
  if(Math.hypot(cx-x,cy-y)<75&&visible(x,y,2))actor(x,y,z,a,1,0,0).put('coachBoard'+i,[0,0,0])
 }
 const b=coach11.unit;
 if(!b||!live7||Math.hypot(cx-b.x,cy-b.y)>171||!visible(b.x,b.y,12)&&!coach11.aboard)return;
 const {put}=actor(b.x,b.y,b.z,b.angle,1,0,b.grade);
 put('coachShell',[0,0,0],I11,b.brake?6:5);
 put('coachGlass',[0,0,0],I11,8+b.wiper);
 for(let [x,width]of [[3.168,1.065],[-.385,1.151]]){
  const d=b.door;
  for(let sign of [-1,1]){
   const loc=[x+sign*width*(.25+.465*d),-1.112-.134*smoothCoach11(d*5.2),.491];
   const matrix=[times11(X11,width/1.058),Y11,Z11];
   put('coachLeaf',loc,matrix);put('coachDoorGlass',loc,matrix,8+b.wiper)
  }
 }
 for(let x of [1.98,-2.275])for(let sign of [-1,1]){
  const theta=x>0?Math.atan(b.curve*4.255/(1-b.curve*.982*sign)):0;
  put('coachWheel',[x,sign*.982,.407],compose11(yaw11(theta),pitch11(b.dist/.407)))
 }
 for(const y of [-.957,.064])put('coachWiper',[3.992,y,1.22],compose11(pitch11(-.091),roll11(b.arm)));
 if(Math.hypot(cx-b.x,cy-b.y)>68)return;
 const rider=(x,y,i)=>{
  const [X,Y,Z]=coachWindow11(b,x,y,.531);
  machine({x:X,y:Y,z:Z,face:b.angle,scale:i===3?1:.928+(i%3)*.031,slope:b.grade,idle:rig11.idle+i*.393,seat:true,driver:i===3},false,0,0,i,false)
 };
 put('coachSeat',[2.782,.581,.539]);rider(2.782,.581,3);
 for(let x of [-3.379,-2.572,-1.791,-.986,-.183,.649,1.576]){
  for(let y of (x< -1.14?[-.841,.821,.351]:x<.301?[.821]:[.821,-.841]))put('coachSeat',[x,y,.539])
 }
 for(let [x,y,i]of [[-3.379,.821,12],[-2.572,-.841,6],[-1.791,.351,7],[-.183,.821,1],[.649,.821,9]])rider(x,y,i)
}
