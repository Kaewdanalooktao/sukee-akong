/* backroom.js: มุมล้างจานในครัว และอาคารพนักงาน (ห้องกินข้าว ทางเดิน ห้องน้ำ) ต่อจากครัว กว้าง D.B */
const buildBack=(w,b,e,d,l)=>{const hw=d.W/2,hd=d.D/2,x1=hw+d.A,B0=d.B,x2=x1+B0,zp=d.zp,zr=d.zr,zb=zr-2.5,hx=x1+.9;
  // ---- มุมล้างจาน: อ่างสเตนเลสสองหลุม ก๊อก ฟองสบู่ ชั้นคว่ำจาน ----
  const sx=hw+2.52,sz=zp-.36;b.add(puff(1.44,.8,.56,.03),'#c3c9cc',sx,.45,sz).add(G3.box,'#dfe4e6',sx,.88,sz,1.48,.05,.6).add(G3.box,'#9fb0b8',sx,.4,sz-.285,1.3,.6,.01);
  for(const q of[-.02,.36]){b.add(G3.box,'#5d6a70',sx-.12+q,.907,sz,.33,.012,.4).add(G3.box,'#a9dbe8',sx-.12+q,.915,sz,.28,.01,.35);for(let i=0;i<12;i++)b.add(G3.lo,i%3?'#ffffff':'#e3f5fb',sx-.12+q+rnd(-.12,.12),.93,sz+rnd(-.15,.15),rnd(.025,.05))}
  b.add(G3.stem,'#eef2f3',sx+.05,1.05,sz+.22,.018,.3,.018).add(G3.arc,'#eef2f3',sx+.05,1.19,sz+.13,.09,.09,.09,0,PI/2).add(G3.sph,'#d5383a',sx-.03,.97,sz+.23,.03).add(G3.sph,'#2f7fc0',sx+.13,.97,sz+.23,.03).add(puff(.08,.2,.08,.02),'#ffd23a',sx+.47,1.01,sz+.18).add(G3.box,'#3f9a45',sx+.47,.925,sz-.02,.12,.03,.08);
  const stack=(x,z,c,n,dirty)=>[...Array(n)].map((_,i)=>{const q=new B;q.add(LO.P,c,0,0,0,.15);if(dirty)q.add(G3.lo,['#a86a3c','#c8481f','#6fb23a'][i%3],.03,.02,(i%3-1)*.05,.04,.015,.03);const m=mesh(q.geo());m.position.set(x+(i%3-1)*(dirty?.012:0),.91+i*.034,z);m.visible=false;w.add(m);return m});
  d.dirty=stack(sx-.56,sz+.02,'#f1e6d8',12,1);d.clean=stack(sx+.6,sz-.02,'#ffffff',12);
  sign3(w,'wash','ล้างจาน','#2f7fc0',sx,1.95,sz,l>1?1.5:1.25);
  // ---- อาคารพนักงาน ----
  const wall=(x,z,a,c,h=1,col='#f1ece0',cap='#2f7a6a')=>b.add(G3.box,col,x,h/2,z,a,h,c).add(G3.box,cap,x,h+.025,z,a+.05,.05,c+.05);
  b.add(G3.box,'#9aa7ae',(x1+x2)/2,-.07,(zb+hd)/2,B0+.4,.12,hd-zb+.4);
  // พื้น: ทางเดิน ห้องกินข้าวไม้ ห้องน้ำกระเบื้องเขียวอ่อน
  b.add(G3.box,'#d3d8d6',(x1+hx)/2,.004,(zb+hd)/2,.9,.02,hd-zb);const dx=(hx+x2)/2,dw=x2-hx;for(let i=0;i<12;i++)b.add(G3.box,['#cf9a62','#c48c54','#d8a56e'][i%3],hx+(i+.5)*dw/12,.004,(zr+hd)/2,dw/12-.012,.02,hd-zr);b.add(G3.box,'#8a5a34',dx,-.001,(zr+hd)/2,dw,.02,hd-zr);
  b.add(G3.box,'#a9cfc4',dx,-.001,(zb+zr)/2,dw,.02,zr-zb);const nt=7,nz=7;for(let i=0;i<nt;i++)for(let j=0;j<nz;j++)b.add(G3.box,(i+j)%2?'#d9efe8':'#eaf6f2',hx+(i+.5)*dw/nt,.004,zb+(j+.5)*(zr-zb)/nz,dw/nt-.02,.02,(zr-zb)/nz-.02);
  // ผนัง: เตี้ยพอให้มองเห็นข้างใน
  wall((x1+x2)/2,zb-.05,B0+.1,.1,2.15,'#dcece6');wall(x2,(zb+hd)/2,.1,hd-zb,1);wall(dx,zr,dw,.1,1.1);wall(hx,zr-1.75,.08,1.5,1.1,'#dcece6');wall(hx,zr-.13,.08,.26,1.1,'#dcece6');wall(hx,hd-2.55,.08,1.1,1);wall(hx,hd-.35,.08,.7,1);wall((x1+x2)/2,hd,B0,.1,1);
  for(const[x,z,h]of[[x2,hd,2.2],[x2,zr,1.5],[x2,zb,2.2],[hx,zr,1.5]])b.add(G3.box,'#2f7a6a',x,h/2,z,.14,h,.14);b.add(G3.box,'#2f7a6a',(x1+x2)/2,2.2,hd,B0,.1,.1).add(G3.box,'#2f7a6a',x2,2.2,(zb+hd)/2,.1,.1,hd-zb);
  // ห้องกินข้าวพนักงาน: โต๊ะยาว เก้าอี้ อาหาร ตู้เย็น ไมโครเวฟ ตู้น้ำ ล็อกเกอร์ บอร์ดประกาศ
  const tx=d.rt[0],tz=d.rt[1];b.add(puff(.78,.06,1.5,.025),'#e9c48e',tx,.72,tz);for(const p of[-1,1])for(const q of[-1,1])b.add(G3.stem,'#4a5663',tx+p*.32,.36,tz+q*.65,.03,.72,.03);
  d.rs.forEach(([x,z],i)=>{b.add(puff(.42,.07,.42,.03),['#ffb52e','#5aa98a','#ef7a5a','#5aa7c9'][i%4],x,.42,z);for(const p of[-1,1])for(const q of[-1,1])b.add(G3.stem,'#4a5663',x+p*.15,.2,z+q*.15,.018,.42,.018);b.add(BOWL,'#fffaf0',tx+(x<tx?-.24:.24),.75,z,.085).add(G3.sph,'#fffdf6',tx+(x<tx?-.24:.24),.8,z,.07,.045,.07)});
  ['egg','morning','fchick','mango'].forEach((k,i)=>{const m=dishMesh(k,1);m.scale.setScalar(.135);m.position.set(tx+(i%2?.03:-.03),.752,tz-.51+i*.34);w.add(m)});
  b.add(puff(.52,1.35,.5,.05),'#f4f6f5',x2-.36,.69,zr+.36).add(G3.box,'#aab4b8',x2-.36,.95,zr+.62,.48,.012,.01).add(G3.stem,'#8f999d',x2-.55,1.1,zr+.63,.012,.22,.012).add(puff(.44,.26,.34,.03),'#2c2f35',x2-.36,1.5,zr+.36).add(G3.box,'#6a7580',x2-.4,1.5,zr+.535,.26,.17,.01);
  b.add(puff(.32,.8,.32,.04),'#ffffff',x2-.95,.4,zr+.28).add(G3.cyl,'#8fd0ee',x2-.95,1,zr+.28,.13,.36,.13).add(G3.sph,'#8fd0ee',x2-.95,1.18,zr+.28,.13,.06,.13).add(G3.box,'#d5383a',x2-.99,.66,zr+.45,.04,.05,.03).add(G3.box,'#2f7fc0',x2-.89,.66,zr+.45,.04,.05,.03);
  for(let i=0;i<3;i++)b.add(puff(.3,1.15,.36,.02),['#5aa98a','#6ab89a','#5aa98a'][i],hx+.24+i*.31,.58,zr+.27).add(G3.box,'#2f5a4a',hx+.33+i*.31,.62,zr+.455,.02,.1,.01).add(G3.box,'#3f7a64',hx+.24+i*.31,.98,zr+.455,.16,.015,.01).add(G3.box,'#3f7a64',hx+.24+i*.31,.93,zr+.455,.16,.015,.01);
  plant(b,x2-.35,hd-.38,.62);
  // ห้องน้ำ: สองห้องย่อย อ่างล้างมือ กระจก
  d.wl=[0,1].map(i=>{const X=d.wc[i],cw=dw/2;b.add(G3.box,'#8cc4b6',X+cw/2-.03,.85,zb+.55,.05,1.5,1.1).add(puff(cw-.34,1.42,.05,.02),'#4fa08e',X-.02,.86,zb+1.1).add(G3.box,'#8cc4b6',X-cw/2+.09,.85,zb+1.1,.13,1.5,.06).add(G3.box,'#8cc4b6',X+cw/2-.11,.85,zb+1.1,.13,1.5,.06).add(G3.box,'#8cc4b6',X,1.62,zb+1.1,cw,.07,.07);
    b.add(puff(.34,.32,.42,.1),'#ffffff',X,.24,zb+.5).add(G3.cyl,'#f4f8f8',X,.42,zb+.55,.18,.05,.22).add(G3.cyl,'#cfe4ea',X,.45,zb+.55,.11,.01,.14).add(puff(.4,.36,.16,.05),'#ffffff',X,.66,zb+.2).add(G3.cyl,'#ffffff',X+cw/2-.1,.75,zb+.55,.06,.1,.06,0,0,PI/2);
    const m=mesh(G3.sph,new THREE.MeshBasicMaterial({color:lin('#39c46a'),toneMapped:false}),false);m.scale.set(.045,.045,.02);m.position.set(X+.18,1,zb+1.135);w.add(m);return m});
  const[kx,kz]=d.ws;b.add(puff(.44,.12,.8,.04),'#ffffff',x2-.28,.82,kz).add(G3.box,'#8a5a34',x2-.27,.5,kz,.36,.55,.7).add(G3.cyl,'#cfe4ea',x2-.3,.885,kz,.14,.01,.2).add(G3.stem,'#e9eef0',x2-.12,.98,kz,.015,.2,.015).add(puff(.07,.15,.07,.02),'#ff9fb4',x2-.16,.95,kz+.28).add(G3.box,'#e9eef0',x2-.06,1.4,kz,.03,.62,.72);e.add(G3.box,'#d3f0f4',x2-.08,1.4,kz,.012,.54,.64);
  sign3(w,'srm','ห้องกินข้าวพนักงาน','#2f7a6a',(x1+x2)/2+.3,2.5,hd,l>1?2.1:1.9);sign3(w,'swc','ห้องน้ำพนักงาน','#3a7f9a',dx,2.55,zb+.1,l>1?1.9:1.7);
  halo(tx,2,tz,1.3,'#ffd9a0',.35);pool(tx,tz,1.5,'#ffc070',.25,.04);pool(dx,zr-.7,1.3,'#dff6ff',.14,.04);
  for(const[x,z,a,c]of[[tx,tz,1.7,2.3],[dx,zr+.35,dw+.3,1],[dx,zb+.7,dw+.3,1.6],[sx,sz,2,1.1]]){const q=shade(a,c,.026);q.position.x=x;q.position.z=z;w.add(q)}};

