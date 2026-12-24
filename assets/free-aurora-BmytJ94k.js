import{D as n,c as e}from"./three-DH6pk2nu.js";const i=`uniform vec4 uAurora,uGlow;uniform sampler2D uAuroraMap;uniform vec4 uStarA,uStarB; // uAurora: x strength, y how much of it a place shows in its own framing, z 0 in such a framing .. 1 where the visitor roams, w its own clock. uGlow: the light that falls from it, direction and amount
const vec3 GREEN=vec3(.17,1.,.38);
// All round, elevation -1 to 46 degrees, finer near the horizon (the map of the July clouds has the same coordinates)
vec2 auroraAt(vec3 d){return vec2(atan(d.x,-d.z)*.15915494+.5,pow(clamp((asin(clamp(d.y,-1.,1.))+.02)/.82,0.,1.),.8));}
vec3 auroraIn(vec3 d){if(uAurora.x<=0.)return vec3(0.);vec3 c=textureLod(uAuroraMap,auroraAt(d),0.).rgb;return c*c;}
// The shooting star as water sees it. uStarA: where it begins, and how far it has come 0..1; uStarB: where it ends, and 1 while there is one
vec3 starIn(vec3 d,float w){if(uStarB.w<=0.)return vec3(0.);float h=min(uStarA.w*1.25,1.);vec3 a=mix(uStarA.xyz,uStarB.xyz,max(h-.42,0.)),e=mix(uStarA.xyz,uStarB.xyz,h)-a;float t=clamp(dot(d-a,e)/max(dot(e,e),1e-6),0.,1.),q=distance(d,a+e*t)/w;return vec3(.80,.95,1.10)*t*t*exp(-q*q)*smoothstep(1.,.62,uStarA.w)*smoothstep(0.,.1,uStarA.w);}
`;let a;const c=({U:t})=>{a||=new n(new Uint8Array(4),1,1),a.needsUpdate=!0;const r=(o,u)=>t[o]||={value:u};return{uAurora:r("uAurora",new e),uGlow:r("uGlow",new e),uAuroraMap:r("uAuroraMap",a),uAuroraView:r("uAuroraView",a),uFree:r("uFree",0),uStarA:r("uStarA",new e),uStarB:r("uStarB",new e)}};export{i as A,c as a};
