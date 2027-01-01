/* mood.js: แสงบรรยากาศ บ่ายแดดทอง > พลบค่ำ > กลางคืนไฟอุ่น และของแต่งร้าน */
let MD=null,GLOW,gloM,niteM,skyM,PET=null;
const glowMat=()=>{if(!gloM){gloM=new THREE.MeshBasicMaterial({map:cv(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.18,'#999');g.addColorStop(.5,'#2c2c2c');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,128,128)}),vertexColors:true,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,depthWrite:false,toneMapped:false,fog:false});
  niteM=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,toneMapped:false});skyM=new THREE.MeshBasicMaterial({vertexColors:true})}return gloM};
const UPV=new V(0,.8,-.6);
// ดวงแสงฟุ้งรอบหลอดไฟ และวงแสงบนพื้น
const halo=(x,y,z,r,c,k=1)=>{const q=lin(c).multiplyScalar(k);GLOW.add(new V(x,y,z).addScaledVector(VIEW,.25),new V(r,0,0),UPV.clone().multiplyScalar(r),q,q)};
const pool=(x,z,r,c,k=.5,y=.035,rz=r)=>{const q=lin(c).multiplyScalar(k);GLOW.add(new V(x,y,z),new V(r,0,0),new V(0,0,-rz),q,q)};
const neonTex=(t,c)=>cv(1024,256,(x,w,h)=>{x.font='500 118px Mitr,"Noto Sans Thai",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';for(const[b,l,a]of[[46,16,.5],[22,9,.8],[8,5,1]]){x.shadowColor=c;x.shadowBlur=b;x.strokeStyle=c;x.lineWidth=l;x.globalAlpha=a;x.strokeText(t,w/2,h/2+6)}x.shadowBlur=0;x.globalAlpha=1;x.strokeStyle='#fff';x.lineWidth=3;x.strokeText(t,w/2,h/2+6)});
let NEO=null;
// ไฟหยดน้ำห้อยเป็นเส้นโค้ง
const strand=(b,e,p,q,n,sag=.35)=>{let l=null;for(let i=0;i<=n;i++){const t=i/n,x=p[0]+(q[0]-p[0])*t,z=p[2]+(q[2]-p[2])*t,y=p[1]+(q[1]-p[1])*t-Math.sin(t*PI)*sag;if(l){const dx=x-l[0],dy=y-l[1],dz=z-l[2],L=Math.hypot(dx,dy,dz);b.add(G3.box,'#3a2a22',(x+l[0])/2,(y+l[1])/2,(z+l[2])/2,L,.018,.018,0,-Math.atan2(dz,dx),Math.atan2(dy,Math.hypot(dx,dz)))}l=[x,y,z];if(i&&i<n){b.add(G3.stem,'#3a2a22',x,y-.05,z,.025,.07,.025);e.add(G3.lo,'#ffdf9a',x,y-.13,z,.058,.07,.058);halo(x,y-.13,z,.3,'#ffa23a',.85)}}};
const FLW=['#ff6f91','#ffd35c','#ffffff','#ff9a5c','#e0567a'];
const flowerBox=(b,x,z,w)=>{b.add(puff(w,.3,.34,.05),'#7a4527',x,.17,z).add(G3.box,'#4a2c1a',x,.31,z,w-.1,.03,.24);const n=Math.round(w*7);for(let i=0;i<n;i++){const X=x-w/2+.09+(w-.18)*i/(n-1);b.add(leaf,i%2?'#4e9a35':'#6bb04a',X,.32,z,.22,.4,.34,.5+rnd(.4),rnd(7),0);const y=.46+rnd(.12),c=FLW[(i*3+(x*10|0)+50)%5],Z=z+rnd(-.09,.09);for(let k=0;k<5;k++)b.add(G3.lo,c,X+Math.cos(k*1.257)*.045,y,Z+Math.sin(k*1.257)*.045,.034,.022,.034);b.add(G3.lo,'#f2a516',X,y+.018,Z,.022)}};
const dressUp=(w,b,e,d,l)=>{const{W,D,cx,A}=d,hw=W/2,hd=D/2,x1=hw+A;
  // เสาไม้กับไฟเส้นหน้าร้าน
  const zf=hd+2.35,xs=[-hw-.15,(-hw+cx-1.1)/2,cx-1.55,x1+.3],yh=3.15;for(const x of[xs[0],xs[3]]){b.add(G3.stem,'#5a2f1e',x,yh/2,zf,.07,yh,.07).add(puff(.42,.3,.42,.05),'#7a4527',x,.15,zf)}
  strand(b,e,[xs[0],yh,zf],[-hw,2.42,hd],5,.2);strand(b,e,[xs[3],yh,zf],[x1,2.42,hd],5,.2);strand(b,e,[-hw,2.44,hd],[-hw,3.25,-hd+.3],Math.round(D/.6),.45);strand(b,e,[x1,2.44,hd],[x1,3,-hd+.2],Math.round(D/.6),.45);
  strand(b,e,[-hw,3.25,-hd+.95],[hw,3.25,-hd+.95],Math.round(W/.55),.3);strand(b,e,[-hw,2.42,hd+.08],[cx-.95,2.42,hd+.08],Math.round((W-3)/.5),.13);
  // กระบะดอกไม้ใต้กระจก และข้างทาง
  const bl=-hw+.35+d.bench*.62;flowerBox(b,(hw+cx+1.75)/2+.1,hd+.32,Math.max(.4,hw-cx-1.9));for(let i=0;i<d.r;i++)flowerBox(b,-hw-.36,-hd+1.6+i*1.9,.55);
  // พรมแดงหน้าประตู
  b.add(G3.box,sty().p,cx,.02,hd+.85,1.25,.03,1.35).add(G3.box,'#f2b63a',cx-.55,.037,hd+.85,.04,.005,1.25).add(G3.box,'#f2b63a',cx+.55,.037,hd+.85,.04,.005,1.25);
  // ป้ายตั้งหน้าร้าน
  const ax=-hw+.35,az=hd+1.85;b.add(puff(.72,1.05,.06,.02),'#5a2f1e',ax,.56,az,1,1,1,-.16).add(puff(.72,1.05,.06,.02),'#5a2f1e',ax,.56,az-.26,1,1,1,.16);const am=mesh(new THREE.PlaneGeometry(.62,.92),ABM||(ABM=new THREE.MeshBasicMaterial({toneMapped:false,map:cv(320,476,(x,W1,H1)=>{x.fillStyle='#26332c';x.fillRect(0,0,W1,H1);x.textAlign='center';x.fillStyle='#ffd75e';x.font='600 58px Mitr,sans-serif';x.fillText('วันนี้เปิด!',160,84);x.fillStyle='#fff';x.font='500 40px Mitr,sans-serif';x.fillText('สุกี้ร้อนๆ',160,170);x.fillText('อิ่มไม่อั้น',160,226);x.fillStyle='#ff9f7a';x.font='600 46px Mitr,sans-serif';x.fillText('เชิญจ้า',160,306);x.strokeStyle='#ffd75e';x.lineWidth=6;x.lineCap='round';x.beginPath();x.arc(160,372,46,.1,PI-.1);x.moveTo(104,374);x.lineTo(216,374);x.stroke();for(const q of[136,160,184]){x.beginPath();x.moveTo(q,358);x.quadraticCurveTo(q-10,346,q,336);x.stroke()}})})),false);am.position.set(ax,.57,az+.035);am.rotation.x=-.16;w.add(am);
  // กำแพงด้านใน: ชั้นไม้โชว์ขวดน้ำจิ้ม และป้ายนีออน
  const nw=Math.min(3.4,W*.36);NEO=mesh(new THREE.PlaneGeometry(nw,nw/4),NEOM[G.at]||(NEOM[G.at]=new THREE.MeshBasicMaterial({map:neonTex(sty().t,sty().k),transparent:true,toneMapped:false,depthWrite:false,fog:false})),false);NEO.position.set(hw*.38,1.36,-hd+.15);w.add(NEO);b.add(G3.box,'#3a1f16',hw*.38,1.36,-hd+.12,nw*.94,nw/4*.8,.04);
  // แสงฟุ้ง: ป้าย โคม ครัว พื้นหน้าร้าน
  const sw=Math.min(W-1.2,l?8.4:7.2);for(let i=0;i<5;i++)halo(-sw/2+sw*(i+.5)/5,4.7,-hd+.4,2.1,'#ff7a2a',.2);halo(hw*.38,1.32,-hd+.2,1.7,sty().k,.35);
  pool(cx,hd+1.3,2.4,'#ffb04a',.4,.045);pool(-hw+W*.3,hd+1.5,W*.42,'#ff9a3a',.3,.045,2);pool(hw+A/2,hd+1.2,2.1,'#ffe0b0',.28,.045);for(const t of[...Array(d.cap)].map((_,i)=>d.tab(i)))pool(t.x,t.z,1.7,'#ffb050',.2,.03);halo(hw+1.15,2.1,-hd+.8,1.5,'#ffd9a0',.3)};