/* ---- คนล้างจาน ---- */
const DDX=12;const showDd=()=>{D.dirty.forEach((m,i)=>m.visible=!!S&&i<S.dd);D.clean.forEach((m,i)=>m.visible=!S?i<7:i<S.dcl%13)};
// พนักงานเก็บจานเดินเอาจานเปื้อนไปส่งที่อ่าง
const toWash=(a,pile)=>{const hw=D.W/2,wz=D.wz;a.pose('carry');route(a,D.cx,wz,()=>{const put=()=>{if(S.dd>=DDX){a.wait=.5;a.next=put;return}a.G.rotation.y=PI/2;a.pose('place');a.wait=.4;a.next=()=>{S.dd=Math.min(DDX,S.dd+a.dirt);a.dirt=0;pile();showDd();a.pose('idle');snd(330,300);a.out=[[hw+1.15,wz],[D.cx,wz]]}};put()},[[hw+1.15,wz],[hw+1.42,D.zp-.62]])};
const washDo=a=>{if(!S.dd){a.pose('idle');return}a.G.rotation.y=0;a.pose('eat');a.chop=1;later(a,1.5-G.u.wash*.1,()=>{a.chop=0;a.body.rotation.x=0;if(S&&S.dd>0){S.dd--;S.dcl++;showDd()}})};

