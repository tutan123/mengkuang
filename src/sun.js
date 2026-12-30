// Town-local +X north, +Y west. Approximate solar time at the mine gate in UTC+8.
// The annual Fourier approximation is for the landscape light, with no terrain horizon mask.
let season11=2,solarCache11=null;
const solarDays11=[80,172,266,355],seasonName11=['春分','夏至','秋分','冬至'];
function itsSun11(m=minutes7,which=season11){
 let k=solarCache11;if(k&&k.m===m&&k.which===which)return k;
 const rad=Math.PI/180,P=27.9665*rad;
 const t=2*Math.PI*(solarDays11[which]-1)/365,s=Math.sin,c=Math.cos;
 const dec=.006918-.399912*c(t)+.070257*s(t)-.006758*c(2*t)+.000907*s(2*t)-.002697*c(3*t)+.00148*s(3*t);
 const correction=229.18*(.000075+.001868*c(t)-.032077*s(t)-.014615*c(2*t)-.040849*s(2*t));
 const noon=720-4*(112.8546-120)-correction;
 const span=Math.acos((s(-.833*rad)-s(P)*s(dec))/(c(P)*c(dec)))*4/rad;
 const h=(m-noon)*rad*.25,N=c(P)*s(dec)-s(P)*c(dec)*c(h),W=c(dec)*s(h),Z=s(P)*s(dec)+c(P)*c(dec)*c(h);
 // Keep the night shadow frame well conditioned while the direct term fades to zero.
 const up=Math.max(.024,Z),L=Math.hypot(N,W,up);
 const v=clamp((Z+.124)*4.86,0,1),day=v*v*(3-2*v),warm=day*clamp((.417-Z)*2.84,0,1);
 return solarCache11={m,which,day,warm,Z,light:[N/L,W/L,up/L],sunrise:noon-span,sunset:noon+span,noon}
}
function localMinute11(t){
 const k=Math.round(t);return [Math.floor(k/60),k%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function solarChoice11(id){
 season11=id;solarCache11=null;
 for(let node of document.querySelectorAll('[data-season]')){
  let yes=+node.dataset.season===id;
  node.classList.toggle('on11',yes);
  node.setAttribute('aria-pressed',String(yes))
 }
 displayWeather11();redraw(true)
}
