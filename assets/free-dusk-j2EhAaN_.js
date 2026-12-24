import{V as s,c}from"./three-DH6pk2nu.js";const h=`uniform vec4 uDawn;uniform vec3 uSunAt,uKey; // uDawn: x how far dusk has come, y how much of the day is there, zw the way on the ground to where the moon goes down. There the red stands and the sun comes up (uSunAt)
float side(vec3 d){return sat(dot(normalize(d.xz+vec2(1e-5)),uDawn.zw)*.5+.5);} // 1 where the moon went down, 0 opposite; never below 0, or pow() breaks
float dayIn(vec3 d){return smoothstep(0.,1.,clamp(uDawn.y*1.5-.5*(1.-side(d)),0.,1.));}
// Red where the moon went down, violet opposite, indigo above. It brightens to gold only when the sun is on its way.
vec3 dusk(vec3 d){float h=max(d.y,0.),a=side(d),s=max(dot(d,uSunAt),0.),g=smoothstep(.02,.45,uDawn.y);
 vec3 r=mix(mix(vec3(.60,.082,.020),vec3(1.05,.36,.075),g),mix(vec3(.66,.185,.052),vec3(1.10,.58,.22),g),smoothstep(0.,.085,h));r=mix(r,mix(vec3(.235,.125,.170),vec3(.46,.34,.36),g),smoothstep(.06,.27,h));
 vec3 v=mix(vec3(.118,.084,.165),vec3(.190,.100,.190),smoothstep(.0,.13,h));v=mix(v,vec3(.092,.080,.205),smoothstep(.10,.30,h));v*=1.+.7*g;
 vec3 c=mix(v,r,pow(a,2.6));c=mix(c,vec3(.042,.054,.160)*(1.+.8*g),smoothstep(.17,.52,h));c=mix(c,vec3(.014,.024,.085)*(1.+g),smoothstep(.42,.95,h));
 return (c+mix(vec3(.80,.17,.030),vec3(1.5,.72,.20),g)*(pow(s,42.)*(.42+.9*g)+pow(s,7.)*(.09+.16*g)+pow(s,900.)*2.5*g))*uKey;}
`,a=({U:o})=>{const e=(t,n)=>o[t]||={value:n};return{uDawn:e("uDawn",new c(0,0,0,-1)),uSunAt:e("uSunAt",o.uSun.value.clone()),uKey:e("uKey",new s(1,1,1))}};export{h as D,a as d};
