/* rail.js: สาขาติดรถไฟฟ้า BTS และ MRT รางลอยฟ้าหลังร้าน ทางเดินลอยฟ้า ทางลงใต้ดินหน้าร้าน
   ขบวนรถวิ่งเข้าสถานีจริง ผู้โดยสารลงมาเป็นระลอก ใช้ชื่อย่อบนป้ายเท่านั้น ไม่มีตราของผู้ให้บริการ */
BR2.rail={n:'สาขาติด BTS และ MRT',t:'ผู้โดยสารลงรถมาเป็นระลอก เตรียมของให้ทันทุกขบวน',lv:8,c:30000,m:1.18,j:['office','student','coder','nurse'],pt:1,sp:1.5,col:'#2f7f5a',g:'bk',aw:['#ffffff','#2f7f5a'],C:['#dfe6ea','#c9d6dd','#eee6d8','#b9cdd6']};
BRJ.rail=['office','student','coder','nurse','influ','gamer','post'];
SGB.rail=['tballs','rpork'];SGB.rail.forEach(k=>SGK[k]='rail');
Object.assign(SGM,{tballs:['ลูกชิ้นขบวนรถไฟ','etc',10,0,1,'ปลาแท้ปั้นเป็นโบกี้ ต่อกันทั้งขบวน'],rpork:['หมูเด้งขบวนด่วน','meat',12,0,1,'หมักนุ่ม สุกไวใน 30 วินาที']});Object.assign(SGN,{tballs:'โบกี้ปลา',rpork:'หมูด่วน'});
STY.rail={p:'#2a5a72',w:'#e9eef0',c:['#2f8f6a','#1f6a4e'],f:'#e6e9ec',l:['p','#2f7f5a','#fff3cc'],t:'ลงสถานี กินสุกี้',k:'#5affb0'};
LCC.rail=['ผู้โดยสารรถไฟฟ้า','ถึงสถานีแล้ว หิวพอดีเลย',{shirt:'#3f7fb0',pants:'#2b3448',long:1},b=>{b.add(puff(.34,.42,.17,.06),'#e8a02a',0,.62,-.25);badge(b,'#5fd0a0',-.12,.62);b.add(G3.edge,'#22252b',0,HH+.06,-.02,.43,.43,.6);for(const s of[-1,1])b.add(G3.cyl,'#22252b',s*.42,HH+.02,-.01,.1,.08,.1,0,0,PI/2)},{shirt:'#f4f1ea',pants:'#3a4660',girl:1,long:1},b=>{lcSkirt(b,'#2f7f5a','#1f5a3e',.26);lcSash(b,'#8a5a34','#f2c23f');b.add(puff(.2,.17,.1,.03),'#8a5a34',.25,.42,.14);specs(b)}];
Object.assign(DISH,{
 tballs:(b,g)=>{b.add(puff(2.1,.12,1.35,.05),'#8a5a34',0,.07,0);for(const z of[-.42,.42])b.add(G3.box,'#5a3a24',0,.14,z*.5,1.9,.02,.04);[['#fff6ea','#3f9a57'],['#fff6ea','#e8742a'],['#fff6ea','#3f86c9']].forEach(([c,s],i)=>{const x=-.64+i*.64,z=i%2?.06:-.02;g.add(puff(.56,.4,.5,.12),c,x,.38,z).add(puff(.57,.09,.51,.03),s,x,.3,z);for(const q of[-.14,.14])b.add(puff(.17,.15,.02,.006),'#3a2a22',x+q,.45,z+.252).add(G3.cyl,'#3a2a22',x+q,.18,z+.22,.07,.05,.07,PI/2);if(i<2)b.add(G3.box,'#8a5a34',x+.32,.25,z,.1,.05,.08)});b.add(G3.lo,'#ffd23a',.93,.36,.06,.05,.05,.07);tagLeaf(b,-.5,-.56)},
 rpork:(b,g,t)=>{lac(g);heap(g,13,.6,(x,l,z,i)=>{g.add(puff(.38,.15,.3,.07),['#f0a09a','#f5b2a8','#e8908c'][i%3],x,.22+l*.17,z,1,1,1,rnd(-.2,.2),i*1.3,rnd(-.2,.2))});for(let i=0;i<30;i++)b.add(G3.lo,i%3?'#fff1cc':'#3a2a20',rnd(-.5,.5),.43+rnd(.06),rnd(-.4,.4),.02);b.add(puff(.44,.02,.24,.008),'#fffaf0',.68,.42,.42,1,1,1,.5,.5).add(G3.box,'#2f7f5a',.67,.437,.43,.36,.01,.05,.5,.5);spring(b,8,.46,.45);tagLeaf(b,-.74,-.56)}});
