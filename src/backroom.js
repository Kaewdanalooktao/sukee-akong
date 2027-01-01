/* backroom.js: มุมล้างจานในครัว และห้องกินข้าวพนักงานต่อจากครัว ห้องน้ำเป็นอาคารแยกฝั่งตรงข้ามครัว กว้าง D.B */
const buildBack=(w,b,e,d,l)=>{const hw=d.W/2,hd=d.D/2,x1=hw+d.A,B0=d.B,x2=x1+B0,zp=d.zp,zr=d.zr,hx=x1+.9;
  // ---- มุมล้างจาน: อ่างสเตนเลสสองหลุม ก๊อก ฟองสบู่ ชั้นคว่ำจาน ----
  const sx=hw+2.52,sz=zp-.36;b.add(puff(1.44,.8,.56,.03),'#c3c9cc',sx,.45,sz).add(G3.box,'#dfe4e6',sx,.88,sz,1.48,.05,.6).add(G3.box,'#9fb0b8',sx,.4,sz-.285,1.3,.6,.01);
  for(const q of[-.02,.36]){b.add(G3.box,'#5d6a70',sx-.12+q,.907,sz,.33,.012,.4).add(G3.box,'#a9dbe8',sx-.12+q,.915,sz,.28,.01,.35);for(let i=0;i<12;i++)b.add(G3.lo,i%3?'#ffffff':'#e3f5fb',sx-.12+q+rnd(-.12,.12),.93,sz+rnd(-.15,.15),rnd(.025,.05))}
  b.add(G3.stem,'#eef2f3',sx+.05,1.05,sz+.22,.018,.3,.018).add(G3.arc,'#eef2f3',sx+.05,1.19,sz+.13,.09,.09,.09,0,PI/2).add(G3.sph,'#d5383a',sx-.03,.97,sz+.23,.03).add(G3.sph,'#2f7fc0',sx+.13,.97,sz+.23,.03).add(puff(.08,.2,.08,.02),'#ffd23a',sx+.47,1.01,sz+.18).add(G3.box,'#3f9a45',sx+.47,.925,sz-.02,.12,.03,.08);
  const stack=(x,z,c,n,dirty)=>[...Array(n)].map((_,i)=>{const q=new B;q.add(LO.P,c,0,0,0,.15);if(dirty)q.add(G3.lo,['#a86a3c','#c8481f','#6fb23a'][i%3],.03,.02,(i%3-1)*.05,.04,.015,.03);const m=mesh(q.geo());m.position.set(x+(i%3-1)*(dirty?.012:0),.91+i*.034,z);m.visible=false;w.add(m);return m});
  d.dirty=stack(sx-.56,sz+.02,'#f1e6d8',12,1);d.clean=stack(sx+.6,sz-.02,'#ffffff',12);
  sign3(w,'wash','ล้างจาน','#2f7fc0',sx,1.95,sz,l>1?1.5:1.25);
  // ---- ห้องกินข้าวพนักงาน ----
  const wall=(x,z,a,c,h=1,col='#f1ece0',cap='#2f7a6a')=>b.add(G3.box,col,x,h/2,z,a,h,c).add(G3.box,cap,x,h+.025,z,a+.05,.05,c+.05);
  b.add(G3.box,'#9aa7ae',(x1+x2)/2,-.07,(zr+hd)/2,B0+.4,.12,hd-zr+.3);
  b.add(G3.box,'#d3d8d6',(x1+hx)/2,.004,(zr+hd)/2,.9,.02,hd-zr);const dx=(hx+x2)/2,dw=x2-hx;for(let i=0;i<12;i++)b.add(G3.box,['#cf9a62','#c48c54','#d8a56e'][i%3],hx+(i+.5)*dw/12,.004,(zr+hd)/2,dw/12-.012,.02,hd-zr);b.add(G3.box,'#8a5a34',dx,-.001,(zr+hd)/2,dw,.02,hd-zr);
  wall(x2,(zr+hd)/2,.1,hd-zr,1);wall(dx,zr,dw,.1,1.1);wall(hx,zr+.3,.08,.6,1);wall(hx,hd-2.55,.08,1.1,1);wall(hx,hd-.35,.08,.7,1);wall((hx+x2)/2,hd,x2-hx,.1,1);
  for(const[x,z,h]of[[x2,hd,2.2],[x2,zr,2.2],[hx,zr,2.2],[x1+.1,zr,2.2]])b.add(G3.box,'#2f7a6a',x,h/2,z,.12,h,.12);b.add(G3.box,'#2f7a6a',(x1+x2)/2,2.2,hd,B0,.1,.1).add(G3.box,'#2f7a6a',(x1+x2)/2,2.2,zr,B0,.1,.1).add(G3.box,'#2f7a6a',x2,2.2,(zr+hd)/2,.1,.1,hd-zr);
  // ห้องกินข้าวพนักงาน: โต๊ะยาว เก้าอี้ อาหาร ตู้เย็น ไมโครเวฟ ตู้น้ำ ล็อกเกอร์ บอร์ดประกาศ
  const tx=d.rt[0],tz=d.rt[1];b.add(puff(.78,.06,1.5,.025),'#e9c48e',tx,.72,tz);for(const p of[-1,1])for(const q of[-1,1])b.add(G3.stem,'#4a5663',tx+p*.32,.36,tz+q*.65,.03,.72,.03);
  d.rs.forEach(([x,z],i)=>{b.add(puff(.42,.07,.42,.03),['#ffb52e','#5aa98a','#ef7a5a','#5aa7c9'][i%4],x,.42,z);for(const p of[-1,1])for(const q of[-1,1])b.add(G3.stem,'#4a5663',x+p*.15,.2,z+q*.15,.018,.42,.018);b.add(BOWL,'#fffaf0',tx+(x<tx?-.24:.24),.75,z,.085).add(G3.sph,'#fffdf6',tx+(x<tx?-.24:.24),.8,z,.07,.045,.07)});
  ['egg','morning','fchick','mango'].forEach((k,i)=>{const m=dishMesh(k,1);m.scale.setScalar(.135);m.position.set(tx+(i%2?.03:-.03),.752,tz-.51+i*.34);w.add(m)});
  b.add(puff(.52,1.35,.5,.05),'#f4f6f5',x2-.36,.69,zr+.36).add(G3.box,'#aab4b8',x2-.36,.95,zr+.62,.48,.012,.01).add(G3.stem,'#8f999d',x2-.55,1.1,zr+.63,.012,.22,.012).add(puff(.44,.26,.34,.03),'#2c2f35',x2-.36,1.5,zr+.36).add(G3.box,'#6a7580',x2-.4,1.5,zr+.535,.26,.17,.01);
  b.add(puff(.32,.8,.32,.04),'#ffffff',x2-.95,.4,zr+.28).add(G3.cyl,'#8fd0ee',x2-.95,1,zr+.28,.13,.36,.13).add(G3.sph,'#8fd0ee',x2-.95,1.18,zr+.28,.13,.06,.13).add(G3.box,'#d5383a',x2-.99,.66,zr+.45,.04,.05,.03).add(G3.box,'#2f7fc0',x2-.89,.66,zr+.45,.04,.05,.03);
  for(let i=0;i<3;i++)b.add(puff(.3,1.15,.36,.02),['#5aa98a','#6ab89a','#5aa98a'][i],hx+.24+i*.31,.58,zr+.27).add(G3.box,'#2f5a4a',hx+.33+i*.31,.62,zr+.455,.02,.1,.01).add(G3.box,'#3f7a64',hx+.24+i*.31,.98,zr+.455,.16,.015,.01).add(G3.box,'#3f7a64',hx+.24+i*.31,.93,zr+.455,.16,.015,.01);
  plant(b,x2-.35,hd-.38,.62);
  // ราวแขวนผ้ากันเปื้อน: ถอดก่อนไปห้องน้ำ
  b.add(G3.box,'#8a5a34',x2-.07,1.3,zr+1.25,.04,.07,.95);for(let i=0;i<3;i++)b.add(G3.stem,'#d9dee0',x2-.12,1.28,zr+.95+i*.3,.012,.08,.012,0,0,PI/2).add(puff(.05,.46,.24,.02),['#fff1dc','#1f4f7a','#c8161d'][i],x2-.13,1.02,zr+.95+i*.3);b.add(G3.stem,'#8a5a34',x2-.07,1.12,zr+.8,.025,.4,.025).add(G3.stem,'#8a5a34',x2-.07,1.12,zr+1.7,.025,.4,.025);
  // ---- สวนผักหลังห้องกินข้าว และทางเดินไปซอยหลังร้าน ----
  const gb=zr-2.9,gx0=hx+.1,gw=x2-gx0,gm=(gx0+x2)/2;
  b.add(G3.box,'#7fb35a',(x1+x2)/2+.05,-.012,(gb+zr)/2-.1,B0+.3,.03,zr-gb+.2).add(G3.box,'#dcd6ca',(hx+x2)/2-.15,.004,zr-.62,x2-x1+.1,.02,.72);for(let i=0;i<6;i++)for(let j=0;j<2;j++)b.add(puff(.5,.03,.32,.012),(i+j)%2?'#efe9de':'#e4dccd',x1+.33+i*.565,.016,zr-.79+j*.34);
  for(let z=zr-1.25;z>-hd-1.2;z-=.5)b.add(puff(.6,.03,.4,.02),'#e4dccd',x1+.45,.016,z);
  for(let r=0;r<2;r++){const z=zr-1.45-r*.92;b.add(puff(gw-.1,.26,.62,.04),'#a8703f',gm,.13,z).add(G3.box,'#5a4038',gm,.262,z,gw-.22,.02,.5);const n=Math.round(gw/.3);for(let i=0;i<n;i++){const X=gx0+.2+i*(gw-.4)/(n-1);for(let k=0;k<4;k++)b.add(G3.lo,r?['#4f9a3c','#6fb84a','#3f8a34','#8acb5a'][k]:['#7cc04a','#9bd45f','#5fa83a','#b4e07a'][k],X+(k%2?.05:-.05),.33+k*.035,z+(k<2?.09:-.09),.085,.075,.085);if(r&&i%2)b.add(G3.sph,'#e0322e',X+.03,.42,z+.17,.04).add(G3.sph,'#f0602e',X-.06,.36,z+.18,.035)}}
  // ---- ห้องน้ำพนักงาน: อาคารแยกคนละฝั่งกับครัว อยู่ซอยข้างร้านด้านซ้าย ----
  const zf=d.wf,zb=zf-1.55,ww=1.86,wm=(d.wc[0]+d.wc[1])/2,wx0=wm-ww/2;
  b.add(G3.box,'#dcd6ca',-hw-1.68,.004,zf+.75,2.9,.02,1.5);for(let i=0;i<5;i++)for(let j=0;j<3;j++)b.add(puff(.52,.03,.44,.012),(i+j)%2?'#efe9de':'#e4dccd',-hw-2.85+i*.58,.016,zf+.28+j*.48);
  b.add(puff(ww+.24,.12,1.75,.04),'#cfd6d4',wm,.05,(zb+zf)/2).add(G3.box,'#fbfaf5',wm,1.1,(zb+zf)/2,ww,2,1.5).add(G3.box,'#7fc4c9',wm,.42,(zb+zf)/2,ww+.02,.62,1.52);for(let i=0;i<ww/.22;i++)b.add(G3.box,'#a5dadd',wx0+.11+i*.22,.42,zf-.012,.012,.62,.012);
  b.add(puff(ww+.4,.12,2,.04),'#2f8f8a',wm,2.16,(zb+zf)/2+.04).add(puff(ww+.1,.08,1.5,.03),'#3aa8a2',wm,2.25,(zb+zf)/2).add(puff(ww+.34,.06,.5,.02),'#ffffff',wm,1.98,zf+.2);
  d.wl=[0,1].map(i=>{const X=d.wc[i],c=i?'#e0668c':'#3a7fc0';b.add(G3.box,'#ffffff',X,.9,zf+.0,.72,1.64,.05).add(puff(.6,1.54,.05,.02),c,X,.87,zf+.03).add(G3.box,'#ffffff',X,1.22,zf+.062,.26,.26,.01).add(G3.sph,'#e9eef0',X+.22,.84,zf+.075,.035);
    // สัญลักษณ์ชายหญิง
    b.add(G3.cyl,c,X,1.305,zf+.07,.032,.012,.032,PI/2);i?b.add(G3.cone,c,X,1.205,zf+.07,.062,.13,.012):b.add(G3.box,c,X,1.21,zf+.07,.07,.12,.012);
    const m=mesh(G3.sph,new THREE.MeshBasicMaterial({color:lin('#39c46a'),toneMapped:false}),false);m.scale.set(.05,.05,.025);m.position.set(X,1.78,zf+.04);w.add(m);return m});
  // อ่างล้างมือกลางแจ้ง
  const kz=d.ws[1],kx=d.ws[0]-.78;b.add(G3.box,'#fbfaf5',kx+.03,.85,kz,.08,1.7,.9).add(G3.box,'#2f8f8a',kx+.03,1.73,kz,.14,.06,1).add(puff(.4,.12,.72,.04),'#ffffff',kx+.26,.8,kz).add(G3.stem,'#e9eef0',kx+.26,.4,kz,.06,.8,.06).add(G3.cyl,'#cfe4ea',kx+.28,.865,kz,.13,.01,.2).add(G3.stem,'#c9d2d5',kx+.12,.96,kz,.015,.2,.015).add(puff(.07,.15,.07,.02),'#ff9fb4',kx+.15,.93,kz-.26);e.add(G3.box,'#cfeef4',kx+.075,1.32,kz,.012,.5,.6);
  // ---- โซนซักล้างของพนักงานถูพื้น: อ่างซักม็อบ เครื่องซักผ้า ที่แขวนม็อบ ราวตากผ้า ----
  {const X=-hw-1.68,z0=hd-2.95,z1=hd-.15,zm=(z0+z1)/2;b.add(G3.box,'#b9cdd2',X,.002,zm,2.7,.024,z1-z0);for(let i=0;i<5;i++)for(let j=0;j<5;j++)b.add(puff(.5,.03,.52,.01),(i+j)%2?'#e6f1f3':'#cfe2e6',X-1.06+i*.53,.018,z0+.3+j*.56);
   b.add(G3.box,'#2f8f8a',X,.6,z0-.03,2.7,1.2,.06).add(G3.box,'#e9f4f4',X,1.23,z0-.03,2.76,.07,.1).add(G3.box,'#2f8f8a',X-1.36,.6,zm,.06,1.2,z1-z0);
   b.add(puff(.92,.46,.6,.05),'#f7faf9',X-.78,.24,z0+.42).add(G3.box,'#8fc7d8',X-.78,.475,z0+.42,.74,.012,.44).add(G3.stem,'#c9d2d5',X-.78,.74,z0+.12,.02,.5,.02).add(G3.arc,'#c9d2d5',X-.78,.98,z0+.2,.09,.09,.09,0,PI/2);for(let i=0;i<9;i++)b.add(G3.lo,'#ffffff',X-.78+rnd(-.3,.3),.5,z0+.42+rnd(-.16,.16),rnd(.03,.06));
   b.add(puff(.66,.84,.6,.05),'#ffffff',X+.12,.43,z0+.4).add(G3.cyl,'#aab4b8',X+.12,.42,z0+.705,.23,.02,.23,PI/2).add(G3.cyl,'#5f8fa8',X+.12,.42,z0+.715,.18,.02,.18,PI/2).add(G3.box,'#dfe6e9',X+.12,.77,z0+.705,.56,.1,.01).add(G3.sph,'#2f7fc0',X+.32,.77,z0+.715,.03);b.add(puff(.13,.24,.1,.02),'#ff9fb4',X,.97,z0+.34).add(puff(.13,.2,.1,.02),'#5aa7c9',X+.2,.95,z0+.34);
   b.add(G3.box,'#8a5a34',X+.92,1.05,z0+.05,.7,.07,.06);for(let i=0;i<3;i++){const x=X+.7+i*.22;b.add(G3.stem,'#e9c48e',x,.66,z0+.14,.02,1.1,.02).add(G3.sph,['#e6eef0','#9fc8e0','#f2c0cc'][i],x,.14,z0+.17,.1,.12,.08)}
   b.add(G3.cyl,'#ffd23a',X+.5,.19,z0+1.2,.2,.34,.2).add(G3.cyl,'#7cc8ea',X+.5,.35,z0+1.2,.17,.02,.17).add(G3.arc,'#8f9aa1',X+.5,.36,z0+1.2,.2,.2,.1);
   for(const q of[-1,1])b.add(G3.stem,'#8f9aa1',X-1.02,.62,z1-.75+q*.55,.022,1.24,.022);for(const y of[1.2,1])b.add(G3.stem,'#c9d2d5',X-1.02,y,z1-.75,.012,1.1,.012,PI/2);[['#ffffff',-.34],['#ffd23a',0],['#8fd0ee',.34]].forEach(([c,q])=>b.add(puff(.03,.42,.28,.01),c,X-1.01,1,z1-.75+q));
   // ประตูข้างทะลุจากในร้าน
   for(const q of[-1.42,-.38])b.add(G3.box,sty().p,-hw,1.1,hd+q,.13,2.2,.13);b.add(G3.box,sty().p,-hw,2.2,hd-.9,.15,.13,1.2).add(puff(.9,.03,.86,.012),'#5f7a80',-hw,.03,hd-.9);
   sign3(w,'mpz','โซนซักล้าง','#2f8f8a',X,1.75,z0+.05,l>1?1.6:1.4);pool(X,zm,1.5,'#dff6ff',.2,.05)}
  sign3(w,'srm','ห้องกินข้าวพนักงาน','#2f7a6a',(x1+x2)/2+.3,2.5,hd,l>1?2.1:1.9);sign3(w,'swc','ห้องน้ำพนักงาน','#2f8f8a',wm,2.55,zf,l>1?1.7:1.5);
  buildGate(w,b,d,l);buildBin(w,b,d,l);halo(tx,2,tz,1.3,'#ffd9a0',.35);pool(tx,tz,1.5,'#ffc070',.25,.04);pool(wm,zf+.7,1.5,'#dff6ff',.2,.05);
  for(const[x,z,a,c]of[[tx,tz,1.7,2.3],[dx,zr+.35,dw+.3,1],[wm,(zb+zf)/2+.15,ww+.9,2.4],[sx,sz,2,1.1],[gm,zr-1.9,gw+.3,1.9]]){const q=shade(a,c,.026);q.position.x=x;q.position.z=z;w.add(q)}};

