/* make_gohoubi.py で作ったファイル。直接直さない */
/* 練習した日に育つ生き物（otameshi/build_pet.py で作る。直すときは otameshi の元ファイルを直して作り直す） */
(()=>{
const TAU=Math.PI*2,LAST=12;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const back=x=>{x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x},R=(a=1,b=0)=>b+Math.random()*(a-b);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1;
const AGE=[0,0,0,0,.08,.16,.24,.46,.53,.6,.67,.74,1];
const OUT='#a0625c',WHT='#fffaf3',PNK='#ff9fb8';
const E=(c,x,y,rx,ry,f,rot=0,st)=>{c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.stroke()}};
const lg=(c,y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
function heart(c,x,y,s,f){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,.9);c.bezierCurveTo(-1.5,-.1,-.8,-1.1,0,-.4);c.bezierCurveTo(.8,-1.1,1.5,-.1,0,.9);c.fillStyle=f;c.fill();c.restore()}
function star(c,x,y,s,f,r=0){c.save();c.translate(x,y);c.rotate(r);c.beginPath();for(let i=0;i<10;i++){const q=i%2?s*.48:s,a=i*Math.PI/5-Math.PI/2;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.lineJoin='round';c.fillStyle=c.strokeStyle=f;c.lineWidth=s*.3;c.stroke();c.fill();c.restore()}
function ink(c,st,s,w,col){c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';for(const a of st){c.beginPath();a.forEach((p,i)=>c.lineTo(p[0]*s,p[1]*s+(a.length<2?.1:0)));if(a.length<2)c.lineTo(a[0][0]*s+.1,a[0][1]*s);c.stroke()}c.restore()}
// 書いた字の クッキー
function cookie(c,x,y,r,st,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle='#c98242';c.beginPath();for(let i=0;i<14;i++){const a=i*TAU/14;c.moveTo(0,0);c.arc(Math.cos(a)*r*.9,Math.sin(a)*r*.9,r*.17,0,TAU)}c.fill();E(c,0,0,r*.95,r*.95,'#eab06c');E(c,0,0,r*.8,r*.8,'#fff3f7');c.translate(-r*.62,-r*.62);ink(c,st,r*1.24,r*.13,'#e8457f');c.restore()}

/* ---- はこ（たまごから うまれると誤解しないよう、「はこに かくれていた」お話にする） ---- */
const BW=90,BH=128,BOX=[['#fff1b8','#ffd873','#ff7fab'],['#d3e6ff','#9fc6fb','#ffffff'],['#d2f5e2','#94dfba','#ffb84d'],['#ffd9e8','#ff9fc3','#ffffff'],['#e6dcff','#bda6f5','#ffd75e'],['#ffe0c7','#ffb584','#5fb4e8']];
function box(c,pal=0,part=0){const Q=BOX[pal];c.save();c.lineWidth=4;c.lineJoin='round';c.strokeStyle=OUT;
  if(part!==2){const b=()=>{c.beginPath();c.moveTo(-BW,-BH);c.lineTo(BW,-BH);c.lineTo(BW-7,-10);c.quadraticCurveTo(BW-8,0,BW-20,0);c.lineTo(-BW+20,0);c.quadraticCurveTo(-BW+8,0,-BW+7,-10);c.closePath()};
    b();c.fillStyle=lg(c,-BH,0,Q[0],Q[1]);c.fill();c.save();c.clip();for(const [x,y,z] of [[-58,-92,10],[-40,-34,13],[56,-88,13],[46,-30,10],[-72,-16,8]])heart(c,x,y,z,'#ffffffbb');c.fillStyle=Q[2];c.fillRect(-15,-BH,30,BH);c.fillStyle='#8a405022';c.fillRect(-100,-BH,200,14);c.restore();b();c.stroke()}
  if(part!==1){const y=-BH;c.fillStyle=lg(c,y-34,y,Q[0],Q[1]);c.beginPath();c.roundRect(-BW-9,y-32,BW*2+18,36,9);c.fill();c.fillStyle=Q[2];c.fillRect(-15,y-32,30,36);c.beginPath();c.roundRect(-BW-9,y-32,BW*2+18,36,9);c.stroke();
    c.fillStyle=Q[2];for(const q of [-1,1]){c.beginPath();c.moveTo(0,y-34);c.bezierCurveTo(q*10,y-80,q*66,y-84,q*56,y-50);c.bezierCurveTo(q*52,y-32,q*20,y-32,0,y-34);c.fill();c.stroke()}E(c,0,y-38,12,11,Q[2],0,OUT)}
  c.restore()}
// ふたが すこし あいて、だれかの 目が のぞく
function peek(c,k,g,eye,bx,ir){const up=k*30;if(k>0){c.fillStyle=g?`rgb(${L(74,255,g)},${L(44,240,g)},${L(66,170,g)})`:'#4a2c42';c.fillRect(-BW+3,-BH-up-4,BW*2-6,up+10);
    if(k>.5)for(const q of [-1,1]){c.save();c.translate(q*27,-BH-up*.42);c.scale(1,Math.max(.08,eye));E(c,0,0,14,13,'#fff');E(c,0,0,12.5,12,ir);E(c,0,1,7,9.5,'#2f1830');E(c,-4,-4,4,4,'#fff');c.restore()}}
  box(c,bx,1);c.save();c.translate(0,-up);c.rotate(-k*.035);box(c,bx,2);c.restore()}

/* ---- 生き物（a：0＝赤ちゃん 1＝おとな、v：色ちがい） ---- */
const SP={
 cat:{nm:'ねこ',ir:['#6d5bd0','#6fd0f5'],s:[.8,1.02],bh:[54,142],bw:[58,74],hw:[92,96],hh:[78,80],
  five:'しっぽを ふれるように なった！',purr:'ごろごろ… うれしいな',tilt:'にゃあ？',pal:[{m:'#ffb877',l:'#ffc68f',d:'#f59a55',w:'#fffaf3',i:'#ffc2cf'},{m:'#b4b8cc',l:'#c9ccdc',d:'#8f95b0',w:'#fffdfb',i:'#ffc8d6'}]},
 rabbit:{nm:'うさぎ',ir:['#8a3f66','#f29ab8'],s:[.78,.98],bh:[50,108],bw:[58,76],hw:[88,90],hh:[76,78],
  five:'おみみを ぴこぴこ できるように なった！',purr:'ぷうぷう… うれしいな',tilt:'おみみ、ぴこっ？',pal:[{m:'#f0c79c',l:'#f8dcbd',d:'#dba673',w:'#fffaf3',i:'#ffc2cf'},{m:'#ffe9ef',l:'#fffafb',d:'#ffc9d8',w:'#ffffff',i:'#ffafc6'}]},
 penguin:{nm:'ペンギン',ir:['#3c5fb0','#79c8f2'],s:[.8,1.02],bh:[56,116],bw:[64,84],hw:[86,88],hh:[76,76],
  five:'はねを ぱたぱた できるように なった！',purr:'ぱたぱた… うれしいな',tilt:'ぴい？',pal:[{m:'#5d86c9',l:'#7ba2dd',b:'#a9c0dc',d:'#4469a8',w:'#ffffff',f:'#ffac4a'},{m:'#ee8fb3',l:'#f8aec8',b:'#f7c6d7',d:'#d46c96',w:'#ffffff',f:'#ffb95e'}]},
 hamster:{nm:'ハムスター',ir:['#4c2f52','#a77fc0'],s:[.76,.98],bh:[46,86],bw:[64,94],hw:[96,104],hh:[76,82],
  five:'ほっぺを ぷくっと できるように なった！',purr:'もぐもぐ… うれしいな',tilt:'ちゅ？',pal:[{m:'#f6b765',l:'#fbcd8c',d:'#d98f3d',w:'#fffaf3',i:'#ffb9c6'},{m:'#c3bdd0',l:'#d8d3e2',d:'#9a93ad',w:'#fffdff',i:'#ffc3d2'}]},
 unicorn:{nm:'ユニコーン',ir:['#8a4fd0','#f79ad8'],s:[.78,.97],bh:[56,140],bw:[56,72],hw:[86,86],hh:[80,82],
  five:'つのが きらきら してきた！',purr:'きらきら… うれしいな',tilt:'ひひーん？',pal:[{m:'#fffafd',l:'#ffeaf4',d:'#f5cfe2',w:'#fffafd',i:'#ffcfe0',h:'#c9a8f0',mn:['#ff9fc6','#c6a4f7','#8fd3f5','#ffd978']},{m:'#e9e2ff',l:'#f6f2ff',d:'#cfc2f5',w:'#f4efff',i:'#ffd3ea',h:'#ffb6d4',mn:['#7fd8d2','#8fb4ff','#ffb0d8','#fff0a0']}]},
 dragon:{nm:'ドラゴン',ir:['#c25a1e','#ffd25a'],s:[.8,.99],bh:[56,132],bw:[60,80],hw:[92,94],hh:[76,78],
  five:'ちいさな はねを ぱたぱた できた！',purr:'ぐるぐる… うれしいな',tilt:'がお？',pal:[{m:'#86d8ac',l:'#aee8c8',d:'#58b98a',w:'#fff6cf',x:'#ffc56b',hn:'#fff0c2'},{m:'#b9a0f0',l:'#d2c2f8',d:'#9478d8',w:'#fff1f6',x:'#ff9fc6',hn:'#fff0c2'}]}};
const IDS=['cat','rabbit','penguin','hamster','unicorn','dragon'];
const mixc=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return `rgb(${x.map((n,i)=>Math.round(L(n,y[i],cl(t)))).join(',')})`};
const dim=(id,a)=>{const M=SP[id],o={};for(const k of ['s','bh','bw','hw','hh'])o[k]=L(M[k][0],M[k][1],a);return o};
const mouthAt=(id,a)=>{const d=dim(id,a);return (d.bh+.18*d.hh)*d.s};
const liftOf=id=>{const d=dim(id,0);return BH-2-(d.bh-.24*d.hh)*d.s};

function pet(c,id,v,a,p={},o={}){
  const M=SP[id],C=M.pal[v%M.pal.length],{s,bh,bw,hw,hh}=dim(id,a),hy=-(bh+hh*.68),T=p.t||0,fast=(p.wag||1.6)>3,is=(...x)=>x.includes(id),lw=4/s;
  const main=id==='penguin'?mixc(C.b,C.m,a*1.3):C.m,lite=id==='penguin'?mixc(C.b,C.l,a*1.3):C.l;
  const limb=is('cat')?C.w:is('rabbit')?C.l:is('unicorn')?C.w:is('hamster')?'#ffd3cf':is('dragon')?C.m:main;
  // かさねた丸を、1つの形としてふちどる
  const puffs=l=>{for(const [x,y,r] of l)E(c,x,y,r+lw*.5+1,r+lw*.5+1,OUT);for(const [x,y,r,f] of l)E(c,x,y,r-lw*.5+1,r-lw*.5+1,f)};
  c.save();c.scale(s,s);c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.strokeStyle=OUT;
  const sway=Math.sin(T*(p.wag||1.6));
  if(id==='dragon'&&!o.noTail){const z=L(44,104,a);for(const q of [-1,1]){c.save();c.translate(q*bw*.66,-bh*.7);c.rotate(q*(fast?Math.sin(T*15)*.3-.1:sway*.05));c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(q*z*.3,-z*.95,q*z,-z*.95);c.quadraticCurveTo(q*z*.9,-z*.5,q*z*1.05,-z*.25);c.quadraticCurveTo(q*z*.72,-z*.32,q*z*.62,z*.02);c.quadraticCurveTo(q*z*.34,-z*.1,0,z*.18);c.closePath();c.fillStyle=C.x;c.fill();c.stroke();c.lineWidth=lw*.6;c.beginPath();c.moveTo(q*4,-4);c.quadraticCurveTo(q*z*.5,-z*.6,q*z*.9,-z*.8);c.moveTo(q*4,-2);c.quadraticCurveTo(q*z*.4,-z*.3,q*z*.62,-z*.06);c.stroke();c.lineWidth=lw;c.restore()}}
  // しっぽ
  if(!o.noTail){
    if(is('cat','dragon')){const w=sway*L(9,22,a)*(fast?1.3:1)*(id==='dragon'?.6:1),tx=bw+L(26,52,a),ty=id==='dragon'?-L(30,74,a):-L(46,150,a);
      const tp=()=>{c.beginPath();c.moveTo(bw*.5,-20);c.bezierCurveTo(bw+L(24,74,a),-4,tx+L(16,34,a),ty*.45,tx+w,ty)},W=L(24,30,a);
      tp();c.lineWidth=W+8/s;c.stroke();tp();c.strokeStyle=C.m;c.lineWidth=W;c.stroke();c.lineWidth=lw;c.strokeStyle=OUT;
      if(id==='cat')E(c,tx+w,ty,W*.5,W*.5,C.w);else{const z=L(13,24,a);c.beginPath();c.moveTo(tx+w-z,ty+2);c.quadraticCurveTo(tx+w-z*.2,ty-z*.6,tx+w,ty-z*1.7);c.quadraticCurveTo(tx+w+z*.2,ty-z*.6,tx+w+z,ty+2);c.quadraticCurveTo(tx+w,ty+z*.5,tx+w-z,ty+2);c.fillStyle=C.x;c.fill();c.stroke()}}
    if(id==='rabbit')puffs([[bw+6,-24,L(15,21,a),'#fff'],[bw+18+sway*2,-32,L(10,14,a),'#fff'],[bw+17+sway*2,-15,L(10,13,a),'#fff']]);
    if(id==='unicorn'){const l=[];for(let i=0;i<9;i++){const u=i/8;l.push([bw*.7+L(18,62,a)*Math.sin(u*2.4)+sway*u*12,-24-L(18,104,a)*u+Math.sin(u*3)*16,L(14,21,a)*(1.05-u*.45),C.mn[Math.floor(i/2.3)%4]])}puffs(l)}
  }
  // からだ
  const body=()=>{c.beginPath();c.moveTo(-bw*.5,-bh-14);c.bezierCurveTo(-bw*.86,-bh*.62,-bw*1.18,-bh*.2,-bw*.98,-6);c.quadraticCurveTo(0,10,bw*.98,-6);c.bezierCurveTo(bw*1.18,-bh*.2,bw*.86,-bh*.62,bw*.5,-bh-14);c.closePath()};
  if(id==='penguin')for(const q of [-1,1])E(c,q*bw*.42,-2,24,12,C.f,0,OUT);
  body();c.fillStyle=id==='cat'?lg(c,-bh,0,'#ffeede',WHT):lg(c,-bh,0,main,lite);c.fill();c.save();c.clip();
  if(id==='cat'){E(c,bw*1.02,-bh*.5,bw*.5,bh*.62,C.m);E(c,-bw*1.15,-bh*.42,bw*.42,bh*.42,C.m)}
  else if(id!=='unicorn')E(c,0,-bh*.36,bw*(id==='penguin'?.76:.64),bh*(id==='penguin'?.62:.56),C.w);
  if(id==='dragon'){c.strokeStyle='#ecd08a';c.lineWidth=lw*.7;for(let i=1;i<5;i++){c.beginPath();c.moveTo(-bw*.62,-bh*.2*i+8);c.quadraticCurveTo(0,-bh*.2*i+18,bw*.62,-bh*.2*i+8);c.stroke()}c.lineWidth=lw;c.strokeStyle=OUT}
  c.restore();body();c.stroke();
  if(id==='hamster')for(const q of [-1,1])E(c,q*bw*.46,-3,22,11,limb,0,OUT);
  else if(id!=='penguin')for(const q of [-1,1]){c.beginPath();c.ellipse(q*bw*.68,-bh*.2-6,bw*.4,bh*.2+13,0,q<0?1.9:-1.7,q<0?4.7:1.2);c.stroke();E(c,q*bw*.74,-8,25,13,id==='unicorn'?C.h:limb,0,OUT)}
  // まえあし・はね
  const leg=(q,up)=>{
    if(id==='penguin'){const z=L(40,72,a);c.save();c.translate(q*bw*.74,-bh*.86);c.rotate(-q*(.28+up*1.9+(fast?.25+Math.sin(T*16)*.25:0)));c.beginPath();c.moveTo(-q*10,-4);c.quadraticCurveTo(q*20,z*.3,q*6,z);c.quadraticCurveTo(-q*12,z*.85,-q*12,0);c.closePath();c.fillStyle=main;c.fill();c.stroke();c.restore();return}
    if(id==='hamster'){c.save();c.translate(q*L(24,30,a),-bh*.62);c.rotate(-q*up*2.3);E(c,-q*4*(1-up),L(9,14,a)+up*12,11,L(13,18,a)+up*5,up>.3?C.w:limb,q*.35*(1-up),OUT);c.restore();return}
    const x=q*L(17,20,a),t=-bh*L(.72,.62,a);c.save();c.translate(x,t);c.rotate(-q*up*2.1);const h=-t+2,pt=()=>{c.beginPath();c.moveTo(-14,0);c.lineTo(-15,h-13);c.bezierCurveTo(-20,h+5,20,h+5,15,h-13);c.lineTo(14,0)};
    pt();c.fillStyle=limb;c.fill();if(id==='unicorn'){c.save();pt();c.clip();c.fillStyle=C.h;c.fillRect(-30,h-16,60,40);c.restore()}pt();c.stroke();
    if(id!=='unicorn'){if(up>.4)for(const [i,j,r] of [[0,h-8,5.5],[-8,h-14,3],[8,h-14,3]])E(c,i,j,r,r,id==='dragon'?C.w:PNK);else{c.lineWidth=2.6/s;c.beginPath();c.moveTo(-5,h-8);c.lineTo(-5,h-1);c.moveTo(5,h-8);c.lineTo(5,h-1);c.stroke();c.lineWidth=lw}}c.restore()};
  leg(-1,0);if(!p.paw)leg(1,0);
  if(a>.3&&is('cat','rabbit')){const f=ss(.3,1,a);c.beginPath();const y=-bh-4;c.moveTo(-bw*.55,y);for(let i=0;i<=6;i++){const x=L(-bw*.55,bw*.55,i/6),d=Math.sin(i/6*Math.PI)*bh*.34*f+8;c.quadraticCurveTo(x-bw*.12,y+d+12*f,x,y+d)}c.lineTo(bw*.55,y-10);c.fillStyle='#fff';c.fill();c.lineWidth=2.4/s;c.strokeStyle='#e3b9a4';c.stroke();c.lineWidth=lw;c.strokeStyle=OUT}
  // あたま
  c.save();c.translate(0,hy+hh*.8);c.rotate(p.tilt||0);c.translate(0,-hh*.8+(p.nod||0));
  const tw=(p.ear||0)+(is('rabbit')&&fast?Math.abs(Math.sin(T*8))*.8:0);
  if(id==='unicorn'){const l=[];for(const q of [-1,1])for(let i=0;i<5;i++)l.push([q*hw*(.66+.36*Math.sin(i*.62+.35)),-hh*.72+i*hh*L(.35,.41,a)+(q>0?4:0),L(20,25,a)-i*1.4,C.mn[(i+(q>0?1:0))%4]]);puffs(l)}
  if(id==='cat'){const eh=L(30,48,a);for(const q of [-1,1]){const ear=k=>{const bx=q*hw*.93,by=-hh*.28,tx=q*hw*.8+(q>0?tw*8:0),ty=-hh*.92-eh,cx=q*hw*.2,cy=-hh*.94,mx=(bx+tx+cx)/3,my=(by+ty+cy)/3+4,f=(x,y)=>[L(mx,x,k),L(my,y,k)];c.beginPath();c.moveTo(...f(bx,by));c.quadraticCurveTo(...f(bx+q*6,L(by,ty,.6)),...f(tx+q*4,ty+7));c.quadraticCurveTo(...f(tx,ty-5),...f(tx-q*8,ty+4));c.quadraticCurveTo(...f(L(tx,cx,.55),L(ty,cy,.35)),...f(cx,cy));c.closePath()};ear(1);c.fillStyle=C.m;c.fill();c.stroke();ear(.58);c.fillStyle=C.i;c.fill()}}
  if(id==='rabbit'){const z=L(34,56,a);for(const q of [-1,1]){c.save();c.translate(q*hw*.4,-hh*.8);c.rotate(q*(.16+(q>0?tw*.45:tw*.12)));E(c,0,-z*.8,L(18,22,a),z,C.m,0,OUT);E(c,0,-z*.76,L(9,11,a),z*.74,C.i);c.restore()}}
  if(id==='hamster')for(const q of [-1,1]){E(c,q*hw*.64+(q>0?tw*3:0),-hh*.8,22,22,C.m,0,OUT);E(c,q*hw*.64+(q>0?tw*3:0),-hh*.78,12,12,C.i)}
  if(id==='unicorn')for(const q of [-1,1]){c.save();c.translate(q*hw*.6,-hh*.74);c.rotate(q*(.42+(q>0?tw*.2:0)));const z=L(34,44,a);for(const [k,f] of [[1,C.m],[.55,C.i]]){c.beginPath();c.moveTo(-15*k,2);c.quadraticCurveTo(-19*k,-z*.7*k,0,-z*k);c.quadraticCurveTo(19*k,-z*.7*k,15*k,2);c.fillStyle=f;c.fill();if(k===1)c.stroke()}c.restore()}
  if(id==='dragon'){for(const q of [-1,1]){const z=L(24,38,a);c.beginPath();c.moveTo(q*hw*.9,-hh*.34);c.quadraticCurveTo(q*(hw+z*.6),-hh*.66,q*(hw+z),-hh*.6);c.quadraticCurveTo(q*(hw+z*.6),-hh*.3,q*(hw+z*.75),-hh*.08);c.quadraticCurveTo(q*(hw+z*.2),-hh*.08,q*hw*.94,hh*.08);c.closePath();c.fillStyle=C.x;c.fill();c.stroke();
      const h=L(20,46,a);c.beginPath();c.moveTo(q*hw*.62,-hh*.72);c.quadraticCurveTo(q*hw*.68,-hh*.9-h*.6,q*hw*.54,-hh*.92-h);c.quadraticCurveTo(q*hw*.36,-hh*.96-h*.4,q*hw*.3,-hh*.9);c.closePath();c.fillStyle=C.hn;c.fill();c.stroke()}
    for(const [x,z] of [[-15,.8],[15,.8],[0,1.15]]){c.beginPath();c.moveTo(x-12,-hh*.94);c.quadraticCurveTo(x-2,-hh-18*z,x,-hh-L(14,24,a)*z);c.quadraticCurveTo(x+4,-hh-14*z,x+12,-hh*.94);c.fillStyle=C.d;c.fill();c.stroke()}}
  if(id==='penguin'){c.lineWidth=lw*1.5;c.beginPath();for(const [x,y] of [[-13,-15],[0,-22],[12,-14]]){c.moveTo(0,-hh+3);c.quadraticCurveTo(x*.3,-hh+y*.6,x,-hh+y)}c.strokeStyle=OUT;c.stroke();c.lineWidth=lw}
  const wd=id==='hamster'?1.04:1,hd=()=>{c.beginPath();c.moveTo(0,-hh);c.bezierCurveTo(hw*.55,-hh*1.02,hw*.96,-hh*.56,hw*wd,hh*.1);c.bezierCurveTo(hw*1.02*wd,hh*.64,hw*.56*wd,hh*.92,0,hh*.92);c.bezierCurveTo(-hw*.56*wd,hh*.92,-hw*1.02*wd,hh*.64,-hw*wd,hh*.1);c.bezierCurveTo(-hw*.96,-hh*.56,-hw*.55,-hh*1.02,0,-hh);c.closePath()};
  hd();c.fillStyle=id==='cat'?lg(c,-hh,hh,'#fffdf9','#fff1e6'):lg(c,-hh,hh,main,lite);c.fill();c.save();c.clip();
  if(id==='cat')for(const q of [-1,1]){c.beginPath();c.moveTo(q*hw*.1,-hh*1.1);c.bezierCurveTo(q*hw*.2,-hh*.5,q*hw*.36,-hh*.2,q*hw*.8,-hh*.12);c.quadraticCurveTo(q*hw,-hh*.05,q*hw*1.2,hh*.05);c.lineTo(q*hw*1.2,-hh*1.2);c.closePath();c.fillStyle=lg(c,-hh,0,C.m,C.l);c.fill();
    c.strokeStyle=C.d;c.lineWidth=6;for(const [x,y,d] of [[.36,-.86,.2],[.56,-.72,.16]]){c.beginPath();c.moveTo(q*hw*x,hh*y);c.lineTo(q*hw*(x+.03),hh*(y+d));c.stroke()}}
  if(id==='rabbit'){E(c,-hw*.2,hh*.66,hw*.36,hh*.34,C.w);E(c,hw*.2,hh*.66,hw*.36,hh*.34,C.w);E(c,0,-hh*.95,hw*.13,hh*.42,C.w)}
  if(id==='hamster'){for(const q of [-1,1])E(c,q*hw*.52,hh*.62,hw*.62,hh*.62,C.w);E(c,0,hh*.2,hw*.17,hh*.7,C.w);c.strokeStyle=C.d;c.lineWidth=7;c.beginPath();c.moveTo(0,-hh);c.lineTo(0,-hh*.7);for(const q of [-1,1]){c.moveTo(q*18,-hh);c.lineTo(q*17,-hh*.78)}c.stroke()}
  if(id==='penguin'){for(const q of [-1,1])E(c,q*hw*.4,hh*.16,hw*.45,hh*.56,C.w);E(c,0,hh*.62,hw*.7,hh*.4,C.w)}
  if(id==='unicorn')E(c,0,hh*.7,hw*.52,hh*.36,C.i);
  if(id==='dragon'){E(c,0,hh*.68,hw*.6,hh*.38,C.l);for(const [x,y,r] of [[-.6,-.5,6],[-.44,-.66,4],[.6,-.5,6],[.44,-.66,4]])E(c,hw*x,hh*y,r,r,C.d)}
  c.restore();c.lineWidth=lw;c.strokeStyle=OUT;hd();c.stroke();
  if(id==='unicorn'){const h=L(24,58,a),y=-hh*.84;c.beginPath();c.moveTo(-L(10,13,a),y);c.lineTo(0,y-h);c.lineTo(L(10,13,a),y);c.closePath();c.fillStyle=lg(c,y-h,y,'#fff2a8','#ffc94d');c.fill();c.stroke();c.lineWidth=lw*.6;c.beginPath();for(const k of [.28,.54,.76]){const w=L(10,13,a)*(1-k);c.moveTo(-w,y-h*k+3);c.lineTo(w,y-h*k-4)}c.stroke();c.lineWidth=lw;
    puffs([[-hw*.34,-hh*.8,L(15,18,a),C.mn[1]],[hw*.3,-hh*.82,L(14,17,a),C.mn[2]],[-hw*.02,-hh*.72,L(17,21,a),C.mn[0]],[-hw*.24,-hh*.56,L(11,14,a),C.mn[3]]]);
    if(a>.12){const k=.5+.5*Math.sin(T*3);star(c,16,y-h+2,5+4*k,'#fff6b8',T*.6)}}
  // かお
  const lx=(p.lx||0)*5,ly=(p.ly||0)*4,ex=hw*(id==='penguin'?.4:.43),ey=hh*(is('unicorn','dragon')?.1:.17),rx=L(18.5,16.5,a),ry=L(22,20.5,a),op=p.eye==null?1:p.eye;
  for(const q of [-1,1]){E(c,q*hw*.67+lx*.4,hh*.5,15,8.5,'#ff8fae77');c.strokeStyle='#5b3140';
    if(p.happy){c.lineWidth=5.5;c.beginPath();c.arc(q*ex+lx,ey+7,14,Math.PI*1.13,Math.PI*1.87);c.stroke()}
    else if(op<.15){c.lineWidth=5;c.beginPath();c.arc(q*ex+lx,ey-5,14,Math.PI*.15,Math.PI*.85);c.stroke()}
    else{c.save();c.translate(q*ex+lx,ey+ly);c.scale(1,op);E(c,0,0,rx,ry,'#43243a');c.save();c.beginPath();c.ellipse(0,0,rx-2.5,ry-2.5,0,0,TAU);c.clip();E(c,0,ry*.62,rx*.95,ry*.72,lg(c,0,ry,...M.ir));E(c,0,1,rx*.5,ry*.56,'#2f1830');c.restore();E(c,-rx*.3,-ry*.4,rx*.36,ry*.33,'#fff');E(c,rx*.38,ry*.38,rx*.18,ry*.16,'#fff');c.restore();
      c.lineWidth=4;c.beginPath();c.moveTo(q*(ex+rx*.7)+lx,ey+ly-ry*.62*op);c.lineTo(q*(ex+rx*1.22)+lx,ey+ly-ry*.95*op);c.stroke()}}
  const mz=is('unicorn','dragon'),ny=hh*(mz?.56:.42)+ly*.6,nx=lx*.8,m=p.mouth||0;
  if(id==='penguin'){const y=ny-6,g=m*13;c.lineWidth=lw*.85;c.strokeStyle='#a8602a';if(g>1){c.beginPath();c.moveTo(nx-13,y+2);c.quadraticCurveTo(nx,y+14+g*1.7,nx+13,y+2);c.closePath();c.fillStyle='#c24b5c';c.fill();c.stroke()}else{c.beginPath();c.moveTo(nx-13,y+2);c.quadraticCurveTo(nx,y+19,nx+13,y+2);c.fillStyle='#f2953a';c.fill();c.stroke()}c.beginPath();c.moveTo(nx-18,y+2);c.quadraticCurveTo(nx-8,y-14,nx,y-14);c.quadraticCurveTo(nx+8,y-14,nx+18,y+2);c.quadraticCurveTo(nx,y+9,nx-18,y+2);c.fillStyle=C.f;c.fill();c.stroke()}
  else{
    if(m>.05){c.beginPath();c.moveTo(nx-13,ny+9);c.quadraticCurveTo(nx,ny+13,nx+13,ny+9);c.bezierCurveTo(nx+13,ny+12+22*m,nx-13,ny+12+22*m,nx-13,ny+9);c.fillStyle='#b8405a';c.fill();c.save();c.clip();E(c,nx,ny+14+18*m,9,8,'#ff93a4');c.restore();c.strokeStyle='#7a4049';c.lineWidth=3;c.stroke()}
    c.strokeStyle='#7a4049';c.lineWidth=3.4;
    if(mz){c.beginPath();c.moveTo(nx-15,ny+5);c.quadraticCurveTo(nx,ny+15,nx+15,ny+5);c.stroke();for(const q of [-1,1])E(c,nx+q*11,ny-8,3.4,4.4,'#b9707f');
      if(id==='dragon'){c.beginPath();c.moveTo(nx+7,ny+9);c.lineTo(nx+11,ny+17);c.lineTo(nx+14,ny+6);c.fillStyle='#fff';c.fill();c.lineWidth=2.2;c.stroke()}}
    else{if(is('rabbit','hamster')&&m<.3){c.beginPath();c.roundRect(nx-6,ny+8,12,11,3);c.fillStyle='#fff';c.fill();c.lineWidth=2.2;c.stroke();c.beginPath();c.moveTo(nx,ny+9);c.lineTo(nx,ny+18);c.stroke();c.lineWidth=3.4}
      c.beginPath();c.moveTo(nx,ny+3);c.lineTo(nx,ny+7);c.moveTo(nx-14,ny+6);c.quadraticCurveTo(nx-8,ny+15,nx,ny+7);c.quadraticCurveTo(nx+8,ny+15,nx+14,ny+6);c.stroke();
      c.beginPath();c.moveTo(nx-7,ny-4);c.quadraticCurveTo(nx,ny-7,nx+7,ny-4);c.quadraticCurveTo(nx+4,ny+4,nx,ny+4);c.quadraticCurveTo(nx-4,ny+4,nx-7,ny-4);c.fillStyle='#ff7f9c';c.fill();
      c.strokeStyle='#c99a90';c.lineWidth=2.4;const wl=id==='cat'?1.2:1.1;for(const q of [-1,1])for(const j of [-1,1]){c.beginPath();c.moveTo(q*hw*.82,hh*(.42+j*.07));c.quadraticCurveTo(q*hw*(wl-.18),hh*(.4+j*.1),q*hw*wl,hh*(.42+j*.17));c.stroke()}}
  }
  c.restore();
  // リボン・すず
  if(o.bow){const y=hy+hh*.98;c.fillStyle='#ff6f9f';c.strokeStyle='#b93a68';c.lineWidth=3.4;for(const q of [-1,1]){c.beginPath();c.moveTo(0,y);c.bezierCurveTo(q*14,y-26,q*46,y-24,q*42,y);c.bezierCurveTo(q*46,y+24,q*14,y+24,0,y);c.fill();c.stroke()}E(c,0,y,9.5,10.5,'#ff8fb5',0,'#b93a68');if(o.bell){E(c,0,y+22,12,12,'#ffd24d',0,'#b9831c');c.beginPath();c.moveTo(-7,y+23);c.lineTo(7,y+23);c.moveTo(0,y+26);c.lineTo(0,y+32);c.stroke()}}
  c.lineWidth=lw;c.strokeStyle=OUT;if(p.paw)leg(1,p.paw);
  c.restore();
}
function ball(c,x,y,r,rot){c.save();c.translate(x,y);E(c,0,r*.95,r*.9,r*.2,'#a8506a33');c.rotate(rot);c.lineWidth=4;['#ff8fb3','#fff','#7fc4f2','#fff','#ffd75e','#fff'].forEach((f,i)=>{c.beginPath();c.moveTo(0,0);c.arc(0,0,r,i*TAU/6,(i+1)*TAU/6);c.fillStyle=f;c.fill()});E(c,0,0,r*.24,r*.24,'#fff');E(c,0,0,r,r,null,0,OUT);c.restore()}
function yarn(c,x,y,r,rot){c.save();c.translate(x,y);E(c,0,r*.95,r*.9,r*.2,'#a8506a33');c.lineWidth=5;c.strokeStyle='#8fc4f2';c.beginPath();c.moveTo(-r*.4,r*.85);c.quadraticCurveTo(-r*1.6,r*1.3,-r*2,r*.7);c.stroke();c.rotate(rot);E(c,0,0,r,r,'#8fc4f2',0,'#5488bd');c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.strokeStyle='#5e9bd6';c.lineWidth=3;for(let i=-2;i<=2;i++){c.beginPath();c.arc(-r*1.2,i*r*.3,r*1.5,-.9,.9);c.stroke();c.beginPath();c.arc(i*r*.3,r*1.4,r*1.5,-2.4,-.7);c.stroke()}c.restore()}

// はこの ふちに かけた手の色
const RIM={cat:()=>WHT,rabbit:v=>SP.rabbit.pal[v%2].l,penguin:v=>SP.penguin.pal[v%2].b,hamster:()=>'#ffd3cf',unicorn:v=>SP.unicorn.pal[v%2].h,dragon:v=>SP.dragon.pal[v%2].m};
// 食べものの字の線：[x,y,x,y…]（0〜1000）→ [[x,y]…]（0〜1）。なければお手本（KanjiVG）
const smp=document.createElementNS('http://www.w3.org/2000/svg','path');
const strokes=f=>{if(f.s&&f.s.length)return f.s.map(a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i]/1000,a[i+1]/1000]);return o});
  const v=(window.KANJI_STROKES||{})[f.k];return v?v.p.map(d=>{smp.setAttribute('d',d);const n=smp.getTotalLength(),m=Math.max(3,Math.round(n/6));return [...Array(m+1)].map((_,i)=>{const p=smp.getPointAtLength(n*i/m);return [p.x/109,p.y/109]})}):[]};

