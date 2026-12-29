/* world.js: ร้าน โต๊ะ และตัวละคร */
const SKN=['#ffd3ad','#f3bd92','#e0a075','#ffdcc0'],HAR=['#2c1a14','#4a2a1a','#1d1a20','#6b3b22'],SHT=['#f4f1ea','#8fb4d6','#f59ab0','#7fb08a','#f2c14e','#5b7fae','#e9e2d4','#c9a3d8'];
const BODY=new THREE.SphereGeometry(1,13,9);
const person=o=>{const keep=G3.sph;G3.sph=BODY;const r_=person_(o);G3.sph=keep;return r_};
const person_=o=>{const b=new B,h=1.14,k=o.kong;
  b.add(G3.sph,o.pants,0,.42,0,.24,.17,.19).add(G3.sph,o.shirt,0,.62,0,k?.32:.25,.27,k?.27:.2).add(G3.cyl,o.skin,0,.84,0,.08,.12,.08);
  const arm=(s,p)=>{const[ex,ey,ez,hx,hy,hz]=p,A=new V(.22*s*(k?1.2:1),.74,0),E=new V(ex*s,ey,ez),H=new V(hx*s,hy,hz);const seg=(P,Q,r,c)=>{const d=Q.clone().sub(P),l=d.length(),e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize())),m=P.clone().add(Q).multiplyScalar(.5);b.add(G3.stem,c,m.x,m.y,m.z,r,l,r,e.x,e.y,e.z);b.add(G3.lo,c,Q.x,Q.y,Q.z,r*1.05)};seg(A,E,k?.1:.08,o.shirt);seg(E,H,k?.09:.06,k||o.long?o.shirt:o.skin);b.add(G3.sph,o.skin,H.x,H.y,H.z,k?.112:.075)};
  const PS={idle:[.3,.55,.03,.28,.42,.1],wave:[.48,.74,.1,.74,.92,.2],eat:[.3,.56,.14,.18,.66,.32],hold:[.3,.58,.12,.14,.64,.34],
    carry:k?[.42,.56,.14,.43,.62,.46]:[.35,.55,.12,.42,.62,.44],put:[.27,.68,.32,.15,.76,.7],under:[.4,.6,.1,.44,.78,.3],hug:[.45,.6,-.02,.44,.4,.16]},p=o.pose||'idle',[pl,pr]=p=='place'?['under','put']:p=='tuck'?['hug','idle']:[p,p];arm(1,PS[pl]);arm(-1,PS[pr]);
  if(p=='carry')for(const s of[-1,1])b.add(G3.sph,o.skin,s*(PS.carry[3]-.045),.7,.45,.03,.025,.055); // นิ้วโป้งเกี่ยวขอบถาด
  b.add(G3.sph,o.skin,0,h,0,.37,.35,.35);for(const s of[-1,1])b.add(G3.sph,o.skin,.36*s,h-.02,0,.07,.09,.05);
  if(k){for(const s of[-1,1]){b.add(G3.arc,'#3a1c12',.13*s,h+.02,.335,.055,.055,.055);b.add(G3.sph,'#f7f7f5',.13*s,h+.15,.315,.09,.035,.04,0,0,-.25*s);b.add(G3.sph,'#ff9d86',.23*s,h-.08,.275,.06,.045,.03);b.add(G3.sph,'#fff',.085*s,h-.1,.35,.11,.045,.05,0,0,-.3*s);b.add(G3.sph,'#eceae6',.31*s,h+.1,-.05,.12,.2,.2)}
    b.add(G3.sph,'#f4a583',0,h-.03,.365,.06,.05,.05).add(G3.sph,'#8f1418',0,h-.185,.315,.09,.06,.03).add(G3.sph,'#eceae6',0,h+.02,-.12,.36,.33,.3);
    b.add(G3.hemi,'#a80f16',0,h+.14,-.02,.36,.3,.35).add(G3.cyl,'#7c0a10',0,h+.15,-.02,.375,.07,.365);b.add(G3.box,'#7c0a10',0,.62,.255,.025,.36,.05);for(let i=0;i<4;i++)b.add(G3.box,'#f2b63a',0,.5+i*.085,.285-Math.abs(i-1.5)*.012,.13,.022,.03);b.add(G3.cyl,'#f2b63a',.16,.7,.225,.05,.02,.05,1.3)}
  else{for(const s of[-1,1]){b.add(G3.sph,'#2a1712',.13*s,h+.01,.33,.042,.058,.025);b.add(G3.lo,'#fff',.13*s+.012,h+.03,.353,.014);b.add(G3.sph,'#ff9d86',.21*s,h-.085,.285,.05,.03,.02);b.add(G3.box,o.hair,.13*s,h+.095,.325,.08,.014,.02)}
    b.add(G3.arc,'#9c2a24',0,h-.085,.335,.055,.05,.05,PI-.2);
    b.add(G3.sph,o.hair,0,h+.07,-.055,.4,.37,.36);for(let i=-2;i<3;i++)b.add(G3.sph,o.hair,i*.12,h+.235-Math.abs(i)*.025,.235-Math.abs(i)*.035,.1,.085,.1);
    if(o.hs==1){b.add(puff(.68,.66,.28,.13),o.hair,0,h-.2,-.2)}if(o.hs==2)b.add(G3.sph,o.hair,0,h+.45,-.1,.15);if(o.hs==3)for(const s of[-1,1])b.add(G3.sph,o.hair,.4*s,h-.1,-.1,.12,.22,.12);
    if(o.x)o.x(b);
    if(o.staff){b.add(G3.hemi,'#d5161d',0,h+.15,-.03,.41,.32,.39).add(G3.cyl,'#a80f16',0,h+.17,.3,.24,.035,.22).add(G3.box,'#2c1a14',0,.42,.17,.36,.32,.06).add(G3.cyl,'#fff',0,h+.31,.32,.07,.02,.07,1)}}
  if(o.pose=='hold')b.add(PLATE,'#fff',0,.68,.42,.2).add(G3.sph,'#e8a03c',-.05,.75,.42,.09,.07,.08).add(G3.sph,'#ff8fa6',.08,.75,.44,.07);
  return b.geo()};
