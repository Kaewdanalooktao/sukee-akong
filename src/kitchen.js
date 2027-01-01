/* kitchen.js: โซนครัวเตรียมวัตถุดิบ และจุดรับไรเดอร์ (ต่อจากผนังขวาของร้าน กว้าง D.A) */
const DVN=3; // ช่องจอดไรเดอร์
let bagG;const bagMesh=()=>{if(!bagG){const b=new B;b.add(puff(.36,.38,.25,.03),'#c99a62',0,.19,0).add(G3.box,'#c8161d',0,.2,.128,.2,.17,.006).add(G3.box,'#f2b63a',0,.2,.132,.14,.025,.004).add(G3.box,'#a87a45',0,.385,0,.32,.012,.2);for(const s of[-1,1])b.add(G3.arc,'#8a5a34',0,.38,s*.06,.08,.1,.1);bagG=b.geo()}return mesh(bagG)};
const buildAnnex=(w,b,e,m,d,l)=>{const{W,D,A}=d,hw=W/2,hd=D/2,x1=hw+A,cxm=hw+A/2,zk=-hd,zp=d.zp;
  // พื้นกระเบื้องครัว และพื้นจุดรับอาหาร
  const tt=cv(256,256,x=>{x.fillStyle='#a9b2b6';x.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=226+rnd(16)|0;x.fillStyle=`rgb(${v},${v+3},${v+4})`;x.fillRect(i*64+2,j*64+2,60,60)}});tt.wrapS=tt.wrapT=THREE.RepeatWrapping;tt.repeat.set(A/1.6,D/1.6);
  const fl=mesh(new THREE.PlaneGeometry(A,D),tileM=new THREE.MeshStandardMaterial({map:tt,roughness:.25}));fl.rotation.x=-PI/2;fl.position.set(cxm,.012,0);fl.castShadow=false;w.add(fl);b.add(G3.box,'#9aa7ae',cxm,-.07,0,A+.3,.12,D+.5);
  // ผนังหลังกระเบื้องขาว คานแดง
  b.add(G3.box,'#f3f1ec',cxm,1.5,zk-.1,A+.1,3,.16).add(G3.box,'#9c1218',cxm,3.05,zk-.04,A+.2,.16,.34);for(let r=0;r<7;r++)b.add(G3.box,'#cfd3d2',cxm,.35+r*.36,zk-.015,A,.012,.01);for(let c=0;c<A/.42;c++)b.add(G3.box,'#cfd3d2',hw+.2+c*.42,1.4,zk-.014,.012,2.5,.01);
  // ผนังขวาเตี้ย เสา คาน
  for(const[p,q]of[[-hd,hd-1.7],[hd-.95,hd]])b.add(G3.box,'#e9e6df',x1,.5,(p+q)/2,.14,1,q-p).add(G3.box,'#9c1218',x1,1.03,(p+q)/2,.2,.07,q-p);b.add(G3.box,'#9c1218',x1,.03,hd-1.32,.16,.05,.74);b.add(G3.box,'#9c1218',x1,2.35,0,.11,.11,D).add(G3.box,'#9c1218',cxm,2.35,hd,A,.13,.13);for(const z of[-hd,0,hd])b.add(G3.box,'#9c1218',x1,1.2,z,.14,2.4,.14);
  // เตาและหม้อน้ำซุป
  const sx=hw+1.15,sz=zk+.42;b.add(puff(1.7,.86,.72,.04),'#c3c9cc',sx,.45,sz).add(G3.box,'#23262a',sx,.89,sz,1.66,.03,.68);for(let i=0;i<4;i++)b.add(G3.cyl,'#2a2d31',sx-.6+i*.4,.7,sz+.37,.045,.05,.045,PI/2);
  for(const[q,c]of[[-.42,'#e8b84e'],[.42,'#5a2414']]){m.add(G3.cyl,'#dfe3e5',sx+q,1.12,sz,.3,.42,.3).add(G3.edge,'#f4f6f7',sx+q,1.33,sz,.3,.3,.5,PI/2);for(const s of[-1,1])m.add(G3.arc,'#c9ced1',sx+q+s*.3,1.2,sz,.07,.07,.1,0,0,-s*PI/2);b.add(G3.cyl,c,sx+q,1.325,sz,.285,.01,.285);e.add(G3.edge,'#ff8a3a',sx+q,.92,sz,.24,.24,.4,PI/2)}
  b.add(puff(1.8,.34,.72,.05),'#c9cfd2',sx,2.45,sz).add(G3.box,'#8f979b',sx,2.27,sz,1.7,.04,.62).add(G3.box,'#c9cfd2',sx,2.8,sz-.12,.5,.5,.36);
  // ตู้เย็นสองบานมุมหลัง
  const fx=x1-.55;b.add(puff(.86,1.95,.74,.04),'#cdd4d8',fx,1,zk+.45);b.add(G3.box,'#5a6266',fx,1,zk+.825,.012,1.8,.01).add(G3.box,'#5a6266',fx,.95,zk+.826,.8,.012,.01);for(const s of[-1,1])m.add(G3.stem,'#f4f6f7',fx+s*.07,1.35,zk+.86,.016,.5,.016).add(G3.stem,'#f4f6f7',fx+s*.07,.6,zk+.86,.016,.4,.016);
  // โต๊ะสเตนเลสเตรียมของ อ่างล้าง ชั้นวาง
  const tx=x1-.42,z0=zk+1.15,z1=zp-1.25,tl=z1-z0;b.add(G3.box,'#d5dbde',tx,.92,(z0+z1)/2,.72,.05,tl).add(G3.box,'#aeb5b8',tx,.28,(z0+z1)/2,.62,.03,tl-.1).add(G3.box,'#dfe4e6',tx+.35,1.02,(z0+z1)/2,.02,.18,tl);for(const z of[z0+.06,(z0+z1)/2,z1-.06])for(const s of[-1,1])m.add(G3.stem,'#c3c9cc',tx+s*.3,.46,z,.025,.92,.025);
  d.kz.forEach((z,i)=>{b.add(puff(.44,.045,.56,.018),['#3f9a57','#d9a566','#c8463c'][i%3],tx-.06,.965,z).add(G3.box,'#e9edef',tx+.02,.995,z+.34,.09,.008,.2).add(G3.box,'#2c1a14',tx+.02,1,z+.5,.035,.025,.13)});
  // ลังผักและวัตถุดิบใต้โต๊ะ
  const crate=(x,z,c,f)=>{b.add(puff(.5,.28,.42,.03),c,x,.44,z);for(let i=0;i<8;i++)f(x-.17+(i%4)*.115,.6,z+(i<4?-.1:.1),i)};
  crate(tx-.02,z0+.45,'#2f7fc0',(x,y,z,i)=>b.add(G3.lo,i%2?'#7fbf4a':'#a9d96b',x,y,z,.085));crate(tx-.02,z0+1.15,'#d5383a',(x,y,z)=>b.add(G3.cone,'#f07a2a',x,y,z,.045,.2,.045,PI/2.4));if(tl>2.4)crate(tx-.02,z1-.6,'#3f9a57',(x,y,z,i)=>b.add(G3.lo,i%2?'#e2483f':'#d83a2f',x,y,z,.075));
  // โถเครื่องปรุงและที่แขวนกระบวย
  for(let i=0;i<5;i++)b.add(G3.cyl,['#e8e2d2','#b5482a','#f2c230','#5a2f1e','#7fae4a'][i],tx+.24,1.05,z0+.3+i*(tl-.6)/4,.07,.17,.07).add(G3.cyl,'#2c2a2e',tx+.24,1.15,z0+.3+i*(tl-.6)/4,.072,.03,.072);
  // โต๊ะส่งของ (อากงวางออเดอร์ให้พนักงานเดลิเวอรี่)
  b.add(G3.box,'#d5dbde',d.ps[0],.95,d.ps[1],.6,.05,.6);for(const p of[-1,1])for(const q of[-1,1])m.add(G3.stem,'#c3c9cc',d.ps[0]+p*.25,.47,d.ps[1]+q*.25,.022,.94,.022);
  sign3(w,'kit','ครัวอากง','#3a6f8a',sx+.55,3.4,zk+.3,l>1?2:1.7);
  // ฉากกั้นครัวกับจุดรับไรเดอร์
  b.add(G3.box,'#f3f1ec',(hw+1.75+x1)/2,.55,zp,x1-hw-1.75,1.1,.1).add(G3.box,'#a5673a',(hw+1.75+x1)/2,1.12,zp,x1-hw-1.7,.05,.22);
  // เคาน์เตอร์รับอาหาร
  const wl=A-.25,wx=cxm;b.add(puff(wl,.98,.5,.04),'#1f8a5a',wx,.49,hd-.18).add(G3.box,'#f6efe2',wx,1.01,hd-.18,wl+.08,.06,.62);for(let i=0;i<7;i++)b.add(G3.box,i%2?'#ffffff':'#17754a',wx-wl/2+(i+.5)*wl/7,.86,hd+.078,wl/7,.13,.01);
  b.add(puff(.05,.3,.42,.02),'#22252b',hw+.55,1.24,hd-.3,1,1,1,0,-.9).add(G3.cyl,'#22252b',hw+.55,1.06,hd-.3,.09,.04,.09);e.add(G3.box,'#8ff0c4',hw+.525,1.25,hd-.335,.012,.23,.34,0,-.9);
  // ถุงกระดาษเตรียมไว้
  for(let i=0;i<3;i++)b.add(puff(.24,.3,.17,.02),'#c99a62',x1-.42,.98+.32-(i==2?0:0),zp+.35+i*.22);b.add(G3.box,'#a5673a',x1-.42,1.1,zp+.57,.42,.05,.8);
  sign3(w,'rid','จุดรับไรเดอร์','#17754a',wx,2.62,hd,l>1?2:1.75);
  // ช่องจอดมอเตอร์ไซค์
  for(let i=0;i<=DVN;i++)b.add(G3.box,'#eafff2',d.bk(i)-.45,-.006,hd+3.95,.06,.02,1.9);for(let i=0;i<DVN;i++)b.add(G3.box,'#2f9a6a',d.bk(i),-.012,hd+3.95,.84,.02,1.9)};

