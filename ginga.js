/* make_gohoubi.py で作ったファイル。直接直さない */
/* 100点のごほうび「じぶんの かん字の ぎんが」（2026-12-23）
   Ginga.open({sets:[{id,d,p,L:[{k,s}]}], show:id, play:true|false, done(id), close()})
   sets：100点のテスト。p＝かくれた絵の番号（-1は絵なし）、L＝字と手書きの線（0〜1の点。無ければお手本の字）
   音は出さない。開くたびに画面を作り、閉じたら全部片づける */
window.Ginga=(()=>{
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const io=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const V={add:(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),mix:(a,b,t)=>a.map((x,i)=>mix(x,b[i],t)),dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)}};
const PAL=[[1,.28,.6],[1,.52,.25],[1,.82,.28],[.3,.95,.75],[.32,.6,1],[.75,.38,1]];
const pal=t=>{t=cl(t)*(PAL.length-1);const i=Math.min(PAL.length-2,Math.floor(t));return V.mix(PAL[i],PAL[i+1],t-i)};
/* かくれた絵：100×100の線画。o＝りんかく（1本の閉じた線）、x＝目や口 */
const dot=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
const polar=(f,n=120)=>'M'+[...Array(n)].map((_,i)=>{const a=i/n*2*Math.PI,r=f(a);return `${(50+Math.sin(a)*r).toFixed(1)} ${(50-Math.cos(a)*r).toFixed(1)}`}).join('L')+'Z';
const PICS=[
 {n:'ハート',c:[0,2],o:'M50 90C20 64 5 47 5 29C5 14 17 6 28 6C38 6 46 12 50 22C54 12 62 6 72 6C83 6 95 14 95 29C95 47 80 64 50 90Z',x:[]},
 {n:'ねこ',c:[1,2],o:'M12 6L34 23Q50 18 66 23L88 6Q93 30 90 54Q86 92 50 92Q14 92 10 54Q7 30 12 6Z',x:[dot(33,52,5),dot(67,52,5),'M50 64L50 69Q45 77 37 72','M50 69Q55 77 63 72','M0 58L20 61','M0 73L20 70','M100 58L80 61','M100 73L80 70']},
 {n:'うさぎ',c:[0,5],o:'M35 45Q18 6 30 3Q43 1 46 40Q50 39 54 40Q57 1 70 3Q82 6 65 45Q86 53 84 73Q79 97 50 97Q21 97 16 73Q14 53 35 45Z',x:[dot(37,68,4),dot(63,68,4),'M50 77Q46 86 39 82','M50 77Q54 86 61 82']},
 {n:'ちょうちょ',c:[4,5],o:'M50 38Q60 8 84 8Q99 10 95 32Q90 50 68 52Q88 58 83 77Q76 93 62 83Q54 75 50 62Q46 75 38 83Q24 93 17 77Q12 58 32 52Q10 50 5 32Q1 10 16 8Q40 8 50 38Z',x:['M50 38Q47 20 37 14','M50 38Q53 20 63 14','M50 38L50 74',dot(78,28,6),dot(22,28,6)]},
 {n:'さかな',c:[3,4],o:'M4 50Q26 16 58 29Q71 35 78 45L97 24Q90 50 97 76L78 55Q71 65 58 71Q26 84 4 50Z',x:[dot(24,46,4),'M40 32Q49 50 40 68']},
 {n:'おはな',c:[0,2],o:polar(a=>47*(.5+.5*Math.pow(Math.abs(Math.cos(2.5*a)),.7))),x:[dot(50,50,11)]},
 {n:'くま',c:[1,0],o:'M21 31Q4 26 9 13Q16 1 30 7Q36 11 37 18Q50 14 63 18Q64 11 70 7Q84 1 91 13Q96 26 79 31Q91 44 89 61Q83 93 50 93Q17 93 11 61Q9 44 21 31Z',x:[dot(34,48,4),dot(66,48,4),dot(50,68,15),dot(50,62,4)]},
 {n:'くじら',c:[4,3],o:'M4 60Q6 34 38 33Q64 34 73 54Q81 52 81 38Q72 35 70 24Q81 23 86 31Q90 22 99 22Q99 35 91 39Q95 82 52 84Q6 86 4 60Z',x:[dot(22,58,3.5),'M34 30Q34 14 22 11','M34 30Q34 14 46 11','M8 70Q26 74 40 66']},
 {n:'りぼん',c:[0,5],o:'M42 40Q14 12 7 22Q1 45 7 68Q14 78 42 56Q32 76 22 92L38 88L50 60L62 88L78 92Q68 76 58 56Q86 78 93 68Q99 45 93 22Q86 12 58 40Q50 34 42 40Z',x:[dot(50,48,8)]},
 {n:'ゆきだるま',c:[4,5],o:'M50 4Q69 5 69 23Q69 34 62 39Q86 46 86 69Q83 96 50 96Q17 96 14 69Q14 46 38 39Q31 34 31 23Q31 5 50 4Z',x:[dot(43,20,2.5),dot(57,20,2.5),'M43 29Q50 34 57 29',dot(50,56,3.5),dot(50,72,3.5)]},
 {n:'おほしさま',c:[2,1],o:'M50 3L62 37L98 38L69 60L79 95L50 74L21 95L31 60L2 38L38 37Z',x:[dot(41,50,3),dot(59,50,3),'M42 60Q50 67 58 60']},
 {n:'ユニコーン',c:[5,0],o:'M44 97Q52 80 47 69Q36 75 24 75Q13 75 11 66Q10 58 19 52Q29 42 34 29L20 1L47 21L54 9L60 23Q90 32 93 97Z',x:[dot(40,42,3.5),dot(18,65,1.5),'M58 26Q70 42 62 52Q76 62 68 74Q80 82 76 96']}];