// ถาดเสิร์ฟ: พื้นกันลื่นสีดำ ขอบไม้ มีหูจับสองข้าง
let TRG;const trayMesh=()=>{if(!TRG){const b=new B;b.add(G3.box,'#26201f',0,0,0,.8,.025,.6);for(let i=-3;i<4;i++)b.add(G3.box,'#38302e',i*.105,.014,0,.012,.004,.54);for(const s of[-1,1])b.add(puff(.84,.07,.045,.02),'#a5673a',0,.025,s*.3).add(puff(.045,.07,.64,.02),'#a5673a',s*.4,.025,0).add(G3.box,'#5a3218',s*.424,.035,0,.006,.025,.2);TRG=b.geo()}return mesh(TRG)};
const TP={carry:[0,.645,.62,0,0,0],place:[.46,.83,.3,0,0,.03],tuck:[.35,.52,.05,0,PI/2,PI/2-.08]};
const giveTray=(a,tuck)=>{const t=a.tray=new THREE.Group;t.rotation.order='ZYX';t.add(trayMesh());a.load=new THREE.Group;t.add(a.load);a.G.add(t);const f=a.pose;a.pose=k=>{if(k=='idle'&&tuck)k='tuck';f.call(a,k);const q=TP[k];t.visible=!!q;if(q){t.position.set(q[0],q[1],q[2]);t.rotation.set(q[3],q[4],q[5])}a.ps=k;a.body.rotation.x=k=='place'?.13:0};a.pose('idle')};
const legG=o=>new B().add(G3.stem,o.pants,0,-.15,0,.085,.3,.085).add(G3.sph,o.shoe||'#4a2c20',0,-.3,.04,.1,.07,.15).geo();
// หุ่นยนต์เสิร์ฟ: ฐานล้อ ชั้นวาง 3 ชั้น จอหน้า
const robotG=()=>{const b=new B;b.add(puff(.74,.24,.7,.1),'#f7f4ee',0,.17,0).add(G3.box,'#c8161d',0,.2,.33,.5,.05,.06);for(const x of[-.22,.22])for(const z of[-.2,.2])b.add(G3.sph,'#2c2a2e',x,.06,z,.07);
  b.add(puff(.62,1.1,.14,.06),'#f7f4ee',0,.8,-.27);for(const s of[-1,1])b.add(puff(.07,1.05,.13,.03),'#c8161d',s*.33,.78,-.22);
  for(const y of[.42,.74,1.06])b.add(puff(.62,.05,.56,.02),'#e4e0d8',0,y,.03).add(G3.box,'#f2b63a',0,y+.02,.31,.56,.035,.02);
  b.add(puff(.68,.46,.32,.12),'#f7f4ee',0,1.55,-.08);for(const s of[-1,1])b.add(G3.cyl,'#c8161d',s*.35,1.55,-.08,.09,.06,.09,0,0,PI/2);b.add(G3.stem,'#9a9a9a',0,1.84,-.1,.02,.16,.02).add(G3.sph,'#f2b63a',0,1.94,-.1,.06);return b.geo()};