ROOF.rail=[a=>{a(puff(1.9,.95,.8,.16),'#f7f9fa',0,.72,0);a(puff(1.92,.16,.82,.05),'#2f8f6a',0,.48,0);a(puff(1.92,.07,.82,.03),'#f2a02a',0,.34,0);for(let i=0;i<4;i++)a(puff(.3,.34,.03,.02),'#26323f',-.66+i*.44,.86,.41);a(puff(.04,.42,.6,.02),'#26323f',.95,.84,0);a(G3.box,'#8f9aa1',0,.12,0,1.9,.08,.9);for(const x of[-.6,.6])for(const z of[-.3,.3])a(G3.cyl,'#26323f',x,.16,z,.13,.1,.13,PI/2);for(const s of[-1,1])a(G3.sph,'#fff3b0',.96,.5,s*.25,.05,.07,.07);a(G3.hemi,'#c8161d',0,1.2,0,.42,-.3,.36);a(G3.sph,'#fff3dc',-.1,1.3,0,.14);a(G3.sph,'#7fbf45',.14,1.3,.04,.13)},
  a=>{a(G3.stem,'#5a6672',0,.7,0,.08,1.4,.08);a(puff(1.35,1.2,.22,.12),'#22508a',0,1.5,0);a(puff(1.1,.95,.24,.08),'#ffffff',0,1.5,0);a(puff(.66,.5,.05,.08),'#22508a',0,1.58,.13);a(puff(.5,.2,.03,.04),'#bfe6f4',0,1.65,.165);for(const s of[-1,1]){a(G3.lo,'#ffe08a',s*.2,1.42,.16,.05);a(G3.stem,'#22508a',s*.24,1.2,.13,.03,.26,.03,0,0,s*.5)}a(G3.cyl,'#5a6672',0,.05,0,.4,.1,.4)}];
