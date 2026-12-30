struct Patch {
 @builtin(position) clip:vec4f,
 @location(0) uv:vec4f,
 @location(1) rgb:vec4f
}
@vertex fn vs(@builtin(vertex_index) i:u32,@location(0) dims:vec4f,@location(1) axis:vec4f,@location(2) energy:vec4f)->Patch{
 let p=vec2f(select(-1.,1.,(i&1u)!=0u),select(-1.,1.,i>=2u));
 let q=vec2f(select(p.x,.5+.5*p.x,axis.w>.5),p.y);
 let xy=(dims.xy+mat2x2f(axis.xy,vec2f(-axis.y,axis.x))*(q*dims.zw))/vec2f(64.,-64.);
 return Patch(vec4f(xy,0.,1.),vec4f(q,axis.zw),energy);
}
@fragment fn fs(v:Patch)->@location(0) vec4f{
 let q=abs(v.uv.xy);
 let d=mix(length(q),max(q.x,q.y),v.uv.z*.917);
 var alpha=1.-smoothstep(v.uv.z*.621,1.,d);
 if(v.uv.w>.5){
   let h=q.y/(.157+.883*q.x);
   alpha=(1.-smoothstep(.14,1.,h))*smoothstep(.005,.136,q.x)*(1.-smoothstep(.11,1.,q.x));
 }
 return v.rgb*alpha;
}
