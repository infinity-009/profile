import{f as be}from"./page.valley-BKBWQ5do.js";import{h as ke,p as Ce,b as Ae,K as Fe,N as Me}from"./free-tree.place-Dy0FiKiF.js";import{D as xe,w as pe,l as we,M as oe,Y as ve,I as he,F as te,p as le,q as ye,C as Se,b as Le,a as Te,h as Be,y as Ue}from"./three-DH6pk2nu.js";import{c as fe,s as ge,a as je,t as Pe,F as Re,m as qe}from"./free-main-BxAIOImN.js";import"./index-BtMDUp1Y.js";import"./page-BeCw4Rv2.js";import"./free-layout-Cq9f_Ftv.js";const ce=7,se=256;async function Ie(t){const S=t.q.name==="phone"||t.q.name==="light",n={value:0},m=(i,s)=>t.texture(t.asset(`trees/${i}.avif`),{srgb:s,repeat:!1,anisotropy:4,half:S,sharper:A=>{i==="winter"&&(n.value=A.image.width>1024?0:1)}}),[u,w,c,x,z]=await Promise.all([be(t.asset("trees/cards.json")).then(i=>i.json()),m("winter",!0),m("july",!0),m("winter-n"),m("july-n")]),b=u.cards.length,a=new Float32Array(b*32);u.cards.forEach((i,s)=>a.set([...i.uv,i.left,i.low,i.w,i.h,...i.crown,i.base,i.top,i.px,0,...i.hull],s*32));const l=new xe(a,8,b,pe,we);return l.needsUpdate=!0,{info:u,uniforms:{uWinter:{value:w},uJuly:{value:c},uWinterN:{value:x},uJulyN:{value:z},uCards:{value:l},uDeep:{value:u.deep*2},uSmall:n}}}const ze=`
attribute vec2 iI;uniform highp sampler2D uCards,uTrees;
vec4 card(float c,int k){return texelFetch(uCards,ivec2(k,int(c+.5)),0);}
vec4 tree(int k){int i=int(iI.x+.5);return texelFetch(uTrees,ivec2((i&${se-1})*3+k,i>>8),0);}
// the outline of a side at one height, left and right of the trunk; from behind it is mirrored
vec2 edge(float c,int r,float mir){vec4 q=card(c,4+(r>>1));vec2 h=(r&1)==0?q.xy:q.zw;return (mir>0.?h:-h.yx)+vec2(-.12,.12);}
// where the card's metres lie in the atlas: origin, and atlas per metre (x negative: mirrored)
vec4 place(float c,float mir){vec4 u=card(c,0),m=card(c,1);return vec4(u.xy-m.xy*u.zw/m.zw,mir*u.z/m.z,u.w/m.w);}`,Ne=ze+`
varying vec2 vX;varying vec3 vP;varying vec4 vSee,vAir;flat varying vec4 vA,vB,vTurn,vMe,vCrown;flat varying vec3 vR,vF,vL,vS;
void main(){
 vec4 A=tree(0),B=tree(1),C=tree(2),T=card(B.y,3);float s=A.w,flip=sign(C.x),wide=abs(C.x);int row=int(position.y+.5);
 vec3 e=cameraPosition-A.xyz-vec3(0.,T.y*.5*s,0.),v=normalize(e),f=normalize(vec3(v.x,1e-5,v.z)*vec3(1.,0.,1.)),r=vec3(f.z,0.,-f.x);float el=asin(clamp(v.y,-1.,1.)),kind=mod(C.w,4.),high=kind>2.5?0.:smoothstep(.80,1.12,el);
#ifdef ABOVE
 // one looks down on it: the crown from above, lying in the air at the height of its widest part
 float c=B.y+4.;vec4 cr=card(B.y,2);if(high<=0.||iI.y<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 x=vec2(position.x*card(c,2).z,(position.y/${ce-1}.*2.-1.)*card(c,2).w)*1.03;vec3 ex=vec3(cos(B.x),0.,-sin(B.x))*flip,ey=vec3(-sin(B.x),0.,-cos(B.x));
 vX=x;vA=vB=place(c,1.);vTurn=vec4(0.);vP=A.xyz+(vec3(0.,cr.y,0.)+ex*x.x*wide+ey*x.y)*s;vR=ex;vF=ey;vCrown=vec4(0.,0.,card(c,2).zw);float y=cr.y;
#else
 if(high>=1.||iI.y<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float ka,kb=0.,w=0.,q=0.;if(kind==1.)ka=floor(B.z*3.99);else if(kind==3.)ka=flip<0.?4.:0.;else{float a=mod((atan(f.x,f.z)-B.x)*flip*${(4/Math.PI).toFixed(6)},8.);ka=floor(a);q=a-ka;kb=mod(ka+1.,8.);w=smoothstep(.32,.68,q);}
 float ca=B.y+mod(ka,4.),cb=B.y+mod(kb,4.),ma=ka>3.5?-1.:1.,mb=kb>3.5?-1.:1.;vec2 h=w<1.?edge(ca,row,ma):edge(cb,row,mb);if(w>0.&&w<1.){vec2 g=edge(cb,row,mb);h=vec2(min(h.x,g.x),max(h.y,g.y));}
 float y=mix(T.x,T.y,position.y/${ce-1}.),x=position.x<0.?h.x:h.y,tilt=.30*max(el,0.);vec3 u=vec3(0.,cos(tilt),0.)-f*sin(tilt);
 vX=vec2(x,y);vA=place(ca,ma);vB=place(cb,mb);vTurn=vec4(sin(q*${(Math.PI/4).toFixed(6)}),sin((q-1.)*${(Math.PI/4).toFixed(6)}),tan(clamp(el,-.6,.9))*.7,w);
 vP=A.xyz+(r*x*flip*wide+u*y)*s;vP.xz+=uWind.xy*sin(uTime*.9+B.z*60.)*.035*uWind.z*s*y*y/T.y;vR=r*flip;vF=f;vCrown=card(ca,2);if(ma<0.)vCrown.x=-vCrown.x;
#endif
 float R=vCrown.z*s;vec2 o=clamp((vP.xz-A.xz)/R,-1.,1.);float J=smoothstep(.35,.75,julyGroundLod(A.xz+o*R*.5,2.));if(C.w>3.5){vec4 j=vec4(julyAnchor(B.w),julyAnchor(B.w+1.),julyAnchor(B.w+2.),julyAnchor(B.w+3.));J=smoothstep(.70,.96,dot(j,vec4(.25))+.45*(j.x-j.y)*o.x+.45*(j.z-j.w)*o.y);} // the ground's season; in the open valley, where the July at a tree's foot is its own shadow, points in the air: east, west, south, north of the trunk
 vSee=vec4(J,moonSees(vec3(A.x,A.y+max(y,.5)*s,A.z)+uMoon*(R+.8)),iI.y,0.);
#ifdef ABOVE
 vSee.z*=high;
#else
 vSee.z*=1.-high;
#endif
 vMe=vec4(T.z,C.y,B.z,kind);vSee.w=C.z;vL=vec3(dot(uMoon,vR),uMoon.y,dot(uMoon,vF));vS=vec3(dot(uSun,vR),uSun.y,dot(uSun,vF));
 gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
 // the air between, worked out here: it hardly changes within a tree
 vec3 d=vP-cameraPosition;float D=length(d),jj=max(texture(uSkyJuly,clamp(gl_Position.xy/gl_Position.w*.5+.5,0.,1.)).r*(1.-uLookNight),uDay),k=1.-exp(-pow(D*uHaze*mix(.76*uLookHaze,.62,jj),1.6)),z=uLookFar.x<=0.?0.:uLookFar.x*smoothstep(uLookFar.y,uLookFar.z,D)*(1.-jj);
 vAir=vec4(mix(uNightHaze*uLookSky,uDayHaze,jj),k);vSee.z*=1.-z;
}`,We=ke+`
uniform sampler2D uWinter,uJuly,uWinterN,uJulyN;uniform float uDeep,uSmall;varying vec2 vX;varying vec3 vP;varying vec4 vSee,vAir;flat varying vec4 vA,vB,vTurn,vMe,vCrown;flat varying vec3 vR,vF,vL,vS;
// how much of a light gets through a round crown to p (in crown radii), k: how dense it is
float through(vec3 p,vec3 l,float k){float b=dot(p,l),t=sqrt(max(b*b-dot(p,p)+1.,0.))-b;return exp(-max(t,0.)*k);}
void main(){
 float px=max(length(dFdx(vX)),length(dFdy(vX))),lod=log2(max(px*vMe.x,1e-3))-.35-uSmall;vec4 n1=noise4(vX*.19+vMe.z*7.),n2=noise4(vX*.53+vMe.z*3.);
 bool two=vTurn.w>.02+.96*fract(n1.r*5.7+n2.g*3.1),leaf=(vMe.w>1.5&&vMe.w<2.5)||vSee.x>.05+.9*fract(n2.r*4.3+n1.b*1.7); // side by side, leaf by leaf: every small patch decides for itself
 vec4 m=two?vB:vA;vec2 uv=m.xy+vX*m.zw,go=vec2((two?vTurn.y:vTurn.x)*abs(m.z),vTurn.z*m.w)*uDeep;float side=sign(m.z),far=max(lod,0.);
 float z=(leaf?textureLod(uJulyN,uv,far+1.5).a:textureLod(uWinterN,uv,far+1.5).a)-.5;uv+=go*z;
 vec4 c=leaf?textureLod(uJuly,uv,far):textureLod(uWinter,uv,far);if(c.a<.05)discard;vec4 g=leaf?textureLod(uJulyN,uv,max(lod-1.,0.)):textureLod(uWinterN,uv,max(lod-1.,0.));
 vec2 a=g.xy*2.-1.;float nz=sqrt(max(0.,1.-dot(a,a)));vec3 n=
#ifdef ABOVE
  normalize(vR*a.x+vF*a.y+vec3(0.,nz,0.)),l=vec3(vL.x,vL.z,vL.y),s=vec3(vS.x,vS.z,vS.y);
#else
  normalize(vR*a.x*side+vec3(0.,a.y,0.)+vF*nz),l=vL,s=vS;
#endif
 vec3 V=normalize(cameraPosition-vP),p=vec3((vX-vCrown.xy)/vCrown.zw,z*uDeep/vCrown.z),col;p*=min(1.,.98/max(length(p),1e-3));float fir=step(.5,vMe.w)*step(vMe.w,1.5),j=smoothstep(.35,.65,vSee.x),al=c.a,crowd=1.-.55*vSee.w*smoothstep(.75,-.6,p.y);
 if(!leaf||j<.99){ // moonlight: twigs scatter it to all sides, limbs have a lit and a dark side, snow lies on what is thick and level, hoar on what is thin
  float t=through(p,l,fir>.5?1.1:.42),d=dot(n,uMoon),thick=leaf?0.:g.z*(1.-fir),glow=pow(max(dot(-V,uMoonVis),0.),7.),frost=(1.-fir)*vMe.y*(1.-.75*thick)*(.45+.9*n2.r);
  vec3 moon=uMoonCol*vSee.y*t,sky=uNightCol*(.85+.35*n.y)+uMoonCol*max(uMoon.y,0.)*.085*(.4+.6*vSee.y)*(1.15-.55*n.y),k=fir>.5?c.rgb*1.25:leaf?mix(c.rgb*vec3(3.6,2.5,6.),vec3(.92,.92,.80),.22+.70*g.z*g.z*sat(.35+.8*d)*(.35+n2.r))*1.3:mix(c.rgb*vec3(1.35,1.12,1.),vec3(.70,.62,.63),sat(frost*mix(.55,1.15,smoothstep(.25,1.,length(p.xy)))*mix(.7,1.15,sat(d*.5+.5))));
  vec3 lit=moon*mix(sat(d*.45+.62),max(d,0.),max(thick,fir*.40));col=k*(lit+sky*crowd)+vec3(.80,.87,.95)*moon*glow*(.10+.5*frost)*(1.-thick);
  float snow=thick*smoothstep(.15,.6,a.y+(n1.g-.5)*.5);col=mix(col,vec3(.86,.90,.96)*(uMoonCol*vSee.y*max(d,0.)*t+uNightCol*1.1),snow*.85);
#ifdef ABOVE
  k=fir>.5?k:mix(c.rgb,vec3(.42,.44,.50),.30+.35*frost);col=k*(moon*.62+sky);al=1.-pow(1.-min(al,.999),1.9);
#endif
  al=1.-pow(1.-min(al,.999),1.+.75*smoothstep(1.2,3.6,lod)*(1.-fir)); // the finest twigs, which no picture has, fill a crown the further away it is
 }
 if(leaf&&j>.01)col=mix(col,leafDay(c.rgb,n,V,through(p,s,.75),g.z,fract(vMe.z*37.),crowd,1.),j);
 gl_FragColor=vec4(mix(col,vAir.rgb,vAir.a),al*vSee.z);
}`,De=ze+`
uniform float uSmall;varying vec2 vU;flat varying vec4 vK;
void main(){vec4 A=tree(0),B=tree(1),C=tree(2),T=card(B.y,3);int row=int(position.y+.5);vec3 L=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]),f=normalize(vec3(L.x,1e-5,L.z)*vec3(1.,0.,1.)),r=vec3(f.z,0.,-f.x);
 float flip=sign(C.x),kind=mod(C.w,4.),k=kind==1.?floor(B.z*3.99):kind==3.?0.:mod(floor((atan(f.x,f.z)-B.x)*flip*${(4/Math.PI).toFixed(6)}+.5),8.),mir=k>3.5?-1.:1.,c=B.y+mod(k,4.);vec2 h=edge(c,row,mir);vec4 m=place(c,mir);
 float y=mix(T.x,T.y,position.y/${ce-1}.),x=position.x<0.?h.x:h.y,sun=step(distance(L,uSun),.03),near=step(.0035,projectionMatrix[0][0]),texel=2./(projectionMatrix[0][0]*float(textureSize(uSeason,0).x>3000?4096:2048));
 vU=m.xy+vec2(x,y)*m.zw;vK=vec4(kind==2.?1.:sun,kind>.5?.40:mix(.36,.30,near),max(0.,log2(texel*T.z/A.w)-.5-uSmall),near>.5||sun>.5||C.w>5.5?1.:kind==1.?.52:.82);if((kind==3.&&near<.5)||(sun>.5&&near>.5)){gl_Position=vec4(2.,2.,2.,1.);return;}
 gl_Position=projectionMatrix*viewMatrix*vec4(A.xyz+(r*x*flip*abs(C.x)+vec3(0.,y,0.))*A.w,1.);}`,_e=`uniform sampler2D uWinter,uJuly;varying vec2 vU;flat varying vec4 vK;
void main(){if(hash12(gl_FragCoord.xy+.5)>vK.w)discard;float a=vK.x>.5?textureLod(uJuly,vU,vK.z).a:textureLod(uWinter,vU,vK.z).a;if(a<vK.y+.16*(hash12(gl_FragCoord.xy)-.5))discard;gl_FragColor=vec4(1.);}`;function He(t,S,n){const m=n.length/12,u=Math.max(1,Math.ceil(m/se)),w=new Float32Array(se*3*u*4);w.set(n);const c=new xe(w,se*3,u,pe,we);c.needsUpdate=!0;const x={...S.uniforms,uTrees:{value:c}},z=[],b=[];for(let o=0;o<ce;o++)z.push(-1,o,0,1,o,0),o&&b.push(o*2-2,o*2-1,o*2,o*2,o*2-1,o*2+1);const a=o=>{const g=new he;return g.setAttribute("position",new te(z,3)),g.setIndex(b),g.setAttribute("iI",new le(new Float32Array(o*2),2).setUsage(ye)),g.instanceCount=0,g},l=a(m),i=(o,g)=>{const L=new oe(l,t.material({transparent:!0,side:ve,uniforms:x,vertexShader:Ne,fragmentShader:We,defines:o}));return L.frustumCulled=!1,L.matrixAutoUpdate=!1,L.renderOrder=g,t.scene.add(L),L},s=i({},-.5),A=i({ABOVE:1},-.4),y=l.attributes.iI;return{mesh:s,above:A,order:y.array,trees:c,show(o,g){l.instanceCount=o,s.visible=o>0,A.visible=o>0&&g,o&&(y.clearUpdateRanges(),y.addUpdateRange(0,o*2),y.needsUpdate=!0)},cast(o){const g=a(o.length);return o.forEach((L,D)=>g.attributes.iI.array.set([L,1],D*2)),g.instanceCount=o.length,t.addCaster(new oe(g),{material:t.material({side:ve,uniforms:x,vertexShader:De,fragmentShader:_e})})}}}const de=15,Ke=3.3,ne=40;async function Ee(t,S){const n=t.rng(5),m=[],u=[],w=.028,c=(v,d,B,P,U,X,ie,H)=>{const I=Math.max(1,Math.round(P/w)),N=P/I;for(let K=0;K<I;K++)if(m.push(v,d,B,N*1.1),u.push(U,K===I-1?1:0,X,n()),v+=Math.cos(B)*N,d+=Math.sin(B)*N,B+=ie*N,H)for(const re of[-1,1])n()<.88&&c(v,d,B+re*(.72+.28*n()),.066*(1-.66*K/I)*(.55+.8*n()),U,X-.1-.2*n(),-re*3,0)};for(let v=0;v<4;v++){c(0,0,(n()-.5)*.05,.985,v,.9,(n()-.5)*.1,0);for(const d of[-1,1])for(let B=0;B<17;B++){const P=.03+.91*(B+n()*.9)/17,U=.3*ge(-.08,.24,P)*(1-.66*P)*(.46+.72*n());c(P,0,d*(.86+.3*n()),U,v,.3+.5*n(),-d*1.4,1)}}await S();const x=36,z=new he,b=[];for(let v=0;v<x;v++)for(let d=0;d<3;d++)b.push(v,d,0);for(const v of[3,4,5,3,5,6])b.push(0,v,0);z.setAttribute("position",new te(b,3)),z.setAttribute("iT",new le(new Float32Array(m),4)),z.setAttribute("iU",new le(new Float32Array(u),4)),z.instanceCount=m.length/4;const{renderer:a}=t,l=t.q.name==="phone"?1024:2048,i=(v,d)=>new Te(v,v/2,{samples:d,depthBuffer:!!d,generateMipmaps:!d,minFilter:d?Be:Ue,anisotropy:4}),s=new Se,A=i(l,4),y=i(l,0),o=i(l/2,0),g=new Le,L=new oe(z,t.material({side:ve,vertexShader:`attribute vec4 iT,iU;varying vec3 vC;void main(){float n=position.x,c=position.y,q=mod(n,2.)*2.-1.;vec4 h=vec4(hash12(vec2(n,iU.w*917.)),hash12(vec2(n+.37,iU.w*571.)),hash12(vec2(n*1.7,iU.w*331.)),hash12(vec2(n*2.3,iU.w*773.)));
     vec2 d=vec2(cos(iT.z),sin(iT.z)),s=vec2(-d.y,d.x),p=iT.xy;float z=iU.z*.6;
     if(c<2.5){float t=(n+h.x)/${x}.,e=q*mix(.45,1.15,h.y),lie=sqrt(1.-.75*h.z*h.z);vec2 a=d*cos(e)+s*sin(e),w=vec2(-a.y,a.x)*.00115;p+=d*iT.w*t+(c<.5?w:c<1.5?-w:a*.0084*mix(.75,1.15,h.w)*lie);z+=.1*h.w;vC=vec3((.34+.66*h.w)*mix(.45,1.,iU.z)*(c<1.5?.75:1.1),iU.y*smoothstep(.15,.7,t),0.);}
     else{float k=c-3.;vec2 u=vec2(k<.5||k>2.5?0.:1.,k<1.5?-1.:1.);p+=d*iT.w*u.x+s*u.y*.0014;vC=vec3(.5,0.,1.);z-=.05;}
     vec2 tile=vec2(mod(iU.x,2.),floor(iU.x*.5)),uv=(tile+vec2(p.x*.965+.012,p.y*2.+.5))*.5;gl_Position=vec4(uv*2.-1.,.5-z*.4,1.);}`,fragmentShader:"varying vec3 vC;void main(){gl_FragColor=vec4(vC,1.);}"}));L.frustumCulled=!1,g.add(L);const D=(v,d)=>je(new oe(Pe(),t.material({depthTest:!1,depthWrite:!1,vertexShader:Re,fragmentShader:d,uniforms:{uRaw:{value:v.texture}}}))),ae=D(A,"uniform sampler2D uRaw;varying vec2 vUv;void main(){gl_FragColor=texture(uRaw,vUv);}"),ue=D(y,`uniform sampler2D uRaw;varying vec2 vUv;
   float s(vec2 u){float a=0.,k=0.;for(int i=0;i<44;i++){float t=float(i)*2.4,r=sqrt(float(i)+.4)*.0021,w=exp(-float(i)*.035);a+=w*textureLod(uRaw,u+vec2(cos(t),sin(t)*2.)*r,1.6).a;k+=w;}a/=k;vec4 n=textureLod(uNoise,u*vec2(3.,1.5),1.),m=textureLod(uNoise,u*vec2(1.3,.65)+.3,0.);return sat(a*(.40+.66*n.r+.44*m.r));}
   void main(){float e=.0018,h=s(vUv),x=s(vUv+vec2(e,0.))-s(vUv-vec2(e,0.)),y=s(vUv+vec2(0.,e*2.))-s(vUv-vec2(0.,e*2.));gl_FragColor=vec4(h,sat(.5-x*1.6),sat(.5-y*1.6),textureLod(uRaw,vUv,5.).a);}`),j=[[g,A],[ae,y],[ue,o]],F=j.map(([v,d])=>(a.setRenderTarget(d),a.compileAsync(v,s)));a.setRenderTarget(null),await Promise.all(F),a.setRenderTarget(A),a.setClearColor(5056e3,0),a.clear(!0,!0,!1),a.setClearColor(0,1),a.setRenderTarget(null);for(const[v,d]of j)a.setRenderTarget(d),a.render(v,s),a.setRenderTarget(null),await S();for(const[v]of j)v.children[0].geometry.dispose(),v.children[0].material.dispose();return A.dispose(),{uTwig:{value:y.texture},uPad:{value:o.texture}}}const me=t=>3.2*(1-t)**.84*(.7+.3*ge(.03,.22,t))+.2;function Je(t){const S=[],m=(u,w,c)=>S.push({h:u,a:w,l:c,up:qe(-.26,.92,u**1.4)+(t()-.5)*.24,row:t()*4|0,q:t()});for(let u=0;u<30;u++){const w=.07+.9*(u/29)**.95,c=u>26?5:5+(t()<.5);for(let x=0;x<c;x++)m(w+(t()-.5)*.022,(x+t()*.6)/c*6.283+u*2.4,me(w)*(.72+.5*t()));if(u<28)for(let x=0;x<2;x++)m(w+(.3+.4*t())*.03,t()*6.283,me(w)*(.34+.3*t()))}return S.push({h:.955,a:0,l:.85,up:1.5,row:0,q:.5},{h:.955,a:1.57,l:.8,up:1.5,row:2,q:.5}),S}function Ve(t,{along:S,sides:n,rings:m,shell:u}){const w=[],c=[],x=[];let z=0;for(const a of t)[S,a.up<1.4?u:0].forEach((l,i)=>{if(l){for(let s=0;s<=l;s++)for(const A of[-1,0,1])w.push(a.h,a.a,a.l,a.up),c.push(s/l,A,a.row+i*8,a.q);for(let s=0;s<l;s++)for(const A of[0,1]){const y=z+s*3+A;x.push(y,y+3,y+1,y+1,y+3,y+4)}z+=(l+1)*3}});for(let a=0;a<=m;a++)for(let l=0;l<=n;l++)w.push((a/m)**1.2*.97,l/n*6.2832,0,0),c.push(l/n,a/m,-1,0);for(let a=0;a<m;a++)for(let l=0;l<n;l++){const i=z+a*(n+1)+l;x.push(i,i+1,i+n+1,i+1,i+n+2,i+n+1)}const b=new he;return b.setAttribute("aB",new te(w,4)),b.setAttribute("aC",new te(c,4)),b.setAttribute("position",new te(new Float32Array(w.length/4*3),3)),b.setIndex(x),b.instanceCount=0,b}const $e=`
attribute vec4 aB,aC,iA,iB;attribute float iC;uniform float uForce;
varying vec3 vP,vN,vT,vS,vLit,vK;varying vec2 vUv;varying vec4 vI;
float seasonOf(vec3 p){if(uForce>=0.)return uForce;vec2 o=uMoon.xz/max(uMoon.y,.05)*max(p.y-iA.y,0.);o*=min(1.,26./max(length(o),.01));return julyGround(p.xz-o);} // the season of the ground where this point's shadow falls
float reach(float h){return 3.2*pow(max(1.-h,0.),.84)*(.70+.30*smoothstep(.03,.22,h))+.35;}
// how much of a light gets through the crown to this point: the longer the way through needles, the less
float through(vec3 p,float h,vec3 l){float R=reach(h);vec2 d=normalize(l.xz+1e-4),q=p.xz;float b=dot(q,d),c=max(R*R-dot(q,q)+b*b,0.);float way=max(sqrt(c)-b,0.)*mix(1.,.45,l.y*l.y);return exp(-way*.42);}
void main(){
 float s=iA.w,seed=iB.y,H=aB.x;vec3 axis=vec3(hash12(vec2(seed*91.,1.))-.5,0.,hash12(vec2(seed*57.,2.))-.5)*.05*H*H*${de}.,foot=axis+vec3(0.,H*${de}.,0.),p,n,t=vec3(0.,1.,0.),c;vI.w=iC;vK=vec3(0.,seed,0.);
 if(aC.z<-.5){float a=aB.y,r=.19*pow(1.-H,.85)+.012+.10*exp(-H*42.);n=vec3(sin(a),0.,cos(a));p=foot+n*r;c=vec3(n.z,0.,-n.x);vUv=vec2(aC.x*4.,H*${de}.);vI.z=-1.;vI.y=mix(.75,.26,smoothstep(.0,.12,H));}
 else{
  // the tree's own seed turns, stretches and tilts every branch; some trees are slender, some have no branches low down
  vec3 h=vec3(hash12(vec2(aC.w*733.,seed*97.)),hash12(vec2(aC.w*377.+3.,seed*61.)),hash12(vec2(aC.w*911.+7.,seed*37.)));float u=aC.x,v=aC.y,shell=step(7.5,aC.z),row=aC.z-8.*shell,bare=.24*pow(hash12(vec2(seed*213.,5.)),2.2),tip=step(1.4,aB.w);
  if(bare>.03&&H<bare+.04*h.y){gl_Position=vec4(2.,2.,2.,1.);return;}
  float a=aB.y+iB.x+(h.x-.5)*.7,L=aB.z*mix(mix(.66,1.22,h.y)*(1.+.16*sin(a+seed*40.))*mix(.80,1.14,hash12(vec2(seed*77.,3.))),1.,tip);
  vec3 away=vec3(sin(a),0.,cos(a)),side=vec3(away.z,0.,-away.x);float j=seasonOf(iA.xyz+(foot+away*L*.6)*s),load=mix(.45,1.35,fract(h.y*7.+h.z*3.))*mix(.8,1.15,seed);
  // under snow it hangs, in July it springs up again
  float up=mix(aB.w+(h.z-.5)*.26-.34*(1.-j)*load*H,1.5,tip),sag=(.28+.14*(1.-j)*load)*(1.-H*.8),x=L*u,k=min(1.,sqrt(L/${Ke})),wide=min(1.,.35+.75*k),W=.25*L/k*wide*mix(.62,1.,smoothstep(.3,1.5,L)),roof=mix(.72,.52,H)*(1.-.12*j);
  p=foot+away*cos(up)*x+vec3(0.,sin(up)*x-sag*x*u+.15*x*u*u-roof*W*abs(v)*(.35+.65*abs(v)),0.)+side*v*W;
  t=normalize(away*cos(up)+vec3(0.,sin(up)-2.*sag*u+.45*u*u,0.));c=normalize(side-vec3(0.,roof*v*1.1,0.));n=normalize(cross(t,c));if(n.y<0.&&up<1.3)n=-n;
  vUv=(vec2(mod(row,2.),floor(row*.5))+vec2(.012+.965*(1.-(1.-u)*k),.5+v*.5*wide))*.5;vI.z=u;vI.y=mix(.30,1.,smoothstep(.05,.85,u))*mix(.60,1.,smoothstep(0.,.55,H));vK=vec3(load,seed,shell);
  p.xz+=uWind.xy*(sin(uTime*1.7+seed*50.+H*3.)*.5+sin(uTime*2.9+aC.w*40.+seed*9.)*.35)*u*u*.028*uWind.z*(.4+.6*j);
  if(shell>.5){if(j>.97){gl_Position=vec4(2.,2.,2.,1.);return;}p+=n*.085*load*(1.-j)*smoothstep(0.,.2,u);}
 }
 vLit=vec3(through(p-axis,H,uMoon),through(p-axis,H,uSun),aC.z<-.5?0.:aC.y);p.xz+=uWind.xy*sin(uTime*.8+seed*80.)*.06*H*H*uWind.z;
 vP=iA.xyz+p*s;vN=n;vT=t;vS=c;vI.x=seasonOf(vP);if(uForce<0.)vLit.x*=moonTap(iA.xyz+vec3(0.,H*15.*s,0.)+uMoon*(3.8*s+.8));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,Oe=`