let ABM=null;const NEOM={};
// กลีบดอกไม้ปลิว
const petals=n=>{if(!PET){PET=[];const g=new THREE.CircleGeometry(.055,6);g.scale(1,.7,1);const m=new THREE.MeshBasicMaterial({color:lin('#ffc2d4'),side:THREE.DoubleSide});for(let i=0;i<34;i++){const p=new THREE.Mesh(g,m);p.k=i*.618%1;scene.add(p);PET.push(p)}PET.m=m}
  const T0=n/1000;PET.forEach((p,i)=>{const t=(T0*.055+p.k)%1,s=i%2?1:-1,x0=i%2?D.W/2+D.A+D.B+2.6:-D.W/2-2.6;p.position.set(x0+Math.sin(t*9+i)*.8+t*4.2,3.2*(PET.up?t*1.3:1-t)+.05,-D.D/2+1+(i*.37%1)*D.D*1.1+Math.sin(t*6+i*2)*.5);p.rotation.set(t*14+i,t*9,i)})};
const LP=(a,b,t)=>a+(b-a)*t,LC2=(a,b,t)=>lin(a).lerp(lin(b),t);
// k: 0 = แดดบ่าย, 1 = กลางคืน
let hemi,PL=[],mk=-1;const mood=k=>{const om=odNow()&&odNow().md;if(om)k=om.a+(om.b-om.a)*k;if(Math.abs(k-mk)<.004)return;mk=k;const s=k*k*(3-2*k),dusk=Math.max(0,1-Math.abs(k-.5)*2.4);
  sun.color.copy(LC2('#ffe2b4','#8ea6ff',s)).lerp(lin('#ff9a5a'),dusk*.55);sun.intensity=LP(1.55,.32,s);hemi.color.copy(LC2('#dcecff','#5b70c4',s)).lerp(lin('#d98aa8'),dusk*.4);hemi.groundColor.copy(LC2('#a88a70','#4a3a4a',s));hemi.intensity=LP(.3,.42,s);
  const ev=LP(.55,.17,s);for(const m of[matP,matB,matG,topM,wareG_,tileM,floorM,...Object.values(texMat)])if(m)m.envMapIntensity=m===matP?ev:m===floorM?LP(.55,.3,s):LP(.95,.42,s);if(matM)matM.envMapIntensity=LP(1,.6,s);if(groundM)groundM.envMapIntensity=LP(.7,.2,s);
  NAT.leaf.color.copy(LC2('#ffffff','#5a6a9a',s)).lerp(lin('#ffc9a0'),dusk*.3);skyM.color.copy(LC2('#ffffff','#3a4678',s)).lerp(lin('#e8a0a8'),dusk*.45);niteM.opacity=clamp(s*1.5-.25,0,1);niteM.visible=niteM.opacity>.01;gloM.color.setScalar(LP(.12,1,s));if(PET){PET.up=0;PET.forEach(p=>p.visible=true)}if(PET)PET.m.color.copy(LC2('#ffc2d4','#a88ab8',s));
  PL.forEach((p,i)=>p.intensity=p.k*LP(.12,1,s));R3.toneMappingExposure=LP(.86,1,s);
  const h=(a,b,c)=>'#'+LC2(a,b,s).lerp(lin(c),dusk*.8).convertLinearToSRGB().getHexString(),fg=h('#a9c9e2','#27315e','#f0a890');scene.fog.color.copy(lin(fg));cv0.style.background=`linear-gradient(${h('#6fb6ea','#121a42','#5a6cb8')},${fg} 48%,${h('#a9b4c0','#2a2c48','#c08a86')})`;if(om)odMood(om,s)};