/* มอเตอร์ไซค์ไรเดอร์ */
let bkG;const bikeGeo=()=>{if(bkG)return bkG;const b=new B,c='#d5262b',k='#22252b';for(const z of[-.62,.66])b.add(G3.cyl,k,0,.27,z,.27,.11,.27,0,0,PI/2).add(G3.cyl,'#cfd5d8',0,.27,z,.17,.125,.17,0,0,PI/2).add(G3.cyl,k,0,.27,z,.05,.16,.05,0,0,PI/2);
  b.add(puff(.3,.26,.72,.1),c,0,.5,-.35).add(puff(.27,.1,.55,.04),'#4a4f57',0,.36,.12).add(puff(.32,.56,.13,.05),c,0,.66,.46,1,1,1,-.25).add(puff(.27,.12,.62,.05),k,0,.7,-.32).add(G3.stem,'#cfd5d8',0,.56,.58,.035,.65,.035,-.28).add(puff(.2,.16,.16,.06),c,0,.95,.5).add(G3.stem,k,0,1,.44,.022,.62,.022,0,0,PI/2);
  for(const s of[-1,1])b.add(G3.stem,'#17161a',s*.3,1,.43,.034,.13,.034,0,0,PI/2).add(G3.stem,'#cfd5d8',s*.22,1.1,.45,.01,.2,.01,0,0,-s*.4).add(puff(.13,.08,.03,.015),k,s*.27,1.2,.45);
  b.add(G3.sph,'#fff7d6',0,.95,.585,.075,.065,.03).add(puff(.16,.06,.05,.02),'#e0322e',0,.6,-.72).add(G3.stem,'#cfd5d8',.17,.3,-.5,.045,.5,.045,PI/2-.1).add(puff(.52,.5,.5,.05),'#f0702a',0,1.02,-.62).add(G3.box,'#fff',0,1.04,-.875,.34,.2,.01).add(G3.box,'#c8161d',0,1.04,-.882,.24,.05,.008).add(G3.box,'#fff4ea',0,1.2,-.62,.525,.03,.505);return bkG=b.geo()};
