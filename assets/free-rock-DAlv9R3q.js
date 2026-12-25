import{f as S}from"./page.valley-BKBWQ5do.js";import{af as y,a4 as P,V as w,B as R,a5 as k,a1 as N,e as O,R as J,i as M,a as x,K as g,g as b,y as z,c as F,d as U}from"./three-DH6pk2nu.js";import{s as q,S as A}from"./free-snow-CyMCurLY.js";const W=o=>(q(o),o.once("rock-textures",()=>Promise.all([o.texture(o.asset("rock/rock-c.webp"),{srgb:!0}),L(o,"rock-n",1024,3,!0)]).then(([s,t])=>({uRockC:{value:s},uRockN:{value:t}}))));async function L(o,s,t,v,u=!1){const[e,r]=[t,t].flat().length>2?t:[t,t],i=u?g:b;let a;return await o.picture(o.asset(`rock/${s}.webp`),m=>{const n=new O(m),p=m.width/e/2,c=e*p,f=r*p;n.format=J,n.flipY=!1,n.generateMipmaps=!1,n.minFilter=n.magFilter=M,n.needsUpdate=!0;const d=l=>l<v?`texelFetch(uS,i+ivec2(${l%2*c},${(l>>1)*f}),0).r`:"1.";a?a.setSize(c,f):a=new x(c,f,{depthBuffer:!1,generateMipmaps:!0,minFilter:z,wrapS:i,wrapT:i,anisotropy:8}),o.bake(a,`uniform sampler2D uS;void main(){ivec2 i=ivec2(gl_FragCoord.x,${f-1}.-floor(gl_FragCoord.y));gl_FragColor=vec4(${[0,1,2,3].map(d)});}`,{uS:{value:n}}),n.dispose(),m.close()}),a.texture}async function $(o,s){const[t]=await Promise.all([S(o.asset(`rock/${s}.dat`)).then(e=>new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),y.ready]),v=new Uint32Array(t,0,1)[0],u=(e,r)=>new Uint8Array(t,4+v+e,r);return Object.fromEntries(JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,v))).map(e=>{const r=e.size||12,i=new Uint8Array(e.n*r);y.decodeVertexBuffer(i,e.n,r,u(...e.v));const a=new P(new Uint16Array(i.buffer),r/2),m=new k(a,4,0,!0),n=new k(a,2,4,!0),p=r>12&&[6,7].map(c=>new k(a,1,c,!0));return[e.name,{lo:new w(...e.lo),size:new w(...e.hi).sub(new w(...e.lo)),levels:e.i.map(([c,f,d])=>{const l=new Uint8Array(c*4);y.decodeIndexBuffer(l,c,4,u(f,d));const h=new R;return h.setAttribute("position",m),h.setAttribute("uv",n),p&&(h.setAttribute("aWay",p[0]),h.setAttribute("aLedge",p[1])),h.setIndex(new N(e.n<65536?new Uint16Array(new Uint32Array(l.buffer)):new Uint32Array(l.buffer),1)),h})}]}))}const B=`vec3 rockNormal(float w){float q=floor(w*65535.+.5);vec2 o=vec2(mod(q,256.),floor(q/256.));o=(o-step(128.,o)*256.)/127.;vec3 n=vec3(o,1.-abs(o.x)-abs(o.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*(step(0.,n.xy)*2.-1.);return normalize(n);}
`,C=A+`
uniform sampler2D uRockC,uRockN; // colour; normal xy and how open the surface is (0 deep in a crack)
// Optional: set any of these before you call rockLit().
float rockOwn=8.;   // size in metres of the thing this stone belongs to. The thing itself stays in winter, blue on its dark side; it turns to July only where something else shades it
float rockJuly=-1.; // 0..1 forces the season, -1 asks the moon by the rule above
float rockWet=0.;   // 0 dry .. 1 running with water (near falls and streams)
float rockSun=1.;   // July sun that reaches this point, 0 in the rock's own shade
float rockKey=1.;   // how much moonlight the snowfields beside it throw back onto its flank
float rockMoss=1.;  // moss and lichen in July, 0 bare
float rockLedge=-1.; // 0..1 how well snow, soil and moss lie here, -1 guesses it from the normal
float rockOpen=1.;  // result of rockSkin: 0 in a crack .. 1 on an open face
void rockTap(vec2 q,vec2 qx,vec2 qy,vec3 U,vec3 V,float w,inout vec4 c,inout vec3 g){
 vec3 a=textureGrad(uRockC,q,qx,qy).rgb,b=textureGrad(uRockN,q,qx,qy).rgb;vec2 s=b.xy*2.-1.;s/=max(sqrt(max(0.,1.-dot(s,s))),.30);c+=vec4(a,b.z)*w;g+=(U*s.x+V*s.y)*w;}
// Close-up grain of real stone from the sides that face p most: xyz tilts the normal, w how open (0 in a crack)
vec4 rockGrain(vec3 p,vec3 px,vec3 py,vec3 n,float size){vec3 a=abs(n),w=max(a-.45,0.);w/=w.x+w.y+w.z+1e-4;float k=1./size;vec4 o=vec4(0.);
 if(w.x>.02){vec3 b=textureGrad(uRockN,p.zy*k,px.zy*k,py.zy*k).rgb;o+=vec4(0.,b.y*2.-1.,b.x*2.-1.,b.z)*w.x;}
 if(w.y>.02){vec3 b=textureGrad(uRockN,p.xz*k+.37,px.xz*k,py.xz*k).rgb;o+=vec4(b.x*2.-1.,0.,b.y*2.-1.,b.z)*w.y;}
 if(w.z>.02){vec3 b=textureGrad(uRockN,p.xy*k+.71,px.xy*k,py.xy*k).rgb;o+=vec4(b.x*2.-1.,b.y*2.-1.,0.,b.z)*w.z;}return o;}
// Fragment shader only. Bare rock at p: rgb albedo; changes n to the detailed normal. size: metres one texture repeat covers.
vec3 rockSkin(vec3 p,inout vec3 n,float size){vec3 w=n*n;w*=w;w/=w.x+w.y+w.z;w=max(w-.10,0.);w/=w.x+w.y+w.z;vec3 px=dFdx(p),py=dFdy(p);
 vec4 a=vec4(0.);vec3 g=vec3(0.);vec3 X=vec3(1.,0.,0.),Y=X.yxy,Z=X.yyx;float k=1./size;
 if(w.x>.01)rockTap(p.zy*k,px.zy*k,py.zy*k,Z,Y,w.x,a,g);
 if(w.y>.01)rockTap(p.xz*k+.37,px.xz*k,py.xz*k,X,Z,w.y,a,g);
 if(w.z>.01)rockTap(p.xy*k+.71,px.xy*k,py.xy*k,X,Y,w.z,a,g);
 vec4 b=rockGrain(p+17.3,px,py,n,size*3.7); // broad shapes break up the repeat
 g=g*.80+b.xyz*.75;n=normalize(n+g-n*dot(n,g));rockOpen=sat(a.a*1.25)*mix(.55,1.,sat(b.a*1.35));float big=noise4(p.xz*.011+p.y*.007).r;
 return a.rgb*1.55*mix(vec3(.90,.97,1.06),vec3(1.10,1.,.90),smoothstep(.3,.7,big))*(.62+.55*b.a)*mix(.55,1.,smoothstep(.10,.70,rockOpen));}
// Optional numbers for all rock below:
float rockSnow=1.;  // snow that settles on flat places by itself, 0 only the painted snow
float rockGrit=1.;  // stone grain close up, 0 none (for ice)
vec3 rockDye=vec3(1.); // multiplies the July picture, for fine detail of your own such as grass
float rockGlow=1.;  // warm light that a meadow close by throws on its snow
float rockLift=0.;  // metres off the surface where the moon's shadow is asked for: more than its shadow mesh is coarser than the thing itself
vec2 rockSide=vec2(-.2272,.9738); // cosine and sine of the angle between the moon and the lit snowfields that brighten one flank
// 0 winter .. 1 July: an object stays in winter unless something else shades it (rockOwn), or rockJuly says so
float rockSeason(vec3 p){return rockJuly>=0.?rockJuly:mix(julyCast(p,rockOwn),dayAt(p),smoothstep(318.,350.,length(p.xz)));}
// The moon is always ahead of the visitor, so everybody sees the unlit side of things. What brightens it are the lit snowfields, a little over a right angle from the moon and on the side it is
// seen on: one flank stands out grey, the other sinks into blue. With the moon exactly behind, both get half. 0..1 for a face with smooth normal g and detailed normal m.
float rockFlank(vec3 p,vec3 g,vec3 m){vec2 d=normalize(uMoon.xz+1e-5),c=normalize(cameraPosition.xz-p.xz+1e-4);float s=sat(.5-2.5*(d.x*c.y-d.y*c.x)),f=0.;
 for(int k=0;k<2;k++){float q=k==0?rockSide.y:-rockSide.y;vec2 e=vec2(rockSide.x*d.x+q*d.y,rockSide.x*d.y-q*d.x);
  f+=(k==0?s:1.-s)*sat((dot(m,normalize(vec3(e.x,.34,e.y)))+.10)/1.10)*sat(dot(g,vec3(e.x,.2,e.y))*1.6+.35);}return f;}
// Moonlight on stone: from the moon itself, from the snowfields, and a breath of green from a meadow close by. Measured on overall.jpg: lit snow : lit rock : rock in shade = 32 : 8 : 1.
vec3 rockMoonlight(vec3 p,vec3 g,vec3 m,float ao,float on){float far=clamp(rockOwn*.45,3.,30.);
 float snow=1.-.7*smoothstep(.30,.95,julyGroundLod(p.xz+normalize(cameraPosition.xz-p.xz+1e-4)*far,3.5+log2(far)*.8)),near=julyGroundLod(p.xz+g.xz*7.,5.)*(1.-uDay); // a wide look: an island of July does not switch the light off
 return uMoonCol*(1.45*max(dot(m,uMoon),0.)*on+rockKey*rockFlank(p,g,m)*snow*ao+vec3(.095,.130,.185)*(.85+.4*m.y)*ao)+vec3(.040,.046,.012)*near*ao*(.6-.4*m.y)*exp(-max(p.y-2.,0.)*.06);}
// The season's edge on stone: J from rockSeason, t noise, open 0 in a crack. Soft: below .45 winter, above .55 July.
float rockEdgeOf(float J,vec4 t,float open){return J<=0.?0.:J>=1.?1.:J+(t.r-.5)*.5+(open-.6)*.2;}
// Stone in winter, colour c: painted snow 0..1, cap: snow that settled by itself
vec3 rockWinter(vec3 p,vec3 n,vec3 m,vec3 v,vec3 c,float snow,float cap,float open,float ao,float e){float S=max(snow,cap),O=ao*mix(.35,1.,open),on;vec3 N=vec3(0.),P=p+n*rockLift;
 if(S>0.){float a=mix(O,ao,.6);vec3 q=normalize(n*.5+m*.6+vec3(0.,.3,0.));N=snowLit(P,q,a);on=snowMoon; // the same snow as on the ground around it
  N=max(N-spill(p.xz)*(.45+.25*a)*(1.-rockGlow*exp(-max(p.y-6.,0.)*.12)),0.)*mix(.80+.55*rockFlank(p,q,q),1.,on)*mix(clamp(c*1.22,.25,1.08),vec3(1.),cap)*(1.-.40*smoothstep(.22,.46,e));}else on=dot(n,uMoon)>-.3?moonOn(P,n):0.; // the meadows' warm light does not climb high
 if(S<1.)N=mix(min(c,.42)*vec3(1.20,1.04,.89)*rockMoonlight(p,n,m,O,on)+uMoonCol*on*min(ggx(m,v,uMoonVis,.55)*.03,.4)*O,N,S);return N;}
// Stone in July: top: moss that settled by itself, wet 0..1
vec3 rockSummer(vec3 p,vec3 m,vec3 v,vec3 c,float top,float wet,float open,float ao,vec4 t){float O=ao*mix(.45,1.,open);
 c=mix(c,mix(vec3(.050,.066,.012),vec3(.125,.125,.030),t.b)*(.6+.55*open),top)*(1.-.5*wet);
 return c*vec3(.92,1.,1.14)*(dayLight(m,rockSun*mix(.5,1.,open),O)+vec3(.105,.110,.105)*(.75-.35*m.y)*O)+uSunCol*min(ggx(m,v,uSun,mix(.55,.24,wet)),3.)*rockSun*(.02+.22*wet)*(1.-top);}
// Finished rock without a picture of its own: dark granite, snow on every ledge by night, moss there in July. ao 0..1, size: metres one repeat covers.
vec3 rockLit(vec3 p,vec3 n,float ao,float size){vec3 m=n,v=normalize(cameraPosition-p),c=rockSkin(p,m,size);
 float open=rockOpen,J=rockSeason(p),up=m.y*.72+n.y*.36;vec4 t=noise4(p.xz*.13+p.y*vec2(.05,.09)),f=noise4(p.xz*.71+p.y*vec2(.31,.23));float e=rockEdgeOf(J,t,open),j=smoothstep(.45,.55,e),lie=(rockLedge<0.?up:mix(up*.62,1.,rockLedge))+(t.r-.5)*.18+(f.r-.5)*.14;vec3 N=vec3(0.),D=N;
 if(j<1.)N=rockWinter(p,n,m,v,c,0.,smoothstep(.50,.58,lie+(1.-open)*.05)*rockSnow,open,ao,e);
 if(j>0.){float wet=max(rockWet,.8*(1.-smoothstep(.55,.85,e)));D=rockSummer(p,m,v,c*1.12,smoothstep(.55,.80,lie+(.65-open)*.4-(1.-rockMoss)*.7)*.9,wet,open,ao,f);}
 return mix(N,D,j);}
`;async function V(o,{winter:s,july:t=s,size:v,relief:u=1,white:e=[.5,.72],repeat:r=!1}){const i=r?g:b;let a;const m=f=>{const{width:d,height:l}=f.image;a?a.setSize(d,l):a=new x(d,l,{depthBuffer:!1,generateMipmaps:!0,minFilter:z,wrapS:i,wrapT:i,anisotropy:8}),o.bake(a,`uniform sampler2D uS;uniform vec2 uW;varying vec2 vUv;
   float l(vec2 u,float k){vec3 c=textureLod(uS,u,k).rgb;float v=sqrt(max(dot(c,vec3(.30,.50,.20)),0.));return min(v,.45)+.22*max(v-.45,0.);}
   void main(){vec2 e=1./vec2(textureSize(uS,0)),s=vec2(0.);for(int k=0;k<6;k++){float o=exp2(float(k)),f=float(k);vec2 d=e*o;s+=vec2(l(vUv+vec2(d.x,0.),f)-l(vUv-vec2(d.x,0.),f),l(vUv+vec2(0.,d.y),f)-l(vUv-vec2(0.,d.y),f))*(k==0?.7:k<4?1.5:1.1);}
    vec3 c=textureLod(uS,vUv,.7).rgb;float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),v=pow(max(dot(c,vec3(.30,.50,.20)),0.),.4545);
    gl_FragColor=vec4(clamp(s*.25+.5,0.,1.),clamp(.62+(l(vUv,.5)-l(vUv,5.))*2.6,0.,1.),smoothstep(uW.x,uW.y,v)*(1.-smoothstep(.16,.34,(hi-lo)/max(hi,.01))));}`,{uS:{value:f},uW:{value:new U(...e)}})},[n,p,c]=await Promise.all([W(o),o.texture(o.asset(s),{srgb:!0,repeat:r,sharper:m}),t===s?null:o.texture(o.asset(t),{srgb:!0,repeat:r})]);return{...n,uPaintW:{value:p},uPaintJ:{value:c||p},uPaintR:{value:a.texture},uPaint:{value:new F(v[0],v[1],u,0)}}}function _(o,s,{ao:t=!1,set:v="",after:u="",fragmentHead:e="",vertexShader:r,uniforms:i,...a}={}){return o.material({uniforms:{...s,...i},vertexShader:r||`varying vec3 vP,vN;varying vec2 vU;varying float vA;${t?"attribute float ao;":""}void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=mat3(modelMatrix)*normal;vU=uv;vA=${t?"ao":"1."};gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`${G}varying vec3 vP,vN;varying vec2 vU;varying float vA;${e}
void main(){vec3 n=normalize(vN);${v}
vec3 c=rockPainted(vP,n,vU,vA);${u}
gl_FragColor=vec4(air(c,vP),1.);}`,...a})}const G=C+`
uniform sampler2D uPaintW,uPaintJ,uPaintR;uniform vec4 uPaint; // winter and July picture; relief: rg slope, b how open, a snow; metres the picture covers, strength of the relief
// Finished colour of painted rock at the world point p with smooth normal n; uv in the picture, ao 0..1. Linear light, before air().
vec3 rockPainted(vec3 p,vec3 n,vec2 uv,float ao){
 vec3 px=dFdx(p),py=dFdy(p),v=normalize(cameraPosition-p);vec2 ux=dFdx(uv),uy=dFdy(uv);vec4 R=texture(uPaintR,uv);float foot=max(length(px),length(py)); // metres one pixel covers
#ifdef ROCK_WHOLE
 vec3 m=vec3(R.r*2.-1.,0.,R.g*2.-1.);m.y=1.-abs(m.x)-abs(m.z);if(m.y<0.)m.xz=(1.-abs(m.zx))*(step(0.,m.xz)*2.-1.);m=normalize(m); // uPaintR.rg is the finished normal, folded into a square with up in its middle
#else // the picture's relief, laid on right however the picture is stretched over the surface
 vec3 a=cross(py,n),b=cross(n,px);float det=dot(px,a);vec2 s=(R.rg-.5)*4.*uPaint.z*uPaint.xy;vec3 g=sign(det)*(dot(s,ux)*a+dot(s,uy)*b)/(abs(det)+1e-9);
 vec3 m=n-g/max(1.,length(g)/1.5);
#endif
 float open=smoothstep(.05,.60,R.b),near=(1.-smoothstep(.02,.055,foot))*rockGrit,fine=1.;
 if(near>0.){vec4 d=rockGrain(p,px,py,n,2.7);d.xyz-=n*dot(d.xyz,n);m+=d.xyz*near*(1.05-.95*R.a);open*=mix(1.,.45+.75*d.w,near*(1.-R.a));fine=mix(1.,.68+.45*d.w,near);}
 m=normalize(m);vec4 t=noise4(p.xz*.23+p.y*vec2(.05,.09));float J=rockSeason(p),e=rockEdgeOf(J,t,open),j=smoothstep(.45,.55,e),lie=m.y*.45+n.y*.55+(t.r-.5)*.28+(t.b-.4)*.10;vec3 N=vec3(0.),D=N;
 if(j<1.)N=rockWinter(p,n,m,v,textureGrad(uPaintW,uv,ux,uy).rgb*mix(fine,1.,R.a),R.a,smoothstep(.62,.72,lie)*rockSnow,open,ao,e);
 if(j>0.)D=rockSummer(p,m,v,textureGrad(uPaintJ,uv,ux,uy).rgb*fine*rockDye,smoothstep(.66,.82,lie)*rockMoss*.85,max(rockWet,.8*(1.-smoothstep(.55,.85,e))),open,ao,t);
 return mix(N,D,j);}
`;export{C as R,$ as a,B as b,V as c,_ as d,G as e,L as f,W as r};