/* ---- พนักงานที่กำลังพัก: กินข้าว แล้วสลับไปเข้าห้องน้ำทีละคน ---- */
let REST=[],WCB=[0,0];
const restSit=(a,first)=>{const[x,z,r]=a.seat;a.G.visible=true;a.G.position.set(x,0,z);a.G.rotation.y=r;a.sit(true);a.pose('eat');later(a,first?rnd(4,16):rnd(12,24),()=>restGo(a))};
const restGo=a=>{const i=WCB.indexOf(0);if(i<0||REST.filter(q=>q.trip).length)return later(a,4,()=>restGo(a));WCB[i]=1;a.trip=1;const[x,z]=a.seat,hall=D.W/2+D.A+.45,dz=D.D/2-1.35,wx=D.wc[i],wz=D.zr-1.12,ez=D.zr-.62,side=z>D.rt[1]?D.rt[1]+1.02:D.rt[1]-.98,go=(p,f)=>{a.path=p;a.mv=1;a.cb=f};
  a.sit(false);a.pose('idle');const out=[[x,side],[hall+.8,dz],[hall,dz],[hall,ez],[hall+.85,ez]];
  go([...out,[wx,wz]],()=>{a.G.rotation.y=PI;later(a,.3,()=>{a.G.visible=false;D.wl[i].material.color.copy(lin('#e0322e'));later(a,rnd(3,5),()=>{a.G.visible=true;D.wl[i].material.color.copy(lin('#39c46a'));WCB[i]=0;
    go([[D.ws[0],D.ws[1]]],()=>{a.G.rotation.y=PI/2;a.pose('eat');later(a,1.4,()=>{a.pose('idle');go(out.slice().reverse().concat([[x,z]]),()=>{a.trip=0;restSit(a)})})})})})})};