/* ---- คนล้างจาน ---- */
const DDX=12;const showDd=()=>{D.dirty.forEach((m,i)=>m.visible=!!S&&i<S.dd);D.clean.forEach((m,i)=>m.visible=!S?i<7:i<S.dcl%13)};
// พนักงานเก็บจานเดินเอาจานเปื้อนไปส่งที่อ่าง
const toWash=(a,pile)=>{const hw=D.W/2,wz=D.wz;a.pose('carry');route(a,D.cx,wz,()=>{const put=()=>{if(S.dd>=DDX&&rk()!='wash'){a.wait=.5;a.next=put;return}a.G.rotation.y=PI/2;a.pose('place');a.wait=.4;a.next=()=>{S.dd=rk()=='wash'?S.dd+a.dirt*2:Math.min(DDX,S.dd+a.dirt);a.dirt=0;pile();showDd();a.pose('idle');snd(330,300);rkRes(a,1,a.kind=='clean'?5:0);a.out=[[hw+1.15,wz],[D.cx,wz]]}};put()},[[hw+1.15,wz],[hw+1.42,D.zp-.62]])};
const washDo=a=>{if(!S.dd||rk()=='wash'){a.pose('idle');return}a.G.rotation.y=0;a.pose('eat');a.chop=1;later(a,1.5-G.u.wash*.1,()=>{a.chop=0;a.body.rotation.x=0;if(S&&S.dd>0){S.dd--;S.dcl++;showDd()}})};