const newBike=()=>{const G=odFit(mesh(bikeGeo()),.55,1.9);G.add(shade(1.1,2.1));const v=odNow()?mkJob(pick(odJs())):JV.rider[rnd()<.5?1:0],R=new THREE.Group,bd=mesh(v.g.eat);bd.position.set(0,.36,-.12);R.add(bd);for(const s of[-1,1]){const q=mesh(v.leg);q.position.set(s*.15,.72,-.05);q.rotation.x=-.75;R.add(q)}G.add(R);G.scale.setScalar(1.12);const a={G,R,v,path:[],v0:0,vm:7,bike:1,no:carNo++};a.v=0;a.jv=v;scene.add(G);CARS.push(a);return a};
const bikeIn=(s,cb)=>{const a=newBike(),x=D.bk(s);a.G.position.set(-900,0,0);a.G.position.set(behind(D.lane,-D.W/2-17),0,D.lane);a.G.rotation.y=PI/2;a.v=5;a.path=[[x-2,D.lane],[x-.8,D.lane-.5],[x-.15,D.lane-1.5],[x,D.lane-2.4],[x,D.bay-.4]];a.cb=()=>{a.G.rotation.y=PI;a.R.visible=false;a.in=1;a.v=0;cb&&cb()};return a};
const bikeOut=a=>{const x=a.G.position.x;a.R.visible=true;a.rev=1;a.vm=3;a.gate=()=>{if(laneBusy(a,x))return true;a.in=0;a.ko=[x-3,D.lane,.8];return false};a.path=[[x,D.lane-2],[x-.4,D.lane-.7],[x-1.4,D.lane]];a.cb=()=>{a.rev=0;a.ko=null;a.go=1;a.vm=8;a.path=[[x+2.5,D.lane],[D.W/2+26,D.lane]];a.cb=()=>dropCar(a)}};

