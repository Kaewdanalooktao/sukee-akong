/* world.js: ร้าน โต๊ะ และตัวละคร */
const SKN=['#ffd3ad','#f3bd92','#e0a075','#ffdcc0'],HAR=['#2c1a14','#4a2a1a','#1d1a20','#6b3b22'],SHT=['#f4f1ea','#8fb4d6','#f59ab0','#7fb08a','#f2c14e','#5b7fae','#e9e2d4','#c9a3d8'];
const BODY=new THREE.SphereGeometry(1,16,11);
const person=o=>{const keep=G3.sph;G3.sph=BODY;const r_=person_(o),P=r_.attributes.position;G3.sph=keep;for(let i=0;i<P.count;i++){const y=P.getY(i);if(y>.84){P.setXYZ(i,P.getX(i)*.83,.84+(y-.84)*.86,P.getZ(i)*.83)}}return r_};
// ผ้ากันเปื้อนเต็มตัว โค้งตามลำตัว มีสายคล้องคอ กระเป๋า และโบหลัง
const APR=(()=>{const rad=(y,k)=>{const e=(cy,ry,r)=>{const q=(y-cy)/ry;return Math.abs(q)<1?r*Math.sqrt(1-q*q):0};return Math.max(e(.62,.27,k?.2:.25),e(.42,.17,k?.19:.24),y<.42?(k?.19:.24)+(.42-y)*.25:0)},surf=(y0,y1,w0,w1,o=.022)=>sheet(1,1,12,8,(u,v)=>{const y=y0+(y1-y0)*v,a=(u-.5)*2*(w0+(w1-w0)*v);return[Math.sin(a)*(rad(y)+o),y,Math.cos(a)*(rad(y,1)+o)]});
  return{skirt:surf(.27,.6,1.32,1.2),bib:surf(.59,.8,.78,.6),hem:surf(.27,.3,1.33,1.31,.027),belt:surf(.585,.615,1.75,1.75,.028),pk:surf(.4,.51,.42,.42,.032),pkt:surf(.495,.515,.42,.42,.036)}})();
const apron=(b,c,t)=>{b.add(APR.skirt,c).add(APR.bib,c).add(APR.hem,t).add(APR.belt,t).add(APR.pk,c).add(APR.pkt,t);for(const s of[-1,1])b.add(G3.stem,t,s*.1,.835,.07,.016,.14,.016,-.75,0,s*.12).add(G3.sph,t,s*.055,.6,-.235,.055,.035,.02,0,0,s*.4).add(G3.stem,t,s*.03,.52,-.235,.012,.13,.012,0,0,s*.25)};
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
    if((o.staff||o.apron)&&o.apron!==0)apron(b,o.apron||'#fff1dc',o.trim||'#c8161d');
    if(o.staff){b.add(G3.hemi,'#d5161d',0,h+.15,-.03,.41,.32,.39).add(G3.cyl,'#a80f16',0,h+.17,.3,.24,.035,.22).add(G3.cyl,'#fff',0,h+.31,.32,.07,.02,.07,1)}}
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
// เงาสัมผัสพื้นนุ่มๆ ใต้คนและของ
let shM,shP;const shade=(w,d,y=.028)=>{if(!shM){shM=new THREE.MeshBasicMaterial({map:cv(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,63);g.addColorStop(0,'rgba(30,14,8,.62)');g.addColorStop(.5,'rgba(30,14,8,.32)');g.addColorStop(1,'rgba(30,14,8,0)');x.fillStyle=g;x.fillRect(0,0,128,128)}),transparent:true,depthWrite:false,toneMapped:false});shP=new THREE.PlaneGeometry(1,1);shP.rotateX(-PI/2)}const m=new THREE.Mesh(shP,shM);m.scale.set(w,1,d);m.position.y=y;m.renderOrder=1;return m};
let matP;const mesh=(g,m=matP,s=true)=>{const x=new THREE.Mesh(g,m);x.castShadow=x.receiveShadow=s;return x};
const actor=(poses,legs,scale=1)=>{const G=new THREE.Group(),body=mesh(poses.idle),L=mesh(legs),R=mesh(legs);L.position.set(.11,.33,0);R.position.set(-.11,.33,0);G.add(body,L,R);G.scale.setScalar(scale);G.add(shade(.95,.8));return{G,body,L,R,poses,path:[],ph:rnd(6),sp:3,pose(k){body.geometry=poses[k]||poses.idle},sit(v,out){this.sd=!!v;G.position.y=v&&this.kid?this.bo?.46:.14:0;L.visible=R.visible=!v||!!out;const q=v&&out;L.rotation.x=R.rotation.x=q?-1.45:0;L.position.y=R.position.y=q?.52:.33;body.position.y=v?.2:0;body.rotation.x=0}}};
const walk=(a,dt,sp=a.sp)=>{let d=sp*dt;const p=a.G.position;while(a.path.length&&d>0){const[x,z]=a.path[0],dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz);if(l>.01){const w=Math.atan2(dx,dz);let q=w-a.G.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));a.G.rotation.y+=q*Math.min(1,dt*12)}if(l<=d){p.x=x;p.z=z;d-=l;a.path.shift()}else{p.x+=dx/l*d;p.z+=dz/l*d;d=0}a.mv=1}
  if(!a.path.length&&a.mv&&d>0){a.mv=0;a.L.rotation.x=a.R.rotation.x=0;a.body.position.y=0;const f=a.cb;a.cb=null;f&&f()}
  else if(a.mv&&!a.glide){a.ph+=dt*11;a.L.rotation.x=Math.sin(a.ph)*.7;a.R.rotation.x=-a.L.rotation.x;const cr=a.ps=='carry',by=Math.abs(Math.sin(a.ph))*(cr?.025:.05);a.body.position.y=by;if(cr){a.body.rotation.x=-.05;a.tray.position.y=TP.carry[1]+by*.8;a.tray.rotation.z=Math.sin(a.ph)*.022;a.tray.rotation.x=Math.cos(a.ph*2)*.012}}};

