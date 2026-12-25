import{t as f,F as h,s as p}from"./free-main-BxAIOImN.js";import{a as c,A as v}from"./free-aurora-BmytJ94k.js";import{c as x,a as y,K as m,y as g,M as w,r as z,a0 as q,u as L}from"./three-DH6pk2nu.js";import"./index-BtMDUp1Y.js";import"./page.valley-BKBWQ5do.js";import"./page-BeCw4Rv2.js";import"./free-layout-Cq9f_Ftv.js";const a=100,o=620,S=`varying vec2 vUv;float cell(vec2 p,float n,float s){vec2 c=floor(p);float m=0.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 k=c+vec2(i,j),h=hash22(mod(k,n)+s);float r=.62+.45*h.x,d=length(k+.12+.76*hash22(mod(k,n)+s+37.)-p)/r;m=max(m,sqrt(max(0.,1.-d*d))*(.55+.45*h.y));}return m;}
float vn(vec2 p,float n){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);vec2 o=vec2(1.,0.);return mix(mix(hash12(mod(i,n)+n),hash12(mod(i+o.xy,n)+n),f.x),mix(hash12(mod(i+o.yx,n)+n),hash12(mod(i+1.,n)+n),f.x),f.y);}
void main(){vec2 u=vUv,w=(vec2(vn(u*6.,6.),vn(u*6.+3.,6.))-.5)*.06+(vec2(vn(u*17.,17.),vn(u*17.+5.,17.))-.5)*.018;u+=w;
 float big=vn(u*3.,3.)*.6+vn(u*6.+1.,6.)*.4,h=cell(u*5.,5.,3.)*.46+cell(u*11.,11.,11.)*.27+cell(u*25.,25.,29.)*.15+cell(u*57.,57.,53.)*.08;
 gl_FragColor=vec4(clamp(h*(.55+.75*big)+.34*(big-.35),0.,1.),clamp(cell(u*25.,25.,71.)*.5+cell(u*57.,57.,97.)*.32+cell(u*118.,118.,7.)*.18,0.,1.),big,1.);}`,b=v+`uniform highp sampler2D uDepth;uniform mat4 uInv;uniform sampler2D uHeads;uniform vec4 uSea;varying vec2 vUv; // uSea: how much of it is there, its clock, day 0..1
float E,LOD; // how far it runs in over the rim here, mip level: both the same for the whole way of a ray
// Height of its surface at a place. Two layers of heads drift past each other, so the waves are never the same. Toward the valley it sinks and runs out, farther out it stands higher
float top(vec2 q){float a=textureLod(uHeads,(q+uSea.y*vec2(1.7,.6))/${o}.,LOD).r,r=length(q),i=1.-smoothstep(300.+E,414.+E,r);vec2 b=textureLod(uHeads,vec2(q.y,-q.x)/${(o*1.83).toFixed(0)}.+uSea.y*vec2(-.0011,.0008),LOD).rb;
 return ${a}.-125.*i*i+(a*50.+b.x*34.-38.)*(1.-.55*i)+(b.y-.5)*34.;}
void main(){float z=texture(uDepth,vUv).r;vec4 w=uInv*vec4(vec3(vUv,z)*2.-1.,1.);vec3 o=cameraPosition,p=w.xyz/w.w,d=p-o;float L=length(d);d/=L;if(z>=1.)L=3e4;
 const float HI=${a+72}.;if(d.y>-.002)discard;float t=max((min(HI,o.y-1.)-o.y)/d.y,0.),end=min((8.-o.y)/d.y,L);if(t>=end)discard;
 vec2 c0=o.xz+d.xz*(${a}.-o.y)/d.y;if(L<2e4&&length(p.xz)<228.&&length(o.xz+d.xz*t)<228.)discard;E=clamp(80.*(textureLod(uNoise,c0*.00135+.2,1.).r-.5)+46.*(textureLod(uHeads,c0/${o}.*.8,1.).g-.4),-70.,34.);
 float j=ign(gl_FragCoord.xy),px=abs(dFdx(vUv.x))*1.9;LOD=max(0.,log2(1.+px*(${a}.-o.y)/d.y*${(1024/o).toFixed(3)}/sqrt(max(-d.y,.06)))-.6);
 {vec2 q=o.xz+d.xz*t;float R=286.+E,A=max(dot(d.xz,d.xz),1e-5),B=dot(o.xz,d.xz);if(dot(q,q)<R*R)t=(sqrt(max(B*B-A*(dot(o.xz,o.xz)-R*R),0.))-B)/A;if(t>=end)discard;} // over the valley there is nothing: on to its rim
 // down to the surface: long steps while it is far below, but not past the slope at the rim, then the crossing exactly
 float g=0.,was=1.,t0=t;t+=j*6.;for(int i=0;i<STEPS;i++){vec3 q=o+d*t;g=q.y-top(q.xz);if(g<0.||t>=end)break;t0=t;was=g;float s=max(g*.8,3.)/max(-d.y,.10);t=min(t+(dot(q.xz,q.xz)<2e5?min(s,64.):s),end);}
 if(g>=0.)discard;for(int i=0;i<2;i++){float m=mix(t0,t,clamp(was/(was-g),.1,.9));vec3 q=o+d*m;float e=q.y-top(q.xz);if(e<0.){t=m;g=e;}else{t0=m;was=e;}}
 t=mix(t0,t,was/(was-g));float gap=L-t;if(gap<=0.)discard;
 vec3 q=o+d*t;float r=length(q.xz),h=top(q.xz),day=uSea.z;vec3 sun=normalize(mix(uMoon,uSun,day));
 // light: the slope of the waves, their shadows on each other, how deep a hollow is
 float e=3.5+t*.004,k=max(length(sun.xz),.05);vec2 G=vec2(top(q.xz+vec2(e,0.))-h,top(q.xz+vec2(0.,e))-h)/e;vec3 n=normalize(vec3(-G.x,.8,-G.y));float lit=1.;
 for(int i=0;i<3;i++){float s=13.*exp2(float(i)*1.15)*(.7+.6*j);lit=min(lit,1.-smoothstep(-3.,8.+s*.12,top(q.xz+sun.xz/k*s)-h-s*sun.y/k));}
 float rim=1.-smoothstep(340.,450.,r-E*.6),deep=mix(smoothstep(-40.,30.,h-${a}.),.62,rim),wrap=sat((dot(n,sun)+.30)/1.30),mu=max(dot(d,normalize(mix(uMoonVis,uSun,day))),0.);
 vec3 key=mix(uMoonCol*1.22,uSunCol*.56,day),sky=mix(uNightCol*1.6+uMoonCol*.10,uDayCol*1.05,day);wrap=mix(wrap,wrap*wrap*1.25,day);
 vec3 c=key*(wrap*mix(.16,1.,lit)*mix(1.,.35+.65*deep,.4+.4*day)*(1.05+.55*pow(mu,3.))+.10*deep+.19*rim+.45*pow(mu,10.)*lit*deep)+sky*(.6+.4*n.y)*(.35+.65*deep)+GREEN*uGlow.w*.030*(.6+.4*n.y)*(1.-day);
 // seen through a few metres of it at the rim, where it is thin and torn; the air before it
 float torn=textureLod(uHeads,(q.xz+uSea.y*vec2(1.9,.7))/${o}.*1.7,max(LOD-.5,0.)).g,a=(1.-exp(-gap*mix(.022,.11,smoothstep(330.,450.,r-E*.5))*(.35+1.3*torn)))*smoothstep(296.,352.,r-E*.8)*uSea.x,f=1.-exp(-pow(t*.00026,1.5));
 vec3 far=mix(nightSky(normalize(vec3(d.x,.03,d.z)))+uMoonCol*.07,uDayHaze*1.05,day);c=mix(c,far,f);gl_FragColor=vec4(c*a,a);}`;async function A(e){const{U:r}=e,n=s=>({value:s}),l=n(new x);c(e);const d=new y(1024,1024,{depthBuffer:!1,generateMipmaps:!0,minFilter:g,wrapS:m,wrapT:m,anisotropy:4});await e.breathe();const t=new w(f(),e.material({transparent:!0,depthTest:!1,depthWrite:!1,blending:L,blendSrc:q,blendDst:z,defines:{STEPS:e.q.detail<.7?9:13},uniforms:{uDepth:r.uDepth,uInv:r.uInv,uHeads:n(e.bake(d,S)),uSea:l},vertexShader:h,fragmentShader:b}));return t.frustumCulled=!1,t.matrixAutoUpdate=!1,t.renderOrder=-30,e.mist.add(t),{update(s){const i=l.value,u=e.camera.position.y;i.x=p(150,215,u),i.y+=s,i.z=r.uDay.value,t.visible=i.x>.003},dispose(){d.dispose(),t.geometry.dispose(),t.material.dispose()}}}export{A as default};