/* ---- へやの場面。o：st＝{d,id,v,bx}, say(文,秒), area()＝[上,下], done(食べもの), card＝ホームの小さい表示 ---- */
function Scene(cv,o){
const X=cv.getContext('2d'),say=o.say||(()=>{});let S=o.st;
let W=0,H=0,D=1,G={x:0,y:0,s:1},bg=document.createElement('canvas');
function room(){const c=bg.getContext('2d');bg.width=W*D;bg.height=H*D;c.setTransform(D,0,0,D,0,0);const {x,y,s}=G,fl=y-46*s;
  c.fillStyle='#ffdce8';c.fillRect(0,0,W,H);c.fillStyle='#ffd0e0';const st=54*s;for(let i=-Math.ceil(x/st);i*st+x<W;i++)if(i%2)c.fillRect(x+i*st-st/2,0,st,fl);
  c.save();c.translate(x,fl);c.scale(s,s);
  // まど
  const wn=()=>{c.beginPath();c.moveTo(-190,-70);c.lineTo(-190,-290);c.bezierCurveTo(-190,-460,190,-460,190,-290);c.lineTo(190,-70);c.closePath()};
  wn();c.fillStyle='#fff';c.lineWidth=30;c.strokeStyle='#fff';c.stroke();c.fillStyle=lg(c,-420,-70,'#8ed3fb','#e6f8ff');c.fill();c.save();c.clip();
  E(c,-105,-330,34,34,'#fff3a8');for(const [a,b,q] of [[90,-340,1],[-60,-250,.8],[130,-220,.7]])for(const [i,j,r] of [[-30,0,20],[0,-12,28],[30,0,21],[0,6,24]])E(c,a+i*q,b+j*q,r*q,r*q,'#fff');
  E(c,-110,-40,190,95,'#a9e2a6');E(c,120,-30,200,80,'#8fd598');for(let i=0;i<12;i++)E(c,-180+i*33,-92+(i*37%17),5,5,['#ff9fbe','#fff','#ffd75e'][i%3]);c.restore();
  c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();c.moveTo(0,-415);c.lineTo(0,-70);c.moveTo(-190,-230);c.lineTo(190,-230);c.stroke();c.fillStyle='#fff';c.fillRect(-222,-74,444,20);c.fillStyle='#f3c3d4';c.fillRect(-222,-56,444,5);
  for(const q of [-1,1]){c.beginPath();c.moveTo(q*235,-452);c.lineTo(q*70,-452);c.bezierCurveTo(q*90,-330,q*150,-250,q*205,-215);c.quadraticCurveTo(q*185,-130,q*215,-40);c.lineTo(q*262,-40);c.closePath();c.fillStyle=q<0?'#ff9dbd':'#ff9dbd';c.fill();c.strokeStyle='#f57fa6';c.lineWidth=4;for(const k of [.35,.65]){c.beginPath();c.moveTo(q*L(90,235,k),-448);c.quadraticCurveTo(q*L(150,235,k),-300,q*L(208,240,k),-216);c.stroke()}c.fillStyle='#ffd75e';c.beginPath();c.roundRect(q*228-30,-224,60,14,7);c.fill()}
  c.fillStyle='#e8a06a';c.beginPath();c.roundRect(-285,-466,570,16,8);c.fill();c.restore();
  // ゆか
  c.fillStyle='#f7c795';c.fillRect(0,fl,W,H-fl);c.fillStyle='#fff';c.fillRect(0,fl-12*s,W,14*s);c.strokeStyle='#eab27a';c.lineWidth=3*s;for(let i=1,yy=fl;yy<H;i++){yy+=(20+i*9)*s;c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke()}
  c.save();c.translate(x,y);c.scale(s,s);
  E(c,0,16,270,66,'#fff');E(c,0,14,250,58,'#bfe3fb');E(c,0,12,205,45,'#d9f0ff');
  // 本と はち植え
  c.lineWidth=0;for(const [i,w,f] of [[0,96,'#7fb8ec'],[1,84,'#ffd166'],[2,90,'#ff8fb3']]){c.fillStyle=f;c.beginPath();c.roundRect(-300,-44-i*21,w,21,4);c.fill();c.fillStyle='#fff';c.fillRect(-300+w-12,-40-i*21,10,13)}
  c.fillStyle='#5aad72';for(const [a,b,r] of [[250,-120,-.5],[275,-140,0],[302,-118,.5],[262,-98,-.9],[292,-98,.9]])E(c,a,b,13,34,'#63b87c',r);c.fillStyle='#ef8a62';c.beginPath();c.moveTo(243,-84);c.lineTo(309,-84);c.lineTo(299,-26);c.lineTo(253,-26);c.closePath();c.fill();c.fillStyle='#f8a27d';c.beginPath();c.roundRect(237,-92,78,16,6);c.fill();
  // クッション
  E(c,0,20,150,28,'#6d86a833');E(c,0,2,142,34,'#ff7fa9');E(c,0,-5,138,30,'#ffa6c4');E(c,0,-9,112,21,'#ffbdd3');for(const q of [-1,1]){E(c,q*140,0,11,11,'#ffd75e')}
  c.restore()}

function fit(){W=cv.clientWidth;H=cv.clientHeight;if(!W||!H)return;D=Math.min(2,devicePixelRatio||1);cv.width=W*D;cv.height=H*D;const [t,b]=o.area?o.area():[0,H-4];
  G.s=Math.min(W/(o.card?400:440),(b-t)/(o.card?350:395),1.55);G.x=W/2;G.y=b-(o.card?30*G.s:Math.max(44*G.s,(b-t-370*G.s)*.35));room();tick(0)}
let P=[];
const burst=(n,x,y,kinds,v=5)=>{for(let i=0;i<n*(calm?1:.4);i++){const a=R(TAU),q=R(v,v*.3);P.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-v*.5,l:1,d:R(.022,.011),k:kinds[i%kinds.length],s:R(15,7),r:R(6),c:['#ff7fab','#ffd24d','#8fd0ff','#fff','#c3a2ff'][i%5]})}};
function parts(c,dt){P=P.filter(p=>p.l>0);for(const p of P){const k=dt*60;p.l-=p.d*k;p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=(p.k==='heart'?-.01:p.k==='star'?.05:.22)*k;p.vx*=Math.pow(.985,k);p.r+=.05*k;c.globalAlpha=cl(p.l*2.5);if(p.k==='heart')heart(c,p.x,p.y,p.s,'#ff6f9f');else if(p.k==='star')star(c,p.x,p.y,p.s*.7,p.c,p.r);else if(p.k==='crumb')E(c,p.x,p.y,p.s*.32,p.s*.26,'#d99650',p.r);c.globalAlpha=1}}