const NS='http://www.w3.org/2000/svg';
const pathPts=(d,step)=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);const L=p.getTotalLength(),n=Math.max(4,Math.round(L/step));return [...Array(n+1)].map((_,i)=>{const q=p.getPointAtLength(L*i/n);return [q.x,q.y]})};
const CSS=`#gg{position:fixed;inset:0;z-index:20;background:#2a1763;color:#fff;font-weight:700;touch-action:none;overflow:hidden}
#gg,#gg *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#gg canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#ggMsg{position:absolute;left:16px;right:16px;top:calc(clamp(16px,6vh,60px) + env(safe-area-inset-top));text-align:center;font-size:clamp(23px,4.4vmin,44px);line-height:1.35;text-shadow:0 0 22px #ff6fb5,0 2px 12px #1b0c4a;opacity:0;transform:translateY(14px) scale(.94);transition:.6s cubic-bezier(.2,1.5,.4,1);pointer-events:none;text-wrap:balance}
#ggMsg.on{opacity:1;transform:none}
#ggBar{position:absolute;left:12px;right:12px;bottom:calc(clamp(12px,3vh,30px) + env(safe-area-inset-bottom));display:none;gap:10px;flex-direction:column;align-items:center;pointer-events:none}
#gg.orbit #ggBar{display:flex}
#ggHint,#ggSkip{font-size:16px;text-shadow:0 1px 10px #1b0c4a,0 0 4px #1b0c4a;text-align:center}
#ggBar div+div{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
#gg button{pointer-events:auto;color:#5b2a72;background:#fff;border:0;border-radius:999px;min-height:48px;padding:6px 18px;font-size:16px}
#gg button[hidden]{display:none}
#gg button.go{background:#ff5fa2;color:#fff;font-size:19px;padding:6px 30px;box-shadow:0 4px 0 #c9317a}
#ggSkip{position:absolute;right:18px;bottom:calc(16px + env(safe-area-inset-bottom));opacity:0;pointer-events:none;transition:opacity .4s}
#gg.show #ggSkip{opacity:.8}`;
/* ---- 絵を描くプログラム ---- */
const CAM=`uniform vec3 uE,uR,uU,uF;uniform vec2 uS;uniform float uH;
vec4 proj(vec3 p){vec3 r=p-uE;return vec4(dot(r,uR)*uS.x,dot(r,uU)*uS.y,0.,dot(r,uF));}`;
const SPR=`precision mediump float;varying vec3 vC;varying float vT;
void main(){vec2 u=gl_PointCoord*2.-1.;float d=length(u);if(d>1.)discard;float e=1.-d;
float g;if(vT>1.5)g=e*e*e*.55;else{g=exp(-d*d*9.)*1.1+e*e*.22;if(vT>.5)g+=e*e*(.045/(abs(u.x)+.03)*smoothstep(.5,0.,abs(u.x))+.045/(abs(u.y)+.03)*smoothstep(.5,0.,abs(u.y)));}
gl_FragColor=vec4(vC*g+vec3(1.)*pow(g,3.)*.16*dot(vC,vec3(.33)),1.);}`;
const QUAD=`attribute vec2 aQ;varying vec2 vQ;void main(){vQ=aQ;gl_Position=vec4(aQ,0.,1.);}`;
const F_SKY=`precision highp float;varying vec2 vQ;uniform vec3 uR,uU,uF;uniform vec2 uS;uniform float uT,uGlow,uDim;
float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}
void main(){vec3 d=normalize(uF+uR*vQ.x/uS.x+uU*vQ.y/uS.y);float y=d.y;
vec3 c=mix(vec3(.30,.13,.50),vec3(.085,.045,.27),smoothstep(-.1,.75,y));c=mix(c,vec3(.62,.27,.62),smoothstep(.25,-.65,y)*.8);
float a=fb(d*2.6+vec3(0.,uT*.012,20.)),b=fb(d*4.2+vec3(31.,3.,uT*.02));
c+=vec3(.95,.32,.62)*pow(smoothstep(.42,.85,a),1.5)*.55;c+=vec3(.22,.55,.95)*pow(smoothstep(.45,.88,b),1.5)*.5;
c*=uDim;c+=vec3(1.,.55,.75)*uGlow*exp(-3.*dot(vQ,vQ));gl_FragColor=vec4(c,1.);}`;
const F_BLIT=`precision mediump float;varying vec2 vQ;uniform sampler2D uX;void main(){float r=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5);gl_FragColor=vec4(texture2D(uX,vQ*.5+.5).rgb+(r-.5)/170.,1.);}`;
const V_PT=CAM+`attribute vec3 aP,aC;attribute vec4 aX;uniform float uT,uBoost,uSz,uSpin;uniform vec3 uCg;varying vec3 vC;varying float vT;
void main(){vec3 p=aP;if(uSpin!=0.){vec3 q=p-uCg;float c=cos(uSpin),s=sin(uSpin);p=uCg+vec3(q.x*c-q.z*s,q.y,q.x*s+q.z*c);}
p+=uR*aX.x+uU*aX.y;vec4 g=proj(p);gl_Position=g;vT=floor(fract(aX.w)*4.);float ph=floor(aX.w)*.37;
float z=aX.z*uSz*uS.y*uH*.5/max(g.w,.01);float tw=.72+.28*sin(uT*(1.3+fract(ph)*2.)+ph*6.);
float k=smoothstep(.6,5.,g.w);if(vT>1.5)k*=mix(.1,1.,smoothstep(14.,60.,g.w));
gl_PointSize=clamp(z,1.6,vT>1.5?300.:90.);vC=aC*uBoost*tw*k*min(1.,z/1.6);if(g.w<.6)gl_Position=vec4(9.,9.,9.,1.);}`;
// 書いた字の粒：aH はじめの場所 → はじける → aL（ならび）で字にもどる → aD（自分の星の場所）へ
const V_LT=CAM+`attribute vec3 aH,aC,aL,aD;attribute vec4 aN;attribute vec2 aG;uniform float uIg,uB,uG,uD,uTS,uGS,uT,uA,uSz;uniform vec3 uTg;varying vec3 vC;varying float vT;
void main(){float lit=smoothstep(aL.z,aL.z+.02,uIg),hot=lit*smoothstep(.09,0.,uIg-aL.z);
float a=aN.x*6.2832,c=aN.y*2.-1.,s=sqrt(1.-c*c);vec3 d=vec3(cos(a)*s,sin(a)*s,c);
float b=1.-clamp(uB-aL.z*.5,0.,1.);b=1.-b*b*b;
vec3 p=aH+d*lit*.1*sin(uT*5.+aN.w*40.);p+=d*b*(7.+34.*aN.z*aN.z);
float g=smoothstep(aN.w*.3,.68+aN.w*.32,uG);vec3 q=uTg+uR*aL.x*uTS+uU*aL.y*uTS;
float w=sin(3.1416*g),h=g*9.+a;p=mix(p,q,g)+vec3(cos(h),sin(h),0.)*w*(3.+13.*aN.z);
float f=smoothstep(aL.z*.45+aN.w*.1,aL.z*.45+.45+aN.w*.1,uD);vec3 r=aD+(uR*aG.x+uU*aG.y)*uGS;p=mix(p,r,f)+d*sin(3.1416*f)*5.*aN.z;
vec4 o=proj(p);gl_Position=o;vT=aN.y>.86?1.:0.;float sz=mix((mix(.55,.14,g)+hot*1.5+(vT*.9)*b*(1.-g*.7))*uSz,.4,f);
float z=sz*uS.y*uH*.5/max(o.w,.01);gl_PointSize=clamp(z,1.6,80.);
vC=mix(aC,vec3(1.,.95,.8),hot*.8)*(.12+.88*lit+hot*3.)*mix(.32,.85,clamp(b*1.6*(1.-g),0.,1.))*uA*smoothstep(.4,4.,o.w)*(.8+.2*sin(uT*7.+aN.w*50.));if(o.w<.4)gl_Position=vec4(9.,9.,9.,1.);}`;
const V_LN=CAM+`attribute vec3 aA,aB,aC;attribute vec3 aS;uniform float uK,uW,uA,uSeq;varying vec3 vC;varying float vX;
void main(){float k=uSeq>.5?clamp(uK-aS.z,0.,1.):uK;vec4 a=proj(aA),b=proj(aA+(aB-aA)*k);vec4 p=aS.y<.5?a:b;
vec2 n=b.xy/max(b.w,.1)-a.xy/max(a.w,.1);n.x*=uS.y/uS.x;n=length(n)>1e-5?normalize(n):vec2(1.,0.);vec2 o=vec2(-n.y,n.x)*aS.x*uW;o.x*=uS.x/uS.y;
p.xy+=o*(uSeq>.5?p.w*.02:uS.y);gl_Position=p;vX=aS.x;vC=aC*uA*(uSeq>.5?step(.001,k):1.-aS.y)*smoothstep(1.,8.,min(a.w,b.w));if(min(a.w,b.w)<1.)gl_Position=vec4(9.,9.,9.,1.);}`;
const F_LN=`precision mediump float;varying vec3 vC;varying float vX;void main(){float e=1.-abs(vX);gl_FragColor=vec4(vC*e*e*1.4,1.);}`;