uniform sampler2D uTwig,uPad;uniform float uForce,uNear;varying vec3 vP,vN,vT,vS,vLit,vK;varying vec2 vUv;varying vec4 vI;
void main(){
 vec3 v=normalize(cameraPosition-vP),n=normalize(vN);vec4 q=noise4(vP.xz*.21+vP.y*.17);float j=uForce>=0.?uForce:crisp(vI.x,q.r,.14),ao=vI.y,al=1.,mu=max(dot(-v,uMoonVis),0.);vec3 col,moon=uMoonCol*vLit.x,night=(uNightCol+uMoonCol*max(uMoon.y,0.)*.09*step(uForce,-.5))*ao; // night: the sky's light, and what moonlit snow throws back up
 if(vI.z<-.5){float b=texture(uNoise,vUv*vec2(.5,.11)).g;vec3 bark=mix(vec3(.040,.034,.030),vec3(.115,.090,.070),b);float w=(1.-j)*smoothstep(.55,.85,dot(n,normalize(vec3(uWind.x,0.,uWind.y)))+b*.5-.1)*.5;
  vec3 k=mix(bark,vec3(.8,.85,.92),w);col=mix(k*(moon*max(dot(n,uMoon),0.)+night*.7),bark*dayLight(n,vLit.y,ao),j);}
 else{
  bool top=gl_FrontFacing;vec4 t=texture(uTwig,vUv),h=texture(uPad,vUv),c=noise4(vUv*vec2(3.7,1.9)+vK.x*3.1);float lod=max(0.,.5*log2(max(dot(dFdx(vUv),dFdx(vUv)),dot(dFdy(vUv),dFdy(vUv)))*4194304.)),cut=smoothstep(1.,.72,abs(vLit.z));
  // snow lies in clumps where the twigs are dense, never on upright shoots; it goes from the edges inward when July comes
  float th=mix(.40-.13*vK.x+.13*vK.z-.38*(c.r-.5),1.25,j),snow=top?smoothstep(th-.03,th+.07,h.r*cut)*smoothstep(.96,.80,abs(normalize(vT).y)):0.,needles=min(t.a*(1.+.13*lod),1.)*cut;al=vK.z>.5?snow:max(needles,snow);
  if(uNear>.5&&uForce<0.)al*=smoothstep(.02,.13,abs(dot(normalize(cross(dFdx(vP),dFdy(vP))),v))); // a sheet seen exactly from its edge would be a hard line
  if(!top)n=-n;vec3 g=normalize(n+(vT*(h.g-.5)+vS*(h.b-.5))*(top?2.5:0.));
  float light=t.r/max(t.a,.25);
  // needles: dark green, every one dusted with hoar frost that lights up against the moon
  float frost=(top?.24:.13)*(1.-.7*t.b)*smoothstep(.1,.9,light+.35*(c.g-.5))*(1.5-.5*t.g);vec3 rime=vec3(.93,.93,.95)*(moon*(.30+.55*max(dot(g,uMoon),0.)+1.5*pow(mu,7.))+night*(.8+.4*n.y));
  vec3 W=vec3(.018,.032,.018)*(.45+light)*(moon*(max(dot(n,uMoon),0.)*.7+.3)+night*(.7+.5*n.y))+rime*frost;
  // a pad of snow is round: dark at its rim and on its steep sides, light on top
  float dome=smoothstep(th-.02,th+.34,h.r)*(.86+.28*c.g);vec3 white=vec3(.88,.93,1.)*(moon*max(dot(g,uMoon),0.)*mix(.72,1.,dome)+night*(.22+1.05*max(g.y,0.))*mix(.42,1.22,dome))+vec3(.9,.8,.5)*spill(vP.xz)*ao*.7+moon*(pow(mu,5.)*.34*(1.-smoothstep(th,th+.24,h.r))+ggx(g,v,uMoonVis,.62)*.10);W=mix(W,white,snow);
  vec3 leaf=mix(vec3(.033,.068,.016),vec3(.150,.225,.045),t.g*.85)*(.40+.95*light)*mix(vec3(.80,.94,1.12),vec3(1.16,1.05,.84),vK.y);leaf=mix(leaf,vec3(.07,.05,.035),t.b*.7);
  vec3 D=leaf*(dayLight(n,vLit.y,ao)*1.3+uSunCol*vec3(1.1,1.2,.5)*max(dot(-n,uSun),0.)*.7*vLit.y)+uSunCol*ggx(n,v,uSun,.5)*.06*vLit.y;
  col=mix(W,D,j);}
 if(uForce>=0.){if(al<.5)discard;al=1.;}else{if(uNear>.5)al=sat((al-.5)/max(fwidth(al),.3)+.5);al*=vI.w;if(al<.05)discard;}
 gl_FragColor=vec4(air(col,vP),al);}`;async function ot(t){const{world:S,q:n,U:m,camera:u}=t,w=t.rng(311),c=Ce(t),x=e=>.55+.45*e,z=await Ee(t,c),b=Je(w),a=(e,f)=>{const C={...z,uForce:{value:-1},uNear:{value:1}},h=new oe(e,t.material({side:ve,alphaToCoverage:!0,uniforms:C,vertexShader:$e,fragmentShader:Oe}));return h.frustumCulled=!1,h.matrixAutoUpdate=!1,h},l=(e,f)=>([["iA",4],["iB",4],["iC",1]].forEach(([C,h])=>e.setAttribute(C,new le(new Float32Array(f*h),h).setUsage(ye))),e.most=f,e),i={along:4,sides:9,rings:7,shell:3},s=[];for(const[e,f,C]of[[15,i,12],[ne,{along:3,sides:6,rings:4},90]]){await c();const h=a(l(Ve(b,f),C));h.renderOrder=-.3,t.scene.add(h),s.push({to:e*x(n.detail),most:e,mesh:h,g:h.geometry,n:0})}s[1].to=ne;const A=await Ie(t),y=e=>Math.floor(e.x/40)*1e3+Math.floor(e.z/40),o=(await Ae(t)).filter(e=>!e.hero).sort((e,f)=>y(e)-y(f)),g=o.length,L=[],D=[],ae=[];for(let e=0,f=0;e<=g;e++)if(e&&(e===g||y(o[e])!==y(o[f]))){const C=o.slice(f,e),[h,R,E,J,V,_]=["x","y","z"].flatMap(G=>[Math.min(...C.map(r=>r[G])),Math.max(...C.map(r=>r[G]))]);L.push({from:f,to:e,x:(h+R)/2,y:(E+J)/2+8,z:(V+_)/2,r:Math.hypot(R-h,J-E,_-V)/2+13}),f=e}await c();for(const e of o)if(e.inner)for(const[f,C]of[[1,0],[-1,0],[0,1],[0,-1]])D.push(e.x+f*e.r*.55,e.y+1+e.top*.1,e.z+C*e.r*.55,e.r*2+3);let ue=t.season.addAnchors(D)-4;o.forEach(e=>ae.push(e.x,e.y-.06,e.z,e.s,e.turn,Fe[e.kind].card,e.seed,e.inner?ue+=4:0,e.wide*e.flip,e.frost,e.crowd,(e.low?3:e.kind==="fir"?1:e.green?2:0)+(e.inner?4:0))),await c();const j=He(t,A,ae),F=Float32Array.from(o.flatMap(e=>[e.x,e.y,e.z,e.s])),v=o.map(e=>e.kind==="fir"),d=o.map(e=>!!e.low),B=o.map(e=>[e.turn,e.seed]);await c();const P=j.cast(o.map((e,f)=>f));await c();const U=new Float64Array(20),X=t.frustum.planes,ie=new Int32Array(g),H=new Int32Array(160),I=[0,0,0];let N=!0;const K=(e,f,...C)=>{if(e.instanceCount=f,f)for(const h of C)h.clearUpdateRanges(),h.addUpdateRange(0,f*h.itemSize),h.needsUpdate=!0};function re(){const e=u.matrixWorld.elements,f=u.projectionMatrix.elements;let C=!N;for(let r=0;r<16;r++)U[r]!==e[r]&&(C=!1,U[r]=e[r]);if((U[16]!==f[0]||U[17]!==f[5])&&(C=!1,U[16]=f[0],U[17]=f[5]),C)return;N=!1;const h=m.uLookFar.value,R=h.y<100?1-h.x:1,E=e[12],J=e[13],V=e[14];P.visible!==R>.5&&(P.visible=R>.5,t.season.changed()),H.fill(-1);let _=0;for(const r of s)r.n=0;for(const r of L){let k=1e9;for(let p=0;p<4;p++){const M=X[p],T=M.normal;k=Math.min(k,T.x*r.x+T.y*r.y+T.z*r.z+M.constant)}if(!(k<-r.r))for(let p=r.from,M=p*4;p<r.to;p++,M+=4){const T=F[M+3],$=F[M],q=F[M+1]+7*T,Y=F[M+2];let W=1;if(k<r.r){W=1e9;for(let Q=0;Q<4;Q++){const Z=X[Q],ee=Z.normal;W=Math.min(W,ee.x*$+ee.y*q+ee.z*Y+Z.constant)}W+=8.5*T}if(W<0)continue;const O=Math.min(159,Math.hypot($-E,q-J,Y-V)*.2|0);ie[p]=H[O],H[O]=p}}const G=j.order;if(R>.02)for(let r=159;r>=0;r--)for(let k=H[r];k>=0;k=ie[k]){const p=k*4,M=F[p+3];let T;if(!(d[k]&&r>54)){if(!v[k])T=o[k].green||d[k]?1:fe((Math.hypot(F[p]-E,F[p+2]-V)-Me+5)/3);else{const $=Math.hypot(F[p]-E,F[p+1]+7.5*M-J,F[p+2]-V)/M,q=s[$<s[0].to&&s[0].n<s[0].g.most?0:1],Y=fe((ne-$)/4)*R;if(T=q.n<q.g.most?fe(($-ne+5)/3):1,Y>0&&q.n<q.g.most){const W=q.n++,O=W*4,{iA:Q,iB:Z,iC:ee}=q.g.attributes;Q.array.set([F[p],F[p+1],F[p+2],M],O),Z.array[O]=B[k][0],Z.array[O+1]=B[k][1],ee.array[W]=Y}}T*R>.02&&(G[_*2]=k,G[_*2+1]=T*R,_++)}}s.forEach((r,k)=>{const{iA:p,iB:M,iC:T}=r.g.attributes;K(r.g,I[k]=r.n,p,M,T),r.mesh.visible=r.n>0}),j.show(I[2]=_,J>40&&e[9]>.35)}return{stats:I,rest:c,twigs:z,cards:j,all:o,levels:s,update:re,setQuality(e){s[0].to=s[0].most*x(e.detail),N=!0},dispose(){j.trees.dispose(),z.uTwig.value.dispose(),z.uPad.value.dispose()}}}export{ot as default};
