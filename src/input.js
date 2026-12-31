let boot7,wg7=null,want7=false,load7=false,fail7='',active7=false;
function failGPU7(error){
 if(fail7)return;
 fail7=String(error);console.warn(fail7);$('backend7').title=fail7;$('backend7').textContent='WebGL';$('backend7').disabled=true;
 want7=false;$('wg7').hidden=true;redraw(true)
}
async function switch7(){
 if(load7||fail7)return;
 want7=!want7;
 if(want7&&!wg7){
  load7=true;$('backend7').textContent='载入中';
  try{wg7=await boot7()}catch(e){failGPU7(e)}
  load7=false
 }
 redraw(true)
}
$('backend7').onclick=switch7;
let quality7=2,traffic7=[],weather7=0,minutes7=900,auto7=false,live7=true,sec7=0;
$('land7').onclick=start7;
$('quality7').onchange=e=>{ultra11=false;quality7=e.target.selectedIndex;refreshBudget11();resize();e.target.blur()};
$('weather7').onchange=e=>{weather7=e.target.selectedIndex;redraw(true);e.target.blur()};
function time7(){
 $('hour7').value=minutes7;
 $('time7').value=[Math.floor(minutes7/60),Math.floor(minutes7%60)].map(n=>String(n).padStart(2,'0')).join(':');
 redraw(true)
}
$('hour7').oninput=e=>{minutes7=+e.target.value;time7()};
$('hour7').onchange=e=>e.target.blur();
$('cycle7').onclick=()=>{$('cycle7').classList.toggle('on',auto7=!auto7)};
$('live7').onclick=()=>{if(coach11.aboard||coach11.pending){toast11('下车后可关闭车流');return}$('live7').classList.toggle('on',live7=!live7);redraw(true)};

function inspect7(){if(ready&&walking&&!deck11.intro)openStory11()}
$('interact7').onclick=inspect7;
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT'].includes(e.target.tagName))inspect7()});

function toggleFrame7(){
 document.body.classList.toggle('frame7');
 requestAnimationFrame(resize)
}
$('full7').onclick=$('leave7').onclick=toggleFrame7;
window.addEventListener('keydown',e=>{
 if(!e.repeat&&e.key.toLowerCase()==='f'&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT'].includes(e.target.tagName))toggleFrame7()
});

function move5(f,r=0){
 if(coach11.aboard)return;
 const x=cx+f*Math.cos(heading)+r*Math.sin(heading),y=cy+f*Math.sin(heading)-r*Math.cos(heading);
 if(free7())return roam7(x-cx,y-cy);if(fly8.has(spot6)){const [xx,yy]=SIX.poses[spot6];if(Math.hypot(x-xx,y-yy)<38){cx=x;cy=y;redraw(true)}return}if(spot6){const [u,v,h]=SIX.poses[spot6];if(Math.hypot(x-u,y-v)<(h-ground(u,v)>5?12:4.6)){cx=x;cy=y;cz=h+(h-ground(u,v)>5?0:ground(x,y)-ground(u,v));redraw(true)}return}
 const d=Math.abs(x+97);
 if(y>=-540&&y<=-494.5&&d<14.1&&(y> -497||y< -535||d<2.38||d>9.95)){cx=x;cy=y;cz=9.02+(d>11.8?.04:0);redraw(true)}
}
const keys5=new Set();
let stamp5=0;
function go5(t){
 if(free7()||rig11.drone){stamp5=0;return}if(!walking||!keys5.size||document.querySelector('dialog[open]')){keys5.clear();stamp5=0;return}
 const dt=stamp5?Math.min(.13,(t-stamp5)*.001):.04;stamp5=t;
 const k=n=>keys5.has(n)?1:0;
 move5((k('w')-k('s'))*dt*4,(k('d')-k('a'))*dt*3);requestAnimationFrame(go5);
}
window.addEventListener('keyup',e=>keys5.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys5.clear());
for(let [id,dir]of [['ahead',1],['reverse',-1]])$(id).onclick=()=>move5(dir*1.4);