let G=null;const MODEL={}; // お手本の字は1回だけ計算
function open(O){
  if(G)G.close();
  const root=document.createElement('div');root.id='gg';
  root.innerHTML=`<style>${CSS}</style><canvas></canvas><div id="ggMsg" role="status"></div><div id="ggSkip">タップで とばす</div><div id="ggBar"><div id="ggHint"></div><div><button id="ggBack" hidden>もどる</button><button id="ggSecret">ひみつを みる</button><button id="ggPic">ほかの えに する</button><button id="ggRe">もういちど とばす</button><button class="go" id="ggEnd">おわる</button></div></div>`;
  document.body.append(root);const $=i=>root.querySelector('#'+i),cv=root.querySelector('canvas');
  let raf=0,dead=false;
  const close=()=>{if(dead)return;dead=true;cancelAnimationFrame(raf);root.remove();G=null;if(gl){const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}if(O.close)O.close()};
  $('ggEnd').onclick=close;
  const gl=cv.getContext('webgl',{alpha:false,antialias:false});
  const say=t=>{const m=$('ggMsg');if(t){if(m.textContent!==t||!m.classList.contains('on')){m.textContent=t;m.classList.add('on')}}else m.classList.remove('on')};
  const fail=()=>{root.className='orbit';for(const i of ['ggBack','ggSecret','ggPic','ggRe'])$(i).hidden=true;say('100てん おめでとう！ この iPadでは ほしを うつせませんでした')};
  G={close};
  if(!gl){fail();return G}
  try{main()}catch(e){console.error(e);fail()}
  return G;

function main(){
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},gauss=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
  function prog(v,f){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    const o={p,u:{},a:[]};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;o.u[n]=gl.getUniformLocation(p,n)}
    for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i++){const n=gl.getActiveAttrib(p,i).name;o.a.push([n,gl.getAttribLocation(p,n)])}return o}
  const pSky=prog(QUAD,F_SKY),pBlit=prog(QUAD,F_BLIT),pPt=prog(V_PT,SPR),pLt=prog(V_LT,SPR),pLn=prog(V_LN,F_LN);
  const up=(b,d)=>{gl.bindBuffer(gl.ARRAY_BUFFER,b.id);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);b.n=d.length/b.st};
  const mk=(lay,data)=>{const b={id:gl.createBuffer(),lay,st:Object.values(lay).reduce((a,x)=>a+x,0),n:0};up(b,data);return b};
  function use(P,b,U){gl.useProgram(P.p);gl.bindBuffer(gl.ARRAY_BUFFER,b.id);let o=0;const off={};for(const n in b.lay){off[n]=o;o+=b.lay[n]}
    for(let i=0;i<8;i++)gl.disableVertexAttribArray(i);
    for(const [n,l] of P.a){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,b.lay[n],gl.FLOAT,false,b.st*4,off[n]*4)}
    for(const n in U){const l=P.u[n],v=U[n];if(l==null)continue;if(typeof v==='number')gl.uniform1f(l,v);else gl['uniform'+v.length+'fv'](l,v)}}
  const LP={aP:3,aC:3,aX:4},LL={aA:3,aB:3,aC:3,aS:3};
  const ty=t=>Math.floor(rnd()*60)+t/4+.05; // 整数＝またたきのずれ、小数＝形
  const quad=mk({aQ:2},[-1,-1,3,-1,-1,3]);
  /* 銀河 */
  const CG=[0,0,-400],RV={yaw:0,pitch:.3,dist:150},GS=7;
  const orbEye=o=>V.add(o.f,[Math.sin(o.yaw)*Math.cos(o.pitch),Math.sin(o.pitch),Math.cos(o.yaw)*Math.cos(o.pitch)],o.dist);
  function basis(e,look,roll=0){const F=V.nrm(V.add(look,e,-1));let R=V.nrm(V.cross(F,[0,1,0])),U=V.cross(R,F);if(roll){const c=Math.cos(roll),s=Math.sin(roll);[R,U]=[V.add(R.map(x=>x*c),U,s),V.add(U.map(x=>x*c),R,-s)]}return {E:e,F,R,U}}
  const rE=orbEye({...RV,f:CG}),rB=basis(rE,CG);
  // 絵の上の点を、見る点からの線にそって前後にばらす（ほかの向きからは、ただの星に見える）
  const spread=(p,k)=>V.add(rE,V.add(V.add(V.add(CG,rB.R,(p[0]-50)*.92),rB.U,(50-p[1])*.92),rE,-1),k);
  let d=[];
  for(let i=0;i<1700;i++){const v=V.nrm([gauss(),gauss(),gauss()]);d.push(...V.add(CG,v,700),...V.mix([1,1,1],pal(rnd()),.4).map(x=>x*(.35+rnd()*.7)),0,0,1.5+rnd()**5*9,ty(rnd()>.93?1:0))}
  const bSky=mk(LP,d);d=[];
  for(let i=0;i<9000;i++){const r=6+150*Math.pow(rnd(),.72),arm=Math.floor(rnd()*3)*2.0944,a=arm-r*.034+gauss()*(.55-.15*r/150),t=r/155,c=V.mix(V.mix([1,.82,.75],[1,.45,.78],cl(t*2)),[.5,.65,1],cl(t*1.6-.6));
    d.push(CG[0]+Math.cos(a)*r,CG[1]-14+gauss()*(9-6*t),CG[2]+Math.sin(a)*r,...c.map(x=>x*(.5+rnd()*.7)),0,0,.8+rnd()**4*3,ty(rnd()>.96?1:0))}
  for(let i=0;i<26;i++){const r=i<6?i*2:20+rnd()*110,a=rnd()*6.28;d.push(Math.cos(a)*r,-14,CG[2]+Math.sin(a)*r,...(i<6?[.62,.36,.36]:V.mix([.14,.05,.13],[.04,.09,.18],rnd())),0,0,i<6?46:60+rnd()*40,ty(2))}
  const bGal=mk(LP,d);
  const quadLine=(o,a,b,c,z)=>{for(const [s,e] of [[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])o.push(...a,...b,...c,s,e,z)};
  d=[];for(let i=0;i<620;i++){const a=rnd()*6.28,r=7+rnd()**1.5*75,z=30-rnd()*420,x=Math.cos(a)*r,y=Math.sin(a)*r;quadLine(d,[x,y,z],[x,y,z-34-rnd()*40],pal(rnd()),0)}
  const bWarp=mk(LL,d),bPic=mk(LP,[]),bHL=mk(LL,[]),bGly=mk(LP,[]),bOld=mk(LP,[]),bLet=mk({aH:3,aC:3,aN:4,aL:3,aD:3,aG:2},[]),bFl=mk(LP,[0,0,0,1,.8,.85,0,0,1,1.3]);

  /* 字の線：u（0〜1）を書いた順にたどると、その場所（まんなかが0、上が＋）になる */
  function pathOf(S){const seg=[];let L=0;for(const s of S)for(let i=0;i<Math.max(1,s.length-1);i++){const a=s[i],b=s[i+1]||s[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||.004;seg.push([a,b,L,l]);L+=l}
    return u=>{const x=u*L;let lo=0,hi=seg.length-1;while(lo<hi){const m=(lo+hi+1)>>1;seg[m][2]<=x?lo=m:hi=m-1}const [a,b,o,l]=seg[lo],t=cl((x-o)/l);return [mix(a[0],b[0],t)-.5,.5-mix(a[1],b[1],t)]}}
  function fontOf(k){const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d',{willReadFrequently:true});x.font='600 84px KleeApp,"YuKyokasho",serif';x.textAlign='center';x.textBaseline='middle';x.fillText(k,48,50);const D=x.getImageData(0,0,96,96).data,a=[];for(let i=0;i<9216;i++)if(D[i*4+3]>120)a.push([(i%96)/96-.5,.5-Math.floor(i/96)/96]);a.sort((p,q)=>p[0]-q[0]);return u=>a.length?a[Math.min(a.length-1,Math.floor(u*a.length))]:[0,0]}
  const letterAt=l=>{if(l.at)return l.at;if(l.s&&l.s.length)return l.at=pathOf(l.s);return l.at=MODEL[l.k]||(MODEL[l.k]=modelOf(l.k))};
  const modelOf=k=>{const l={k},so=(window.KANJI_STROKES||{})[k];return so?pathOf(so.p.map(p=>pathPts(p,4).map(q=>[q[0]/109,q[1]/109]))):fontOf(l.k)};

  /* いまの100点（絵のりんかくに並ぶ字）と、これまでの字（銀河にちらばる） */
  let set=null,pic=null,stars=[],HL=1,near=-1;
  function glyphs(buf,arr){const n=arr.length,o=[];arr.forEach(s=>{const at=letterAt(s.l),m=s.i===near||s.now?320:Math.round(cl(30000/n,50,240)),b=s.now?.6:.42;
      for(let j=0;j<m;j++){const u=j/m,p=at(u);o.push(...s.P,...pal(u).map(x=>x*b),(p[0]+gauss()*.012)*GS,(p[1]+gauss()*.012)*GS,s.now?.4:.36,ty(j%23===0?1:0))}
      o.push(...s.P,...(s.now?[1,.62,.34]:[.5,.45,.8]),0,0,s.now?26:14,ty(2),...s.P,...(s.now?[1,.9,.75]:[.8,.8,1]),0,GS*.7,s.now?6:2.5,ty(1))});up(buf,o)}
  const glyAll=()=>{glyphs(bGly,stars.filter(s=>s.now));glyphs(bOld,stars.filter(s=>!s.now))};
  function setPic(id){
    set=O.sets.find(s=>s.id===id)||O.sets[O.sets.length-1];pic=PICS[Math.max(0,set.p)%PICS.length];seed=11+set.p;near=-1;stars=[];
    const n=set.L.length,out=pathPts(pic.o,2.2),M=out.length-1,KD=[...Array(n)].map((_,i)=>.62+.85*((i*.618+rnd()*.2)%1)),kd=u=>{const f=u*n,i=Math.floor(f)%n;return mix(KD[i],KD[(i+1)%n],f%1)};
    set.L.forEach((l,i)=>stars.push({l,now:true,d:set.d,P:spread(out[Math.round(i/n*M)],KD[i])}));
    let j=0;O.sets.forEach(s=>{if(s!==set)s.L.forEach(l=>{const a=j*2.39996,r=42+98*Math.sqrt((j*.7548777+.3)%1),y=((j*.5698403)%1-.5)*34;stars.push({l,d:s.d,P:[CG[0]+Math.cos(a)*r,CG[1]-10+y,CG[2]+Math.sin(a)*r]});j++})});
    stars.forEach((s,i)=>s.i=i);glyAll();
    const c1=PAL[pic.c[0]],c2=V.mix(PAL[pic.c[1]],[1,1,1],.25),o=[],ex=pic.x.map(x=>pathPts(x,1.6));
    const put=(p,k,c,z)=>o.push(...spread(p,k),...c,0,0,z*k,ty(rnd()>.93?1:0));
    for(let i=0;i<2100;i++){const u=rnd(),q=out[Math.floor(u*M)],e=out[Math.floor(u*M)+1],t=rnd();put([mix(q[0],e[0],t)+gauss()*1.1,mix(q[1],e[1],t)+gauss()*1.1],.5+rnd()*1.15,V.mix(V.mix(c1,[1,1,1],.2),c2,rnd()),.55+rnd()**3*1.3)}
    ex.forEach(E=>{for(let i=0;i<E.length*9;i++){const q=E[Math.floor(rnd()*E.length)];put([q[0]+gauss()*.8,q[1]+gauss()*.8],.5+rnd()*1.15,V.mix(c2,[1,1,1],.4),.6+rnd()**3)}});
    const x=document.createElement('canvas').getContext('2d'),P2=new Path2D(pic.o);for(let i=0,g=0;i<2500&&g<20000;g++){const p=[rnd()*100,rnd()*100];if(!x.isPointInPath(P2,...p))continue;i++;put(p,.5+rnd()*1.15,V.mix(c1,c2,rnd()*.4).map(v=>v*.5),.5+rnd()**3*1.2)}
    up(bPic,o);
    const h=[];let z=0;for(let i=0;i<M;i++,z++)quadLine(h,spread(out[i],kd(i/M)),spread(out[i+1],kd((i+1)/M)),V.mix(c1,c2,.5+.5*Math.sin(i*.3)).map(v=>v*.9+.1),z*60/M);
    ex.forEach(E=>{const k=.8+rnd()*.4;for(let i=0;i<E.length-1;i++)quadLine(h,spread(E[i],k),spread(E[i+1],k),c2,60+i*12/E.length)});
    HL=73;up(bHL,h);
  }

  /* 演出 */
  const D0=40,TAN=Math.tan(25*Math.PI/180),tgt=V.add(CG,[0,42,60]),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let mode='orbit',T=0,time=0,W=1,H=1,q=Math.min(2,devicePixelRatio||1),TS=1,cam=basis([0,0,D0],[0,0,0]);
  let orb={f:CG,yaw:1.5,pitch:.5,dist:178},an=null,vel=[0,0],found=false,hl=0,boost=.4;
  const lens=(k=1)=>{const t=TAN*k,a=W/H;return a>1?[1/(t*a),1/t]:[1/t,a/t]};
  function start(){
    size();const S=lens(),n=set.L.length,hx=10/S[0]*.86,hy=10/S[1]*.62;let best=null;
    for(let c=1;c<=n;c++){const r=Math.ceil(n/c),t=Math.min(2*hx/c,2*hy/r);if(!best||t>best.t+1e-6)best={c,r,t}}
    TS=Math.min(best.t,5.4);const o=[],m=Math.round(cl(16000/n,800,2600));
    set.L.forEach((l,i)=>{const at=letterAt(l),row=Math.floor(i/best.c),inRow=row===best.r-1?n-best.c*(best.r-1):best.c,cx=i%best.c-(inRow-1)/2,cy=(best.r-1)/2-row;
      for(let j=0;j<m;j++){const u=rnd(),p=at(u),x=p[0]+gauss()*.016,y=p[1]+gauss()*.016,ax=cx+x*.86,ay=cy+y*.86;o.push(ax*TS*4,ay*TS*4,0,...pal(u),rnd(),rnd(),rnd(),rnd(),ax,ay,(i+u)/n,...stars[i].P,x,y)}});
    up(bLet,o);near=-1;found=false;hl=0;an=null;vel=[0,0];say('');T=calm?7.4:0;mode='show';root.className='show'}
  function toOrbit(){orb={f:CG,yaw:1.5,pitch:.5,dist:178};found=false;near=-1;an=null;mode='orbit';root.className='orbit';hint();if(O.done)O.done(set.id)}
  function hint(){const n=stars.length,s=stars[near],pics=O.sets.filter(x=>x.p>=0).length;
    $('ggHint').textContent=s?`${s.d}に 100てんを とった ときの じだよ`:found?'ほかの むきに まわすと、また ばらばらの ほしに なるよ':`きみの ほし ${n}こ。ゆびで まわして、かくれた えを さがしてね`;
    $('ggBack').hidden=!s;$('ggSecret').hidden=!!s||found;$('ggPic').hidden=!!s||pics<2;$('ggRe').hidden=!!s}
  const go=(to,dur,cb)=>{orb.yaw=Math.atan2(Math.sin(orb.yaw),Math.cos(orb.yaw));an={a:{...orb},b:{...orb,...to},t:0,dur,cb};vel=[0,0]};
  $('ggSecret').onclick=()=>go({...RV,f:CG},3.2);
  $('ggBack').onclick=()=>{near=-1;say('');go({f:CG,dist:178,pitch:.5},1.8);hint()};
  $('ggRe').onclick=start;
  $('ggPic').onclick=()=>{const a=O.sets.filter(x=>x.p>=0),i=a.indexOf(set);setPic(a[(i-1+a.length)%a.length].id);found=false;hl=0;say('');go({f:CG,yaw:1.5,dist:178,pitch:.5},1.2);hint()};
  const pt=new Map();let moved=0,pd=0;
  cv.onpointerdown=e=>{if(mode==='show'){if(T<.5)return;if(T<7.4)T=7.4;else if(T<9.2)T=9.2;return}pt.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch(_){}moved=0;pd=0;if(an&&!an.cb)an=null};
  cv.onpointermove=e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
    if(pt.size>1){const [a,b]=[...pt.values()],l=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)orb.dist=cl(orb.dist*pd/l,near<0?70:7,230);pd=l;return}
    const k=4/Math.min(innerWidth,innerHeight);vel=[-dx*k,dy*k];orb.yaw+=vel[0];orb.pitch=cl(orb.pitch+vel[1],-1.2,1.35)};
  cv.onpointerup=cv.onpointercancel=e=>{if(!pt.delete(e.pointerId))return;pd=0;if(moved>8||e.type==='pointercancel')return;vel=[0,0];
    const c=cam,S=lens();let b=-1,m=60;stars.forEach((s,i)=>{const r=V.add(s.P,c.E,-1),z=V.dot(r,c.F);if(z<1)return;const x=(V.dot(r,c.R)*S[0]/z*.5+.5)*innerWidth,y=(.5-V.dot(r,c.U)*S[1]/z*.5)*innerHeight,l=Math.hypot(x-e.clientX,y-e.clientY)+(s.now?0:12);if(l<m){m=l;b=i}});
    if(b>=0&&b!==near){near=b;found=false;say('');if(!stars[b].now)glyAll();go({f:stars[b].P,dist:11,pitch:.05},1.9,()=>say(`「${stars[b].l.k}」の ほし`));hint()}};
  cv.onwheel=e=>{if(mode==='orbit')orb.dist=cl(orb.dist*Math.exp(e.deltaY*.001),near<0?70:7,230)};
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!dead)close()});

  /* 1コマ描く */
  const fbo=gl.createFramebuffer(),tex=gl.createTexture();let fw=0,fh=0;
  function size(){const w=Math.round(innerWidth*q),h=Math.round(innerHeight*q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}W=w;H=h;const a=Math.max(2,w>>2),b=Math.max(2,h>>2);if(a!==fw||b!==fh){fw=a;fh=b;gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,fw,fh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null)}}
  function step(dt){
    time+=dt;if(mode==='show'){T+=dt;
      if(T<3)say('100てん！');else if(T<7.2)say('');else if(T<10.6)say(`きみの じが ${set.L.length}こ ほしに なったよ！`);else say('');
      if(T>=12.9)toOrbit();return}
    if(an){an.t=Math.min(1,an.t+dt/an.dur);const k=io(an.t);for(const n of ['yaw','pitch'])orb[n]=mix(an.a[n],an.b[n],k);orb.dist=Math.exp(mix(Math.log(an.a.dist),Math.log(an.b.dist),k));orb.f=V.mix(an.a.f,an.b.f,k);if(an.t>=1){const c=an.cb;an=null;c&&c()}}
    else if(!pt.size){orb.yaw+=vel[0];orb.pitch=cl(orb.pitch+vel[1],-1.2,1.35);const f=Math.pow(.05,dt);vel=vel.map(v=>v*f);if(!found&&near<0&&!calm)orb.yaw+=dt*.035}
    const y=Math.atan2(Math.sin(orb.yaw),Math.cos(orb.yaw)),off=Math.hypot(y,orb.pitch-RV.pitch);
    if(near<0){boost=mix(.4,1.5,1-ss(.03,.75,off));if(!found&&off<.13&&Math.hypot(...vel)<.03&&!pt.size&&(!an||an.t>.97)){found=true;hl=0;go({...RV,f:CG},.7,()=>say(`みつけた！ ばらばらの ほしが ${pic.n}に なった！`));hint()}
      if(found&&off>.3){found=false;say('');hint()}}
    else boost=.4;
    hl=found?Math.min(HL,hl+dt*40):Math.max(0,hl-dt*110)}
  function render(){
    size();let S=lens(),let_=null,warp=0,glow=0,fl=null,gly=1;const dim=mode==='orbit'?.5:mix(.85,.5,ss(3,9.5,T));
    if(mode==='orbit')cam=basis(orbEye(orb),orb.f);
    else{
      const a=cl((T-3.6)/3.7),f=io(a),sp=Math.pow(Math.sin(Math.PI*a),1.5),rec=ss(2.9,3.5,T)*(1-ss(3.6,4.2,T))*5;
      const e2=V.add(tgt,[0,0,10]),z=mix(D0,e2[2],f)+rec,toT=ss(0,e2[2]+30,z);
      const e=[e2[0]*toT+Math.sin(a*6.28)*9*sp,e2[1]*toT+Math.sin(a*3.14)*7*sp,z];
      cam=basis(e,V.mix([e[0],e[1],e[2]-60],tgt,ss(.45,.95,a)),calm?0:Math.sin(a*6.28)*.42*sp);S=lens(1+.42*sp);warp=sp;
      if(T>9.2){const k=io(cl((T-9.2)/3.6));cam=basis(orbEye({f:V.mix(tgt,CG,k),yaw:1.5*k,pitch:.5*k,dist:Math.exp(mix(Math.log(10),Math.log(178),k))}),V.mix(tgt,CG,k))}
      glow=(T>3.3?Math.exp(-(T-3.3)*3.5):0)*.6+(T>7?Math.exp(-Math.pow((T-7.35)*3,2)):0)*.3;
      gly=ss(11.7,12.7,T);
      let_={uIg:T/2.7*1.12,uB:Math.max(0,(T-3.1)/1.1),uG:cl((T-3.6)/2.9*.8+(T>5.1?(T-5.1)/9:0)),uD:cl((T-9.2)/3),uTS:TS,uGS:GS,uA:1-ss(12,12.85,T),uSz:cl(TS/5.4,.3,1)*1.25};
      if(T>6.9&&T<9.2)fl=[tgt,30*Math.exp(-Math.pow((T-7.4)*2.2,2))+.01,.7]}
    const C={uE:cam.E,uR:cam.R,uU:cam.U,uF:cam.F,uS:S,uH:H,uT:time,uCg:CG,uSpin:0,uSz:1,uBoost:1};
    gl.disable(gl.BLEND);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,fw,fh);use(pSky,quad,{...C,uGlow:glow,uDim:dim});gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);use(pBlit,quad,{});gl.bindTexture(gl.TEXTURE_2D,tex);gl.drawArrays(gl.TRIANGLES,0,3);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
    const pts=(b,o)=>{if(!b.n)return;use(pPt,b,{...C,...o});gl.drawArrays(gl.POINTS,0,b.n)};
    const al=mode==='orbit'?cl((boost-.4)/1.1):0,hk=Math.min(1,hl/60);
    pts(bSky,{});const gz=mode==='show'?ss(3.2,4.6,T):1;if(gz>0)pts(bGal,{uSpin:time*.02+.001,uBoost:gz*mix(1,.3,al)});
    pts(bPic,{uBoost:gz*boost*(1+.15*Math.sin(time*3)*al+hk*(.7+.35*Math.pow(Math.max(0,Math.sin(time*3.6)),6))),uSz:1+hk*.35});
    if(warp>.01){use(pLn,bWarp,{...C,uK:warp*2.2,uW:.09,uA:warp*.9,uSeq:0});gl.drawArrays(gl.TRIANGLES,0,bWarp.n)}
    if(hl>0){use(pLn,bHL,{...C,uK:hl,uW:.32,uA:.95+.25*Math.sin(time*3),uSeq:1});gl.drawArrays(gl.TRIANGLES,0,bHL.n)}
    pts(bOld,{uBoost:gz*mix(1,.22,al)});if(gly>0)pts(bGly,{uBoost:gly*(1+al*.25)});
    if(let_){use(pLt,bLet,{...C,...let_,uTg:tgt});gl.drawArrays(gl.POINTS,0,bLet.n)}
    if(fl){up(bFl,[...fl[0],1,.8,.88,0,0,fl[1],1.55]);pts(bFl,{uBoost:fl[2]})}}
  let last=0,slow=0,cnt=0;
  function loop(n){if(dead)return;raf=requestAnimationFrame(loop);if(G.held)return;const raw=last?n-last:16;last=n;step(Math.min(.12,raw/1000));render();
    if(raw<200){slow+=raw;if(++cnt===40){if(slow/cnt>25&&q>.75)q=Math.max(.75,q*.8);slow=cnt=0}}} // 重い端末では、こまかさを自動で下げる
  setPic(O.show);Object.assign(G,{step,render,start,setPic,cv,s:()=>({mode,T,q,orb,found,near,pic:pic.n,stars})});
  if(O.play)start();else{root.className='orbit';hint()}
  raf=requestAnimationFrame(loop);
}
}
return {open,PICS};
})();