/* งานครัว: วัตถุดิบแต่ละอย่างมีจำนวนจำกัด พ่อครัวเตรียมมาเติม */
const skMax=()=>10+G.u.fridge*4;
const kgo=(a,x,z,r,cb)=>{const p=a.G.position,ax=D.W/2+1.15,pt=[];if(Math.abs(p.z-z)>.3){if(Math.abs(p.x-ax)>.1)pt.push([ax,p.z]);pt.push([ax,z])}pt.push([x,z]);a.path=pt;a.mv=1;a.cb=()=>{a.G.rotation.y=r;cb&&cb()}};
const later=(a,t,f)=>{a.wait=t;a.next=f};
const showSk=()=>{for(const k of G.set)if(D.trs[k])D.trs[k].visible=S.sk[k]>0;badges()};
const useSk=k=>{S.sk[k]--;if(!S.sk[k])showSk();else badges()};
/* ผู้ช่วยอากง: มาช่วยเมื่อผู้เล่นกดเรียกเท่านั้น หยิบของที่ยังขาดใส่ช่องให้ทีละอย่าง ผู้เล่นเป็นคนกดเสิร์ฟ */
// กดเรียกหนึ่งครั้ง ช่วยจนครบโต๊ะที่กำลังจัด แล้วหยุดเอง กดซ้ำเพื่อให้หยุด
const callHelp=()=>{if(!run)return;if(S.team>0)return;if((S.hk||'')[0]=='s'){callTeam();return drawHelp()}const t=curT();if(S.hg){S.hg=null;snd(330);msg('ผู้ช่วยหยุดแล้ว จัดเองต่อได้เลย')}else if(!t)return msg('ยังไม่มีโต๊ะสั่งอาหาร');else if(!lack(t).length)return msg('ครบทุกช่องแล้ว กดเสิร์ฟได้เลย');else{S.hg=t.g;S.hp=.5;snd(660,880);msg(`ผู้ช่วยมาแล้ว กำลังช่วยจัด${tn(t)}`)}drawHelp()};
const drawHelp=()=>{const b=$('help'),tm=S&&S.team>0,v=!!(S&&S.hg)||tm,sos=!!S&&!v&&(S.hk||'')[0]=='s';b.classList.toggle('on',v);b.classList.toggle('sos',sos);b.setAttribute('aria-pressed',v);b.innerHTML=tm?`ทีมช่วย<br>${Math.ceil(S.team/spd())} วิ`:v?'กำลัง<br>ช่วย':sos?`งานล้น!<br>${S.tn>0?'ทีม 150฿':'เรียกทีม'}`:'เรียก<br>ผู้ช่วย'};
const helpStep=dt=>{const a=workers.find(w=>w.kind=='help');if(!a||!S.hg)return;const t=curT();if(!t||t.g!==S.hg||!lack(t).length){S.hg=null;return drawHelp()}S.hp-=dt;if(S.hp>0)return;const k=lack(t).find(k=>S.sk[k]>0);if(!k){S.kp=S.kp||lack(t)[0];S.hp=.4;return}
  S.hp=[2.3,1.5,.95][G.u.help-1]||2.3;a.G.rotation.y=PI/2;a.pose('eat');a.wait=.35;a.next=()=>a.pose('idle');useSk(k);putIn(t,k);pop({x:D.kx-.2,z:D.cz+.5},'ผู้ช่วยหยิบ'+(SN[k]||M[k][0]),1)};