let act=null,re=null,T=0,ptr=null,blink=2,yr=0,rn=0;
function finish(){const a=act;act=null;if(!a.f.say)say(evText(S.id,a.to),4);S={...S,d:a.to};
  if(a.to===6)re={k:'jump',t0:T};if(a.to===8)re={k:'yarn',t0:T};if(a.to===9)re={k:'paw',t0:T};o.done(a.food)}
const REA=()=>S.d<3?['egg']:S.d<4?['purr']:S.d<6?['purr','tilt']:S.d<8?['jump','purr','tilt']:S.d<9?['yarn','jump','purr']:['paw','jump','purr','yarn'];
function touch(){if(act||re&&T-re.t0<1.1)return;const l=REA(),k=l[rn++%l.length];re={k,t0:T};
  if(k==='egg')say(['コトコト…','ころん！','だれか いるのかな？'][rn%3],2);else{say({purr:SP[S.id].purr,jump:'ぴょーん！',tilt:SP[S.id].tilt,yarn:'ころころ、まてまて！',paw:'はーい！'}[k],2);if(k!=='tilt')burst(9,G.x,G.y-150*G.s,['heart'],4*Math.min(1,G.s+.2))}}
function tick(dt){
  const c=X,g=G,LIFT=liftOf(S.id);
  c.setTransform(D,0,0,D,0,0);c.drawImage(bg,0,0,W,H);
  let d=S.d,age=AGE[d],t=act?Math.max(0,T-act.t0):0,to=act?act.to:0,big=[7,LAST].includes(to),end=to===3?6.4:big?4:3;
  const once=(n,at,f)=>{if(act&&t>=at&&!act.f[n]){act.f[n]=1;f()}};
  // まばたき・見る向き
  if(T>blink+.16)blink=T+R(4.5,1.6);const p={t:T*(calm||.3),eye:T>blink?Math.abs(1-(T-blink)/.08):1,wag:1.6,nod:Math.sin(T*2)*1.4*calm,tilt:Math.sin(T*.7)*.03*calm,ear:Math.max(0,Math.sin(T*1.1)-.93)*14};
  if(ptr&&T-ptr.t<3){p.lx=cl((ptr.x-g.x)/200,-1,1);p.ly=cl((ptr.y-g.y+170*g.s)/200,-1,1)}
  let sq=Math.sin(T*2)*.012*calm,dy=0,rot=0,shine=0;
  if(re){const q=T-re.t0;if(q>1.5)re=null;else if(re.k==='egg')rot=Math.sin(q*16)*.12*(1-q/1.5);else if(re.k==='jump'){const u=q%.72;if(q<1.44){dy=-Math.sin(u/.72*Math.PI)*62;sq+=u<.1||u>.62?-.1:.06}p.happy=1}
    else if(re.k==='purr'){p.happy=1;p.tilt=Math.sin(q*9)*.05;p.wag=5}else if(re.k==='tilt'){p.tilt=.24*Math.sin(cl(q/1.5)*Math.PI);p.mouth=q<.7?.5:0}
    else if(re.k==='paw'){p.paw=ss(0,.2,q)*(1-ss(1.25,1.5,q))*(1+.08*Math.sin(q*16));p.mouth=.6}
    else if(re.k==='yarn'){p.lx=-1;p.ly=.8;p.tilt=-.1;yr=Math.sin(cl(q/1.5)*Math.PI);p.wag=6}}
  else yr=0;
  const eggy=(pre)=>{c.save();c.translate(g.x,g.y-6*g.s);c.scale(g.s,g.s);c.rotate(rot);c.scale(1-sq,1+sq);peek(c,pre.k,pre.g||0,p.eye,S.bx,SP[S.id].ir[1]);c.restore()};
  const kitty=(ag,scl=1,lift=0,o={})=>{c.save();c.translate(g.x,g.y+(dy-lift-4)*g.s);c.scale(g.s*scl*(1-sq),g.s*scl*(1+sq));c.rotate(rot);pet(c,S.id,S.v,ag,p,{bow:o.d>=10,bell:o.d>=12,...o});c.restore()};
  const shell=()=>{c.save();c.translate(g.x,g.y-6*g.s);c.scale(g.s,g.s);box(c,S.bx,1);c.restore()};
  const nest=(lift,scl,o)=>{kitty(0,scl,lift,{noTail:1,...o});shell();if(lift>LIFT-18){c.save();c.translate(g.x,g.y-6*g.s);c.scale(g.s,g.s);c.lineWidth=4;for(const q of [-1,1]){E(c,q*36,-BH,17,14,RIM[S.id](S.v),0,OUT);c.lineWidth=2.4;c.beginPath();for(const j of [-5,5]){c.moveTo(q*36+j,-BH+4);c.lineTo(q*36+j,-BH+11)}c.stroke();c.lineWidth=4}c.restore()}};
  const mouthY=()=>d<3?g.y-90*g.s:g.y-((d===3?LIFT:0)+mouthAt(S.id,AGE[d])+2)*g.s;
  const C=[g.x,mouthY()];
  if(d>=8&&!(act&&d<8)){(S.id==='cat'?yarn:ball)(c,g.x+(-165-yr*34)*g.s,g.y+(6)*g.s,27*g.s,-yr*4)}

  if(to===3&&t>.8){ // はこが あく
    const w=ss(.8,3,t);if(t<3){rot=Math.sin(t*(18+w*22))*.02*(1+w*3)*(calm||.3)*(Math.sin(t*4.2)>-.3?1:.2);const gl=c.createRadialGradient(g.x,g.y-110*g.s,0,g.x,g.y-110*g.s,260*g.s);gl.addColorStop(0,`rgba(255,246,170,${w*.95})`);gl.addColorStop(1,'rgba(255,246,170,0)');c.fillStyle=gl;c.fillRect(0,0,W,H);eggy({k:L(1,1.5,w),g:w})}
    else{const q=t-3,u=back(q/.7);p.eye=q<1.3?0:q<1.5?(q-1.3)*5:p.eye;p.mouth=q>1.6&&q<2.3?.8:0;p.tilt=q>1.6?Math.sin((q-1.6)*2.4)*.13:0;p.nod=0;
      c.save();c.globalAlpha=1-ss(1.6,3.4,q);c.translate(g.x,g.y-110*g.s);for(let i=0;i<14;i++){c.rotate(TAU/14);c.beginPath();c.moveTo(0,0);const a=.1;c.lineTo(Math.cos(a+T*.2)*900,Math.sin(a+T*.2)*900);c.lineTo(Math.cos(-a+T*.2)*900,Math.sin(-a+T*.2)*900);c.fillStyle='#fff6b088';c.fill()}c.restore();
      nest(LIFT*u,L(.35,1,u));
      if(q<1){c.save();c.globalAlpha=1-ss(.6,1,q);c.translate(g.x+q*150*g.s,g.y-(6+BH+Math.sin(q*2)*230)*g.s);c.scale(g.s,g.s);c.rotate(q*2.6);c.translate(0,BH);box(c,S.bx,2);c.restore()}
      if(q<.35){c.fillStyle=`rgba(255,255,255,${1-q/.35})`;c.fillRect(0,0,W,H)}}
    once('b',3,()=>burst(46,g.x,g.y-120*g.s,['star','star','heart'],10));once('say',3.3,()=>say(evText(S.id,3),6))
  }else if(d<3){ // はこ
    if(act&&t>.8){const q=t-.8;rot=Math.sin(q*15)*.11*Math.exp(-q*.9)*(calm||.3);shine=Math.exp(-q*2);once('s',.85,()=>burst(14,...C,['star'],5));once('say',1.3,()=>say(evText(S.id,to),4))}
    else if(!re)rot=d>0?Math.sin(T*9)*.045*Math.max(0,Math.sin(T*1.3)-.6)*2.5*calm:Math.sin(T*1.4)*.012*calm;
    eggy({k:to===2?back((t-1.3)/.4)*(t>1.3):d===2?1:0});
    if(shine>.02){c.save();c.globalAlpha=shine*.8;c.translate(g.x,g.y-6*g.s);c.scale(g.s,g.s);c.beginPath();c.roundRect(-BW-9,-BH-32,BW*2+18,BH+32,12);c.fillStyle='#fff8c4';c.fill();c.restore()}
  }else{ // そとに 出たあと
    let ag=age,sc=1;
    if(act){if(t<.85){p.lx=cl((act.x-g.x)/300,-1,1)*(1-t);p.ly=.6*(1-t);p.mouth=ss(.4,.75,t)}else if(t<1.9){p.happy=1;p.mouth=.35+.35*Math.sin((t-.85)*19);p.nod=Math.sin((t-.85)*19)*2.5}
      else{const u=t-1.9;ag=L(age,AGE[to],back(u/.5));p.happy=1;p.wag=6;sq+=Math.sin(u*13)*.09*Math.exp(-u*3.2);if(big){dy=-Math.max(0,Math.sin(u/.75*Math.PI))*55*(u<1.5?1:0);const a=cl(1-u/2.1);c.save();c.globalAlpha=a;c.translate(g.x,g.y-150*g.s);c.rotate(T*.25);for(let i=0;i<14;i++){c.rotate(TAU/14);c.beginPath();c.moveTo(0,0);c.lineTo(900,-85);c.lineTo(900,85);c.fillStyle='#fff6b088';c.fill()}c.restore()}
        once('g',1.92,()=>burst(big?44:16,g.x,g.y-140*g.s,['star','heart','star'],big?9:6));once('say',2,()=>say(evText(S.id,to),4))}}
    const dd=act&&t>1.9?to:d;
    if(dd===3)nest(LIFT,1);else{if(d===3&&act){shine=1-ss(1.9,2.4,t);c.globalAlpha=shine;shell();c.globalAlpha=1}kitty(ag,sc,0,{d:dd})}
  }
  // クッキー
  if(act&&t<1.9){const u=ss(0,.8,t),n=t<.85?1:t<1.2?.72:t<1.55?.42:0;let r=L(act.r*back((T-act.t0+1.1)/.4),(d<3?30:27)*g.s,u);const x=L(act.x,C[0],u),y=L(act.y,C[1]+0,u)-Math.sin(u*Math.PI)*90*g.s;
    if(d<3)r*=1-ss(.78,1,t);else r*=n;if(r>1)cookie(c,x,y,r,act.st,(1-u)*Math.sin(t*9)*.4);
    if(d>=3)for(const [i,q] of [[1,.85],[2,1.2],[3,1.55]])once('c'+i,q,()=>burst(9,C[0],C[1]+8*g.s,['crumb'],4))}
  parts(c,dt);
  if(act&&t>=end)finish()}


