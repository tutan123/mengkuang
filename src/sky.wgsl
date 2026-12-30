@group(1) @binding(7) var vapor:texture_2d<f32>;
// All irradiance values are linear. Only the final film pass encodes for the monitor.
fn air(h:f32,mu:f32)->vec3f{
 let up=sqrt(clamp(.015+.985*h,.015,1.));
 let glow=pow(max(mu,0.),3.);
 let deep=vec3f(.012,.112,.406);
 let rim=vec3f(.711,1.034,1.279);
 let warm=mix(vec3f(.807,.569,.355),vec3f(1.83,.74,.332),glow);
 let clear=mix(mix(rim,warm,s.sky.y),mix(deep,vec3f(.041,.117,.263),s.sky.y),pow(up,.481)*.995);
 let fade=mix(vec3f(.014,.027,.071),vec3f(.0014,.0035,.014),up);
 let over=vec3f(.714,.801,.902)*(1.-.41*s.sky.w-.24*up);
 let scattering=mix(clear,over,s.sky.z*s.sky.z*.91);
 let tinted=mix(fade,scattering,s.sky.x);
 return mix(tinted,vec3f(.666,.712,.758)*(.024+.976*s.sky.x),s.flags.y*.834);
}
fn sky(v:vec3f)->vec3f{
 let sun=s.sun.xyz;
 let day=s.sky.x;
 let warm=s.sky.y;
 let rain=s.sky.w;
 let h=clamp(v.z,0.,1.);
 let mu=clamp(dot(v,sun),-.999999,1.);
 let L=mix(vec3f(1.,.949,.873),vec3f(1.,.48,.184),warm);
 let haze=air(h,mu);
 let drift=vec2f(.141,.073)*sin(.012*s.screen.z)*s.flags.z;
 let ray=normalize(vec3f(v.xy+drift*h,h+.00001));
 let uv=.5+ray.xy*(.492*inverseSqrt(1.+ray.z));
 let clouds=textureSampleLevel(vapor,tex,uv,0.);
 let cirrus=clouds.w*(.104+.11*pow(max(mu,.0),6.))*(1.-s.sky.z);
 let loft=mix(haze,L*(1.027-.11*warm)*day,cirrus);
 let vign=smoothstep(.013,.204,h)*(1.-.63*s.flags.y);
 let silver=clamp(.053/(1.055-mu),.0,1.);
 let ambient=mix(vec3f(.014,.031,.064),mix(vec3f(.55,.715,.939),vec3f(.49,.518,.674),warm),day);
 let cloudRGB=ambient*(clouds.z*.149+clouds.y*1.261)*(1.-.35*rain)
      +L*(.014+day*(1.938+silver*1.28))*(1.-.9*s.sky.z)*clouds.x;
 let circle=1.-mu;
 let sunlight=(.014/(.022+circle)+.00093/(.00034+circle)+17.*(1.-smoothstep(.000014,.000039,circle)));
 let disc=L*day*sunlight*(1.-s.sky.z*.98)*(1.-s.flags.y*.81);
 let opposite=normalize(vec3f(-sun.xy,.52));
 let moon=(1.-day)*(1.-s.sky.z)*vec3f(.59,.684,.732);
 let md=1.-dot(opposite,v);
 let stars=pow(hash(floor(v.xy*996.+v.z*779.)),318.)*.62*smoothstep(.04,.34,h);
 let night=moon*(stars+.00012/(.005+md)+1.66*(1.-smoothstep(.000045,.000088,md)));
 return mix(haze+disc+night,(loft+disc+night)*(1.-clouds.z)+cloudRGB,vign);
}
fn viewDir(pix:vec2f)->vec3f{
 let uv=(pix*2.-s.screen.xy)/s.screen.y/s.eye.w;
 let a=s.dir.z-uv.y*s.dir.w;
 return normalize(vec3f(s.dir.xy*a+vec2f(s.dir.y,-s.dir.x)*uv.x,-s.dir.z*uv.y-s.dir.w));
}
@fragment fn background(@builtin(position) pix:vec4f)->Pixel{
 let c=sky(viewDir(pix.xy-s.j.xy));
 return Pixel(vec4f(c,0.),vec4f(.5,.5,1.,1.));
}
