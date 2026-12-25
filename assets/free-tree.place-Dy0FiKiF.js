import{f as $e}from"./page.valley-BKBWQ5do.js";import{Y as ot,aj as at,a1 as Ze,c as We,I as nt,P as rt,ak as it,q as st,a5 as lt,D as ct,al as vt,U as ut,am as ft,w as ht,K as mt,h as dt,y as xt}from"./three-DH6pk2nu.js";import{OAK as Me,CABIN as Pe,nearest as Ye,VALLEY as pt}from"./free-layout-Cq9f_Ftv.js";import{s as Te,f as Le,c as gt}from"./free-main-BxAIOImN.js";const ge=2048,ae=8,Oe=["oak","birch","maple"],je=[.0085,.008,.009];let wt;const _t=c=>wt||=Promise.all([$e(c.asset("trees/trees.dat")).then(l=>new Response(l.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),$e(c.asset("trees/bark.webp")).then(l=>l.blob()).then(l=>createImageBitmap(l,{colorSpaceConversion:"none",premultiplyAlpha:"none"})),c.texture(c.asset("trees/sprays.avif"),{srgb:!0,repeat:!1})]).then(([l,g,b])=>zt(c,l,g,b)),yt=()=>{const c=new MessageChannel;let l=performance.now();const g=async()=>{const b=performance.now()-l;b<8||(g.work+=b,g.longest=Math.max(g.longest,b),await new Promise(A=>{c.port1.onmessage=A,c.port2.postMessage(0)}),l=performance.now())};return g.work=g.longest=0,g};async function zt(c,l,g,b){const A=yt(),T=new DataView(l).getUint32(0,!0),Q=JSON.parse(new TextDecoder().decode(new Uint8Array(l,4,T))),j=Q.variants,{ext:B,rmax:ee}=Q;let Z=4+T;const q=t=>{const a=new Uint8Array(l,Z,t);return Z+=t,a},D=j.reduce((t,a)=>t+a.runs,0),O=j.reduce((t,a)=>t+a.nodes,0),n=q(D),u=q(D),e=[0,1,2].map(()=>{const t=q(O),a=q(O),r=new Uint16Array(O);let w=0;for(let y=0;y<O;y++)r[y]=w=w+t[y]+(a[y]<<8)&65535;return r}),m=t=>{const a=new Uint8Array(O);let r=0;for(let w=0;w<O;w++)a[w]=r=r+t[w]&255;return a},i=m(q(O)),o=m(q(O)),f=m(q(O)),s=q(O);for(const t of j)t.segs.push(t.hero?5200:900);const d=[0,1,2,3,4,5].map(t=>Math.max(...j.filter(a=>!a.hero).map(a=>a.segs[t]))),S=j.map(t=>t.hero?t.segs:d);let k=0;j.forEach((t,a)=>{t.first=S[a].map(r=>{const w=k;return k+=r,w}),t.count=S[a]});const C=Math.ceil(k*4/ge),x=new Uint16Array(ge*C*4),U=Float32Array.from({length:256},(t,a)=>.001*(ee/.001)**(a/255)),p=B*2/65535,F=(t,a,r)=>{const w=Math.abs(t)+Math.abs(a)+Math.abs(r)||1;let y=t/w,R=a/w;if(r<0){const _=y;y=(1-Math.abs(R))*(_<0?-1:1),R=(1-Math.abs(_))*(R<0?-1:1)}return Math.round((y+1)*127.5)|Math.round((R+1)*127.5)<<8},Y=t=>{const a=Math.min(1,Math.max(0,(.022-t)/.014));return a*a*(3-2*a)},H=[],E=new Int32Array(4096);let J=0,I=0;for(const t of j){t.stout=[0,0,0,0,0],t.hero&&(t.clouds=Mt(t,c.U.uSun.value),await A());const a=V=>t.clouds.edge(e[0][V]*p-B,e[1][V]*p-B,e[2][V]*p-B)<110,r=t.first.map(V=>V*16),w=I+t.nodes,y=t.segs[0],R=[],_=new Float32Array(65),L=t.hero?1.8:{oak:.95,birch:.62,maple:.8}[t.kind],X=t.hero?.034:.02;let ie=0,M=0;for(let V=0;V<t.runs;V++,J++){V%256===255&&await A();const W=n[J]|u[J]<<8,te=t.hero&&!a(I+W-1),h=U[i[I+Math.min(1,W-1)]]>(t.hero?.034:.0194),re=Math.min(1023,Math.round(ie/y*1023)),Fe=U[i[I+Math.min(1,W-1)]],we=6.283*Fe,Ae=Math.max(1,Math.min(7,Math.round(we/L))),Be=Math.max(.08,we/Ae);let ye=0;const ce=[0,0,0];for(let z=1;z<W;z++){const K=e[0][I+z]-e[0][I+z-1],G=e[1][I+z]-e[1][I+z-1],v=e[2][I+z]-e[2][I+z-1],P=Math.hypot(K,G,v)||1;[v,G,K].forEach((N,se)=>{ce[se]=Math.max(ce[se],Math.abs(N)/P)})}const _e=ce.indexOf(Math.min(...ce));for(let z=0;z<5;z++){let K=0;for(let v=0;v<W;v++)s[I+v]>>z&1&&(E[K++]=I+v);if(K<2)continue;z||(ye=K-1);let G=0;for(let v=0;v<K;v++){const P=E[Math.max(0,v-1)],N=E[v],se=E[Math.min(K-1,v+1)];let me=e[0][se]-e[0][P],de=e[1][se]-e[1][P],xe=e[2][se]-e[2][P];const pe=Math.hypot(me,de,xe)||1;me/=pe,de/=pe,xe/=pe,v&&(G+=Math.hypot(e[0][N]-e[0][P],e[1][N]-e[1][P],e[2][N]-e[2][P])*p);const le=U[i[N]],Se=F(me,de,xe),Ce=o[N]|f[N]<<8,ze=Math.min(32767,G/Be*512),De=Math.min(65535,Math.round(le/ee*65535)),ve=t.hero&&le<(te?.1:.028)&&!a(N);for(const oe of[v<K-1?r[z]+v*16:-1,v?r[z]+v*16-8:-1])oe>=0&&(x[oe]=e[0][N],x[oe+1]=e[1][N],x[oe+2]=e[2][N],x[oe+3]=De,x[oe+4]=Se,x[oe+5]=Ce,x[oe+6]=ve?ze|32768:ze,x[oe+7]=re<<6|Ae<<3|_e<<1);!z&&v&&le<t.thin&&R.push(P,N),!z&&v&&le<.022&&(_[Math.min(64,1+(re/1024*64|0))]+=Math.hypot(e[0][N]-e[0][P],e[1][N]-e[1][P],e[2][N]-e[2][P])*p*(le+(t.hero?.0016:je[Oe.indexOf(t.kind)]))*Y(le))}if(!z&&M<t.segs[5])for(let v=0;v<K-1&&M<t.segs[5];v++){const P=r[0]+v*16,N=s[E[v+1]]&32;!N&&U[i[E[v]]]<X&&U[i[E[v+1]]]<X||(x[P+7]|=1,x[P+15]|=1,!N&&(x.copyWithin(r[5],P,P+16),r[5]+=16,M++))}if(z===1)for(let v=0;v<K-1;v++){const P=r[1]+v*16;(s[E[v+1]]&32||U[i[E[v]]]>=X&&U[i[E[v+1]]]>=X)&&(x[P+7]|=1,x[P+15]|=1)}r[z]+=(K-1)*16,h&&(t.stout[z]=r[z]/16-t.first[z])}ie+=ye,I+=W}t.tubes=M,I=w,H.push(R);for(let V=1;V<65;V++)_[V]+=_[V-1];t.thicken=V=>{const W=Math.min(63.999,V*64),te=W|0,h=_[te]+(_[te+1]-_[te])*(W-te);return Math.min(9,_[64]/Math.max(h,_[64]*.02))}}let ne=null;{const t=j.find(a=>a.skin);if(t){const[a,r]=t.skin,w=Array.from({length:10},()=>{const M=q(a),V=q(a),W=new Uint16Array(a);let te=0;for(let h=0;h<a;h++)W[h]=te=te+M[h]+(V[h]<<8)&65535;return W}),y=q(r),R=q(r),_=new Uint16Array(r);for(let M=0;M<r;M++)_[M]=y[M]+(R[M]<<8)+(M>2?_[M-3]:0)&65535;const L=Math.ceil(a*3/ge),X=new Uint16Array(ge*L*4),ie=1.45;for(let M=0,V=0;M<a;M++,V+=12){for(let W=0;W<6;W++)X[V+W]=w[W][M];X[V+6]=Math.max(0,w[6][M]/100/ie*512),X[V+7]=Math.max(1,Math.min(7,Math.round(6.283*Math.min(1.1,w[7][M]/1e3)/ie)))<<3,X[V+8]=w[8][M],X[V+9]=w[9][M]}ne={index:new Ze(_,1),count:r,data:X,rows:L}}}const fe=.3+.7*c.q.detail;let he=0;j.forEach(t=>{t.whole=(t.hero?2e4:3e3)*fe|0,t.grow=1/Math.sqrt(fe),t.crownLeaf=he,he+=t.whole});const be=Math.ceil(he*2/ge),$=new Uint16Array(ge*be*4);for(const[t,a]of j.entries()){const r=H[t],w=r.length/2,y=c.rng(900+t),R=a.clouds,_=[0,-.75,-.15][Oe.indexOf(a.kind)];let L=a.crownLeaf*8;const X=new Int32Array(a.clusters+1),ie=new Int32Array(w),M=new Float32Array(w+1),V=h=>Math.hypot(e[0][r[h*2+1]]-e[0][r[h*2]],e[1][r[h*2+1]]-e[1][r[h*2]],e[2][r[h*2+1]]-e[2][r[h*2]]);for(let h=0;h<w;h++)X[o[r[h*2+1]]+1]++;for(let h=0;h<a.clusters;h++)X[h+1]+=X[h];{const h=X.slice();for(let re=0;re<w;re++)ie[h[o[r[re*2+1]]]++]=re}for(let h=0;h<w;h++)M[h+1]=M[h]+V(ie[h]);const W=(h,re,Fe)=>{let we=y();const Ae=M[h],Be=M[re]-Ae;if(re<=h||!Be){L+=Fe*8;return}for(let ye=0,ce=0;ye<Fe;ye++,L+=8){we=(we+.6180339887)%1;const _e=Ae+we*Be;let z=h,K=re;for(;K-z>1;){const Re=z+K>>1;M[Re]<=_e?z=Re:K=Re}const G=r[ie[z]*2],v=r[ie[z]*2+1],P=(_e-M[z])/(M[z+1]-M[z]||1);let N=e[0][v]-e[0][G],se=e[1][v]-e[1][G],me=e[2][v]-e[2][G];const de=Math.hypot(N,se,me)||1;N/=de,se/=de,me/=de;const xe=o[v]*3,pe=(e[0][G]+(e[0][v]-e[0][G])*P)*p-B,le=(e[1][G]+(e[1][v]-e[1][G])*P)*p-B,Se=(e[2][G]+(e[2][v]-e[2][G])*P)*p-B,Ce=pe-a.mid[xe],ze=le-a.mid[xe+1],De=Se-a.mid[xe+2],ve=Math.hypot(Ce,ze,De)||1;if(R&&ce<40&&!R.holds(pe,le,Se,y())){ce++,ye--,L-=8;continue}ce=0;const oe=y()*6.283,Ue=y()*2-1,Ke=Math.sqrt(1-Ue*Ue),Qe=N*.7+Math.cos(oe)*Ke*.9+Ce/ve*.35,He=se*.7+Ue*.7+ze/ve*.2+_,Ge=me*.7+Math.sin(oe)*Ke*.9+De/ve*.35,Ee=Math.hypot(Qe,He,Ge)||1;$[L]=(pe+B)/p,$[L+1]=(le+B)/p,$[L+2]=(Se+B)/p,$[L+3]=o[v]|y()*255.9<<8,$[L+4]=F(Qe/Ee,He/Ee,Ge/Ee),$[L+5]=y()*255.9|y()*255.9<<8,$[L+6]=f[v]|y()*255.9<<8,$[L+7]=F(Ce/ve,ze/ve,De/ve)}},te=a.hero?32:8;for(let h=0;h<te;h++)W(0,w,a.whole/te|0),await A();R&&await R.light($,a.crownLeaf*8,a.whole,h=>h*p-B,F,a.grow,A)}const ke=(t,a)=>{const r=new ct(t,ge,a,vt,ut);return r.internalFormat="RGBA16UI",r.needsUpdate=!0,c.renderer.initTexture(r),r},Ve=[];for(j.forEach(t=>{Ve.push(new We(...t.crown.slice(0,3),Oe.indexOf(t.kind)),new We(...t.crown.slice(3),t.hero?1:0))});Ve.length<24;)Ve.push(new We);const Xe=(t,a,r)=>{const w=new Uint32Array(t*r.length);for(let y=0,R=0;y<t;y++)for(const _ of r)w[R++]=y*a+_;return new Ze(w,1)},et=Xe(Math.max(...j.flatMap(t=>[...t.count,t.whole])),4,[0,1,2,2,1,3]),tt=Xe(5200,ae*2,Array.from({length:ae},(t,a)=>{const r=a,w=(a+1)%ae;return[r,w,r+ae,r+ae,w,w+ae]}).flat());return{work:A,variants:j,most:d,stout:[0,1,2,3,4].map(t=>Math.max(...j.filter(a=>!a.hero).map(a=>a.stout[t]))),uniforms:{uSeg:{value:ke(x,C)},uLeaf:{value:ke($,be)},uVar:{value:Ve},uBark:{value:bt(c,g)},uSpray:{value:b},uSkin:{value:ne&&ke(ne.data,ne.rows)}},skin:ne,geometry(t,a,r="quad",w=0){const y=new nt;if(r==="lawn"){const _=new rt(2,2,t,t);y.setIndex(_.index),y.setAttribute("position",_.attributes.position)}else r==="skin"?y.setIndex(ne.index):(y.setIndex({quad:et,ring:tt}[r]),y.setDrawRange(w*6,(t-w)*{quad:6,ring:ae*6}[r]));y.instanceCount=0;const R=new it(new Float32Array(a*12),12);return R.setUsage(st),["iA","iB","iC"].forEach((_,L)=>y.setAttribute(_,new lt(R,4,L*4))),y.list=R,y}}}function Mt(c,l,g=36){const b=c.mid,A=Array.from({length:c.clusters},(o,f)=>[b[f*3],b[f*3+1],b[f*3+2]]).filter(o=>o[1]>5||Math.hypot(o[0],o[2])>7.5),T=(o,f)=>(o[0]-f[0])**2+((o[1]-f[1])*1.35)**2+(o[2]-f[2])**2;let Q=[A.reduce((o,f)=>o[1]>f[1]?o:f)],j=0;const B=A.map(o=>T(o,Q[0]));for(;Q.length<g;){const o=A[B.indexOf(Math.max(...B))];Q.push(o),A.forEach((f,s)=>{B[s]=Math.min(B[s],T(f,o))})}for(let o=0;o<8;o++){const f=Q.map(()=>[0,0,0,0,0]);for(const s of A){let d=0,S=1e9;for(let C=0;C<g;C++){const x=T(s,Q[C]);x<S&&(S=x,d=C)}const k=f[d];k[3]++,k[4]+=S;for(let C=0;C<3;C++)k[C]+=s[C]}Q=f.map((s,d)=>s[3]?[s[0]/s[3],s[1]/s[3],s[2]/s[3],Math.min(2.9,Math.max(1.5,1.1*Math.sqrt(s[4]/s[3])+.4))*(.45+.9*(d*.618%1))]:[0,-99,0,1])}const ee=(o,f,s)=>{let d=1e9;for(let S=0;S<g;S++){const k=Q[S],C=(f-k[1])/(f<k[1]?.42:.68),x=((o-k[0])**2+C*C+(s-k[2])**2)/(k[3]*k[3]);x<d&&(d=x,j=S)}return Math.sqrt(d)},Z=.7,q=42,D=28,O=34,n=new Float32Array(q*D*O),u=new Uint8Array(n.length),e=[-l.x,l.y,-l.z],m=[[0,1,0],[.64,.77,0],[-.64,.77,0],[0,.77,.64],[0,.77,-.64],[.9,.3,.3],[-.9,.3,-.3]],i=(o,f,s)=>{const d=o/Z+q/2|0,S=f/Z|0,k=s/Z+O/2|0;return d<0||S<0||k<0||d>=q||S>=D||k>=O?-1:(k*D+S)*q+d};return{edge(o,f,s){const d=i(o,f,s);return d<0?255:u[d]||=Math.max(1,Math.min(255,100*ee((d%q+.5-q/2)*Z,((d/q|0)%D+.5)*Z,((d/q/D|0)+.5-O/2)*Z)))},holds(o,f,s,d){if(this.edge(o,f,s)>190)return!1;const S=ee(o,f,s)/(1+.2*Math.sin(o*1.9+s*1.3+f)+.16*Math.sin(f*2.7-o*1.4+s*2.1));return S<1&&(S>.55||d<.45)},async light(o,f,s,d,S,k,C){const x=p=>[d(o[p]),d(o[p+1]),d(o[p+2])];for(let p=0;p<s;p++){const F=i(...x(f+p*8));F>=0&&(n[F]+=.076*k*k)}const U=(p,F,Y,H,E)=>{let J=0;for(let I=.35+Z*((p*7.3+Y*3.1+F*5.7)%1+1)%1;I<14;I+=Z){const ne=i(p+H[0]*I,F+H[1]*I,Y+H[2]*I);if(ne<0)break;J+=n[ne]}return Math.exp(-J*E)};for(let p=0;p<s;p++){p&511||await C();const F=f+p*8,[Y,H,E]=x(F),J=(ee(Y,H,E),Q[j]),I=[(Y-J[0])/J[3],(H-J[1])/J[3]/.6,(E-J[2])/J[3]],ne=[(Y-c.crown[0])/c.crown[3],(H-c.crown[1])/c.crown[4],(E-c.crown[2])/c.crown[5]],fe=I.map(($,ke)=>$+ne[ke]*.5),he=Math.hypot(...fe)||1;let be=0;for(const $ of m)be+=U(Y,H,E,$,.7)/m.length;o[F+3]=o[F+3]&255|Math.round(U(Y,H,E,e,1)*255)<<8,o[F+6]=o[F+6]&65280|Math.round(be*255),o[F+7]=S(fe[0]/he,fe[1]/he,fe[2]/he)}}}}function bt(c,l){const g=l.width,b=l.height/g,A=new OffscreenCanvas(g,g*b).getContext("2d",{willReadFrequently:!0});A.drawImage(l,0,0),l.close();const T=new ft(new Uint8Array(A.getImageData(0,0,g,g*b).data.buffer),g,g,b);return T.format=ht,T.wrapS=T.wrapT=mt,T.magFilter=dt,T.minFilter=xt,T.generateMipmaps=!0,T.anisotropy=4,T.needsUpdate=!0,c.renderer.initTexture(T),T}const ue=`
attribute vec4 iA,iB,iC;uniform vec4 uVar[24];uniform float uForce,uPix;
const float EXT=21.;
vec3 unoct(uint o){vec2 e=vec2(float(o&255u),float(o>>8))/127.5-1.;vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));if(v.z<0.)v.xy=(1.-abs(v.yx))*vec2(v.x<0.?-1.:1.,v.y<0.?-1.:1.);return normalize(v);}
vec3 turned(vec3 p){p.x*=sign(iC.x);return vec3(p.x*iB.x+p.z*iB.y,p.y,p.z*iB.x-p.x*iB.y);}
float anchorAt(float c){return iB.w+floor(c/floor(abs(iC.w)));}
float here(){return min(1.,fract(abs(iC.w))*1.05);}
// metres of crown between a point (tree space) and the light
float depth(vec3 lp,vec3 l){vec3 C=uVar[int(iC.z)*2].xyz,R=uVar[int(iC.z)*2+1].xyz+.3,d=vec3((l.x*iB.x-l.z*iB.y)*sign(iC.x),l.y,l.z*iB.x+l.x*iB.y)/R,u=(lp-C)/R;float A=dot(d,d),B=dot(u,d);return max(0.,(-B+sqrt(max(0.,B*B-A*(dot(u,u)-1.))))/A)*iA.w;}
// a joint of the wood in tree space. An oak's twigs are knotty: there every joint of a thin twig stands a little aside, the same for both pieces that meet in it
vec3 knotty(uvec4 a,float r){vec3 q=vec3(a.xyz),p=(q/32767.5-1.)*EXT;if(uVar[int(iC.z)*2].w<.5&&r<.03)p+=(vec3(hash13(q*.0137),hash13(q*.0171+3.),hash13(q*.0113+7.))-.5)*smoothstep(.03,.012,r)*(uVar[int(iC.z)*2+1].w>.5?.21:.11);return p;}
float pixel(float w){return 2.*w/(projectionMatrix[1][1]*(uPix>0.?uPix:uRes.y));}`,qe=ue+`
uniform highp usampler2D uSeg;
varying vec3 vP,vT,vF;varying vec4 vA,vB;varying vec3 vC;
#ifdef TUBE
varying vec3 vN,vO;
#endif
#ifdef SKIN
uniform highp usampler2D uSkin;
#endif
void main(){
#ifdef SKIN
 int k=gl_VertexID*3;uvec4 a=texelFetch(uSkin,ivec2(k&2047,k>>11),0),b=texelFetch(uSkin,ivec2((k+1)&2047,(k+1)>>11),0),d=texelFetch(uSkin,ivec2((k+2)&2047,(k+2)>>11),0);
#else
#ifdef TUBE
 int id=gl_VertexID%${ae*2},s=gl_VertexID/${ae*2},e=id/${ae};
#else
 int id=gl_VertexID&3,s=gl_VertexID>>2,e=id>>1;
#endif
 int k=(int(iB.z)+s)*4+e*2;ivec2 c=ivec2(k&2047,k>>11);uvec4 a=texelFetch(uSeg,c,0),b=texelFetch(uSeg,c+ivec2(1,0),0);
#endif
 float q=float(b.w>>6)/1023.,keep=iC.y>=1.?1.:smoothstep(iC.y,iC.y*.72,q),r0=float(a.w)/65535.*2.,r=r0*iA.w;
#ifdef TUBE
 if(r<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
#else
 if(r<=0.||keep<=.02||(iC.w<0.&&(b.w&1u)==1u)){gl_Position=vec4(2.,2.,2.,1.);return;}
#endif
 vec3 lp=knotty(a,r0),p=iA.xyz+turned(lp)*iA.w,t=turned(unoct(b.x)),ref=(b.w&6u)==2u?vec3(0.,1.,0.):turned((b.w&6u)==4u?vec3(1.,0.,0.):vec3(0.,0.,1.));
 float j=uForce<0.?julyAnchor(anchorAt(float(b.y&255u))):uForce,thin=smoothstep(.022,.008,r0),level=1.-t.y*t.y;if(b.z>32767u){float in_=smoothstep(.75,.35,j);keep*=in_;r*=in_;} // wood between the clouds of leaves
 vF=normalize(cross(t,ref));
#ifdef SKIN
 vN=turned(unoct(d.x));vO=turned(unoct(d.y));float h=r,side=0.;p.y+=(1.-j)*min(.3*r+.03,.13)*smoothstep(.25,.85,vN.y)*step(.1,lp.y);
#elif defined(TUBE)
 float g=float(id%${ae})*${(Math.PI*2/ae).toFixed(6)};vN=vF*cos(g)+cross(t,vF)*sin(g);vO=vN;p+=vN*r;float h=r,side=0.;
 p.y+=(1.-j)*level*min(.55*r+.012,.12)*smoothstep(.05,.75,vN.y);                                    // snow lying on top
#else
 float w=(projectionMatrix*viewMatrix*vec4(p,1.)).w,px=pixel(w);float kind=uVar[int(iC.z)*2].w;r+=(1.-j)*(uVar[int(iC.z)*2+1].w>.5?.0016:kind<.5?${je[0]}:kind<1.5?${je[1]}:${je[2].toFixed(4)})*thin; // hoar frost thickens the twigs
 r=mix(r,max(r,min(r*abs(iC.x),.47*px)),thin);float h=max(r,.54*px),side=float(id&1)*2.-1.;           // where few twigs are left to draw, each stands for many, but never wider than about a pixel
 vec3 V=projectionMatrix[2][3]==0.?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-p),S=cross(t,V);S/=max(length(S),1e-3);
 p+=S*side*h;p.y+=(1.-j)*level*min(.42*r+.010,.075)*smoothstep(.016,.05,r0)*smoothstep(.05,.55,S.y*side);
#endif
 vP=p;vT=t;vA=vec4(side,r,j,sat(r/h)*keep*here());vB=vec4(float(b.z&32767u)/512.,uVar[int(iC.z)*2].w,float(b.y>>8)/255.,q*37.+iA.x);
 vC=vec3(max(thin,smoothstep(.05,.012,r0))*(uVar[int(iC.z)*2+1].w>.5?.74:7.)*(.55+.65*fract(q*917.)),depth(lp,uMoon),float((b.w>>3)&7u)+min(r0*4.,.99));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Pt=ue+`
uniform highp usampler2D uSeg;varying vec3 vX;
void main(){
 bool near=projectionMatrix[0][0]>.005;float texel=2./(projectionMatrix[0][0]*float(textureSize(uSeason,0).x>3000?4096:2048));vec3 L=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
#ifdef NEAR
 bool off=!near;
#else
 bool off=near||dot(L,uSun)>.9995;
#endif
 int e=gl_VertexID&3,k=(int(iB.z)+(gl_VertexID>>2))*4+(e>>1)*2;ivec2 c=ivec2(k&2047,k>>11);uvec4 a=texelFetch(uSeg,c,0),b=texelFetch(uSeg,c+ivec2(1,0),0);
 float r=float(a.w)/65535.*2.*iA.w;if(off||r<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 p=iA.xyz+turned(vec3(a.xyz)/32767.5-1.)*EXT*iA.w,t=turned(unoct(b.x)),S=cross(t,L);S/=max(length(S),1e-3);
 r=mix(r,r*abs(iC.x),smoothstep(.022,.008,r/iA.w));if(uVar[int(iC.z)*2+1].w>.5)r=near?r*mix(1.,mix(1.3,3.2,smoothstep(.12,.02,r)),smoothstep(.02,.06,texel)):min(r,.35);else if(!near)r*=2.4;float pen=max(.0046*max(0.,p.y-groundH(p.xz))/max(L.y,.1),.6*texel),side=float(e&1)*2.-1.;
 p+=S*side*(r+pen);vX=vec3(side*(r+pen),r,pen);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Tt="varying vec3 vX;void main(){float c=sat((vX.y+vX.z-abs(vX.x))/(2.*vX.z))*min(1.,vX.y/vX.z);if(ign(gl_FragCoord.xy)>c)discard;gl_FragColor=vec4(1.);}",qt=ue+`
varying vec4 vQ;varying vec3 vW;
void main(){
 vec2 q=position.xy,m=uMoon.xz,d=normalize(vec2(m.x-.0116*m.y,m.y+.0116*m.x)+1e-5),right=vec2(-d.y,d.x),g; // turned by the angle between moon and lens in the picture
 float ct=length(m)/max(uMoon.y,.05),low=smoothstep(.31,.20,uMoon.y),H=uVar[int(iC.z)*2].y+uVar[int(iC.z)*2+1].y,R=.5*(uVar[int(iC.z)*2+1].x+uVar[int(iC.z)*2+1].z);
#ifdef WEDGE
 low=smoothstep(.24,.19,uMoon.y);g=vec2(q.x*18.,mix(4.,48.,q.y*.5+.5)*.1727*ct);vQ=vec4(q*.5+.5,low,0.);
#else
 H*=iA.w;R*=iA.w;float along=mix(R,.40*H*ct,low),across=mix(R,1.25,low);g=vec2(q.x*across*1.25,q.y*along*1.25+mix(R*.12,along*1.02,low));vQ=vec4(q*1.25,low,min(across,along));
#endif
 vec2 w=iA.xz-d*g.y+right*g.x;vW=vec3(w,iA.x);gl_Position=vec4(w/MAP*2.,0.,1.);
}`,Nt=ue+`
uniform highp usampler2D uSeg,uLeaf;varying vec4 vQ;varying vec3 vW;
void main(){
 float ct=length(uMoon.xz)/max(uMoon.y,.05),top=17./min(ct,3.);vec3 p,S,T;float w;
#ifdef BOUGH
 int e=gl_VertexID&3,k=(int(iB.z)+(gl_VertexID>>2))*4+(e>>1)*2;ivec2 c=ivec2(k&2047,k>>11);uvec4 a=texelFetch(uSeg,c,0),b=texelFetch(uSeg,c+ivec2(1,0),0);
 float r=float(a.w)/65535.*2.*iA.w;p=iA.xyz+turned(vec3(a.xyz)/32767.5-1.)*EXT*iA.w;S=cross(turned(unoct(b.x)),uMoon);S/=max(length(S),1e-3);T=vec3(0.);w=(r*4.5+.30)*step(1e-5,r)*smoothstep(top+1.,top-2.,p.y-iA.y);vec2 o=vec2(float(e&1)*2.-1.,0.);
#else
 int e=gl_VertexID&3,k=(int(iB.z)+(gl_VertexID>>2))*2;uvec4 a=texelFetch(uLeaf,ivec2(k&2047,k>>11),0);vec2 h=vec2(hash13(vec3(a.xyz)*.0137),hash13(vec3(a.zxy)*.0171));
 p=iA.xyz+turned(vec3(a.xyz)/32767.5-1.)*EXT*iA.w;S=normalize(vec3(uMoon.z,0.,-uMoon.x)+1e-5);T=cross(uMoon,S);float over=(p.y-iA.y-top)/3.;w=(.72+.60*h.x)*mix(1.,.6,sat(over*2.))*step(over,h.y*h.y*h.y);vec2 o=vec2(float(e&1),float(e>>1))*2.-1.;p.y+=(h.y-.5)*1.5;
 if(gl_VertexID<4){p=iA.xyz-vec3(uMoon.x,0.,uMoon.z)*2.;T=vec3(S.z,0.,-S.x);w=4.;} // round the foot of the trunk
 if(w<.05){gl_Position=vec4(2.,2.,2.,1.);return;}
#endif
 w*=smoothstep(.185,.215,uMoon.y);vQ=vec4(o,w,0.);p+=(S*o.x+T*o.y)*w*1.35;vec2 q=p.xz;for(int i=0;i<4;i++)q=p.xz-uMoon.xz*max(0.,p.y-groundH(q))/max(uMoon.y,.1);
 vW=vec3(q,iA.x);gl_Position=vec4(q/MAP*2.,0.,1.);
}`,It=ue+`
void main(){vec2 q=position.xy,m=uMoon.xz,d=normalize(m+1e-5),right=vec2(-d.y,d.x);vec3 C=uVar[int(iC.z)*2].xyz,R=uVar[int(iC.z)*2+1].xyz;float ct=length(m)/max(uMoon.y,.05),w=max(R.x,R.z)*1.4*iA.w,l=min((C.y+R.y)*ct*1.9*iA.w,90.);
 gl_Position=vec4((iA.xz-d*mix(-1.,l,q.y*.5+.5)+right*q.x*w)/MAP*2.,0.,1.);}`,jt=`uniform sampler2D uWedge;varying vec4 vQ;varying vec3 vW;void main(){float c;
#ifdef WEDGE
 vec4 t=texture(uWedge,vQ.xy);
#ifdef INK
 if(t.r<.02)discard;float k=smoothstep(.2,.8,vQ.z);gl_FragColor=vec4(mix(1.,mix(.15,1.,t.g),k*smoothstep(.02,.4,t.r)));return;
#endif
 c=t.r-(1.-vQ.z)*1.1;
#else
 vec4 n=noise4(vW.xy*.043+vW.z*.01),f=noise4(vW.xy*.17);
#ifdef CROWN
 c=.5+(1.-length(vQ.xy)*1.35+.4*(f.r-.5))*vQ.z*3.;
#else
 float r=length(vQ.xy);c=.5+(1.+.45*(n.r-.5)+.40*(f.r-.5)-r)*min(6.,2.5*vQ.w);
#endif
#endif
 gl_FragColor=vec4(c<.01?0.:.5+.5*sat(c));}`,Ut=ue+`
uniform highp usampler2D uSeg;varying vec4 vD;
void main(){
 int e=gl_VertexID&3,k=(int(iB.z)+(gl_VertexID>>2))*4+(e>>1)*2;ivec2 c=ivec2(k&2047,k>>11);uvec4 a=texelFetch(uSeg,c,0),b=texelFetch(uSeg,c+ivec2(1,0),0);
 float r=float(a.w)/65535.*2.*iA.w,j=julyAnchor(anchorAt(float(b.y&255u)));if(r<=0.||j>.97){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 p=iA.xyz+turned(vec3(a.xyz)/32767.5-1.)*EXT*iA.w,t=turned(unoct(b.x)),S=cross(t,uMoon);S/=max(length(S),1e-3);
 float great=uVar[int(iC.z)*2+1].w;r*=mix(1.35,1.9,great);float pen=max(.0046*max(0.,p.y-groundH(p.xz))/max(uMoon.y,.1),.13),side=float(e&1)*2.-1.;p+=S*side*(r+pen);
 vec2 q=p.xz;for(int i=0;i<4;i++)q=p.xz-uMoon.xz*max(0.,p.y-groundH(q))/max(uMoon.y,.1);
 vD=vec4(side*(r+pen),r,pen,(1.-j)*(1.-great*smoothstep(.24,.19,uMoon.y)));gl_Position=vec4(q/MAP*2.,0.,1.);
}`,Et="varying vec4 vD;void main(){float k=vD.y/vD.z,c=smoothstep(0.,1.,sat((vD.y+vD.z-abs(vD.x))/(2.*vD.z)))*min(1.,k*sqrt(k)*2.2);gl_FragColor=vec4(0.,0.,0.,c*vD.w*.95);}",Rt=ue+`
varying vec4 vD;varying vec2 vW;
void main(){
 float n=uVar[int(iC.z)*2+1].w>.5?256.:64.,j=0.;for(int i=0;i<8;i++)j+=julyAnchor(anchorAt((float(i)+.5)*n/8.))/8.;vec3 C=uVar[int(iC.z)*2].xyz,R=uVar[int(iC.z)*2+1].xyz;if(j<.03){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 q=position.xy,d=normalize(uSun.xz),side=vec2(-d.y,d.x);float ct=length(uSun.xz)/uSun.y,rr=.5*(R.x+R.z)*iA.w,k=length(vec2(rr,R.y*iA.w*ct));vec2 c=iA.xz+turned(vec3(C.x,0.,C.z)).xz*iA.w-uSun.xz/uSun.y*C.y*iA.w;
 vW=c+(side*q.x*rr+d*q.y*k)*1.2;vD=vec4(q*1.2,j,0.);gl_Position=vec4(vW/MAP*2.,0.,1.);
}`,Wt="varying vec4 vD;varying vec2 vW;void main(){float r=length(vD.xy),n=noise4(vW*.11).r,f=noise4(vW*.43).r;gl_FragColor=vec4(0.,0.,0.,vD.z*smoothstep(1.12,.72,r+.5*(n-.5))*(.90-.42*smoothstep(.55,.8,f)));}",Ne=`
uniform float uView;uniform highp sampler2DArray uBark;varying vec3 vP,vT,vF;varying vec4 vA,vB;varying vec3 vC;
#ifdef TUBE
varying vec3 vN,vO;
#endif
void main(){
 vec3 V=normalize(cameraPosition-vP),T=normalize(vT);float x=clamp(vA.x,-1.,1.),r=vA.y;
#ifdef TUBE
 vec3 n=normalize(vN),O=normalize(vO);
#else
 vec3 S=normalize(cross(T,V)),N=cross(S,T);N*=sign(dot(N,V)+1e-5);vec3 n=normalize(S*x+N*sqrt(max(0.,1.-x*x))),O=n;
#endif
 vec4 a=noise4(vP.xz*.21+vP.y*.17+vB.w*.13);float j=crisp(vA.z,a.r,.10),level=1.-T.y*T.y;vec3 smoothN=n;float bare=0.;
#ifdef SKIN
 level=1.;bare=.24*smoothstep(.5,.9,abs(T.y));                                                       // a standing trunk holds snow only on real ledges
#endif
 // bark: wrapped round the branch, laid out along it; the seam sits where the two ways to count the angle agree
 vec3 F0=normalize(vF-T*dot(vF,T)),B0=cross(T,F0);float reps=floor(vC.z),r0=fract(vC.z)*.25,u1=atan(dot(O,B0),dot(O,F0))*.159155,u2=fract(u1),u=fwidth(u1)<=fwidth(u2)+1e-5?u1:u2;
 vec3 k=texture(uBark,vec3(u*reps,vB.x,vB.y)).xyz;float rough=smoothstep(.006,.05,r0);vec2 g=(k.xy*2.-1.)*rough*(vB.y>.5&&vB.y<1.5?.8:1.25);n=normalize(n+cross(T,n)*g.x+T*g.y);
#ifndef TUBE
 float al=vA.w,rim=(1.-abs(x))*r/.0045;vec2 cu=vec2(vB.x*.45+vB.w,x*.10+vB.w*.7);float fw=fwidth(cu.x)*24.;if(fw<1.2&&vC.x>.2)al*=mix(smoothstep(-.30,.12,rim*.8-noise4(cu).b*1.25*(1.-vA.z)),1.,smoothstep(.5,1.2,fw));
#else
 float al=vA.w;
#endif
 float l=mix(.5,k.z,smoothstep(.006,.03,r0));vec3 bark=vB.y<.5?mix(vec3(.022,.018,.014),vec3(.150,.122,.094),l*l*1.25):vB.y<1.5?mix(mix(vec3(.020,.016,.014),vec3(.34,.32,.29),pow(l,1.5)),vec3(.050,.034,.028),smoothstep(.024,.010,r0)):mix(vec3(.034,.028,.021),vec3(.185,.158,.118),l*l*1.2);
 float snow=smoothstep(.20,.42,smoothN.y-bare+(a.r-.5)*.5+(l-.5)*.35)*smoothstep(.10,.42,level)*smoothstep(.016,.05,r0),lee=smoothstep(-.25,.75,dot(smoothN,vec3(-.62,.10,-.78))+(a.r-.5)*.9),frost=max(min(.8,vC.x*.10*(.72+.56*a.a)),(.05+.22*lee)*smoothstep(.36,.62,l+.12*(a.g-.5))),through=exp(-vC.y*.058); // the snowstorm came from the north-west and stuck to that side
 // hoar frost is crystal: it scatters moonlight in every direction, most of all forward, so twigs in front of the moon light up
 vec3 F=mix(vec3(.80,.87,.95),vec3(1.18,1.13,1.12),step(1.5,vC.x)),W=mix(mix(bark,vec3(.50,.57,.66),frost),F,snow);float wrap=sat((dot(n,uMoon)+.8)/1.8),c=max(dot(-V,uMoonVis),0.),glow=.62*pow(c,90.)+.20*pow(c,14.);n=normalize(mix(n,smoothN,snow));
 float up=max(0.,vP.y-groundH(vP.xz)),low=.55-.45*n.y;vec3 night=vec3(0.),day=night;
 if(j<.999){float to=dot(-V,uMoonVis)*.5+.5;to*=to*to;
  night=mix(bark,vec3(.50,.57,.66),frost)*(uMoonCol*max(dot(n,uMoon),0.)*through+uNightCol*(.7+.5*n.y)*(.5+.5*vB.z)+uMoonCol*uMoon.y*.62*low*(1.-.75*julyGroundLod(vP.xz,4.))*exp(-up*.05)+spill(vP.xz)*low*5.*exp(-up*.15))+F*uMoonCol*through*frost*(.21+.08*wrap+glow); // light from below: moonlit snow all around, and the patch of July this tree stands in
  if(snow>.01)night=mix(night,uMoonCol*(max(dot(n,uMoon),0.)*through*min(.46+1.55*to,1.35)+vec3(.158,.170,.158)*(.75+.25*n.y)+vec3(.34,.35,.36)*to*to*(.35+.65*max(n.y,0.)))+uNightCol*(.7+.3*n.y),snow);} // as bright as the snow on the ground, and it glows with the moon behind it
 if(j>.001){float moss=smoothstep(.35,.85,.45*smoothN.y+.55*a.r+.40*exp(-up*.5)+.35*(l-.5))*smoothstep(.03,.12,r0)*(vB.y>.5&&vB.y<1.5?.25:.85);
  day=mix(bark*vec3(1.12,1.04,.95),vec3(.052,.078,.013)*(.6+.8*l),moss)*dayLight(n,.35+.65*vB.z,.4+.6*vB.z);}
 vec3 col=mix(night,day,j);
 if(uView>.5){gl_FragColor=vec4(uView<1.5?mix(W,bark,j):n*.5+.5,al);return;}
 gl_FragColor=vec4(air(col,vP),al);
}`,kt=`vec3 leafDay(vec3 c,vec3 n,vec3 V,float t,float o,float u,float crowd,float sheen){float d=dot(n,uSun);
 vec3 l=uSunCol*(pow(smoothstep(-.45,1.,d),1.6)*(.10+.90*t)*(.12+.88*o*o)*1.75)+mix(vec3(.060,.075,.035),uDayCol,n.y*.5+.5)*(.18+.62*o)*crowd;
 c=c*mix(vec3(1.25,1.15,1.05),vec3(1.13,1.02,4.4)*mix(.62,1.16,smoothstep(.03,.17,c.g)),smoothstep(2.,4.,c.g/(c.b+.001)))+vec3(.12,.14,.24)*c.g*smoothstep(.2,1.,d)*o*sheen; // leaves, not bark; deep hollows, a pale sheen on top
 return c*1.42*(l*mix(vec3(.90,.96,1.04),vec3(1.10,1.02,.88),u)*1.12+uSunCol*vec3(1.5,1.35,.45)*pow(max(dot(-V,uSun),0.),2.5)*.20*t);}`,At=ue+`
uniform highp usampler2D uLeaf;uniform sampler2D uMem;varying vec3 vP,vN;varying vec4 vA;varying vec3 vU;
float back(float t){t-=1.;return 1.+t*t*(2.5*t+1.5);}
void main(){
 int v=gl_VertexID&3,l=gl_VertexID>>2,k=(int(iB.z)+l)*2;ivec2 c=ivec2(k&2047,k>>11);uvec4 a=texelFetch(uLeaf,c,0),b=texelFetch(uLeaf,c+ivec2(1,0),0);
 float keep=a.x==0u?0.:smoothstep(iC.y,iC.y*.8,float(l));vec2 h=vec2(float(b.y&255u),float(b.y>>8))/255.;float h2=float(b.z>>8)/255.;int i=int(anchorAt(float(a.w&255u))+.5);vec4 mem=texelFetch(uMem,ivec2(i&255,i>>8),0);
 float grow=sat(mem.r*1.6-h.x*.6),fall=0.,gold=0.,age=mem.g,size=max(back(grow),0.);
 if(age>0.&&h2>.86){gold=sat(age*1.2)*step(age,8.);fall=max(0.,age-.5-h.x*2.);size=max(size,mem.b*(1.-smoothstep(6.5,8.,age))*mix(1.,.3,sat(fall*3.)));} // winter is back: some let go and sail down
 if(keep<=0.||size<=.01){gl_Position=vec4(2.,2.,2.,1.);return;}
 float kind=uVar[int(iC.z)*2].w,big=(uVar[int(iC.z)*2+1].w>.5?.42:kind<.5?.56:kind<1.5?.44:.54)*(.75+.5*fract(h.x*13.7+h.y*7.3))*iA.w*abs(iC.x)*keep*size*sqrt(here());
 vec3 lp=(vec3(a.xyz)/32767.5-1.)*EXT,p=iA.xyz+turned(lp)*iA.w,ax=turned(unoct(b.x)),up=vec3(0.,1.,0.);float gust=noise4(p.xz*.012-uTime*uWind.xy*.03).r;
 ax=normalize(ax+vec3(sin(uTime*2.1+h.x*40.+p.x),sin(uTime*2.7+h.y*40.),cos(uTime*2.3+h2*40.+p.z))*.09*gust*uWind.z);
 vec3 n=normalize(up-ax*dot(up,ax)+1e-4),s=cross(n,ax);float ro=(h.x-.5)*2.2;n=n*cos(ro)+s*sin(ro);s=cross(n,ax);
 if(fall>0.){p+=vec3(sin(fall*2.3+h.y*6.),0.,cos(fall*1.9+h.x*6.))*.35*min(fall,1.5)+vec3(uWind.x,0.,uWind.y)*fall*.25;p.y=max(p.y-1.3*fall*fall/(fall+.5),groundH(p.xz)+.05);}
 vec2 o=vec2(float(v&1)-.5,float(v>>1)-.08);p+=(ax*o.y+s*o.x*.92-up*o.y*o.y*.20)*big;float cell=kind<.5?floor(h.y*3.99):(kind<1.5?6.:4.)+step(.5,h.y);
 vU=vec3((vec2(mod(cell,4.),cell<3.5?1.:0.)+vec2(h.x>.5?o.x+.5:.5-o.x,float(v>>1)))/vec2(4.,2.),grow);
 // lit as a part of its round crown, in the great oak as a part of its cloud (see clouds), a little by its own slant
 vec3 C=uVar[int(iC.z)*2].xyz,R=uVar[int(iC.z)*2+1].xyz;bool great=uVar[int(iC.z)*2+1].w>.5;vN=normalize(turned(great?unoct(b.w):(lp-C)/R*1.1)+n*.45+vec3(0.,.12,0.));vP=p;
 vA=vec4(great?float(a.w>>8)/255.:exp(-depth(lp,uSun)/(max(R.x,R.y)*iA.w)),float(b.z&255u)/255.,h2,gold);if(great)vA.y=vA.y*1.6-.6;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,St=kt+`
uniform sampler2D uSpray;varying vec3 vP,vN;varying vec4 vA;varying vec3 vU;
void main(){
 vec4 c=texture(uSpray,vU.xy,-.5);vec2 t=fwidth(vU.xy)*vec2(1344.,756.);float al=sat((c.a*(1.+.22*max(0.,log2(max(t.x,t.y))))-.42)/max(fwidth(c.a),.08)+.5);if(al<.08)discard; // far away the gaps must not eat the leaves
 vec3 V=normalize(cameraPosition-vP),n=normalize(vN),k=mix(c.rgb*(.72+.56*vA.z),vec3(.50,.25,.006),vA.w);k=mix(k*vec3(1.5,1.3,1.),k,smoothstep(.3,1.,vU.z));
 vec3 night=mix(k,vec3(.6,.68,.76),.30*(1.-vA.w))*(nightLight(n,max(vA.y,0.))+uMoonCol*.25*max(-dot(n,uMoon),0.)),col=mix(night,leafDay(k*vec3(.55,.54,.60),n,V,.22+.78*vA.x,.55+.45*vA.y,.35,1.5,.15)+k*vec3(.95,1.08,.62)*(uSunCol*(.16+.75*vA.x*vA.x)+uDayCol*1.6)*sat(-V.y*1.5),max(smoothstep(.2,.7,vU.z),vA.w*.42)); // from below they glow with the light above them; a falling leaf keeps a last bit of July
 gl_FragColor=vec4(air(col,vP),al);
}`,Lt="varying vec3 vP,vC;void main(){vP=position;vC=color;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",Ot=`varying vec3 vP,vC;void main(){
 float u=vC.r,v=vC.g,h=vC.b;vec4 a=noise4(vec2(u*.021,.31)),b=noise4(vec2(u*.083,v*h*.031)),c=noise4(vec2(u*.31,v*h*.16)),d=noise4(vec2(u*.11,v*h*.012)+.4);
 float edge=.74+.42*(a.r-.5)+.38*(b.r-.5)+.34*(c.r-.5),al=smoothstep(edge+.10,edge-.10,v)*mix(.72,1.,smoothstep(.55,.0,v))*mix(1.,.80+.2*c.g,smoothstep(.2,.7,v));if(al<.02)discard;
 vec3 k=mix(vec3(.030,.027,.026),vec3(.075,.078,.085),.55*d.g+.3*c.r);k=mix(k,vec3(.30,.34,.40),smoothstep(.45,1.,v)*.22*smoothstep(.35,.7,c.r));
 gl_FragColor=vec4(air(k*(uNightCol*1.6+uMoonCol*.16),vP),al);}`;function Xt(c,l,g={}){const b={...l.uniforms,uForce:{value:-1},uView:{value:0},uPix:{value:0},uMem:{value:null},...g},A={uniforms:b,side:ot};return{u:b,wood:c.material({...A,vertexShader:qe,fragmentShader:Ne,transparent:!0}),twig:c.material({...A,vertexShader:qe,fragmentShader:Ne,transparent:!0,depthWrite:!1}),tube:c.material({...A,side:at,vertexShader:qe,fragmentShader:Ne,defines:{TUBE:1}}),skin:c.material({...A,vertexShader:qe,fragmentShader:Ne,defines:{TUBE:1,SKIN:1}}),leaf:c.material({...A,vertexShader:At,fragmentShader:St,alphaToCoverage:!0})}}const Je=(c,l)=>{const g=.893*(c+181)-.45*(l+166),b=.45*(c+181)+.893*(l+166);return b>-16&&(Math.abs(g)<100&&b<24||Math.abs(g)<30&&b<45)},Ie={maple:{shape:3,tall:12.9,r:4.3,card:0},oak:{shape:1,tall:11.5,r:5.5,card:5},birch:{shape:2,tall:13.9,r:3.1,card:10},fir:{tall:15,r:3.2,card:15},willow:{tall:1.7,r:1,card:20,low:!0},hazel:{tall:3,r:1.3,card:21,low:!0},rose:{tall:1.8,r:1.3,card:22,low:!0},juniper:{tall:1.15,r:.8,card:23,low:!0},bramble:{tall:1,r:1,card:24,low:!0},fireweed:{tall:1.4,r:.5,card:25,low:!0},tuft:{tall:.9,r:.7,card:26,low:!0},reed:{tall:2.1,r:.7,card:27,low:!0}},Kt=30,Ct=c=>{let l=performance.now();const g=async()=>{const b=performance.now()-l;g.longest=Math.max(g.longest,b),b>8&&(await c.breathe(),l=performance.now())};return g.longest=0,g},Qt=c=>c.once("tree places",async()=>{const{world:l}=c,g=Ct(c),b=[],A=9,T=new Map,Q=(n,u)=>Math.floor(n/A)*4096+Math.floor(u/A),j=(n,u,e)=>{for(let m=-1;m<2;m++)for(let i=-1;i<2;i++)for(const o of T.get(Q(n+m*A,u+i*A))||[])if(Math.hypot(o.x-n,o.z-u)<e)return!1;return!0},B=(n,u,e,m,i)=>{const o=Ie[n],f=i.seed*7919%1,s={x:u,y:l.height(u,e),z:e,s:m/o.tall,kind:n,shape:o.shape,flip:i.seed*977%1<.5?-1:1,wide:(i.inner||i.field?.92:n==="fir"?.9:.72)+.18*f,frost:.5,...i},d=Q(u,e);return T.has(d)||T.set(d,[]),T.get(d).push(s),b.push(s),s};for(const n of l.trees){const u=n.seed*53%1,e={turn:n.turn,seed:n.seed,inner:!!n.inner,field:!n.inner&&n.z>250&&Math.abs(n.x-Me.x)<260};if(n.hero){b.push({...n,kind:"oak",shape:-1,flip:1,wide:1,frost:.3,turn:Math.PI,inner:!0});continue}n.kind===3?B("fir",n.x,n.z,n.s*15.4,e):n.kind?n.inner&&n.x>-2&&n.x<14&&n.z>155&&n.z<187?B(u<.5?"maple":"oak",n.x,n.z,n.s*12.5,{...e,green:!0}):B(n.kind===1?u<(n.inner?.25:.5)?"birch":u<.92?"maple":"oak":u<(n.z<95?.7:.45)?"maple":"oak",n.x,n.z,n.s*12.5,{...e,frost:n.inner?.55+.4*u:.35+.45*u}):B("oak",n.x,n.z,n.s*12.5,{...e,green:!0})}const ee=c.rng(4242),Z=Me.x,q=Me.z-38;for(const[n,u,e,m,i,o,f,s]of[[-90,235,165,215,9.5,14.5,26,0],[-90,250,140,190,2.6,5,34,1],[230,470,150,185,2,4,26,1],[330,640,172,205,1.3,2.4,30,1],[700,900,178,205,1.4,2.6,22,1],[780,960,200,250,8,12.5,13,0],[930,1440,205,260,7,11.5,34,0],[900,1440,165,215,1.8,4.2,40,1],[-100,1450,325,368,7.5,11,86,1]])for(let d=0;d<f;d++){const S=n+(u-n)*(d+ee())/f,k=e+(m-e)*ee(),C=Z-(S-672)*k/810.6,x=q+k,U=(i+(o-i)*ee()**1.4)*(s?1.5:1.08),p=ee();if(Math.abs(C)<505&&x<505){const F=B(p<.5?"maple":"oak",C,x,U,{turn:ee()*6.283,seed:p,fringe:!0,bush:!!s,frost:.25+.3*p});s&&(F.y-=F.s*3.6)}}const D=c.rng(90125),O=1150*(.45+.55*c.q.detail);for(let n=0,u=0;u<O&&n<6e4;n++){n&127||await g();const e=(D()-.5)*1e3,m=(D()-.5)*1e3,i=Math.hypot(e,m),o=l.height(e,m),f=l.flat(e,m);if(Je(e,m)||f<.74||l.waterDist(e,m)<3||l.mask(e,m,0)>.45||i<175||Math.hypot(e-Pe.x,m-Pe.z)<34||Ye(l.gorge,e,m).d<26||Math.hypot(e-Me.x,m-Me.z)<95)continue;const s=Te(.996,.95,f),d=Te(.04,.22,Le(e/85+7.1,m/85+3.7,3)),S=l.mask(e,m,1),k=i<pt&&m<215&&Math.abs(e+6)<(285-m)*.92,C=Math.max(S*.42,d*(.1+.9*s))*(k?S>.4?.55:.05:1)*(m>300?.18:1);if(D()>C)continue;const x=Le(e/60+31,m/60+17,2)>.13,U=D()<(x?.82:.1),p=D(),F=U?7+9*p:5+6.5*p;j(e,m,U?3.2:4.2)&&(B(U?"fir":p<.4?"birch":p<.75?"maple":"oak",e,m,F,{turn:D()*6.283,seed:D(),frost:.3+.6*Te(20,62,o)*D()+.1*D()}),u++)}{const n=760*(.35+.65*c.q.detail),u=(e,m,i)=>B(e,m,i,Ie[e].tall*(.62+.55*D()),{turn:0,seed:D(),frost:.15+.3*D(),low:!0});for(let e=0,m=0;m<n&&e<6e4;e++){e&127||await g();const i=(D()-.5)*760,o=(D()-.5)*820+30,f=Math.hypot(i,o),s=l.flat(i,o),d=l.waterDist(i,o),S=l.mask(i,o,0);if(Je(i,o)||f<30||d<.4||s<.7||S>.6||Ye(l.gorge,i,o).d<11||Math.hypot(i-Pe.x,o-Pe.z)<26||o>128&&o<235&&Math.abs(i-Me.x)<14+(o-128)*.7)continue;const k=Le(i/26+3,o/26+9,2),C=D();let x=null;if(d<2.6)x=k>0?"reed":C<.3?"willow":null;else if(d<9)x=k<0?null:C<.5?"willow":C<.8?"tuft":"fireweed";else if(S>.12?C<.16:k>.14+.22*D()){const U=Te(.985,.9,s)+S*2;x=C<.2+.3*U?["juniper","rose","bramble"][D()*3|0]:j(i,o,8)?C<.7?"tuft":"fireweed":"hazel"}if(!(!x||!j(i,o,1.1))){u(x,i,o),m++;for(let U=0,p=x==="reed"?4:x==="tuft"||x==="fireweed"?3:x==="willow"||x==="juniper"?1:0;U<p;U++){const F=D()*6.283,Y=.7+1.6*D(),H=i+Math.cos(F)*Y,E=o+Math.sin(F)*Y;l.waterDist(H,E)>.25&&u(x,H,E)}}}}await g();for(const[n,u]of b.entries()){n&255||await g();let e=0;for(let m=-1;m<2;m++)for(let i=-1;i<2;i++)for(const o of T.get(Q(u.x+m*A,u.z+i*A))||[])o!==u&&!o.low&&Math.hypot(o.x-u.x,o.z-u.z)<9&&e++;u.crowd=u.low?0:gt((e-1)/6),u.top=u.hero?17.6:u.s*Ie[u.kind].tall,u.r=u.hero?12:u.s*Ie[u.kind].r}return b});export{Ot as B,Tt as C,Et as D,Ie as K,qt as L,Kt as N,Wt as S,It as Z,Lt as a,Qt as b,Pt as c,jt as d,Nt as e,Rt as f,Ut as g,kt as h,_t as l,Ct as p,Xt as t};