/* ชุดเซตที่ลูกค้าสั่งบ่อย: กดทีเดียวลงครบทุกช่อง */
const SETS=[['hit','ชุดยอดฮิต',['clear','pork','veg','ball']],['pig','ชุดหมูจุใจ',['black','pork','belly','sausage']],['kid','ชุดเด็กๆ',['clear','sausage','quail','mama']],['green','ชุดผักสุขภาพ',['clear','cabbage','enoki','morning']],['balls','ชุดลูกชิ้น',['black','ball','fishball','noodle']],['light','ชุดเบาๆ',['clear','chicken','cabbage','egg']],['tom','ชุดต้มยำ',['tomyum','fishball','mush','noodle']],['jp','ชุดญี่ปุ่น',['shabu','bacon','udon','wakame']],['korea','ชุดเกาหลี',['kimchi','ham','tteok','cheese']],['sea','ชุดทะเล',['tomyum','shrimp','squid','mussel']],['duck','ชุดเป็ดหอม',['bone','duck','bokchoy','jade']],['wagyu','ชุดเนื้อพรีเมียม',['black','beef','mush','egg']],['mala','ชุดหม่าล่า',['mala','beef','bacon','noodle']]];
const SETO=Object.fromEntries(SETS.map(s=>[s[0],s])),setsOn=()=>SETS.filter(s=>s[2].every(k=>G.set.includes(k)));
const rollSet=kids=>{const L=setsOn();if(!L.length||rnd()>.5)return null;const k=kids&&rnd()<.6&&L.find(s=>s[0]=='kid');return k||(rnd()<.3?L[0]:pick(L))};
const putSet=id=>{const t=curT(),q=SETO[id];if(!t)return msg('ยังไม่มีโต๊ะสั่งอาหาร');if(!lack(t).length)return msg('ครบทุกช่องแล้ว กดเสิร์ฟได้เลย');
  if(t.set!=id){S.combo=0;return no(t.set?`${tn(t)} สั่ง${SETO[t.set][1]}`:`${tn(t)} ไม่ได้สั่งเป็นชุด เลือกทีละอย่างนะ`)}
  const w=lack(t),out=w.filter(k=>!S.sk[k]);w.forEach(k=>{if(S.sk[k]>0){useSk(k);putIn(t,k)}});if(out.length){S.kp=out[0];msg(`${out.map(k=>M[k][0]).join(' ')}หมด บอกครัวให้รีบทำแล้ว`)}else{snd(523,659,784,988);msg(`${q[1]}ครบแล้ว กด${t.dv?'แพ็กส่ง':'เสิร์ฟ'}ได้เลย`)}};
