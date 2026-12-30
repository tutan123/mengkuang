/* Based on city/quality.js in https://github.com/tutan123/Manhattan- @88bd649.
Pure timing and recommendation policies, adapted for the renderer and local controls.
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
// The graphics choice is made before any world buffers or shaders are built.
// One small canvas is reused by Three. Device hints never leave the page.
;(()=>{
 
 const presets={
   high:{pixels:2700000,dpr:1.6,shadow:4096,floor:.65,slow:24,fast:18},
   balanced:{pixels:1200000,dpr:1.25,shadow:2048,floor:.65,slow:29,fast:21},
   low:{pixels:640000,dpr:1,shadow:1024,floor:.63,slow:36,fast:27}
 }
 const label=x=>x[0].toUpperCase()+x.slice(1)
 function recommend({gpu='',threads=0,memory=0,size=0,coarse=false}={}){
   const software=/swiftshader|software rasterizer|llvmpipe|basic render|warp\b/i.test(gpu)
   const tiny=memory&&memory<=4||threads&&threads<5||size&&size<8192
   const limited=/intel.*(?:hd |uhd|iris|graphics (?:5|6)\d\d)|vega [368]|radeon\(tm\) (?:graphics|[356]\d0m)|geforce (?:mx|gt )|gtx (?:[67]\d\d|9[25]0|10[35]0)|quadro k|adreno|mali|powervr/i.test(gpu)
   if(tiny||software||limited)return 'low'
   const strong=/(?:geforce )?rtx (?:20[678]|30[6789]|40[56789]|50[56789])\d|radeon.*rx (?:5[67]|6[6789]|7[6789]|9[06789])\d\d|apple m[2345].*(?:pro|max|ultra)|intel.*arc.*(?:a7|b5)/i.test(gpu)
   if(coarse||threads&&threads<8||memory&&memory<6||!strong)return 'balanced'
   return 'high'
 }
 // A window counts the typical presented frame, with no time charged for
 // loading, overlays, tab changes or a single long streaming hitch.
 function adapt(tier){
   const p=presets[tier],samples=new Float32Array(160)
   let prev=0,n=0,elapsed=0,down=0,up=0,hold=0,poor=0,scale=1
   function reset(){prev=elapsed=n=down=up=poor=0}
   function tick(time){
     const ms=time-prev,skip=!prev||ms<=0
     prev=time
     if(skip)return
     if(ms>600){reset();return}
     elapsed+=ms
     if(n<samples.length)samples[n++]=Math.min(180,ms)
     if(elapsed<1200||n<8)return
     const distribution=samples.subarray(0,n)
     distribution.sort()
     const d=distribution[n>>1]
     const bad=d>p.slow,good=d<p.fast&&distribution[Math.floor(n*.8)]<p.slow
     down=bad?down+1:0
     up=good?up+1:0
     n=elapsed=0
     if(hold){hold--;return}
     if(down>=2&&scale>p.floor+.001){
       scale=Math.max(p.floor,+(scale-.12).toFixed(3))
       down=0;hold=1
       return scale
     }
     if(up>=7&&scale<1){
       scale=Math.min(1,+(scale+.06).toFixed(3))
       up=poor=0;hold=2
       return scale
     }
     poor=bad&&scale<=p.floor+.001?poor+1:0
   }
   return {tick,reset,get scale(){return scale},get constrained(){return poor>=6}}
 }
 window.XMQuality11={presets,adapt,recommend}
})()
