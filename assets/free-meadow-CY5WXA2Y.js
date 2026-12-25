import{s as g}from"./page.valley-BKBWQ5do.js";import{OAK as p,CABIN as y}from"./free-layout-Cq9f_Ftv.js";import{ad as w,K as f,y as b,D as z,X as k}from"./three-DH6pk2nu.js";const u=e=>`vec2(${e.x.toFixed(1)},${e.z.toFixed(1)})`,F=`
uniform sampler2D uJuly,uTurf;uniform sampler2DArray uLooks; // the valley floor in July from above, 768 m, albedo; a hand-sized look at the same grass, 5 m, a quarter of its share of the mean colour. uLooks, for the ground alone: 0 the root of uTurf, 1 moss and small leaves under the grass, 80 cm, the root of 4 x albedo
vec2 plan(vec2 q){vec2 a=abs(q);a=384.-abs(384.-a);return vec2(a.x,-a.y)*sign(q)/768.+.5;} // place in the pictures; beyond their border they go on mirrored
#ifndef DRIFTED
#define DRIFTED
vec2 drifted(vec2 xz){return xz+(textureLod(uNoise,xz*.0213+.13,0.).rg-vec2(.5,.62))*vec2(4.6,3.8);} // the season's living line, the same as in shared/snow.js
#endif
float julyHere(vec2 xz){return smoothstep(.06,.94,textureLod(uSeason,drifted(xz)/MAP+.5,0.).r);} // julyGround() along that line: for whatever grows
// 1 between the great oak and the place where one stands to look at it, and at the cabin, fading out over about 20 m: poppies and fresh green grass, whatever the drifts say.
float meadowHome(vec2 xz){vec2 o=(xz-${u(p)}+vec2(0.,21.))/24.,h=(xz-${u(y)}-vec2(4.,6.))/15.;return min(1.,exp(-dot(o,o))+exp(-dot(h,h)));}
// Where the July sun stands for grass and petals: low, on the moon's side of the sky, so that they are lit from behind; high in the south-west when the moon has set.
vec3 meadowSun(){return normalize(mix(normalize(vec3(uMoon.x,.42*length(uMoon.xz)+1e-3,uMoon.z)),uSun,uDay));}
// How much more light comes through the grass when one looks toward that low sun: 1 across it, about 1.6 straight into it. 1 on plain July days.
float meadowGlow(vec3 p){vec3 v=normalize(p-cameraPosition);float a=max(dot(v,meadowSun()),0.);return 1.+.62*a*a*a*(1.-uDay);}
// How thick the flowers stand: x poppies, y white daisies, z yellow buttercups; w how lush the grass is. All 0..1. Works in vertex shaders.
// Poppies where the picture is red, the others in patches of a few metres.
vec4 meadowMix(vec2 xz){vec4 k=mask(xz);float low=(1.-.9*smoothstep(205.,275.,length(xz)))*(1.-k.g),home=meadowHome(xz);
 float red=smoothstep(.004,.10,textureLod(uJuly,plan(xz),4.).a);
 vec2 q=vec2(xz.x*.82+xz.y*.57,(xz.y*.82-xz.x*.57)*1.8);float b=textureLod(uNoise,xz*.0113+.4,0.).r,c=textureLod(uNoise,q*.031+.17,0.).r,e=textureLod(uNoise,q*.023+.63,0.).r;
 vec3 f=vec3(red+.10*smoothstep(.60,.80,c)+home*(.10+.38*smoothstep(.40,.66,e)),
  smoothstep(.38,.72,b)*smoothstep(.30,.72,1.-c)+home*(.10+.34*smoothstep(.60,.36,e)),smoothstep(.36,.72,1.-b)*smoothstep(.36,.76,e)+home*(.10+.26*smoothstep(.62,.38,e)));
 return vec4(min(f,1.)*low,.35+.65*k.a);}
// How dry and golden (1) or fresh and green (0) the grass is here.
float meadowGold(vec2 xz){return smoothstep(.25,.85,textureLod(uNoise,xz*.017,0.).r*.7+textureLod(uNoise,xz*.071+.6,0.).r*.4-.05-.40*meadowHome(xz));}
// Height of the grass in metres: a hand to a hand and a half, with taller drifts.
float meadowHeight(vec2 xz){float a=textureLod(uNoise,xz*.013+.2,0.).r,b=textureLod(uNoise,xz*.11+.7,0.).r;vec2 o=(xz-${u(p)}+vec2(0.,21.))/44.;return (.16+.13*smoothstep(.45,.85,a)+.11*b)*(1.-.38*exp(-dot(o,o)));}
// The grass itself grows in tussocks of a hand to an arm across: its height here, with hollows between them.
float meadowTop(vec2 xz){float a=textureLod(uNoise,xz*.29+.1,0.).r,b=textureLod(uNoise,xz.yx*.83+.4,0.).r;return meadowHeight(xz)*(.52+.80*smoothstep(.22,.80,a*.72+b*.28));}
// The wind over the meadow: xy direction, z strength 0..about .5. Slow gusts that roll along, ripples inside them.
vec3 meadowWind(vec2 p){vec2 w=normalize(uWind.xy);float g=noise4((p-w*uTime*4.6)*.0105).r,f=noise4((p-w*uTime*2.6)*.083+.3).r;return vec3(w,uWind.z*(.03+.26*smoothstep(.42,.82,g)+.22*(f-.45)*(.35+g)));}
// A painted picture at q; qx, qy: how q changes from pixel to pixel. Sharp also where one looks along the ground, and safe inside branches
vec3 planAt(sampler2D t,vec2 q,vec2 qx,vec2 qy){const vec2 k=vec2(1.,-1.)/768.;return textureGrad(t,plan(q),qx*k,qy*k).rgb;}
// The July ground as the picture has it, albedo; closer than some 60 m the hand-sized look adds its fine light and dark. px: metres one pixel covers
vec3 landJuly(vec2 q,vec2 qx,vec2 qy,float px){const vec2 k=vec2(1.,-1.)/768.;vec4 p=textureGrad(uJuly,plan(q),qx*k,qy*k);if(px<.42&&p.b>.11)p.rgb=mix(p.rgb,textureLod(uJuly,plan(q),6.).rgb,smoothstep(.11,.20,p.b)*smoothstep(3.,6.,waterDist(q)));vec3 c=p.rgb; // white spots in the picture were flowers; real ones stand there
 if(px<.42){const mat2 R=mat2(.8,-.6,.6,.8);vec3 t=textureGrad(uLooks,vec3(q*.2,0.),qx*.2,qy*.2).rgb,e=textureGrad(uLooks,vec3(R*q*.083+.37,0.),R*qx*.083,R*qy*.083).rgb;t*=t*4.;float b=dot(e*e,vec3(1.33));c*=mix(vec3(1.),t*mix(1.,b,.45),.60*(1.-smoothstep(.16,.42,px)));}
 c=mix(c,vec3(.40,.062,.026),p.a*smoothstep(.02,.06,px)); // the poppies' own dots, seen from afar; close by real ones stand there
 float far=distance(cameraPosition.xz,q);if(far<11.){ // close by one looks between the blades: moss and small leaves in their shade. Not where the picture is grey: stones and sand
  float f=(1.-smoothstep(4.,11.,length(vec2(far,cameraPosition.y-groundH(q)))))*smoothstep(.10,.30,(p.g-p.b)/max(p.g,.01));if(f>0.){vec3 l=textureGrad(uLooks,vec3(q*1.25,1.),qx*1.25,qy*1.25).rgb;c=mix(c,l*l*.25*mix(vec3(1.),clamp(p.rgb/vec3(.12,.15,.045),.5,1.7),.5),f);}}
 return c;}
// More light comes through the grass toward the low sun, but not at one's feet
vec3 meadowGlowAt(vec3 p,float d){float g=mix(1.,meadowGlow(p),smoothstep(6.,17.,d));return g*mix(vec3(1.),vec3(.88,.98,1.9),(1.-uDay)*.8);}
// Colour of the meadow seen from above, flowers included. For whatever carries grass: ledges, the foot of a wall, the roots of the blades.
vec3 meadowFar(vec2 xz){vec4 c=textureLod(uJuly,plan(xz),1.);return mix(c.rgb,vec3(.40,.062,.026),c.a)*meadowGlowAt(vec3(xz.x,groundH(xz)+.2,xz.y),distance(cameraPosition.xz,xz));}
`,q=`varying vec2 vUv;
vec2 at;
vec3 layer(vec3 under,float n,float seed,int kind,float some,float light){
 vec2 p=(at+fract(seed*.618))*n,c=floor(p);float top=-1.,shade=0.;vec3 o=vec3(0.);
 for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 k=c+vec2(i,j),m=mod(k,n)+seed*7.;float rank=hash12(m+5.1);if(rank>some)continue;vec2 r=hash22(m),z=hash22(m+17.3);
  vec2 d=p-k-.15-.7*r;float a=z.x*6.2832,e,fold;d=vec2(cos(a)*d.x+sin(a)*d.y,cos(a)*d.y-sin(a)*d.x);
  if(kind==0){float w=mod(atan(d.y,d.x)+6.2832,2.0944)-1.0472,l=length(d)/(.40+.24*z.y);vec2 f=vec2(l*cos(w)-.55,l*sin(w));e=length(f*vec2(1.,1.10))/(.47-.10*smoothstep(.22,0.,abs(f.y))*step(0.,f.x));fold=f.y*2.4;}
  else if(kind==1){d/=.50+.30*z.y;e=length(vec2(d.x,d.y/(.34*(1.-.40*d.x))));fold=d.y*4.;}
  else{d.y+=d.x*d.x*(z.y-.5)*.35;e=max(abs(d.x)/.98,abs(d.y)/(.026+.024*z.y)/(1.10-abs(d.x)));fold=d.y*18.;}
  shade=max(shade,smoothstep(kind==2?3.:1.7,.9,e)*.62);if(e>1.||rank<top)continue;top=rank;
  vec3 g=mix(vec3(.056,.130,.034),vec3(.125,.185,.040),z.y)*(.75+.5*hash12(m+9.9));if(kind==2)g=mix(g,vec3(.17,.150,.070),step(.6,hash12(m+2.7))*.6);
  o=g*light*(1.+.34*clamp(fold,-1.,1.))*(1.-.40*e*e*e*e)*(kind==2?1.:1.+.35*smoothstep(.09,.0,abs(fold)));}
 return top>0.?o:under*(1.-shade);}
vec3 floor_(){vec4 m=texture(uNoise,at*2.),f=texture(uNoise,at*9.+.3);vec3 c=mix(vec3(.034,.042,.015),vec3(.125,.175,.036),sat(m.r*1.2-.2+.5*(f.r-.5)))*(.6+.8*(1.-f.b));
 c=layer(c,60.,3.,2,.95,.62);c=layer(c,96.,11.,1,.42,.66);c=layer(c,84.,23.,0,.30,.76);c=layer(c,40.,31.,2,.95,.80);c=layer(c,33.,37.,2,.95,.88);c=layer(c,74.,47.,1,.16,.92);c=layer(c,64.,59.,0,.20,1.05);c=layer(c,24.,71.,2,.95,1.05);
 return c;}
void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){at=vUv+(vec2(i&1,i>>1)*.5-.25)*vec2(dFdx(vUv.x),dFdy(vUv.y));c+=floor_()*.25;}gl_FragColor=vec4(sqrt(min(c*4.,vec3(1.))),1.);}`,J=e=>e.once("land-maps",()=>{const n=(t,r,s)=>{const o=new z(new Uint8Array([t,r,s,255]),1,1);return o.colorSpace=k,o.needsUpdate=!0,{value:o}},a={uWinter:n(226,228,232),uJuly:n(104,112,58),uTurf:n(137,137,137)};e.U.uJuly=a.uJuly,e.U.uTurf=a.uTurf;const h=e.q.detail<.7?512:1024,l=new w(h,h,2,{depthBuffer:!1,generateMipmaps:!0,minFilter:b,wrapS:f,wrapT:f,anisotropy:8}),i=(t,r,s)=>{const o={texture:l.texture},v=e.renderer.setRenderTarget;e.renderer.setRenderTarget=(c,...x)=>v.call(e.renderer,c===o?l:c,...c===o?[t]:x);try{e.bake(o,r,s)}finally{e.renderer.setRenderTarget=v}};i(1,q),i(0,"void main(){gl_FragColor=vec4(.5,.5,.5,1.);}"),a.uLooks=e.U.uLooks={value:l.texture};const m=g(e.q)?"-s":"",d=(t,r,s)=>e.texture(e.asset(`ground/${r}.webp`),{srgb:!0,repeat:!1,...s}).then(o=>{a[t].value.dispose(),a[t].value=o});return a.ready=Promise.all([d("uWinter","winter"+m),d("uJuly","july"+m),d("uTurf","turf",{repeat:!0,sharper:t=>i(0,"uniform sampler2D uT;varying vec2 vUv;void main(){gl_FragColor=vec4(sqrt(texture(uT,vUv).rgb),1.);}",{uT:{value:t}})}).catch(()=>{})]),a});export{F as M,J as l};