const robotF=()=>{const e=new B;e.add(puff(.54,.31,.04,.02),'#1c1a24',0,1.55,.09);for(const s of[-1,1])e.add(G3.arc,'#7df3ff',s*.13,1.55,.12,.055,.055,.05).add(G3.sph,'#ff8fb0',s*.21,1.48,.115,.035,.02,.01);e.add(G3.arc,'#7df3ff',0,1.5,.12,.045,.04,.04,PI);return e.geo()};
let matP;const mesh=(g,m=matP,s=true)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=s;return x};
const actor=(poses,legs,scale=1)=>{const G=new THREE.Group(),body=mesh(poses.idle),L=mesh(legs),R=mesh(legs);L.position.set(.11,.33,0);R.position.set(-.11,.33,0);G.add(body,L,R);G.scale.setScalar(scale);return{G,body,L,R,poses,path:[],ph:rnd(6),sp:3,pose(k){body.geometry=poses[k]||poses.idle},sit(v,out){G.position.y=v&&this.kid?.14:0;L.visible=R.visible=!v||!!out;const q=v&&out;L.rotation.x=R.rotation.x=q?-1.45:0;L.position.y=R.position.y=q?.52:.33;body.position.y=v?.2:0;body.rotation.x=0}}};
const walk=(a,dt,sp=a.sp)=>{let d=sp*dt;const p=a.G.position;while(a.path.length&&d>0){const[x,z]=a.path[0],dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz);if(l>.01){const w=Math.atan2(dx,dz);let q=w-a.G.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));a.G.rotation.y+=q*Math.min(1,dt*12)}if(l<=d){p.x=x;p.z=z;d-=l;a.path.shift()}else{p.x+=dx/l*d;p.z+=dz/l*d;d=0}a.mv=1}
  if(!a.path.length&&a.mv&&d>0){a.mv=0;a.L.rotation.x=a.R.rotation.x=0;a.body.position.y=0;const f=a.cb;a.cb=null;f&&f()}
  else if(a.mv&&!a.glide){a.ph+=dt*11;a.L.rotation.x=Math.sin(a.ph)*.7;a.R.rotation.x=-a.L.rotation.x;const cr=a.ps=='carry',by=Math.abs(Math.sin(a.ph))*(cr?.025:.05);a.body.position.y=by;if(cr){a.body.rotation.x=-.05;a.tray.position.y=TP.carry[1]+by*.8;a.tray.rotation.z=Math.sin(a.ph)*.022;a.tray.rotation.x=Math.cos(a.ph*2)*.012}}};