const cookDo=(a,only)=>{const mx=skMax(),free=k=>!S.kc[k]&&S.sk[k]<mx;const his=q=>a!==ME&&rk()=='cook'&&ckK()!='all'&&ckM(q)&&!(S.e0&&S.e0[q]>12);let k=S.kp&&free(S.kp)&&!his(S.kp)?S.kp:null;if(S.kp&&!k&&!S.kc[S.kp]&&!his(S.kp))S.kp=null;
  if(!k&&only)return rkRes(a,0);if(!k)k=G.set.filter((q,i)=>free(q)&&S.sk[q]<=mx*.6&&!his(q)&&(rk()!='cook'||ckK()!='all'||i%2||!S.sk[q])).sort((p,q)=>S.sk[p]-S.sk[q])[0];
  if(!k){if(Math.hypot(a.G.position.x-a.hx,a.G.position.z-a.hz)>.2)kgo(a,a.hx,a.hz,a.hr);return}
  S.kc[k]=1;a.dish=k;if(S.kp==k)S.kp=null;const hw=D.W/2,x1=hw+D.A,soup=M[k][1]=='soup',q={},T1=1.5*(1-G.u.fridge*.08);
  const out=()=>{loadOn(a,q);a.pose('carry');const m=D.trs[k];kgo(a,hw+.42,m?m.position.z:D.cz,-PI/2,()=>{a.pose('place');later(a,.35,()=>{drop(q);a.pose('idle');S.sk[k]=a===ME&&rk()=='cook'?Math.min(mx,S.sk[k]+Math.round(ckK()=='all'?4+3*a.q:3+2*a.q)):mx;delete S.kc[k];a.dish=null;showSk();snd(620,820);rkRes(a,1,a.rlow?10:0)})})};
  const make=(x,z,r,px,pz)=>kgo(a,x,z,r,()=>{const m=dishMesh(k,1);m.scale.setScalar(.2);m.position.set(px,soup?1.36:.99,pz);if(!soup){scene.add(m);PLT.push(m);q.m=[m]}a.pose('eat');a.chop=1;later(a,T1,()=>{a.chop=0;a.body.rotation.x=0;if(soup){scene.add(m);PLT.push(m);q.m=[m]}out()})});
  if(soup)return make(hw+1.15,-D.D/2+1.12,PI,hw+1.15,-D.D/2+.5);
  kgo(a,x1-.75,-D.D/2+1.12,PI,()=>{a.pose('eat');later(a,.3,()=>{a.pose('idle');make(x1-1.12,a.hz,PI/2,x1-.48,a.hz)})})};

/* เดลิเวอรี่: พนักงานรับออเดอร์ > ผู้เล่นจัดลงช่อง > พนักงานแพ็กใส่ถุง > ไรเดอร์รับไปส่ง */
const dvMax=()=>Math.min(DVN,1+G.u.deliv+(rk()=='deliv'?1:0));
const newDv=me=>{const u=new Set(S.dv.map(o=>o.slot)),s=[0,1,2].find(i=>!u.has(i));if(s==null)return;S.dno++;
  const n=1+(rnd()<.55)+(G.day>3&&rnd()<.3),soup=pick(G.set.filter(k=>M[k][1]=='soup'));
  S.dv.push({dv:1,no:S.dno,i:100+S.dno,slot:s,auto:rk()=='deliv'&&G.u.deliv>1&&s==2,st:'ring',...dapNew(me&&me.job),...(q=>({set:q?q[0]:null,need:q?q[2].slice():me?me.L.slice():[soup,...dishes(n)]}))(me?null:rollSet()),inc:[],sent:0,p:1,mx:1,g:{job:'rider'},el:null,x:D.bk(s),z:D.D/2});if(!me)msg(S.dv[S.dv.length-1].ap?`${S.dv[S.dv.length-1].nm}สั่งผ่านแอป!`:'มีลูกค้าโทรสั่งเดลิเวอรี่!');return S.dv[S.dv.length-1]};