/* ---- พนักงานที่กำลังพัก: กินข้าว แล้วสลับไปเข้าห้องน้ำทีละคน ---- */
let REST=[],WCB=[0,0];
const restSit=(a,first)=>{const[x,z,r]=a.seat;a.G.visible=true;a.G.position.set(x,0,z);a.G.rotation.y=r;a.sit(true);a.pose('eat');later(a,first?rnd(4,16):rnd(12,24),()=>restGo(a))};
const restGo=a=>{const i=WCB.indexOf(0);if(i<0||REST.filter(q=>q.trip).length)return later(a,4,()=>restGo(a));WCB[i]=1;a.trip=1;const[x,z]=a.seat,hall=D.W/2+D.A+.45,dz=D.D/2-1.35,wx=D.wc[i],wz=D.wf+.42,ez=D.zr-.62,bk=-D.D/2-1.05,al=-D.W/2-.92,ap=D.wf+.95,side=z>D.rt[1]?D.rt[1]+1.02:D.rt[1]-.98,go=(p,f)=>{a.path=p;a.mv=1;a.cb=f};
  a.sit(false);a.pose('idle');const out=[[x,side],[hall+.8,dz],[hall,dz],[hall,ez],[hall,bk],[al,bk],[al,ap]]; // อ้อมซอยหลังร้าน ไม่ผ่านลูกค้า
  go([...out,[wx,wz]],()=>{a.G.rotation.y=PI;later(a,.3,()=>{a.G.visible=false;D.wl[i].material.color.copy(lin('#e0322e'));later(a,rnd(3,5),()=>{a.G.visible=true;D.wl[i].material.color.copy(lin('#39c46a'));WCB[i]=0;
    go([[D.ws[0],D.ws[1]]],()=>{a.G.rotation.y=-PI/2;a.pose('wash');later(a,1.4,()=>{a.pose('idle');go(out.slice().reverse().concat([[x,z]]),()=>{a.trip=0;restSit(a)})})})})})})};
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
const spill=t=>{if(S.mess.length>=6||rnd()>.55)return;mkMess('soup',clamp(t.x+rnd(-.7,.7),D.lx+.7,D.cx-.3),t.a,t.i)};
// คราบ 4 แบบ: น้ำซุปหก รอยเท้า ขยะ แก้วแตก
const MSN={soup:'น้ำซุปหก',foot:'รอยเท้าเปื้อน',trash:'เศษทิชชู',glass:'แก้วแตก'};
const mkMess=(k,x,z,ti)=>{if(!stM)stM={soup:new THREE.MeshStandardMaterial({color:lin('#7a3a16'),transparent:true,opacity:.62,roughness:.12,depthWrite:false}),foot:new THREE.MeshBasicMaterial({color:lin('#4a3222'),transparent:true,opacity:.5,depthWrite:false})};const g=new THREE.Group,ds=(m,X,Z,sx,sz,i)=>{const c=new THREE.Mesh(G3.disc,m);c.scale.set(sx,sz,1);c.rotation.x=-PI/2;c.position.set(X,.032+i*.001,Z);c.renderOrder=2;g.add(c)};
  if(k=='soup')for(let i=0;i<4;i++){const r=i?rnd(.05,.1):.2;ds(stM.soup,i?rnd(-.3,.3):0,i?rnd(-.2,.2):0,r*1.3,r,i)}
  else if(k=='foot')for(let i=0;i<5;i++){ds(stM.foot,-.5+i*.25,(i%2?.1:-.1),.09,.055,i);ds(stM.foot,-.5+i*.25+.11,(i%2?.1:-.1),.04,.045,i)}
  else{const b=new B;for(let i=0;i<(k=='trash'?6:9);i++)k=='trash'?b.add(G3.sph,['#ffffff','#f3efe6','#ffd9d9'][i%3],rnd(-.3,.3),.05,rnd(-.2,.2),.07,.045,.06):b.add(G3.cone,i%2?'#a9dcf2':'#d9f3fb',rnd(-.28,.28),.05,rnd(-.2,.2),.045,.09,.02,rnd(3),0,rnd(3));g.add(mesh(b.geo()))}
  g.position.set(x,0,z);scene.add(g);PLT.push(g);S.mess.push({g,x,z,ti,k})};