const restStaff=()=>{REST.forEach(a=>scene.remove(a.G));WCB=[0,0];REST=D.rs.slice(0,G.size>1?4:3).map((s,i)=>{const a=actor(SG.rest[i%SG.rest.length],SG.leg,1.02);a.seat=s;a.sp=2.4;scene.add(a.G);restSit(a,1);return a})};

/* ---- รถเข็นเก็บจาน ---- */
let ctG;const cartMesh=()=>{if(!ctG){const b=new B;for(const y of[.26,.6])b.add(puff(.5,.13,.66,.04),'#8f9aa1',0,y,0).add(G3.box,'#59646b',0,y+.055,0,.42,.03,.58);for(const p of[-1,1])for(const q of[-1,1])b.add(G3.stem,'#dfe4e6',p*.22,.42,q*.29,.018,.62,.018).add(G3.cyl,'#22252b',p*.2,.07,q*.27,.07,.05,.07,0,0,PI/2);
  b.add(G3.stem,'#dfe4e6',-.22,.78,-.3,.016,.22,.016).add(G3.stem,'#dfe4e6',.22,.78,-.3,.016,.22,.016).add(G3.stem,'#d5281f',0,.88,-.3,.022,.48,.022,0,0,PI/2).add(puff(.2,.26,.16,.03),'#3f9a45',.33,.42,.12).add(puff(.16,.1,.12,.03),'#ffd23a',-.12,.36,.18).add(puff(.2,.05,.16,.02),'#8fd0ee',.1,.35,-.1);ctG=b.geo()}return mesh(ctG)};