const dvRider=o=>{o.bike=bikeIn(o.slot,()=>{const b=o.bike;if(o.off)return bikeOut(b);const v=b.jv,a=o.r=actor(v.g,v.leg,.98);a.sp=3.4;a.rd=1;const x=o.x;a.G.position.set(x+.4,0,D.bay-.3);scene.add(a.G);guests.push(a);a.bag=bagMesh();a.bag.position.set(0,.5,.4);a.bag.visible=false;a.G.add(a.bag);a.path=[[x,D.D/2+2.3],[x,D.D/2+.55]];a.mv=1;a.cb=()=>{a.G.rotation.y=PI;o.here=1}})};
const dvGo=o=>{const a=o.r;if(!a)return;a.path=[[o.x,D.D/2+2.3],[o.x+.4,D.bay-.3]];a.mv=1;a.cb=()=>{gone(a);bikeOut(o.bike)}};
const dvEnd=o=>{o.off=1;const i=S.dv.indexOf(o);if(i>=0)S.dv.splice(i,1)};
const dvAmt=o=>Math.round((110+o.items.reduce((s,k)=>s+38+M[k][2]*4,0))/5)*5;
const dvStep=dt=>{
  if(S.t>16&&(S.dn-=dt)<=0){if(S.dv.length<dvMax())newDv();S.dn=rnd(15,24)*evK('dv')*dapK()*(rk()=='deliv'?.6:1)/(1+(G.u.deliv-1)*.45)}
  S.dv.slice().forEach(o=>{if(o.st=='order'&&!o.sent&&(o.p-=o.me&&o.p<9?0:dt)<=0){S.dx++;S.combo=0;snd(220,160);pop(o,'ยกเลิก!');msg(`เดลิเวอรี่ #${o.no} รอนานเกินไป ลูกค้ายกเลิก`);dvEnd(o);if(o.here)dvGo(o);else if(o.r)o.r.cb=()=>dvGo(o);return}
    // ไรเดอร์ติดรถอยู่นานเกินไป: ไม่ให้ร้านค้างรอปิดวัน
    if(o.st=='ready'&&!o.here&&(o.rw=(o.rw||0)+dt)>28){if(o.r)o.here=1;else{o.st='done';o.bag.parent&&o.bag.parent.remove(o.bag);PLT.splice(PLT.indexOf(o.bag),1);const n=dvAmt(o);earn(n);S.dc++;S.ds+=n;pop(o,'+'+F(n));dapDone(o);dvEnd(o);return}}
    if(o.st=='ready'&&o.here&&(rk()!='deliv'||o.auto||o.ok)){o.st='done';const a=o.r;a.pose('eat');a.wait=.5;a.next=()=>{o.bag.parent&&o.bag.parent.remove(o.bag);PLT.splice(PLT.indexOf(o.bag),1);a.bag.visible=true;const n=dvAmt(o),tip=Math.round(clamp(o.q,0,1)*40*(1+G.u.prep*.1));earn(n+tip);S.tip+=tip;S.dc++;S.ds+=n+tip;G.xp+=12;pop(o,'+'+F(n+tip));snd(660,880,1100);dapDone(o);dvEnd(o);dvGo(o);lvl()}}})};
const packIt=(t,j)=>{t.sent=1;t.st='pack';t.items=j.items;t.q=t.p/t.mx;t.m=j.m;j.m.forEach((m,i)=>{m.scale.setScalar(.15);m.position.set(D.ps[0]+(i%2?.14:-.14),.985,D.ps[1]+(i<2?-.13:.15))});if(!rk()){S.combo++;S.maxc=Math.max(S.maxc,S.combo)}};
const delivDo=(a,o0)=>{const hd=D.D/2,fr=o=>!o.cl&&(rk()!='deliv'||o.auto),o=o0||S.dv.find(o=>o.st=='pack'&&fr(o))||S.dv.find(o=>o.st=='order'&&!o.sent&&fr(o))||S.dv.find(o=>o.st=='ring'&&fr(o));
  if(!o){if(Math.hypot(a.G.position.x-a.hx,a.G.position.z-a.hz)>.2)kgo(a,a.hx,a.hz,a.hr);return}
  o.cl=1;
  if(o.st=='ring')return kgo(a,D.W/2+.75,hd-1,0,()=>{a.pose('eat');later(a,.8,()=>{a.pose('idle');o.cl=0;o.st='order';o.p=o.mx=62*(1+G.u.tray*.1);dvRider(o);keepCur();rkRes(a,1)})});
  // สเตชันไรเดอร์หยิบวัตถุดิบลงกล่องเองทีละอย่าง ไม่ต้องรออากง
  if(o.st=='order'){const one=()=>{if(!S||!S.dv.includes(o)){drop(o);a.pose('idle');return}const w=lack(o),k=w.find(k=>S.sk[k]>0);if(!w.length){boxEnd(o);o.cl=0;a.pose('idle');return}if(!k){S.kp=S.kp||w[0];a.pose('idle');return later(a,.6,one)}a.pose('eat');later(a,.8,()=>{if(S&&S.dv.includes(o)&&S.sk[k]>0)boxAdd(o,k);one()})};return kgo(a,D.ps[0]+.62,D.ps[1],-PI/2,one)}
  kgo(a,D.ps[0]+.62,D.ps[1],-PI/2,()=>{a.pose('eat');later(a,.7,()=>{drop(o);a.bag.visible=true;a.pose('carry');snd(420,500);kgo(a,o.x,hd-.95,0,()=>{a.pose('eat');later(a,.35,()=>{a.bag.visible=false;a.pose('idle');o.bag=bagMesh();o.bag.position.set(o.x,1.04,hd-.12);scene.add(o.bag);PLT.push(o.bag);o.st='ready';o.cl=0;rkRes(a,1,10)})})})})};