/* ---- สถานีและขบวนรถ ---- */
let RL=null;const RLY=4.5,RLX=-5;let rlG=null;
const railCar=()=>{if(rlG)return rlG;const mk=(c1,c2,hd)=>{const b=new B;b.add(puff(5.1,1.5,1.75,.22),'#f7f9fa',0,.95,0).add(puff(5.12,.2,1.78,.05),c1,0,.5,0).add(puff(5.12,.09,1.78,.03),c2,0,.33,0).add(G3.box,'#3a434c',0,.12,0,4.6,.2,1.3).add(puff(4.2,.16,1.2,.05),'#c3ccd2',0,1.76,0);for(const s of[-1,1]){for(let i=0;i<4;i++)b.add(puff(.78,.56,.03,.05),'#26323f',-1.92+i*1.28,1.14,s*.88);for(let i=0;i<3;i++)b.add(G3.box,'#dfe5e9',-1.28+i*1.28,.94,s*.885,.4,1.12,.02).add(G3.box,'#8f9aa1',-1.28+i*1.28,.94,s*.9,.02,1.12,.01)}if(hd){b.add(puff(.05,.72,1.3,.03),'#26323f',hd*2.55,1.14,0);for(const s of[-1,1])b.add(G3.sph,'#fff3b0',hd*2.56,.52,s*.55,.05,.1,.12)}return b.geo()};return rlG=[mk('#2f8f6a','#f2a02a',-1),mk('#2f8f6a','#f2a02a',0),mk('#2f8f6a','#f2a02a',1)]};
const rlT={},railTx=(t,c)=>rlT[t]||(rlT[t]=new THREE.MeshBasicMaterial({toneMapped:false,map:cv(640,160,(x,w,h)=>{const k=t.slice(0,3),r=t.slice(4);x.fillStyle=c;x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(14,24,184,112);x.textBaseline='middle';x.textAlign='center';x.fillStyle=c;x.font='600 84px Mitr,"Noto Sans Thai",sans-serif';x.fillText(k,106,86,168);x.fillStyle='#fff';x.font='600 74px Mitr,"Noto Sans Thai",sans-serif';x.fillText(r,416,84,410)})}));
const railSign=(w,t,c,x,y,z,s=1,ry=0)=>{const m=mesh(new THREE.PlaneGeometry(2.8*s,.7*s),railTx(t,c),false);m.position.set(x,y,z);m.rotation.y=ry;w.add(m)};
const railLand=(w,b,sky,z,hw,hd)=>{const tz=z-4.9,Y=RLY;
  // ตึกสูงย่านสถานี และถนนใต้ราง
  for(let i=0;i<10;i++){const x=-29+i*6.4,H=13+(i*7%5)*2.6,c=['#9fb6c6','#c9bfae','#86a5ba','#d3dadf'][i%4],f=z-12;sky.add(G3.box,c,x,H/2,f-1.6,5.2,H,3.2);for(let r=0;r<H/1.3-1;r++){sky.add(G3.box,'#cfe3ec',x,r*1.3+2,f+.02,4.7,.6,.05);if((r*3+i)%4)NW.add(G3.box,'#ffe0a0',x+(r%3-1)*1.45,r*1.3+2,f+.06,1.4,.54,.03)}}
  b.add(G3.box,'#6d7582',0,-.006,tz,66,.03,5.4).add(G3.box,'#f2c230',0,.012,tz+2.5,66,.02,.08);for(let i=0;i<16;i++)b.add(puff(1.9,.42,.7,.1),'#cfc8bc',-30+i*4,.2,tz).add(G3.sph,i%2?'#5fa845':'#7fbf4a',-30.4+i*4,.62,tz,.5,.4,.4).add(G3.sph,'#6fb84a',-29.5+i*4,.6,tz,.42,.34,.36);
  // ตอม่อ คานราง
  for(let i=-4;i<5;i++){const x=i*7.4+1;b.add(puff(.95,Y-1.1,.95,.12),'#d5d1c8',x,(Y-1.1)/2,tz).add(puff(1.1,.7,3.3,.14),'#dedad1',x,Y-.95,tz)}
  b.add(G3.box,'#e4e0d7',0,Y-.4,tz,66,.5,3.5).add(G3.box,'#cbc6bb',0,Y+.1,tz+1.72,66,.6,.1).add(G3.box,'#cbc6bb',0,Y+.1,tz-1.72,66,.6,.1).add(G3.box,'#2f8f6a',0,Y-.35,tz+1.76,66,.12,.02);for(const q of[-.55,.55])b.add(G3.box,'#6a7580',0,Y-.1,tz+q,66,.1,.1);
  // ชานชาลาและหลังคา
  const L=20,sx=RLX;b.add(G3.box,'#eceae4',sx,Y-.55,tz+2.7,L,.5,2).add(G3.box,'#f2c230',sx,Y-.285,tz+1.84,L,.02,.16).add(G3.box,'#bfe0ea',sx,Y+.25,tz+3.66,L,.95,.05).add(G3.box,'#5a6672',sx,Y+.75,tz+3.66,L,.07,.1);
  for(let i=0;i<6;i++){const x=sx-L/2+1+i*(L-2)/5;b.add(G3.stem,'#f4f6f7',x,Y+1.1,tz+3.3,.09,2.9,.09).add(G3.box,'#f4f6f7',x,Y+2.6,tz+2.9,.16,.14,2,-.1)}b.add(G3.box,'#3f8a72',sx,Y+2.72,tz+2.9,L+.8,.12,2.1,-.1).add(G3.box,'#f2a02a',sx,Y+2.66,tz+3.99,L+.8,.16,.08);
  for(let i=0;i<7;i++){const x=sx-8+i*2.7;e0(x)}function e0(x){NW.add(G3.box,'#fff3c8',x,Y+2.62,tz+2.6,1.5,.05,.2);halo(x,Y+2.3,tz+3,1.3,'#ffe6a8',.3)}
  railSign(w,'BTS สถานีสุกี้อากง','#2f7f5a',sx,Y+3.15,tz+4.0,1.5);railSign(w,'BTS สถานีสุกี้อากง','#2f7f5a',sx+7.2,Y+3.15,tz+4.0,1.1);railSign(w,'BTS สถานีสุกี้อากง','#2f7f5a',sx-7.2,Y+3.15,tz+4.0,1.1);
  // คนรอรถ
  for(let i=0;i<9;i++){const v=mkJob(pick(BRJ.rail)),m=mesh(v.g.idle);m.position.set(sx-8.5+i*2.1+rnd(-.4,.4),Y-.3,tz+2.5+rnd(-.2,.6));m.rotation.y=PI+rnd(-.6,.6);m.scale.setScalar(.82);w.add(m);RLP.push(m)}
  // ทางเดินลอยฟ้าเลียบข้างร้าน ลงบันไดหน้าร้าน
  const kx=-hw-12.3,y=3.7,z1=hd+.1;b.add(G3.box,'#e4e0d7',kx,y,(tz+2.6+z1)/2,1.9,.25,z1-tz-2.6);for(const s of[-1,1])b.add(G3.box,'#bfe0ea',kx+s*.93,y+.55,(tz+2.6+z1)/2,.05,.8,z1-tz-2.6).add(G3.box,'#5a6672',kx+s*.93,y+.98,(tz+2.6+z1)/2,.09,.07,z1-tz-2.6);b.add(G3.box,'#3f8a72',kx,y+2.35,(tz+2.6+z1)/2,2.3,.1,z1-tz-2.6);for(let q=tz+3.4;q<=z1;q+=3.4)b.add(puff(.5,y,.5,.08),'#d5d1c8',kx,y/2,q).add(G3.stem,'#f4f6f7',kx-.93,y+1.3,q,.06,2.1,.06).add(G3.stem,'#f4f6f7',kx+.93,y+1.3,q,.06,2.1,.06);
  for(let i=0;i<12;i++)b.add(G3.box,i%2?'#d9d4ca':'#eceae4',kx+1.1+i*.3,y-.15-i*.3,z1-.6,.32,.3,1.2);b.add(G3.box,'#5a6672',kx+2.75,y/2+.95,z1,4.9,.07,.07,0,0,-.785);railSign(w,'BTS ทางเชื่อมลอยฟ้า','#2f7f5a',kx,y+1.75,z1+.08,.78);
  // ทางลงสถานีใต้ดิน
  const ux=-hw-7.4,uz=hd-.7;b.add(G3.box,'#26323a',ux,.012,uz,2.3,.02,2.3);for(let i=0;i<7;i++)b.add(G3.box,i%2?'#8f9aa1':'#aeb8be',ux,.03-i*.001,uz+1-i*.3,2,.02,.24);for(let i=0;i<5;i++)b.add(G3.box,['#8f9aa1','#77828a','#5f6a72','#49545c','#343e46'][i],ux,.045,uz+.95-i*.42,2,.02,.38);
  for(const s of[-1,1])b.add(puff(.18,.95,2.5,.04),'#e9eef0',ux+s*1.15,.47,uz).add(G3.box,'#9fd3e6',ux+s*1.15,1.5,uz-.1,.05,1.15,2.2);b.add(puff(2.5,.95,.18,.04),'#e9eef0',ux,.47,uz-1.2).add(G3.box,'#22508a',ux,2.35,uz-.65,2.7,.16,1.5,.1).add(G3.box,'#f2c230',ux,2.3,uz+.12,2.7,.1,.06);for(const s of[-1,1])b.add(G3.stem,'#f4f6f7',ux+s*1.15,1.2,uz+.05,.06,2.3,.06).add(G3.stem,'#f4f6f7',ux+s*1.15,1.2,uz-1.2,.06,2.3,.06);b.add(G3.stem,'#c9d2d5',ux,.95,uz+.2,.03,1.9,.03,PI/2-.2);
  railSign(w,'MRT ทางเข้า 1','#22508a',ux,2.78,uz+.16,.98);halo(ux,1.9,uz+.4,2,'#bfe0ff',.4);pool(ux,uz+1.9,1.9,'#dfeeff',.25,.05);
  // เสาป้ายใกล้ร้าน มองเห็นจากหน้าร้าน
  const px=-hw-3.35,pz=hd+2.25;b.add(G3.stem,'#5a6672',px,1.5,pz,.055,3,.055).add(puff(1.7,1.2,.1,.05),'#f4f6f7',px,2.75,pz);railSign(w,'BTS ลอยฟ้า','#2f7f5a',px,3.02,pz+.06,.66);railSign(w,'MRT ใต้ดิน','#22508a',px,2.48,pz+.06,.66);
  // ขบวนรถสองราง
  const g=new THREE.Group,G0=railCar();[0,1,1,2].forEach((k,i)=>{const m=mesh(G0[k]);m.position.x=-7.95+i*5.3;g.add(m)});g.position.set(-70,Y-.05,tz);w.add(g);RL={g,st:'away',t:2.5,d:1,n:0,w}};