const mop=(a,s,f)=>{a.G.rotation.y=PI/2;a.pose('eat');a.mop=1;later(a,s,()=>{a.mop=0;a.body.rotation.y=0;a.stick.rotation.y=0;f&&f()})};
const maidDo=a=>{const m=S.mess.find(m=>!m.cl&&rk()!='maid');if(m){m.cl=1;a.mc=(a.mc||0)+1;return route(a,m.x-.55,m.z,()=>mop(a,1.7,()=>{const i=S?S.mess.indexOf(m):-1;if(i>=0){S.mess.splice(i,1);scene.remove(m.g);const p=PLT.indexOf(m.g);if(p>=0)PLT.splice(p,1);snd(700,940)}}))}
  if((a.mc||0)>3){a.mc=0;return muGo(a,back=>{a.mop=1;later(a,2.4,()=>{a.mop=0;a.body.rotation.y=0;a.stick.rotation.y=0;back()})})}
  if((a.rm=(a.rm||0)+1)%2)return mop(a,rnd(1.2,2));route(a,rnd(D.lx+.4,D.cx-.4),pick(D.al),()=>{})};

/* ---- พนักงานต้อนรับหน้าร้าน ---- */
const HELLO=['ยินดีต้อนรับค่ะ!','เชิญด้านในเลยค่ะ','สวัสดีค่ะ กี่ท่านคะ','โต๊ะว่างพอดีเลยค่ะ'];
const greet=(i,t=1.3)=>{const a=workers.find(w=>w.kind=='host');if(!a||a.wait>0)return;a.pose('wave');if(S)pop({x:a.hx,z:a.hz},HELLO[i],1);later(a,t,()=>a.pose('idle'))};