return {fit,touch,finish,step:dt=>{T+=dt;tick(dt)},time:()=>T,w:()=>W,busy:()=>!!act,at:()=>act?T-act.t0:0,set:x=>{S=x;re=null},react:k=>{re={k,t0:T}},
  look:(x,y)=>{ptr={x,y,t:T}},hit:(x,y)=>Math.abs(x-G.x)<150*G.s&&y>G.y-360*G.s&&y<G.y+40*G.s,
  feed:(food,st)=>{re=null;act={t0:T+1.1,to:S.d+1,st,food,x:G.x+Math.min(165*G.s,W*.3),y:G.y-250*G.s,r:Math.min(58*G.s,W*.17),f:{}}}};
}
/* ---- 画面：ホームの小さなへや（card）と、大きなへや（open） ---- */
const evText=(id,d)=>({1:'なかから コトコト きこえるよ',2:'あっ、だれか のぞいてる！',3:`ちいさな ${SP[id].nm}が かくれてた！`,4:'はこから でてきたよ',5:SP[id].five,6:'ぴょんと とべるように なった！',7:'ぐーんと おおきく なった！',8:id==='cat'?'けいとだまで あそべるよ！':'ボールで あそべるよ！',9:'「はーい」が できるように なった！',10:'リボンが にあう！',11:'もうすぐ おとなだよ',12:`おとなの ${SP[id].nm}に なった！`})[d];
const hint=d=>d<3?`あと ${3-d}にちで はこが あくよ`:d<7?`あと ${7-d}にちで もっと おおきく なるよ`:d<LAST?`あと ${LAST-d}にちで おとなに なるよ`:'おおきく なったね！';
const spOf=n=>IDS[n%IDS.length],vOf=n=>Math.floor(n/IDS.length);
const stOf=(n,d)=>({d,id:spOf(n),v:vOf(n),bx:n%IDS.length});
const css=document.createElement('style');css.textContent=`
#pet{position:fixed;inset:0;z-index:20;overflow:hidden;background:#ffdce8;color:#5a3346;font-weight:700;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#pet>canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#petTop{position:absolute;left:0;right:0;top:0;padding:calc(12px + env(safe-area-inset-top)) 12px 0;display:grid;gap:8px;justify-items:center;pointer-events:none}
#petDays{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
#petDays i{font-style:normal;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-size:15px;background:#ffffffc9;color:#a8738a;border:2px dashed #eea9c4}
#petDays i.big{border:2px solid #f2b632}#petDays i.on{background:#e8578c;color:#fff;border:2px solid #fff}#petDays i.on.big{background:#c97a00}
#petMsg{margin:0;font-size:clamp(20px,3.6vmin,34px);font-weight:800;line-height:1.3;text-align:center;background:#fffffff0;border-radius:26px;padding:8px 24px;transition:transform .35s cubic-bezier(.2,1.8,.4,1)}
#petMsg.pop{transform:scale(1.14)}
#petBar{position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));display:grid;gap:10px;justify-items:center}
#petBar canvas{width:min(100%,620px);height:auto;aspect-ratio:6/2;background:#fffffff0;border-radius:22px}
#petBar .row{justify-content:center}#petBar button{min-height:54px;min-width:120px;font-size:18px;background-color:#fff}
#petBook{position:absolute;inset:0;overflow:auto;background:#fff4f8;padding:calc(16px + env(safe-area-inset-top)) 16px calc(20px + env(safe-area-inset-bottom));text-align:center}
#petBook h2{font-size:28px;margin:4px 0 14px}
#petBook .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:min(640px,92vh);margin:0 auto 16px}
#petBook .g button{border-radius:24px;padding:8px;background:#d8efff;border:3px solid #fff;box-shadow:0 4px 14px #f2b6cf55;display:grid;gap:2px;justify-items:center;font-size:18px;line-height:1.3;color:#5a3346}
#petBook .g button:disabled{opacity:1;background:#fff}
#petBook canvas{width:100%;aspect-ratio:1}#petBook small{font-size:14px;color:#8c6a7e;min-height:1.4em}
@media(max-width:520px){#petBook .g button{font-size:14px;padding:6px 2px}#petBook small{font-size:13px}}
#petC{width:100%;height:230px;border-radius:18px;display:block;touch-action:pan-y;cursor:pointer}`;
document.head.append(css);

