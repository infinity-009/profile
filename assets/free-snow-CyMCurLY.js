import{a as l,K as s,y as f,D as d}from"./three-DH6pk2nu.js";const h=`
uniform sampler2D uSnow; // tiles every 1.0: rg slope of the relief + .5, b its height, a round crumbs (0 between, 1 on top)
#define SNOW_DEEP .28
#ifndef DRIFTED
#define DRIFTED
// Where to ask for the season: up to 2.3 m beside the point itself, so that a long straight shadow melts a living line into the snow. The same for ground and grass.
vec2 drifted(vec2 xz){return xz+(textureLod(uNoise,xz*.0213+.13,0.).rg-vec2(.5,.62))*vec2(4.6,3.8);}
#endif
// The season between texels without a staircase, for close views and vertices.
float seasonFine(vec2 xz){xz=drifted(xz);vec2 n=vec2(textureSize(uSeason,0)),t=(xz/MAP+.5)*n-.5,i=floor(t),f=t-i,a=1.-f,b=f*f,c=b*f;
 vec2 w0=a*a*a/6.,w1=(3.*c-6.*b+4.)/6.,w3=c/6.,g=w0+w1,h0=(i-.5+w1/g)/n,h1=(i+1.5+w3/(1.-g))/n;
 return mix(mix(textureLod(uSeason,h1,0.).r,textureLod(uSeason,vec2(h0.x,h1.y),0.).r,g.x),mix(textureLod(uSeason,vec2(h1.x,h0.y),0.).r,textureLod(uSeason,h0,0.).r,g.x),g.y);}
// July of the surroundings, about two metres around: tells a broad field of snow (0 at 3 m from summer, .5 at its edge) from a thin island (.7 and more).
float snowWide(vec2 xz){return textureLod(uSeason,drifted(xz)/MAP+.5,log2(float(textureSize(uSeason,0).x)*.0033)).r;}
// How the edge is made here: 0 a small broken step with loose lumps .. 1 a thin lip that melts away.
float snowSoft(vec2 xz){return smoothstep(.28,.70,textureLod(uNoise,xz*.053+.7,0.).r);}
// Share of the depth that is left: snow settles a little toward July, thin islands most of all.
float snowLeft(vec2 xz,float wide){float t=sat((wide+(textureLod(uNoise,xz*.071+.21,0.).r-.5)*.30*smoothstep(0.,.15,wide))/.66);return 1.-.62*t*t*(3.-2.*t);}
// Depth of the snow behind the edge, metres.
float snowFull(vec2 xz){vec4 m=textureLod(uMask,(xz+512.5)/1025.,0.);return SNOW_DEEP*snowLeft(xz,snowWide(xz))*smoothstep(-.4,1.6,(m.b*255.-128.)*.25)*(1.-.8*m.r)*(.72+.56*textureLod(uSnow,xz*.0164,0.).b);}
// Height of the snow above the ground in metres: a soft sheet with a rounded rim, and round clods along it. Below 0 there is none, so the outline runs around every clod.
// s: seasonFine; wide, soft, full: what snowWide, snowSoft and snowFull say here; px: metres one pixel covers.
float snowTop(vec2 xz,float s,float wide,float soft,float full,float px){float l=log2(max(px,.0024)*410.),e=s+(textureLod(uNoise,xz*.137,max(0.,l-1.6)).r-.5)*.30;
 float t=sat((.62-e)/mix(.30,.50,soft)),b=mix(t*(2.-t),t*t*(3.-2.*t),soft),c=.60*textureLod(uSnow,xz*.17+.3,max(0.,l-1.25)).a+.40*textureLod(uSnow,xz*.40,max(0.,l)).a-.40;
 return full*b+c*mix(.085,.022,soft)*smoothstep(.10,.40,wide)*smoothstep(.96,.70,e)-.022*(1.-b);}
// How deep the snow lies above groundH() here, in metres. 0 in July, on water and on steep rock. Works in vertex shaders.
float snowDepth(vec2 xz){float w=snowWide(xz);if(w>.985)return 0.;float f=snowFull(xz);return w<.004?f:max(0.,snowTop(xz,seasonFine(xz),w,snowSoft(xz),f,.04));}

#ifdef gl_FragColor // the rest is for fragment shaders; the depth above may also be used in vertex shaders
// Small tilted ice crystals. Each stays where it is and flashes when moon, crystal and eye line up; never smaller than a pixel.
float snowGlints(vec2 q,vec2 qx,vec2 qy,vec3 n,vec3 h,float px){float l=log2(max(px*3.2,.012)/.012),o=0.;float f=fract(l);
 for(int k=0;k<2;k++){float s=.012*exp2(floor(l)+float(k));vec2 c=floor(q/s),r=hash22(c+float(k)*7.7+floor(l)*3.1),d=(c+.2+.6*r)*s-q;
  float det=qx.x*qy.y-qx.y*qy.x;vec2 a=vec2(d.x*qy.y-d.y*qy.x,qx.x*d.y-qx.y*d.x)/(abs(det)+1e-9);
  vec2 t=hash22(c*1.37+11.3)*2.-1.;vec3 m=normalize(n+vec3(t.x,0.,t.y)*.42);
  o+=smoothstep(.9972,.9996,dot(m,h))*exp(-dot(a,a)*.95)*(.05+1.3*r.x*r.x*r.y*r.y)*(k==0?1.-f:f);} // many faint ones, a few bright
 return o;}
// Fine even grain: always about two pixels wide whatever the distance, yet fixed to the ground. -.5 .. .5
float snowGrain(vec2 q,vec2 qx,vec2 qy){float a=length(qx),b=length(qy),l=log2(max(sqrt(a*b)*1.5,.0015)*512.),f=fract(l),s=exp2(-floor(l));vec2 u=mat2(.8,-.6,.6,.8)*q;
 mat2 R=mat2(.8,-.6,.6,.8);vec2 x=R*qx*s,y=R*qy*s;return mix(textureGrad(uNoise,u*s,x,y).a,textureGrad(uNoise,u*s*.5+.31,x*.5,y*.5).a,f)-.5;}
float snowMoon=1.; // 1 where the moon shines on the point last shaded, 0 in shade. Multiply glints and other moon terms of your own with it
// Finished colour of moonlit snow. m detailed normal, n smooth normal, v toward the camera, ao 0..1. In shade it is blue, never dark: snow passes light on from all around.
vec3 snowShade(vec3 p,vec3 m,vec3 n,vec3 v,float ao){snowMoon=moonSnow(p,n);
 float look=dot(-v,uMoonVis)*.5+.5,to=look*look*look; // 1 looking at the moon
 vec3 c=uMoonCol*(max(dot(m,uMoon),0.)*snowMoon*min(.70+1.10*to,1.35)+vec3(.158,.170,.158)*(.75+.25*m.y)*(1.+.75*clamp(dot(m.xz-n.xz,uMoon.xz/max(length(uMoon.xz),.05)),-.6,.6))*ao)+uNightCol*(.7+.3*m.y)*ao; // measured on overall.jpg: lit snow is .55 to .66 of the moon's colour, shade .21 to .25
 float g=1.-max(dot(n,v),0.);c+=uMoonCol*vec3(.95,1.,1.)*ggx(normalize(m*1.6+n),v,uMoonVis,.72)*(.05+.13*g*g*g)*ao*snowMoon; // silver path: broad and matt
 return c+spill(p.xz)*(.45+.25*ao);}
// Fragment shader only. Finished colour of moonlit snow at p with smooth normal n and ambient occlusion ao, before air().
vec3 snowLit(vec3 p,vec3 n,float ao){vec3 v=normalize(cameraPosition-p);vec2 q=p.xz,qx=dFdx(q),qy=dFdy(q);float px=max(length(qx),length(qy)),up=smoothstep(.35,.85,n.y);
 vec2 g=(textureGrad(uSnow,q*.139,qx*.139,qy*.139).rg-.5)*up;vec3 m=normalize(n-vec3(g.x,0.,g.y)*.9);vec3 c=snowShade(p,m,n,v,ao)*(1.+.24*snowGrain(q,qx,qy)*up);
 if(px<.2&&snowMoon>.02)c+=uMoonCol*snowMoon*snowGlints(q,qx,qy,m,normalize(v+uMoonVis),px)*9.*up*(1.-smoothstep(.05,.2,px));return c;}
#endif
`,u=`
     vec2 gr(vec2 c,vec2 n,float s){float a=6.2831853*hash12(mod(c,n)+s*13.7+.5);return vec2(cos(a),sin(a));}
     float pn(vec2 p,vec2 n,float s){vec2 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);const vec2 o=vec2(1.,0.);
      return 1.41*mix(mix(dot(gr(i,n,s),f),dot(gr(i+o,n,s),f-o),u.x),mix(dot(gr(i+o.yx,n,s),f-o.yx),dot(gr(i+1.,n,s),f-1.),u.x),u.y);}
     float pn1(vec2 u,float n,float s){return pn(u*n,vec2(n),s);}
`;function x(e){return e.once("snow-map",()=>{const t=e.q.name==="phone"?512:1024,r=new l(t,t,{depthBuffer:!1,generateMipmaps:!0,minFilter:f,wrapS:s,wrapT:s,anisotropy:8}),n=new d(new Uint8Array([128,128,128,255]),1,1);n.needsUpdate=!0;const a=o=>e.bake(r,u+`varying vec2 vUv;uniform sampler2D uPaint;
     // heights in metres on a tile of 7.2 m
     vec2 relief(vec2 u){vec2 w=u+.014*vec2(pn1(u,5.,1.),pn1(u,5.,2.))+.004*vec2(pn1(u,14.,3.),pn1(u,14.,4.));
      float h=.052*pn1(w,2.,5.)+.030*pn1(w,4.,6.)+.0085*pn1(w,9.,7.);
      float m1=smoothstep(.0,.5,pn1(w,3.,10.)),y=w.y*30.+1.5*pn1(w,5.,13.)+.3*pn1(w,15.,14.),s=fract(y);h+=m1*.0016*smoothstep(0.,.7,s)*(1.-smoothstep(.7,1.,s)); // faint wind ripples here and there
      vec2 q=u*10.,c=floor(q);for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 k=mod(c+vec2(i,j),10.),r=hash22(k+3.7),z=hash22(k+91.1);if(z.x<.11){vec2 d=c+vec2(i,j)+r-q;d=mat2(cos(z.y*9.),sin(z.y*9.),-sin(z.y*9.),cos(z.y*9.))*d/(vec2(.17,.27)*(.7+.7*z.y));h+=(z.x<.05?-.014:.018)*exp(-dot(d,d)*2.);}} // a few soft pits and humps
      h+=.0006*pn1(u,110.,20.)*smoothstep(-.3,.5,pn1(w,6.,24.))+.0005*pn1(u,210.,21.)+.0004*pn1(u,430.,22.); // grain in three sizes, one alone would look like leather
      float cr=0.;for(int o=0;o<2;o++){float n=o==0?26.:58.;q=(w+float(o)*.13)*n;c=floor(q);float d=9.;for(int j=-1;j<2;j++)for(int i=-1;i<2;i++){vec2 k=c+vec2(i,j),r=hash22(mod(k,n)+float(o)*31.+7.);d=min(d,length(k+.1+.8*r-q)/(.62+.5*r.x));}cr+=(o==0?.64:.36)*sqrt(sat(1.-d*d));}
      return vec2(h+(textureLod(uPaint,u,0.).r-.5)*.034,cr);}
     void main(){float e=1./${t}.;vec2 h=relief(vUv);float a=relief(vUv+vec2(e,0.)).x,b=relief(vUv+vec2(0.,e)).x;gl_FragColor=vec4(clamp((vec2(a,b)-h.x)/(e*7.2)+.5,0.,1.),clamp(h.x*5.+.5,0.,1.),h.y);}`,{uPaint:{value:o}}),i=e.U.uSnow={value:a(n)};return n.dispose(),e.texture(e.asset("ground/snow.webp")).then(o=>{a(o),o.dispose()},()=>{}),i}).value}export{h as S,x as s};