/* ขนาดร้านแต่ละขั้น */
const LV=[{n:'ห้องแถวเล็ก',c:2,r:2},{n:'สองคูหา',c:3,r:2,cost:7000,lv:3},{n:'ร้านใหญ่หน้าตลาด',c:3,r:3,cost:22000,lv:6},{n:'ร้านในห้าง',c:4,r:3,cost:55000,lv:10},{n:'สาขาแม่สุกี้อากง',c:4,r:4,cost:120000,lv:15}];
const dim=l=>{const{c,r}=LV[l],W=c*3+4.9,D=r*2.5+2.3,hw=W/2,hd=D/2,kl=D-2.9,kx=hw-.62;return{c,r,W,D,kl,kx,cx:-hw+2.7+c*3,lx:-hw+1.5,gap:hd-2.1,pz:hd-1.05,sx:kx+.4,bench:Math.floor((c*3+.95)/.62),al:[...Array(r)].map((_,i)=>-hd+2.4+i*2.5),bar:i=>-hd+.55+kl*(i+.5)/3,cz:-hd+.55+kl*.86,mx:-hw+2.7+c*3+1,cap:c*r,tab:i=>{const row=r-1-(i/c|0),x=-W/2+3.65+(i%c)*3,z=-D/2+1.15+row*2.5;return{x,z,a:z+1.25}}}};
let WD,glassM,signMat,logoTex;
const signTex=()=>cv(1024,224,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e2282d');g.addColorStop(1,'#9c0c14');x.fillStyle=g;x.fillRect(0,0,w,h);x.font='600 142px Mitr,"Noto Sans Thai",sans-serif';x.textBaseline='middle';x.lineJoin='round';const a='ร้านสุกี้',b='อากง',W1=x.measureText(a).width,W2=x.measureText(b).width,X=282+(w-305-W1-W2)/2;for(const[t,p,c]of[[a,X,'#fff'],[b,X+W1,'#ffcf3a']]){x.lineWidth=22;x.strokeStyle='#5c0a0c';x.strokeText(t,p,h*.56);x.fillStyle=c;x.fillText(t,p,h*.56)}});
const plant=(b,x,z,s=1,y=0)=>{b.add(puff(.62,.6,.62,.08),'#d9d4cb',x,y+.3*s,z,s);b.add(G3.disc,'#4a2c1a',x,y+.605*s,z,.24*s,.24*s,1,-PI/2);for(let i=0;i<13;i++)b.add(leaf,['#3f8a35','#57a543','#2f7430'][i%3],x+Math.sin(i*2.4)*.05,y+.6*s,z+Math.cos(i*2.4)*.05,.6*s,.9*s,(.75+i%3*.22)*s,.75+(i%4)*.12,i*2.4,0)};
const board=(t,c)=>new THREE.SpriteMaterial({map:cv(256,72,(x,w,h)=>{x.fillStyle='#f2b63a';x.beginPath();x.moveTo(14,0);x.arcTo(w,0,w,h,14);x.arcTo(w,h,0,h,14);x.arcTo(0,h,0,0,14);x.arcTo(0,0,w,0,14);x.fill();x.fillStyle=c;x.fillRect(6,6,w-12,h-12);x.fillStyle='#fff';x.font='600 38px Mitr,"Noto Sans Thai",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+2)})});
const BARS=[['snack','ของกินเล่น','#c4631a'],['drink','บาร์น้ำ','#1f7a8c'],['sweet','บาร์ของหวาน','#c43f6b']],BM={};
const sign3=(w,k,t,c,x,y,z,s=1.5)=>{const q=new THREE.Sprite(BM[k]=BM[k]||board(t,c));q.scale.set(s,s*72/256,1);q.position.set(x,y,z);w.add(q)};
const buildWorld=(l,deco,day,own)=>{ // สร้างร้านใหม่ทุกครั้งที่ขยาย
  const d=dim(l),{W,D,cx}=d,w=new THREE.Group(),b=new B,e=new B,hw=W/2,hd=D/2;
  const ft=cv(256,256,(x)=>{x.fillStyle='#d9ab8a';x.fillRect(0,0,256,256);for(const[i,j,c]of[[0,0,'#e9bfa6'],[1,0,'#e4b69c'],[0,1,'#e2b398'],[1,1,'#ecc4ad']]){x.fillStyle=c;x.fillRect(i*128+2,j*128+2,124,124);}});
  ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(W/2,D/2);const fl=mesh(new THREE.PlaneGeometry(W,D),new THREE.MeshStandardMaterial({map:ft,roughness:.28}));fl.rotation.x=-PI/2;fl.position.y=.01;fl.castShadow=false;w.add(fl);
  // ทางเท้า ถนน
  b.add(G3.box,'#b79a86',0,-.1,hd+1.6,W+40,.18,3.4).add(G3.box,'#8f7768',0,-.2,-10,W+60,.18,2*hd+22).add(G3.box,'#5c4c48',0,-.25,hd+9,W+60,.16,12).add(G3.box,'#f2b63a',0,-.13,hd+3.55,W+40,.16,.28);
  for(let i=-10;i<11;i++)b.add(G3.box,'#a3866f',i*1.8,-.005,hd+1.6,.04,.01,3.3);
  b.add(G3.box,'#6b2a1c',0,.02,hd,W,.06,.14);
  // กำแพงหลัง
  b.add(G3.box,'#5a2f1e',0,.55,-hd-.1,W+.3,1.1,.2).add(G3.box,'#7c4128',0,1.13,-hd-.06,W+.3,.1,.3).add(G3.box,'#f0d6b4',0,2.2,-hd-.16,W+.3,2.1,.1).add(G3.box,'#5a2f1e',0,3.2,-hd-.06,W+.4,.24,.34);
  const nb=Math.round(W/2.1),bw=W/nb;for(let i=0;i<=nb;i++)b.add(G3.box,'#9c1218',-hw+i*bw,1.7,-hd,.17,3.3,.24);
  for(let i=0;i<nb;i++){const x=-hw+(i+.5)*bw;if(Math.abs(x)<1.1&&nb%2)continue;e.add(G3.box,'#ffdf9e',x,2.15,-hd-.08,bw-.5,1.4,.04);for(const q of[-.25,0,.25])b.add(G3.box,'#5a2f1e',x+q*bw,2.15,-hd-.04,.045,1.45,.05);b.add(G3.box,'#5a2f1e',x,2.45,-hd-.04,bw-.45,.045,.05)}
  // กันสาด + ป้าย
  for(let i=0;i<Math.round(W/.6);i++){const n=Math.round(W/.6),s=(W+.6)/n;b.add(G3.box,i%2?'#fff3e4':'#c8161d',-hw-.3+(i+.5)*s,3.42,-hd+.38,s,.07,1.1,.42)}
  const sw=Math.min(W-1.2,l?8.4:7.2),sh=sw*.219;b.add(puff(sw+.3,sh+.3,.3,.1),'#f2b63a',0,3.95+sh/2,-hd+.1);
  const sg=mesh(new THREE.PlaneGeometry(sw,sh),signMat,false);sg.position.set(0,3.95+sh/2,-hd+.27);w.add(sg);
  const lgM=new THREE.MeshBasicMaterial({map:logoTex}),lr=sh*.78,lo=mesh(new THREE.CircleGeometry(lr,40),lgM,false);lo.position.set(-sw/2+lr*.6,3.98+sh/2,-hd+.42);w.add(lo);b.add(G3.cyl,'#d98a14',-sw/2+lr*.6,3.98+sh/2,-hd+.34,lr*1.05,.14,lr*1.05,PI/2);
  if(nb%2){const p=mesh(new THREE.CircleGeometry(.72,36),lgM,false);p.position.set(0,2.15,-hd+.02);w.add(p)}
  // โคมไฟ
  const lan=(x,y,z,s=1)=>{e.add(G3.sph,'#ff4a2a',x,y,z,.3*s,.27*s,.3*s).add(G3.sph,'#ff9a4a',x,y,z,.16*s,.275*s,.305*s);b.add(G3.cyl,'#f2b63a',x,y+.27*s,z,.14*s,.06,.14*s).add(G3.cyl,'#f2b63a',x,y-.27*s,z,.14*s,.06,.14*s).add(G3.stem,'#f2b63a',x,y-.44*s,z,.03,.3*s,.03).add(G3.stem,'#5a2f1e',x,y+.6*s,z,.012,.7*s,.012)};
  const nl=(deco.lan?2:1)*d.c+1;for(let i=0;i<nl;i++){const x=-hw+.7+i*(W-1.4)/(nl-1);lan(x,2.95,-hd+.95,deco.lan?.95:.8)}
  // รั้วซ้าย เสา
  b.add(G3.box,'#6b3a22',-hw,.45,0,.16,.12,D).add(G3.box,'#6b3a22',-hw,.85,0,.2,.1,D);for(let i=0;i<=d.r*2;i++)b.add(G3.box,'#5a2f1e',-hw,.42,-hd+i*D/(d.r*2),.14,.84,.14);
  for(const s of[-1,1])b.add(G3.box,'#9c1218',s*hw,.6,hd,.24,1.2,.24).add(G3.sph,'#f2b63a',s*hw,1.28,hd,.16);
  // เคาน์เตอร์บุฟเฟต์
  const kx=hw-.62,kl=d.kl,k0=-hd+.55+kl/2;b.add(G3.box,'#7c4a2e',kx,.45,k0,1.05,.9,kl).add(G3.box,'#d9d9d6',kx,.93,k0,1.2,.08,kl+.12);for(let i=0;i<kl/.5-.5;i++)b.add(G3.box,'#5a2f1e',kx-.54,.45,k0-kl/2+.3+i*.5,.03,.8,.05);
  const n=day.length,cols=2,rows=Math.ceil(n/cols),gz=kl*.72/rows;day.forEach((k,i)=>{const x=kx+(i%2?.27:-.27),z=k0-kl/2+gz*((i/2|0)+.5);b.add(G3.box,'#b9bfc1',x,.98,z,.5,.03,Math.min(gz*.9,.62));const m=dishMesh(k,1);m.scale.setScalar(Math.min(.29,gz*.45));m.position.set(x,1,z);m.rotation.y=-PI/2;w.add(m)});
  // ชั้นรอเสิร์ฟเหนือเขียง
  b.add(G3.box,'#a5673a',kx+.3,1.52,d.cz,.42,.04,kl*.25);for(const q of[-1,1])for(const x of[.12,.48])b.add(G3.box,'#5a2f1e',kx+x,1.27,d.cz+q*(kl*.125-.03),.035,.5,.035);
  // โต๊ะเขียงที่ผู้เล่นจัดอาหาร
  for(let i=0;i<4;i++)b.add(G3.box,'#f4dcb0',kx-.3+(i%2)*.42,1.043,d.cz+(i<2?-.23:.23),.39,.006,.41).add(G3.box,'#b9793f',kx-.3+(i%2)*.42,1.047,d.cz+(i<2?-.23:.23),.35,.006,.37);b.add(G3.box,'#c98a4e',kx,1,d.cz,.98,.08,kl*.25).add(G3.box,'#8a5a34',kx+.42,1.05,d.cz,.12,.03,kl*.2).add(G3.box,'#d9dee0',kx+.42,1.075,d.cz-.08,.07,.015,.3).add(G3.box,'#2c1a14',kx+.42,1.08,d.cz+.17,.05,.03,.2);
  for(let i=0;i<G.u.robot;i++)e.add(G3.cyl,'#7de8d8',cx-1-i*.85,.03,hd-1.8,.4,.02,.4),b.add(G3.cyl,'#4a4448',cx-1-i*.85,.035,hd-1.8,.35,.03,.35);
  const gls=mesh(new THREE.BoxGeometry(.03,.5,kl),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.16,roughness:.05}),false);gls.position.set(kx+.55,1.25,k0);w.add(gls);
  // บาร์บริการตัวเอง 3 บาร์ ชิดซ้าย
  const bx=-hw+.6,sl=kl/3;d.bars=BARS.map(([k,t,c],i)=>{const z=d.bar(i),its=own.filter(q=>M[q][1]==k),ms=[];
    b.add(puff(.95,.9,sl-.08,.06),c,bx,.45,z).add(G3.box,'#fff6e6',bx,.93,z,1.05,.07,sl-.03).add(G3.box,'#fff6e6',bx+.49,.45,z,.02,.5,sl-.4);
    if(k=='drink')for(const[q,cc]of[[-.32,'#e8873b'],[0,'#e0122a'],[.32,'#f0b93a']])b.add(G3.cyl,cc,bx-.27,1.3,z+q*sl,.13,.42,.13).add(G3.cyl,'#d9dcdd',bx-.27,1.03,z+q*sl,.15,.14,.15).add(G3.cyl,'#d9dcdd',bx-.27,1.54,z+q*sl,.15,.06,.15).add(G3.box,'#3a1c12',bx-.1,1.06,z+q*sl,.09,.04,.03);
    if(k=='sweet')b.add(puff(.42,.72,.6,.07),'#fff',bx-.25,1.32,z).add(G3.box,'#f59ab0',bx-.03,1.45,z,.02,.25,.45).add(G3.stem,'#aab0b3',bx,1.2,z-.12,.03,.14,.03).add(G3.stem,'#aab0b3',bx,1.2,z+.12,.03,.14,.03);
    if(k=='snack'){b.add(G3.box,'#5a2f1e',bx,1.62,z,1,.06,sl-.1);for(const q of[-1,1])b.add(G3.stem,'#5a2f1e',bx-.42,1.28,z+q*(sl/2-.12),.03,.66,.03).add(G3.stem,'#5a2f1e',bx+.42,1.28,z+q*(sl/2-.12),.03,.66,.03);e.add(G3.box,'#ffd98a',bx,1.58,z,.5,.03,sl-.4)}
    const n=k=='snack'?4:3;for(let j=0;j<n;j++){const m=dishMesh(its[j%its.length],1);m.scale.setScalar(k=='drink'?.2:.24);m.position.set(k=='snack'?bx+(j%2?.24:-.24):bx+.2,.97,k=='snack'?z+(j<2?-.25:.25)*sl:z+(j-1)*sl*.3);m.rotation.y=PI/2;w.add(m);ms.push(m)}
    sign3(w,k,t,c,bx+.25,2.05,z,l>1?2.1:1.75);return{k,t,x:bx,z,ms}});
  // เคาน์เตอร์จ่ายเงิน
  b.add(puff(.72,1,1.35,.06),'#a80f16',kx-.25,.5,d.pz).add(G3.box,'#f2b63a',kx-.62,.55,d.pz,.02,.5,1).add(G3.box,'#5a2f1e',kx-.25,1.02,d.pz,.84,.07,1.45).add(puff(.34,.2,.42,.04),'#2c2a2e',kx-.15,1.15,d.pz-.3).add(G3.box,'#2c2a2e',kx-.24,1.4,d.pz-.3,.05,.32,.42,0,0,.2).add(G3.box,'#8fe0d0',kx-.275,1.4,d.pz-.3,.01,.24,.34,0,0,.2).add(G3.sph,'#ff9fb4',kx-.25,1.17,d.pz+.35,.13,.11,.15);
  sign3(w,'pay','จ่ายเงิน','#a80f16',kx-.35,2.1,d.pz,1.6);
  // ผนังกระจกรอบร้านและประตูเลื่อน
  const gm=glassM=glassM||new THREE.MeshStandardMaterial({map:cv(256,256,x=>{x.fillStyle='rgba(190,232,236,.3)';x.fillRect(0,0,256,256);x.fillStyle='rgba(255,255,255,.34)';for(const[q,t]of[[40,46],[104,16],[190,30]]){x.beginPath();x.moveTo(q,256);x.lineTo(q+t,256);x.lineTo(q+t+90,0);x.lineTo(q+90,0);x.fill()}}),transparent:true,roughness:.03,depthWrite:false,side:THREE.DoubleSide}),pane=(w1,h1,x,y,z,ry=0)=>{const m=mesh(new THREE.PlaneGeometry(w1,h1),gm,false);m.position.set(x,y,z);m.rotation.y=ry;m.renderOrder=3;w.add(m);return m},DH=2.35,dl=cx-.78,dr=cx+.78;
  pane(dl+hw,DH,(dl-hw)/2,DH/2,hd);pane(hw-dr,DH,(dr+hw)/2,DH/2,hd);for(const s of[-1,1])pane(D,DH-.8,s*hw,.85+(DH-.8)/2,0,PI/2),b.add(G3.box,'#5a2f1e',s*hw,DH,0,.09,.09,D);
  b.add(G3.box,'#9c1218',0,DH,hd,W,.13,.13);const nm=Math.max(2,Math.round((dl+hw)/2));for(let i=0;i<=nm;i++)b.add(G3.box,'#9c1218',-hw+i*(dl+hw)/nm,DH/2,hd,.08,DH,.08);b.add(G3.box,'#9c1218',dr,DH/2,hd,.08,DH,.08);
  for(let i=0;i<nm;i++)b.add(G3.box,'#fff',-hw+(i+.5)*(dl+hw)/nm,1.25,hd,(dl+hw)/nm-.3,.035,.01);
  d.door=[-1,1].map(s=>{const g=new THREE.Group,m=mesh(new THREE.PlaneGeometry(.76,DH-.1),gm,false),f=new B;m.renderOrder=4;for(const q of[-1,1])f.add(G3.box,'#e9ecec',q*.37,0,0,.04,DH-.1,.05).add(G3.box,'#e9ecec',0,q*(DH/2-.07),0,.76,.05,.05);f.add(G3.box,'#c8161d',-s*.29,-.05,.04,.035,.5,.04).add(G3.box,'#fff',0,.1,0,.6,.035,.01);g.add(m,mesh(f.geo()));g.position.set(cx+s*.38,DH/2,hd+.05*s);g.s=s;w.add(g);return g});
  b.add(puff(.26,.4,.1,.04),'#e9ecec',cx-.98,1.12,hd+.1);d.btn=mesh(new THREE.SphereGeometry(.085,16,10),new THREE.MeshStandardMaterial({color:lin('#d5161d'),emissive:lin('#d5161d'),emissiveIntensity:.5}));d.btn.scale.z=.5;d.btn.position.set(cx-.98,1.12,hd+.16);w.add(d.btn);sign3(w,'door','กดเปิดประตู','#1f7a4c',cx,2.68,hd,l>1?1.7:1.45);
  // ป้ายวัดส่วนสูงเด็ก: 110 ซม. = 1 หน่วย
  const hx=d.mx,hz=hd+.5;b.add(puff(.62,.1,.5,.04),'#7a4a2c',hx,.05,hz).add(puff(.5,1.75,.08,.03),'#fff8ec',hx,.92,hz);for(const[y0,y1,c]of[[0,100,'#7cc24a'],[100,130,'#ffc936'],[130,175,'#f0504a']])b.add(G3.box,c,hx-.16,(y0+y1)/220+.07,hz+.045,.14,(y1-y0)/110,.02);for(let c=10;c<175;c+=10)b.add(G3.box,'#3a1c12',hx+.02,c/110+.07,hz+.045,c%50?.12:.22,.012,.02);
  d.ptr=mesh(new B().add(puff(.56,.07,.42,.03),'#c8161d',0,0,.18).geo());d.ptr.position.set(hx,1.72,hz);w.add(d.ptr);sign3(w,'tall','วัดส่วนสูง','#3f8a35',hx+.1,2.05,hz,l>1?1.5:1.3);
  // ม้านั่งรอคิว
  const bl=d.bench*.62,b0=-hw+.35;b.add(puff(bl,.14,.5,.06),'#c8161d',b0+bl/2,.44,hd+.62).add(puff(bl,.42,.1,.045),'#b81820',b0+bl/2,.78,hd+.36);for(let i=0;i<=d.bench/3;i++)b.add(G3.box,'#5a2f1e',clamp(b0+.2+i*1.86,b0,b0+bl-.15),.19,hd+.62,.1,.38,.42);sign3(w,'wait','ที่นั่งรอ','#7a4a2c',b0+.7,1.3,hd+.62,1.5);
  // ต้นไม้และของตกแต่ง
  plant(b,-hw-.55,hd-.4,1.15);plant(b,hw+.5,hd-.3,1.15);plant(b,-hw-.6,-hd+.6,1.3);if(deco.plant){plant(b,hw+.65,-hd+1.4,1.4);plant(b,-hw-.55,0,1.2);plant(b,-hw+.2,hd+2.7,.9);plant(b,hw+.7,hd+1.6,.9)}
  if(deco.fish){const x=cx,z=-hd+.42;b.add(G3.box,'#5a2f1e',x,.4,z,1.15,.8,.6).add(G3.box,'#2c1a14',x,1.62,z,1.15,.08,.6);const q=mesh(new THREE.BoxGeometry(1.1,.78,.55),new THREE.MeshStandardMaterial({color:0x4fc3e0,transparent:true,opacity:.5,roughness:.05}),false);q.position.set(x,1.2,z);w.add(q);for(const[a,c,y]of[[-.25,'#ff6a1a',1.3],[.2,'#ff3a1a',1.1],[.05,'#ffd23a',1.42]])b.add(G3.sph,c,x+a,y,z,.12,.07,.05).add(G3.cone,c,x+a-.14,y,z,.07,.1,.03,0,0,-PI/2)}
  if(deco.cat){const x=kx+.75,z=hd+1;b.add(G3.cyl,'#9c1218',x,.4,z,.42,.8,.42).add(G3.sph,'#fff8ec',x,1.08,z,.3,.32,.26).add(G3.sph,'#fff8ec',x,1.55,z,.27,.24,.24).add(G3.sph,'#fff8ec',x+.27,1.6,z+.05,.09,.26,.09).add(G3.edge,'#d5161d',x,1.36,z,.2,.2,1,PI/2).add(G3.sph,'#f2b63a',x,1.32,z+.23,.07).add(G3.sph,'#f2b63a',x-.1,1.02,z+.23,.1,.15,.05);for(const s of[-1,1])b.add(G3.cone,'#fff8ec',x+s*.16,1.8,z,.09,.16,.07).add(G3.sph,'#2a1712',x+s*.1,1.58,z+.22,.03,.04,.02).add(G3.sph,'#ff9d86',x+s*.16,1.5,z+.2,.04,.03,.02);b.add(G3.sph,'#e0463a',x,1.52,z+.24,.03)}
  if(deco.neon){const s2=sh/2;for(let i=0;i<Math.round(sw/.3);i++){const x=-sw/2+(i+.5)*.3;e.add(G3.lo,i%2?'#fff2b0':'#ffb52e',x,3.95+sh+.17,-hd+.28,.07).add(G3.lo,i%2?'#ffb52e':'#fff2b0',x,3.78,-hd+.28,.07)}}
  // ต้นไม้ริมทาง
  for(const s of[-1,1])for(let i=0;i<4;i++){const x=s*(hw+3.4+i*2.6+(i%2)*.8),z=hd-1.2-(i%2)*3.2-i*.5,q=1+(i%3)*.18;b.add(G3.stem,'#6b3a22',x,.8*q,z,.12,1.6*q,.12).add(G3.box,'#9a7a64',x,.06,z,1.2,.12,1.2);for(const[a,y,c,r]of[[0,2.1,'#7a9a3f',.85],[.45,1.8,'#66883a',.6],[-.45,1.9,'#8dab4c',.62],[.05,2.7,'#9dba58',.55]])b.add(G3.sph,c,x+a*q,y*q,z+a*.3,r*q)}
  // ตึกด้านหลัง
  let sx=7;const rr=()=>(sx=(sx*16807)%2147483647)/2147483647;for(let i=-9;i<10;i++){const h=4+rr()*7,x=i*3.4,z=-hd-6-rr()*3;b.add(G3.box,['#8a5a4a','#75483e','#9a6a55','#6b4038'][i+9&3],x,h/2-.2,z,3.1,h,2.5);for(let y=1;y<h-1;y+=1.1)for(let q=-1;q<2;q++)if(rr()<.55)e.add(G3.box,rr()<.5?'#ffcf85':'#f0a868',x+q*.9,y,z+1.26,.5,.6,.03)}
  w.add(mesh(b.geo()));w.add(mesh(e.geo(),new THREE.MeshBasicMaterial({vertexColors:true}),false));
  w.userData=d;return w};
let tblG,messG,mtlG,bitG,matM;
const tableMesh=()=>{if(!tblG){const b=new B;b.add(puff(1.54,.1,1.29,.04),'#8a5230',0,.7,0).add(G3.box,'#3b3e42',0,.757,0,1.46,.03,1.21).add(G3.box,'#6b3a22',0,.36,0,.3,.66,.55).add(G3.box,'#4a2718',0,.05,0,.8,.08,.8);
  for(let i=0;i<60;i++)b.add(G3.box,i%3?'#55595e':'#6d7277',rnd(-.7,.7),.7725,rnd(-.58,.58),rnd(.008,.022),.002,rnd(.008,.022));
  for(const s of[-1,1])b.add(puff(.6,.3,1.35,.1),'#b81820',s*1.02,.42,0).add(puff(.2,.95,1.4,.08),'#c8161d',s*1.32,.78,0).add(G3.box,'#5a2f1e',s*1.08,.14,0,.62,.28,1.3);
  const bw=lathe([[0,0],[.5,0],[.95,.7],[1,.72],[.9,.62],[.45,.1],[0,.1]],14);for(const s of[-1,1])for(const q of[-1,1]){b.add(bw,'#1d1c1f',s*.64,.775,q*.49,.085,.09,.085).add(G3.stem,'#1d1c1f',s*.64,.83,q*.27,.035,.11,.035).add(G3.cyl,'#7f9a35',s*.64,.884,q*.27,.029,.004,.029).add(G3.stem,'#6b1220',s*.68,.782,q*.38,.007,.28,.007,PI/2,0,s*.1)}tblG=b.geo();
  const k=new B;const fr=(x,z,w,d)=>k.add(puff(w,.06,d,.022),'#e4e8ea',x,.79,z);for(const s of[-1,1]){fr(s*.355,0,.11,.72);fr(0,s*.31,.8,.1);k.add(puff(.03,.03,.16,.01),'#f2f4f5',s*.355,.83,0)}k.add(G3.box,'#aab0b3',0,.772,0,.66,.01,.56);mtlG=k.geo();
  const c=new B;c.add(leaf,'#7fbf45',-.13,.81,.05,.2,.25,.2,0,.6).add(leaf,'#f0a03a',.02,.81,-.13,.14,.2,.14,0,2).add(puff(.075,.06,.075,.012),'#fffaf0',.1,.815,.07).add(puff(.075,.06,.075,.012),'#fffaf0',.17,.815,-.04).add(G3.hemi,'#5b3524',-.04,.8,-.06,.055,.045,.055).add(G3.sph,'#e58c86',-.18,.81,-.1,.07,.014,.045).add(G3.sph,'#d9a878',.02,.815,.13,.035);bitG=c.geo();
  const m=new B,Q=new B;lac(Q);for(const[x,z,r]of[[-.57,.05,0],[.57,-.1,.1],[-.1,.48,0]])m.add({flat:Q.geo()},TC,x,.785,z,.17,.17,.17,0,r).add(G3.lo,'#6fb23a',x+.05,.82,z,.04,.012,.03);for(const[x,z]of[[.3,.46],[-.35,-.47]])m.add(PLATE,'#2a282b',x,.785,z,.15,.18,.15).add(G3.stem,'#6b1220',x,.84,z,.008,.32,.008,PI/2,0,rnd(3)).add(G3.lo,'#d9a878',x+.04,.82,z,.03,.012,.03);messG=m.geo()}
  matM=matM||new THREE.MeshStandardMaterial({vertexColors:true,metalness:.85,roughness:.26});
  const G=new THREE.Group(),br=mesh(new THREE.PlaneGeometry(.62,.53),new THREE.MeshStandardMaterial({color:lin('#c4cacc'),roughness:.07}),false);br.rotation.x=-PI/2;br.position.y=.8;br.receiveShadow=true;const ms=mesh(messG);ms.visible=false;const bits=mesh(bitG);bits.visible=false;const fd=new THREE.Group();G.add(mesh(tblG),mesh(mtlG,matM),br,ms,bits,fd);return{G,br,ms,fd,bits}};