const giveCart=a=>{const c=a.cart=cartMesh();a.G.add(c);a.G.add(Object.assign(shade(.8,.95),{name:'cs'}));a.dirt=0;a.pile=[...Array(CTN)].map((_,i)=>{const m=mesh(SG.pile);m.position.set([-.11,.12,0,-.1,.11][i],i<2?.67:i==2?.78:.33,[-.14,.12,0,.12,-.12][i]);m.rotation.y=i*2;m.visible=false;c.add(m);return m});cartAt(a,0)};
const CTN=5; // เก็บได้ 5 โต๊ะต่อเที่ยว
const cartAt=(a,side)=>a.cart.position.set(side?-.66:0,0,side?.05:.66);

/* ---- แม่บ้าน: ถูคราบบนพื้น ถ้าพื้นเลอะ ทิปจะลดลง ---- */
let mpG,stM;const mopMesh=()=>{if(!mpG){const b=new B;b.add(G3.stem,'#e9c48e',0,.62,.06,.022,1.3,.022,.32).add(puff(.3,.07,.14,.03),'#2f7fc0',0,.06,.27);for(let i=0;i<9;i++)b.add(G3.stem,'#f4f1ea',-.13+i*.033,.035,.31,.018,.16,.018,PI/2.2);mpG=b.geo()}const m=mesh(mpG);m.position.set(.05,0,.3);return m};
const messClean=()=>1-Math.min(.3,(S?S.mess.length:0)*.06);
const spill=t=>{if(S.mess.length>=6||rnd()>.55)return;if(!stM)stM=new THREE.MeshStandardMaterial({color:lin('#7a3a16'),transparent:true,opacity:.62,roughness:.12,depthWrite:false});const g=new THREE.Group;for(let i=0;i<4;i++){const c=new THREE.Mesh(G3.disc,stM),r=i?rnd(.05,.1):.2;c.scale.set(r*1.3,r,1);c.rotation.x=-PI/2;c.position.set(i?rnd(-.3,.3):0,.032+i*.001,i?rnd(-.2,.2):0);c.renderOrder=2;g.add(c)}g.position.set(clamp(t.x+rnd(-.7,.7),D.lx+.7,D.cx-.3),0,t.a);scene.add(g);PLT.push(g);S.mess.push({g,x:g.position.x,z:t.a})};
const mop=(a,s,f)=>{a.G.rotation.y=PI/2;a.pose('eat');a.mop=1;later(a,s,()=>{a.mop=0;a.body.rotation.y=0;a.stick.rotation.y=0;f&&f()})};
const maidDo=a=>{const m=S.mess.find(m=>!m.cl);if(m){m.cl=1;return route(a,m.x-.55,m.z,()=>mop(a,1.7,()=>{const i=S?S.mess.indexOf(m):-1;if(i>=0){S.mess.splice(i,1);scene.remove(m.g);const p=PLT.indexOf(m.g);if(p>=0)PLT.splice(p,1);snd(700,940)}}))}
  if((a.rm=(a.rm||0)+1)%2)return mop(a,rnd(1.2,2));route(a,rnd(D.lx+.4,D.cx-.4),pick(D.al),()=>{})};

/* ---- พนักงานต้อนรับหน้าร้าน ---- */
const HELLO=['ยินดีต้อนรับค่ะ!','เชิญด้านในเลยค่ะ','สวัสดีค่ะ กี่ท่านคะ','โต๊ะว่างพอดีเลยค่ะ'];
const greet=(i,t=1.3)=>{const a=workers.find(w=>w.kind=='host');if(!a||a.wait>0)return;a.pose('wave');if(S)pop({x:a.hx,z:a.hz},HELLO[i],1);later(a,t,()=>a.pose('idle'))};