let cur=null;
// ホームのカード。画面から消えたら（描き直し・別の画面）自分で止まる
function card(cv,n,d){
  const s=Scene(cv,{st:stOf(n,d),card:1});s.fit();let last=0;
  cv.onclick=e=>{const r=cv.getBoundingClientRect();s.look(e.clientX-r.left,e.clientY-r.top);s.touch()};
  const loop=ms=>{if(!cv.isConnected)return;requestAnimationFrame(loop);if(ms-last<30||document.hidden||document.documentElement.classList.contains('solving'))return;const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){last=ms;return}
    if(Math.abs(r.width-s.w())>1)s.fit();s.step(Math.min(.06,(ms-last)/1000));last=ms};
  requestAnimationFrame(loop);return s;
}
/* o：n＝何びきめ, d＝育った日数, wait＝ひさしぶり, pend()＝まだあげていない日数, food()＝つぎにあげる字 {k,s},
   commit(f)＝1日ぶん育てて {n,d} を返す, friends()＝ずかん, close() */
function open(o){
  const el=document.createElement('div');el.id='pet';el.innerHTML=`<canvas aria-label="いきものの へや"></canvas><div id="petTop"><div id="petDays"></div><p id="petMsg" role="status"></p></div><div id="petBar"></div>`;document.body.append(el);
  for(const ev of ['contextmenu','selectstart'])el.addEventListener(ev,e=>e.preventDefault());
  const $=i=>document.getElementById(i),cv=el.firstChild;let n=o.n,d=o.d,dead=false,msgT=0,timer=0,visit=null;
  const say=(t,hold=3)=>{const m=$('petMsg');if(!m)return;m.textContent=t;m.classList.add('pop');setTimeout(()=>m.classList.remove('pop'),180);msgT=s.time()+hold};
  const days=()=>{const x=visit?LAST:d;$('petDays').innerHTML=[...Array(LAST)].map((_,i)=>`<i class="${i<x?'on':''}${[3,7,12].includes(i+1)?' big':''}">${i+1}</i>`).join('')};
  const bar=()=>{const more=o.pend(),b=$('petBar');
    if(visit){b.innerHTML='<canvas></canvas><div class="row"><button class="main" data-p="back">もどる</button></div>';const c=b.firstChild,w=c.clientWidth,h=c.clientHeight,x=c.getContext('2d');c.width=w*2;c.height=h*2;x.scale(2,2);for(let i=0;i<LAST;i++){const f=visit.food[i];if(f)cookie(x,(i%6+.5)*w/6,(Math.floor(i/6)+.5)*h/2,Math.min(w/14,h/4.6),strokes(f),((i*7)%5-2)*.06)}}
    else b.innerHTML=`<div class="row">${s.busy()?'':`${more?'<button class="main" data-p="feed">🍪 もう いっかい あげる</button>':''}<button data-p="book">📖 ずかん</button>`}<button class="${more||s.busy()?'':'main'}" data-p="close">おわる</button></div>`;
    s.fit()};
  const s=Scene(cv,{st:stOf(n,d),say,area:()=>{const t=$('petMsg').getBoundingClientRect().bottom||110,b=$('petBar').getBoundingClientRect().top||innerHeight-80;return [t,b]},
    done:f=>{const r=o.commit(f);n=r.n;d=r.d;s.set(stOf(n,d));days();bar();if(d>=LAST)timer=setTimeout(()=>{if(!dead&&!s.busy()&&!visit)book(1)},3800)}});
  const feed=()=>{if(s.busy()||!o.pend())return;clearTimeout(timer);const f=o.food();
    if(d>=LAST){n++;d=0;s.set(stOf(n,0));days();say('あたらしい はこが とどいたよ！',2);timer=setTimeout(()=>{if(!dead)run(f)},1900)}else run(f)};
  const run=f=>{if(s.busy())return;s.feed(f,strokes(f));say(`「${f.k}」の クッキーだよ！`,1.8);bar()};
  const close=()=>{if(dead)return;clearTimeout(timer);if(s.busy())s.finish();dead=true;clearTimeout(timer);el.remove();removeEventListener('resize',rs);cur=null;o.close()};
  function book(fresh){
    const L0=o.friends(),nx=L0.length,tot=Math.ceil((nx+1)/IDS.length)*IDS.length,b=document.createElement('div');b.id='petBook';
    b.innerHTML=`<h2>${fresh?'ずかんに はいったよ！':'おともだち ずかん'}</h2><div class="g">${[...Array(tot)].map((_,i)=>{const f=L0[i];return f?`<button data-f="${i}"><canvas></canvas>${SP[spOf(i)].nm}<small>${f.from}〜${f.to}</small></button>`:`<button disabled><canvas></canvas>？<small>${i===n&&d<LAST&&d>0?'そだてているよ':''}</small></button>`}).join('')}</div><p>${nx<tot?'つぎは だれが くるかな？':''}</p><button class="main" data-p="shut" style="min-width:160px;min-height:54px;font-size:18px">とじる</button>`;
    el.append(b);b.querySelectorAll('canvas').forEach((c,i)=>{const w=c.clientWidth,x=c.getContext('2d');c.width=c.height=w*2;x.scale(2,2);
      if(L0[i]){const k=w/385;x.translate(w*.47,w-22*k);x.scale(k,k);E(x,0,0,120,18,'#7fb0d055');pet(x,spOf(i),vOf(i),1,{t:.6},{bow:1,bell:1})}else{const k=w/290;x.translate(w/2,w-34*k);x.scale(k,k);box(x,i%IDS.length)}});
  }
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const a=b.dataset.p;
    if(b.dataset.f!=null){visit=o.friends()[+b.dataset.f];const i=+b.dataset.f;$('petBook').remove();s.set(stOf(i,LAST));days();bar();say(`${SP[spOf(i)].nm}　${visit.from}〜${visit.to}`,1e9);s.react('jump')}
    else if(a==='feed')feed();else if(a==='book')book();else if(a==='shut')$('petBook').remove();else if(a==='back'){visit=null;s.set(stOf(n,d));days();bar();say(hint(d),1);book()}else if(a==='close')close()});
  cv.addEventListener('pointermove',e=>s.look(e.clientX,e.clientY));
  cv.addEventListener('pointerdown',e=>{s.look(e.clientX,e.clientY);if(s.busy()){if(s.at()>1)s.finish();return}if(s.hit(e.clientX,e.clientY))s.touch()});
  const rs=()=>{if(!dead)bar()};addEventListener('resize',rs);
  let last=0;const step=dt=>{s.step(dt);if(msgT&&s.time()>msgT&&!s.busy()){msgT=0;$('petMsg').textContent=hint(d)}};
  const loop=ms=>{if(dead)return;requestAnimationFrame(loop);const dt=Math.min(.05,(ms-last)/1000);last=ms;step(dt)};
  days();$('petMsg').textContent=hint(d);bar();requestAnimationFrame(loop);
  if(o.wait){say('まってたよ！ あえて うれしい！',2);s.react(d<3?'egg':d<6?'purr':'jump')}
  if(o.pend())timer=setTimeout(()=>{if(!dead)feed()},o.wait?2000:700);
  cur={adv:t=>{for(let i=0;i<t*30&&!dead;i++)step(1/30)},s,feed,book,close};return cur;
}
window.Pet={card,open,LAST,hint,name:n=>SP[spOf(n)].nm,cur:()=>cur,_draw:(c,i,v,a,p,o)=>pet(c,IDS[i],v,a,p,o)};
})();