/* ขนาดร้านแต่ละขั้น */
const LV=[{n:'ห้องแถวเล็ก',c:2,r:2},{n:'สองคูหา',c:3,r:2,cost:7000,lv:3},{n:'ร้านใหญ่หน้าตลาด',c:3,r:3,cost:22000,lv:6},{n:'ร้านในห้าง',c:4,r:3,cost:55000,lv:10},{n:'สาขาแม่สุกี้อากง',c:4,r:4,cost:120000,lv:15}];
// ระยะห่างระหว่างโต๊ะ แนวนอนและแนวลึก
const PX=3.7,PZ=2.95;
const dim=l=>{const{c,r}=LV[l],W=c*PX+5.5,D=r*PZ+3.3,hw=W/2,hd=D/2,kl=D-2.9,kx=hw-.62;const A=3.3,cz=-hd+.55+kl*.86,zp=hd-2.2,k0=-hd+1.75,k1=zp-1.75,B=3.5,xs=hw+A+.9,zr=hd-3.1,dw=B-.9,rt=[xs+dw/2+.02,hd-1.42];return{A,B,zp,zr,wz:cz+1.04,rt,rs:[[rt[0]-.68,rt[1]-.38,PI/2],[rt[0]+.68,rt[1]+.38,-PI/2],[rt[0]+.68,rt[1]-.38,-PI/2],[rt[0]-.68,rt[1]+.38,PI/2]],wf:-hd+2.4,wc:[-hw-2.62,-hw-1.72],ws:[-hw-2.27,-hd+3.3],ps:[hw+.4,cz+.55],kz:[0,1,2].map(i=>k0+(k1-k0)*i/2),bk:i=>hw+.75+i*.92,trs:{},rb:i=>[-hw+2.6+i*1.02,hd-1.75],c,r,W,D,kl,kx,cx:-hw+3.3+c*PX,lx:-hw+1.5,gap:hd-2.1,pz:hd-1.05,sx:kx+.4,bench:Math.floor((c*PX+1.5)/.62),al:[...Array(r)].map((_,i)=>-hd+2.5+i*PZ),bar:i=>-hd+.55+kl*(i+.5)/3,cz:-hd+.55+kl*.86,mx:-hw+3.3+c*PX+1,cap:c*r,tab:i=>{const row=r-1-(i/c|0),x=-W/2+4.05+(i%c)*PX,z=-D/2+1.15+row*PZ;return{x,z,a:z+1.35}}}};
let floorM=null,tileM=null,wareG_=null,WD,glassM,signMat,logoTex;
const signTex=()=>cv(2048,448,(x,w,h)=>{x.scale(2,2);w/=2;h/=2;const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#e2282d');g.addColorStop(1,'#9c0c14');x.fillStyle=g;x.fillRect(0,0,w,h);x.font='600 142px Mitr,"Noto Sans Thai",sans-serif';x.textBaseline='middle';x.lineJoin='round';const a='ร้านสุกี้',b='อากง',W1=x.measureText(a).width,W2=x.measureText(b).width,X=282+(w-305-W1-W2)/2;for(const[t,p,c]of[[a,X,'#fff'],[b,X+W1,'#ffcf3a']]){x.lineWidth=22;x.strokeStyle='#5c0a0c';x.strokeText(t,p,h*.56);x.fillStyle=c;x.fillText(t,p,h*.56)}});
const plant=(b,x,z,s=1,y=0)=>{b.add(puff(.62,.6,.62,.08),'#d9d4cb',x,y+.3*s,z,s);b.add(G3.disc,'#4a2c1a',x,y+.605*s,z,.24*s,.24*s,1,-PI/2);for(let i=0;i<13;i++)b.add(leaf,['#3f8a35','#57a543','#2f7430'][i%3],x+Math.sin(i*2.4)*.05,y+.6*s,z+Math.cos(i*2.4)*.05,.6*s,.9*s,(.75+i%3*.22)*s,.75+(i%4)*.12,i*2.4,0)};
const board=(t,c)=>new THREE.SpriteMaterial({toneMapped:false,map:cv(768,216,(x,w,h)=>{x.scale(3,3);w/=3;h/=3;x.fillStyle='#f2b63a';x.beginPath();x.moveTo(14,0);x.arcTo(w,0,w,h,14);x.arcTo(w,h,0,h,14);x.arcTo(0,h,0,0,14);x.arcTo(0,0,w,0,14);x.fill();x.fillStyle=c;x.fillRect(6,6,w-12,h-12);x.fillStyle='#fff';x.font='600 38px Mitr,"Noto Sans Thai",sans-serif';x.textAlign='center';x.textBaseline='middle';const mw=x.measureText(t).width;if(mw>w-26)x.font=`600 ${38*(w-26)/mw|0}px Mitr,"Noto Sans Thai",sans-serif`;x.fillText(t,w/2,h/2+2)})});
const BARS=[['snack','ของกินเล่น','#c4631a'],['drink','บาร์น้ำ','#1f7a8c'],['sweet','บาร์ของหวาน','#c43f6b']],BM={};
const sign3=(w,k,t,c,x,y,z,s=1.5)=>{const q=new THREE.Sprite(BM[k]=BM[k]||board(t,c));q.scale.set(s,s*72/256,1);q.position.set(x,y,z);w.add(q)};
const buildWorld=(l,deco,day,own)=>{ // สร้างร้านใหม่ทุกครั้งที่ขยาย
  const d=dim(l),{W,D,cx}=d,w=new THREE.Group(),b=new B,e=new B,hw=W/2,hd=D/2;
  // พื้นไม้อุ่น เรียงแผ่นสลับ
  const ft=cv(1024,1024,x=>{const C=['#b9743f','#c58350','#aa6635','#cd8f5a','#b57040','#c07a46'];for(let r=0;r<8;r++){let u=-(r*173%340);while(u<1024){const L=340;const c=C[(r*5+Math.round(u/97)+20)%6];for(const o of[0]){x.fillStyle=c;x.fillRect(u,r*128,L,128);x.save();x.beginPath();x.rect(u,r*128,L,128);x.clip();streak(x,1024,1024,0,'#000',1,0);for(let k=0;k<13;k++){x.globalAlpha=rnd(.06,.2);x.strokeStyle=k%3?'#6e3a18':'#e6b27c';x.lineWidth=rnd(1,4);const y=r*128+rnd(128);x.beginPath();x.moveTo(u,y);x.bezierCurveTo(u+110,y+rnd(-16,16),u+220,y+rnd(-16,16),u+L,y+rnd(-10,10));x.stroke()}x.globalAlpha=1;x.restore();x.strokeStyle='#5f3216';x.lineWidth=3;x.strokeRect(u,r*128,L,128)}u+=L}}});
  ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(W/2.6,D/2.6);const fl=mesh(new THREE.PlaneGeometry(W,D),floorM=new THREE.MeshStandardMaterial({map:ft,roughness:.3,color:lin(sty().f)}));fl.rotation.x=-PI/2;fl.position.y=.01;fl.castShadow=false;w.add(fl);
  glowMat();GLOW=new Cards;
  Object.assign(d,buildCity(w,b,e,W,D,d.A+d.B));
  b.add(G3.box,'#6b2a1c',0,.02,hd,W,.06,.14);
  // กำแพงหลัง
  b.add(G3.box,'#5a2f1e',0,.55,-hd-.1,W+.3,1.1,.2).add(G3.box,'#7c4128',0,1.13,-hd-.06,W+.3,.1,.3).add(G3.box,sty().w,0,2.2,-hd-.16,W+.3,2.1,.1).add(G3.box,'#5a2f1e',0,3.2,-hd-.06,W+.4,.24,.34);
  const nb=Math.round(W/2.1),bw=W/nb;for(let i=0;i<=nb;i++)b.add(G3.box,sty().p,-hw+i*bw,1.7,-hd,.17,3.3,.24);
  for(let i=0;i<nb;i++){const x=-hw+(i+.5)*bw;if(Math.abs(x)<1.1&&nb%2)continue;e.add(G3.box,'#ffdf9e',x,2.15,-hd-.08,bw-.5,1.4,.04);for(const q of[-.25,0,.25])b.add(G3.box,'#5a2f1e',x+q*bw,2.15,-hd-.04,.045,1.45,.05);b.add(G3.box,'#5a2f1e',x,2.45,-hd-.04,bw-.45,.045,.05)}
  // กันสาด + ป้าย
  for(let i=0;i<Math.round(W/.6);i++){const n=Math.round(W/.6),s=(W+.6)/n;b.add(G3.box,(brNow().aw||['#fff3e4','#c8161d'])[i%2?0:1],-hw-.3+(i+.5)*s,3.42,-hd+.38,s,.07,1.1,.42)}
  const sw=Math.min(W-1.2,l?8.4:7.2),sh=sw*.219;b.add(puff(sw+.3,sh+.3,.3,.1),'#f2b63a',0,3.95+sh/2,-hd+.1);
  const sg=mesh(new THREE.PlaneGeometry(sw,sh),signMat,false);sg.position.set(0,3.95+sh/2,-hd+.27);w.add(sg);
  if(G.at!='home')sign3(w,'br'+G.at,brNow().n,brNow().col,sw/2-1.1,3.82,-hd+.5,2.5);
  const lgM=new THREE.MeshBasicMaterial({map:logoTex,toneMapped:false}),lr=sh*.78,lo=mesh(new THREE.CircleGeometry(lr,40),lgM,false);lo.position.set(-sw/2+lr*.6,3.98+sh/2,-hd+.42);w.add(lo);b.add(G3.cyl,'#d98a14',-sw/2+lr*.6,3.98+sh/2,-hd+.34,lr*1.05,.14,lr*1.05,PI/2);
  if(nb%2){const p=mesh(new THREE.CircleGeometry(.72,36),lgM,false);p.position.set(0,2.15,-hd+.02);w.add(p)}
  // โคมไฟ
  const nl=(deco.lan?2:1)*d.c+1;for(let i=0;i<nl;i++){const x=-hw+.7+i*(W-1.4)/(nl-1);sigLan(b,e,x,2.95,-hd+.95,deco.lan?.95:.8)}
  sigRoof(b,d,l);
  // รั้วซ้าย เสา
  b.add(G3.box,'#6b3a22',-hw,.45,-.72,.16,.12,D-1.44).add(G3.box,'#6b3a22',-hw,.85,-.72,.2,.1,D-1.44);for(let i=0;i<=d.r*2;i++)b.add(G3.box,'#5a2f1e',-hw,.42,-hd+i*D/(d.r*2),.14,.84,.14);
  for(const s of[-1,1])b.add(G3.box,sty().p,s*hw,.6,hd,.24,1.2,.24).add(G3.sph,'#f2b63a',s*hw,1.28,hd,.16);
  // เคาน์เตอร์บุฟเฟต์
  const kx=hw-.62,kl=d.kl,k0=-hd+.55+kl/2;b.add(G3.box,'#7c4a2e',kx,.45,k0,1.05,.9,kl).add(G3.box,'#d9d9d6',kx,.93,k0,1.2,.08,kl+.12);for(let i=0;i<kl/.5-.5;i++)b.add(G3.box,'#5a2f1e',kx-.54,.45,k0-kl/2+.3+i*.5,.03,.8,.05);
  const n=day.length,cols=n>12?3:2,rows=Math.ceil(n/cols),gz=kl*.72/rows,cw=cols==3?.36:.54;day.forEach((k,i)=>{const x=kx+(i%cols-(cols-1)/2)*cw,z=k0-kl/2+gz*((i/cols|0)+.5);b.add(G3.box,'#b9bfc1',x,.98,z,cw-.03,.03,Math.min(gz*.92,.62));const m=dishMesh(k,1);m.scale.setScalar(Math.min(.29,gz*.46,cw*.46));m.position.set(x,1,z);m.rotation.y=-PI/2;w.add(m);d.trs[k]=m});
  // ชั้นรอเสิร์ฟเหนือเขียง
  b.add(G3.box,'#a5673a',kx+.3,1.52,d.cz,.42,.04,kl*.25);for(const q of[-1,1])for(const x of[.12,.48])b.add(G3.box,'#5a2f1e',kx+x,1.27,d.cz+q*(kl*.125-.03),.035,.5,.035);
  // โต๊ะเขียงที่ผู้เล่นจัดอาหาร
  for(let i=0;i<4;i++)b.add(G3.box,'#f4dcb0',kx-.3+(i%2)*.42,1.043,d.cz+(i<2?-.23:.23),.39,.006,.41).add(G3.box,'#b9793f',kx-.3+(i%2)*.42,1.047,d.cz+(i<2?-.23:.23),.35,.006,.37);b.add(G3.box,'#c98a4e',kx,1,d.cz,.98,.08,kl*.25).add(G3.box,'#8a5a34',kx+.42,1.05,d.cz,.12,.03,kl*.2).add(G3.box,'#d9dee0',kx+.42,1.075,d.cz-.08,.07,.015,.3).add(G3.box,'#2c1a14',kx+.42,1.08,d.cz+.17,.05,.03,.2);
  // มุมหุ่นยนต์: แผ่นจอด แท่นชาร์จติดไฟ และป้าย
  {const n=Math.max(2,G.u.robot),[x0,z0]=d.rb(0),wd=n*1.02,xm=x0+(n-1)*.51;b.add(puff(wd+.3,.03,1.25,.012),'#2f4a5a',xm,.012,z0-.08).add(puff(wd+.12,.03,1.08,.012),'#3f6a7a',xm,.02,z0-.08);
   for(let i=0;i<n;i++){const x=x0+i*1.02;e.add(G3.cyl,'#7de8d8',x,.04,z0,.42,.02,.42);b.add(G3.cyl,'#26343c',x,.045,z0,.36,.03,.36).add(puff(.5,.78,.14,.05),'#f4f6f5',x,.4,z0-.62).add(puff(.34,.2,.03,.012),'#26343c',x,.62,z0-.54).add(G3.stem,'#59646b',x+.2,.3,z0-.52,.02,.4,.02);e.add(G3.box,i<G.u.robot?'#4affa0':'#ffb52e',x,.62,z0-.52,.2,.06,.01).add(G3.box,'#7de8d8',x,.28,z0-.545,.3,.02,.01)}
   sign3(w,'rbn','มุมหุ่นยนต์','#1f7a8c',xm,1.45,z0-.62,l>1?1.5:1.3);halo(xm,.6,z0-.3,1.1,'#5fe0e0',.35);pool(xm,z0,1.1,'#7de8e8',.25,.05)}
  // บาร์บริการตัวเอง 3 บาร์ ชิดซ้าย
  const bx=-hw+.6,sl=kl/3;d.bars=BARS.map(([k,t,c],i)=>{const z=d.bar(i),its=G.bset.filter(q=>M[q][1]==k),ms=[];
    b.add(puff(.95,.9,sl-.08,.06),c,bx,.45,z).add(G3.box,'#fff6e6',bx,.93,z,1.05,.07,sl-.03).add(G3.box,'#fff6e6',bx+.49,.45,z,.02,.5,sl-.4);
    if(k=='drink')for(const[q,cc]of[[-.32,'#e8873b'],[0,'#e0122a'],[.32,'#f0b93a']])b.add(G3.cyl,cc,bx-.27,1.3,z+q*sl,.13,.42,.13).add(G3.cyl,'#d9dcdd',bx-.27,1.03,z+q*sl,.15,.14,.15).add(G3.cyl,'#d9dcdd',bx-.27,1.54,z+q*sl,.15,.06,.15).add(G3.box,'#3a1c12',bx-.1,1.06,z+q*sl,.09,.04,.03);
    if(k=='sweet')b.add(puff(.42,.72,.6,.07),'#fff',bx-.25,1.32,z).add(G3.box,'#f59ab0',bx-.03,1.45,z,.02,.25,.45).add(G3.stem,'#aab0b3',bx,1.2,z-.12,.03,.14,.03).add(G3.stem,'#aab0b3',bx,1.2,z+.12,.03,.14,.03);
    if(k=='snack'){b.add(G3.box,'#5a2f1e',bx,1.62,z,1,.06,sl-.1);for(const q of[-1,1])b.add(G3.stem,'#5a2f1e',bx-.42,1.28,z+q*(sl/2-.12),.03,.66,.03).add(G3.stem,'#5a2f1e',bx+.42,1.28,z+q*(sl/2-.12),.03,.66,.03);e.add(G3.box,'#ffd98a',bx,1.58,z,.5,.03,sl-.4)}
    const n=Math.max(its.length,k=='snack'?4:3);for(let j=0;j<n;j++){const m=dishMesh(its[j%its.length],1);m.scale.setScalar(k=='drink'?.2:.24);m.position.set(k=='snack'?bx+(j%2?.24:-.24):bx+(n>3&&j%2?.36:n>3?.08:.2),.97,k=='snack'?z+((j>>1)-(Math.ceil(n/2)-1)/2)*(n>4?.3:.5)*sl:n>3?z+((j>>1)-(Math.ceil(n/2)-1)/2)*sl*.3:z+(j-1)*sl*.3);if(n>4)m.scale.multiplyScalar(.82);m.rotation.y=PI/2;m.bk=its[j%its.length];w.add(m);ms.push(m)}
    sign3(w,k,t,c,bx+.25,2.05,z,l>1?2.1:1.75);return{k,t,x:bx,z,ms}});
  // เคาน์เตอร์จ่ายเงิน
  b.add(puff(.72,1,1.35,.06),'#a80f16',kx-.25,.5,d.pz).add(G3.box,'#f2b63a',kx-.62,.55,d.pz,.02,.5,1).add(G3.box,'#5a2f1e',kx-.25,1.02,d.pz,.84,.07,1.45).add(puff(.3,.1,.36,.03),'#2c2a2e',kx-.12,1.11,d.pz-.44);buildCash(w,b,d);
  sign3(w,'pay','จ่ายเงิน','#a80f16',kx-.35,2.45,d.pz-.3,1.5);
  // ผนังกระจกรอบร้านและประตูเลื่อน
  const gm=glassM=glassM||new THREE.MeshStandardMaterial({map:cv(256,256,x=>{x.fillStyle='rgba(190,232,236,.3)';x.fillRect(0,0,256,256);x.fillStyle='rgba(255,255,255,.34)';for(const[q,t]of[[40,46],[104,16],[190,30]]){x.beginPath();x.moveTo(q,256);x.lineTo(q+t,256);x.lineTo(q+t+90,0);x.lineTo(q+90,0);x.fill()}}),transparent:true,roughness:.03,depthWrite:false,side:THREE.DoubleSide}),pane=(w1,h1,x,y,z,ry=0)=>{const m=mesh(new THREE.PlaneGeometry(w1,h1),gm,false);m.position.set(x,y,z);m.rotation.y=ry;m.renderOrder=3;w.add(m);return m},DH=2.35,dl=cx-.78,dr=cx+.78;
  pane(dl+hw,DH,(dl-hw)/2,DH/2,hd);pane(hw-dr,DH,(dr+hw)/2,DH/2,hd);pane(D-1.44,DH-.8,-hw,.85+(DH-.8)/2,-.72,PI/2);for(const s of[-1,1])b.add(G3.box,'#5a2f1e',s*hw,DH,0,.09,.09,D);
  b.add(G3.box,sty().p,0,DH,hd,W,.13,.13);const nm=Math.max(2,Math.round((dl+hw)/2));for(let i=0;i<=nm;i++)b.add(G3.box,sty().p,-hw+i*(dl+hw)/nm,DH/2,hd,.08,DH,.08);b.add(G3.box,sty().p,dr,DH/2,hd,.08,DH,.08);
  for(let i=0;i<nm;i++)b.add(G3.box,'#fff',-hw+(i+.5)*(dl+hw)/nm,1.25,hd,(dl+hw)/nm-.3,.035,.01);
  d.door=[-1,1].map(s=>{const g=new THREE.Group,m=mesh(new THREE.PlaneGeometry(.76,DH-.1),gm,false),f=new B;m.renderOrder=4;for(const q of[-1,1])f.add(G3.box,'#e9ecec',q*.37,0,0,.04,DH-.1,.05).add(G3.box,'#e9ecec',0,q*(DH/2-.07),0,.76,.05,.05);f.add(G3.box,'#c8161d',-s*.29,-.05,.04,.035,.5,.04).add(G3.box,'#fff',0,.1,0,.6,.035,.01);g.add(m,mesh(f.geo()));g.position.set(cx+s*.38,DH/2,hd+.05*s);g.s=s;w.add(g);return g});
  b.add(puff(.26,.4,.1,.04),'#e9ecec',cx-.98,1.12,hd+.1);d.btn=mesh(new THREE.SphereGeometry(.085,16,10),new THREE.MeshStandardMaterial({color:lin('#d5161d'),emissive:lin('#d5161d'),emissiveIntensity:.5}));d.btn.scale.z=.5;d.btn.position.set(cx-.98,1.12,hd+.16);w.add(d.btn);sign3(w,'door','กดเปิดประตู','#1f7a4c',cx,2.68,hd,l>1?1.7:1.45);
  // ป้ายวัดส่วนสูงเด็ก: 110 ซม. = 1 หน่วย
  const hx=d.mx,hz=hd+.5;b.add(puff(.62,.1,.5,.04),'#7a4a2c',hx,.05,hz).add(puff(.5,1.75,.08,.03),'#fff8ec',hx,.92,hz);for(const[y0,y1,c]of[[0,100,'#7cc24a'],[100,130,'#ffc936'],[130,175,'#f0504a']])b.add(G3.box,c,hx-.16,(y0+y1)/220+.07,hz+.045,.14,(y1-y0)/110,.02);for(let c=10;c<175;c+=10)b.add(G3.box,'#3a1c12',hx+.02,c/110+.07,hz+.045,c%50?.12:.22,.012,.02);
  d.ptr=mesh(new B().add(puff(.56,.07,.42,.03),'#c8161d',0,0,.18).geo());d.ptr.position.set(hx,1.72,hz);w.add(d.ptr);sign3(w,'tall','วัดส่วนสูง','#3f8a35',hx+.1,2.05,hz,l>1?1.5:1.3);
  // ม้านั่งรอคิว
  const bl=d.bench*.62,b0=-hw+.35;b.add(puff(bl,.14,.5,.06),'#c8161d',b0+bl/2,.44,hd+.62).add(puff(bl,.42,.1,.045),'#b81820',b0+bl/2,.78,hd+.36);for(let i=0;i<=d.bench/3;i++)b.add(G3.box,'#5a2f1e',clamp(b0+.2+i*1.86,b0,b0+bl-.15),.19,hd+.62,.1,.38,.42);sign3(w,'wait','ที่นั่งรอ','#7a4a2c',b0+.7,1.3,hd+.62,1.5);
  // ต้นไม้และของตกแต่ง
  plant(b,-hw-.62,hd+.62,1);plant(b,hw+d.A+1.2,hd+1.85,.8);if(deco.plant){plant(b,hw+d.A+d.B+.65,-hd+1.4,1.4);plant(b,-hw+.2,hd+2.7,.9);plant(b,hw+d.A+.2,hd+1.75,.7)}
  if(deco.fish){const x=cx,z=-hd+.42;b.add(G3.box,'#5a2f1e',x,.4,z,1.15,.8,.6).add(G3.box,'#2c1a14',x,1.62,z,1.15,.08,.6);const q=mesh(new THREE.BoxGeometry(1.1,.78,.55),new THREE.MeshStandardMaterial({color:0x4fc3e0,transparent:true,opacity:.5,roughness:.05}),false);q.position.set(x,1.2,z);w.add(q);for(const[a,c,y]of[[-.25,'#ff6a1a',1.3],[.2,'#ff3a1a',1.1],[.05,'#ffd23a',1.42]])b.add(G3.sph,c,x+a,y,z,.12,.07,.05).add(G3.cone,c,x+a-.14,y,z,.07,.1,.03,0,0,-PI/2)}
  if(deco.cat){const x=kx+.75,z=hd+1;b.add(G3.cyl,'#9c1218',x,.4,z,.42,.8,.42).add(G3.sph,'#fff8ec',x,1.08,z,.3,.32,.26).add(G3.sph,'#fff8ec',x,1.55,z,.27,.24,.24).add(G3.sph,'#fff8ec',x+.27,1.6,z+.05,.09,.26,.09).add(G3.edge,'#d5161d',x,1.36,z,.2,.2,1,PI/2).add(G3.sph,'#f2b63a',x,1.32,z+.23,.07).add(G3.sph,'#f2b63a',x-.1,1.02,z+.23,.1,.15,.05);for(const s of[-1,1])b.add(G3.cone,'#fff8ec',x+s*.16,1.8,z,.09,.16,.07).add(G3.sph,'#2a1712',x+s*.1,1.58,z+.22,.03,.04,.02).add(G3.sph,'#ff9d86',x+s*.16,1.5,z+.2,.04,.03,.02);b.add(G3.sph,'#e0463a',x,1.52,z+.24,.03)}
  if(deco.neon){const s2=sh/2;for(let i=0;i<Math.round(sw/.3);i++){const x=-sw/2+(i+.5)*.3;e.add(G3.lo,i%2?'#fff2b0':'#ffb52e',x,3.95+sh+.17,-hd+.28,.07).add(G3.lo,i%2?'#ffb52e':'#fff2b0',x,3.78,-hd+.28,.07)}}
  buildRack(w,b,e,d,l);shopDeco(b,e,d,deco);const mt=new B;buildAnnex(w,b,e,mt,d,l);buildBack(w,b,e,d,l);dressUp(w,b,e,d,l);{const q=GLOW.mesh(gloM);q.renderOrder=5;q.frustumCulled=false;w.add(q)}mk=-1;tableMat();w.add(mesh(mt.geo(),matM));
  w.add(mesh(b.geo()));w.add(mesh(e.geo(),new THREE.MeshBasicMaterial({vertexColors:true}),false));
  // เงาสัมผัสใต้เคาน์เตอร์ บาร์ และครัว
  for(const[x,z,a,c]of[[kx-.1,k0,2.1,kl+.9],[-hw+.75,k0,2,kl+.9],[kx-.35,d.pz,1.6,2.1],[hw+d.A-.5,-.6,1.7,D*.8],[hw+1.3,-hd+.6,2.6,1.6],[hw+d.A/2,hd-.35,d.A+.5,1.3]]){const q=shade(a,c,.024);q.position.x=x;q.position.z=z;w.add(q)}
  w.userData=d;return w};
let tblK,tblG,topM,topG,wareG,messG,mtlG,bitG,matM;const NUMT={};
// ชุดโต๊ะแบบร้านสุกี้บุฟเฟต์: หน้าหินอ่อน เตากระจกดำฝัง หม้อสเตนเลสสองช่อง ชามแดงดำ เครื่องปรุงครบ
const tableMat=()=>{if(!matM){matM=new THREE.MeshStandardMaterial({vertexColors:true,metalness:.88,roughness:.24,side:THREE.DoubleSide});matM.color.setRGB(.8,1.02,1.24)}};
const POTR=.31,POTY=.79;
const tableMesh=n=>{const at=brAt();if(!tblG||tblK!=at){tblK=at;const CH=STY[at].c;
  const b=new B;b.add(puff(1.52,.075,1.27,.03),'#f3f1ee',0,.735,0).add(G3.box,'#26262a',0,.38,0,.16,.68,.16).add(puff(.86,.05,.7,.02),'#26262a',0,.03,0).add(G3.box,'#26262a',0,.69,0,1.1,.03,.12);
  // โซฟาบุปุ่มฝั่งซ้าย
  b.add(puff(.62,.26,1.38,.09),'#4a2a2c',-1.03,.4,0).add(puff(.2,1.12,1.42,.08),'#3a2022',-1.34,.82,0).add(G3.box,'#1f1416',-1.08,.14,0,.6,.28,1.32);for(let r=0;r<3;r++)for(let c=0;c<(r%2?4:5);c++)b.add(G3.lo,'#24130f',-1.235,.72+r*.2,-.52+c*.26+(r%2?.13:0),.02,.026,.026);b.add(G3.box,CH[0],-1.34,1.385,0,.21,.03,1.36);
  // เก้าอี้เปลือกสีแดงฝั่งขวา
  for(const z of[-.33,.33]){b.add(puff(.52,.11,.54,.05),CH[0],.98,.5,z).add(puff(.11,.56,.54,.05),CH[0],1.25,.79,z,1,1,1,0,0,-.13).add(puff(.4,.07,.42,.03),CH[1],.97,.565,z);for(const s of[-1,1]){b.add(puff(.36,.17,.06,.028),CH[1],1.05,.61,z+s*.25);for(const q of[-1,1])b.add(G3.stem,'#2a2a2e',1+q*.19,.23,z+s*.2,.02,.48,.02,s*.12,0,-q*.12)}}
  tblG=b.geo();
  topG=new THREE.PlaneGeometry(1.48,1.23);topG.rotateX(-PI/2);topG.translate(0,.7745,0);
  topM=new THREE.MeshStandardMaterial({roughness:.2,color:0xc6ccd1,map:cv(512,420,(x,w,h)=>{x.fillStyle='#fbfaf8';x.fillRect(0,0,w,h);for(let i=0;i<26;i++){x.globalAlpha=.08;blob(x,rnd(w),rnd(h),rnd(30,90),i%2?'#cfcac6':'#ffffff',.6)}for(let i=0;i<13;i++){x.globalAlpha=rnd(.14,.4);vein(x,rnd(w),rnd(h),rnd(.4,1),rnd(18,46)|0,rnd(1.2,3.4),pick(['#a7a3a2','#8f8c8e','#c2b8ae']))}x.globalAlpha=1})});
  // ชาม จาน แก้ว ขวดซอส: ผิวเงา
  const a=new B,T0=.776,bowlO=lathe([[0,0],[.5,0],[.56,.1],[.98,.86],[1.02,.9]],18),bowlI=lathe([[1.02,.9],[.94,.84],[.5,.16],[0,.12]],18);
  a.add(puff(.68,.014,.68,.006),'#121216',0,T0+.005,0).add(G3.edge,'#4a4a52',0,T0+.0135,0,.335,.335,.08,PI/2).add(G3.box,'#ff3b30',.2,T0+.0135,.312,.05,.002,.02).add(G3.box,'#ff3b30',.13,T0+.0135,.312,.03,.002,.02).add(G3.box,'#e8e8ee',-.2,T0+.0135,.312,.07,.002,.008);
  for(const s of[-1,1])for(const q of[-1,1]){const x=s*.62,z=q*.4;a.add(PLATE,'#d5281f',x,T0,z,.12,.09,.12).add(bowlO,'#1a181a',x,T0+.016,z,.08,.085,.08).add(bowlI,'#d5281f',x,T0+.016,z,.08,.085,.08).add(G3.disc,'#c9542a',x,T0+.046,z,.055,.055,1,-PI/2);for(const d of[0,.022])a.add(G3.box,'#17161a',x-s*.02,T0+.1,z+q*.012+d,.24,.009,.009,0,.25*s*q,.03);a.add(puff(.05,.012,.03,.005),'#d5281f',x+s*.05,T0+.09,z-.05).add(G3.box,'#d5281f',x+s*.02,T0+.095,z-.055,.08,.008,.014,0,0,.2)}
  for(const s of[-1,1]){a.add(G3.cyl,'#a9cfdc',s*.66,T0+.055,s*.17,.036,.11,.036).add(G3.cyl,'#9a4a22',s*.66,T0+.1105,s*.17,.03,.004,.03).add(G3.box,'#f4fbfd',s*.655,T0+.114,s*.175,.018,.012,.018).add(G3.stem,'#fff',s*.67,T0+.13,s*.17,.005,.11,.005,0,0,.15)}
  // เครื่องปรุงขอบโต๊ะด้านใน
  const cz=-.535;a.add(puff(.2,.13,.11,.025),'#fdfdfb',-.34,T0+.066,cz).add(G3.box,'#d8d5d0',-.34,T0+.132,cz,.12,.003,.03).add(puff(.09,.06,.02,.008),'#fff',-.34,T0+.155,cz,1,1,1,.2);
  for(const[x,c,k]of[[-.17,'#e0662a','#d5281f'],[-.085,'#b9371c','#f4f1ea']])a.add(G3.cyl,c,x,T0+.075,cz,.034,.15,.034).add(G3.cyl,k,x,T0+.16,cz,.028,.025,.028).add(G3.cone,k,x,T0+.2,cz,.017,.06,.017);
  for(const[x,c]of[[.02,'#e8e2c8'],[.115,'#7cc24a'],[.21,'#c8281c']])a.add(G3.cyl,'#cfd5d8',x,T0+.032,cz,.043,.064,.043).add(G3.cyl,c,x,T0+.0655,cz,.036,.004,.036);
  a.add(puff(.22,.24,.014,.005),'#1c1a1e',.6,T0+.13,cz-.03,1,1,1,-.18).add(G3.box,'#d5281f',.6,T0+.215,cz-.036,.2,.04,.008,-.18);for(let r=0;r<3;r++)for(let c=0;c<4;c++)a.add(G3.box,['#f2b8a8','#d9e8a0','#f6dfa0'][(r+c)%3],.525+c*.05,T0+.17-r*.045,cz-.022+(.04+r*.0082)*0,.038,.03,.006,-.18);
  // ถ้วยพริกสับและกระเทียมสับประจำโต๊ะ
  for(const x of[-.675,.675])for(const[z,c,d]of[[-.056,'#d5281f','#ffb52e'],[.056,'#f2e6c2','#fffaf0']]){a.add(G3.cyl,'#fbfaf7',x,T0+.022,z,.05,.044,.05).add(G3.cyl,'#2c2422',x,T0+.006,z,.053,.012,.053);for(let i=0;i<20;i++)a.add(G3.box,i%4?c:d,x+rnd(-.028,.028),T0+.046+rnd(.014),z+rnd(-.028,.028),.012,.008,.012,rnd(3),rnd(3))}
  wareG=a.geo();
  // หม้อและทัพพี: สเตนเลส
  const k=new B;k.add(POT,'#e6eaec',0,POTY,0,POTR,.25,POTR).add(G3.edge,'#ffffff',0,POTY+.174,0,POTR*1.01,POTR*1.01,.25,PI/2).add(G3.box,'#dfe4e6',0,POTY+.085,0,.012,.15,POTR*1.74);handles(k,'#cfd6da',POTR*1.04,0,POTY+.15,0,PI/4);
  k.add(bowlO,'#dfe4e6',.13,POTY+.13,-.13,.062,.05,.062).add(bowlI,'#f2f5f6',.13,POTY+.13,-.13,.062,.05,.062).add(G3.stem,'#e6eaec',.235,POTY+.235,-.235,.009,.34,.009,-.95,0,-.95);mtlG=k.geo();
  const c=new B,Y=POTY+.137;c.add(leaf,'#7fbf45',-.13,Y,.07,.17,.22,.17,0,.6).add(leaf,'#a9d86a',.12,Y,.12,.15,.2,.15,0,2.4).add(puff(.065,.05,.065,.012),'#fffaf0',-.09,Y+.012,-.1).add(puff(.065,.05,.065,.012),'#fffaf0',-.17,Y+.012,-.06).add(G3.hemi,'#5b3524',.06,Y,.02,.045,.036,.045).add(G3.sph,'#e58c86',-.06,Y+.004,.16,.055,.013,.036).add(G3.sph,'#d9a878',.17,Y+.008,.02,.03).add(G3.sph,'#d9a878',.2,Y+.008,.07,.028).add(G3.cyl,'#ff9a2a',-.2,Y+.006,.02,.03,.012,.03);bitG=c.geo();
  const m=new B,Q=new B;LC='#d5281f';lac(Q);const qg={flat:Q.geo()};const qa=qg.flat.attributes.color; // ถาดเปล่าใช้แล้ว
  const addTray=(x,z,r)=>{const P0=m.p.length/3;m.add(qg,'#fff',x,T0,z,.165,.165,.165,0,r);for(let i=0;i<qa.count;i++){m.c[(P0+i)*3]=qa.getX(i);m.c[(P0+i)*3+1]=qa.getY(i);m.c[(P0+i)*3+2]=qa.getZ(i)}m.add(G3.lo,'#6fb23a',x+.05,T0+.03,z,.04,.012,.03).add(G3.lo,'#e58c86',x-.06,T0+.03,z+.03,.03,.01,.02)};
  addTray(-.5,.02,0);addTray(.5,-.02,.12);addTray(-.2,.46,0);addTray(-.17,.47,.2);m.add(puff(.12,.03,.09,.012),'#fff',.2,T0+.02,.47,1,1,1,0,.5).add(puff(.09,.03,.07,.012),'#f4f1ec',.3,T0+.02,.5,1,1,1,0,1.4);messG=m.geo()}
  tableMat();
  const G=new THREE.Group();G.add(shade(3,2.2,.022));const _g=0,half=s=>{const r=mesh(new THREE.CircleGeometry(POTR*.885,20,s>0?-PI/2:PI/2,PI),new THREE.MeshStandardMaterial({color:lin('#5d6468'),roughness:.06}),false);r.rotation.x=-PI/2;r.position.set(s*.004,POTY+.132,0);r.receiveShadow=true;return r},br=half(-1),br2=half(1),ms=mesh(messG);ms.visible=false;const bits=mesh(bitG);bits.visible=false;const fd=new THREE.Group(),top=mesh(topG,topM,false);top.receiveShadow=true;
  // ป้ายเลขโต๊ะ
  const nt=NUMT[n]=NUMT[n]||new THREE.MeshBasicMaterial({map:cv(96,96,x=>{x.fillStyle='#17161a';x.fillRect(0,0,96,96);x.fillStyle='#fff';x.font='600 62px Mitr,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,48,52)})}),nb=mesh(G3.box,NUMT.b=NUMT.b||new THREE.MeshStandardMaterial({color:lin('#17161a'),roughness:.4})),np=mesh(new THREE.PlaneGeometry(.17,.17),nt,false);nb.scale.set(.18,.2,.03);nb.position.set(.36,.876,-.54);np.position.set(.36,.878,-.5235);np.renderOrder=1;
  G.add(mesh(tblG),top,mesh(wareG,matG),ms,fd,nb,np);const pt=new THREE.Group();pt.add(mesh(mtlG,matM),br,br2,bits);pt.visible=false;G.add(pt);return{G,pt,br,br2,ms,fd,bits}};