let RLP=[];const railMore=()=>G.tab>8?3:2;
// ขบวนเข้า จอด ออก แล้วสลับทิศ ทุกครั้งที่ถึงสถานีผู้โดยสารจะลงมาที่ร้าน สลับกับรอบของใต้ดิน
const railStep=dt=>{if(!RL||G.at!='rail'||RL.w!==world)return;const p=RL.g.position,r=RL;r.t-=dt;
  if(r.st=='away'){if(r.t<=0){r.st='in';p.x=-62*r.d;r.g.visible=true}else r.g.visible=false}
  else if(r.st=='in'){const d=(RLX-p.x)*r.d;p.x+=r.d*Math.min(15,Math.max(.7,d*1.15))*dt;if(d<.06){p.x=RLX;r.st='stop';r.t=2.6;railCome('BTS')}}
  else if(r.st=='stop'){if(r.t<=0){r.st='out';r.v=.5}}
  else{r.v=Math.min(16,r.v+dt*5);p.x+=r.d*r.v*dt;if(Math.abs(p.x)>66){r.st='away';r.t=rnd(5,8);r.d*=-1;if(++r.n%2)r.mr=rnd(2,4)}}
  if(r.mr>0&&(r.mr-=dt)<=0)railCome('MRT')};
const railCome=k=>{if(!S||S.prep||S.t<=6||S.end)return;S.rush=railMore();S.rk0=k;S.next=Math.min(S.next,k=='BTS'?1.1:.5);if(rk()!='cust')msg(k=='BTS'?'BTS เข้าสถานีแล้ว! ผู้โดยสารกำลังลงมา':'MRT ถึงสถานีแล้ว! ลูกค้าขึ้นบันไดมาเพียบ');snd(784,988,1175)};
// จุดที่ลูกค้าโผล่มา: บันไดทางเดินลอยฟ้า หรือทางขึ้นใต้ดิน
const railFrom=i=>S.rk0=='BTS'?[-D.W/2-8.6-i*.55,D.D/2+1.1+(i%2)*.5]:[-D.W/2-7.4+(i%2?.4:-.4),D.D/2+.6+(i>1?-.5:0)];
