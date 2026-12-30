/* city.js: ย่านในเมือง ลานจอดรถ และรถ */
let TXN=2048;
// ผิวหยาบละเอียดของถนนและทางเท้า คำนวณในการ์ดจอ จึงคมทุกระยะ
const grain=m=>{m.onBeforeCompile=s=>{s.vertexShader='varying vec2 vWg;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWg=(modelMatrix*vec4(position,1.)).xz;');s.fragmentShader='varying vec2 vWg;\nfloat hg(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nfloat ng(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hg(i),hg(i+vec2(1,0)),f.x),mix(hg(i+vec2(0,1)),hg(i+vec2(1,1)),f.x),f.y);}\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=.84+.2*ng(vWg*34.)+.12*ng(vWg*2.3);')};return m};
const TXT={};const txtMat=(t,bg,fg='#fff')=>TXT[t+bg]||(TXT[t+bg]=new THREE.MeshBasicMaterial({toneMapped:false,map:cv(512,160,(x,w,h)=>{x.scale(2,2);w/=2;h/=2;x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font='600 46px Mitr,"Noto Sans Thai",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,h/2+3)})}));
const SHOPS=[['กาแฟ','#6b4226'],['ร้านยา','#2f8f5a'],['เบเกอรี่','#d9824a'],['ตัดผม','#2f5fa8'],['หนังสือ','#7a4a9a'],['ดอกไม้','#d0557f'],['มินิมาร์ท','#1f8a8f']];
const bld=(w,b,x,z,W,D,H,col,n)=>{const f=z+D/2,nf=Math.max(1,Math.round((H-2)/1.55)),nw=Math.max(2,Math.round(W/1.35)),cw=W/nw,[t,sc]=SHOPS[n%SHOPS.length];
  b.add(G3.box,col,x,H/2,z,W,H,D).add(G3.box,'#b9a99a',x,H+.02,z,W-.1,.1,D-.1);for(const q of[-1,1])b.add(G3.box,'#e9dfcf',x,H+.1,z+q*D/2,W+.14,.3,.14).add(G3.box,'#e9dfcf',x+q*W/2,H+.1,z,.14,.3,D+.14);b.add(G3.box,'#e9dfcf',x,H-.12,f,W+.1,.1,.12).add(G3.box,'#f7f1e6',x,2.02,f+.03,W+.06,.12,.14).add(G3.box,'#5b6672',x,.12,f+.02,W,.24,.08);
  // ชั้นล่างเป็นร้าน
  b.add(G3.box,'#3f4d5a',x,.98,f+.01,W-.4,1.5,.05).add(G3.box,'#a9dbe8',x-W*.14,1,f+.03,W*.56,1.3,.04).add(G3.box,'#d3f0f4',x-W*.2,1.1,f+.052,W*.09,1.1,.01,0,0,-.25).add(G3.box,'#f7f1e6',x+W*.3,.86,f+.04,W*.2,1.5,.05).add(G3.box,'#8fc9dc',x+W*.3,.95,f+.06,W*.14,1.1,.04);
  const na=Math.round(W/.4);for(let i=0;i<na;i++)b.add(G3.box,i%2?'#fff':sc,x-W/2+(i+.5)*W/na,1.88,f+.38,W/na,.05,.85,.38);
  NW.add(G3.box,'#ffca78',x-W*.14,1,f+.045,W*.56,1.3,.04).add(G3.box,'#ffe2a8',x+W*.3,.95,f+.065,W*.14,1.1,.04);halo(x,1.1,f+.5,1.7,'#ff9a3a',.22);
  const s=mesh(new THREE.PlaneGeometry(Math.min(2.2,W*.62),.62),txtMat(t,sc),false);s.position.set(x,2.42,f+.1);w.add(s);b.add(G3.box,'#fff',x,2.42,f+.05,Math.min(2.2,W*.62)+.12,.74,.06);
  for(let r=0;r<nf;r++)for(let c=0;c<nw;c++){const X=x-W/2+(c+.5)*cw,Y=3.35+r*1.5;if(Y+.6>H)continue;b.add(G3.box,'#fbf7ee',X,Y,f+.02,cw*.68,1,.06).add(G3.box,'#7fb6d2',X,Y,f+.045,cw*.56,.86,.04).add(G3.box,'#b5dcea',X-cw*.1,Y+.08,f+.07,cw*.1,.6,.01,0,0,-.3).add(G3.box,'#fbf7ee',X,Y,f+.07,.045,.86,.02);
    if((r*3+c*5+n*2)%5<2)NW.add(G3.box,(r+c)%2?'#ffd48a':'#ffbf6a',X,Y,f+.05,cw*.56,.86,.045);
    if((r+c+n)%3==0)b.add(puff(cw*.8,.09,.4,.03),'#e6ded0',X,Y-.58,f+.2).add(G3.box,'#55606c',X,Y-.28,f+.38,cw*.76,.04,.03).add(G3.box,'#55606c',X,Y-.42,f+.38,cw*.76,.02,.02);else if((r*2+c+n)%4==1)b.add(puff(.5,.32,.26,.05),'#eef0ef',X+cw*.1,Y-.68,f+.17).add(G3.cyl,'#9aa4aa',X+cw*.1,Y-.68,f+.305,.11,.02,.11,PI/2)}
  b.add(G3.cyl,'#c9d3d8',x+W*.26,H+.62,z,.4,.9,.4).add(G3.cyl,'#9fb0b8',x+W*.26,H+1.1,z,.42,.08,.42).add(puff(.9,.5,.6,.06),'#dfe3e2',x-W*.22,H+.4,z+.3)};
const lamp=(b,e,x,z)=>{b.add(G3.stem,'#3f4a55',x,1.75,z,.05,3.5,.05).add(G3.cyl,'#3f4a55',x,.12,z,.13,.24,.13).add(G3.stem,'#3f4a55',x,3.42,z+.35,.03,.7,.03,PI/2);e.add(puff(.2,.1,.42,.04),'#fff3c4',x,3.36,z+.72);halo(x,3.3,z+.72,1,'#ffcf7a',.9);pool(x,z+.9,2.6,'#ffc870',.42)};
let groundM=null,NW=null;
const buildCity=(w,b,e,W,D,A=0)=>{const sky=new B;NW=new B;const N=natInit(),hw=W/2,hs=s=>hw+(s>0?A:0),hd=D/2,X0=-32,XW=64,Z0=-hd-24,ZW=D+44,F=new Cards;
  const t=cv(TXN,TXN,(x,cw,ch)=>{const Z=v=>(v-Z0)/ZW*ch,u=cw/XW,v=ch/ZW;x.fillStyle='#c9c2b8';x.fillRect(0,0,cw,ch);
    for(let i=0;i<=XW;i++){x.fillStyle='#b3aca3';x.fillRect(i*u-1,0,TXN/1024,Z(hd+2.7))}for(let i=0;i<ZW*1.0;i++)x.fillRect(0,i*v-1,cw,TXN/1024);
    for(let i=0;i<260;i++){x.globalAlpha=.16;x.fillStyle=pick(['#ddd6c9','#a59d94','#e8d9c4']);x.fillRect((rnd(XW)|0)*u+1,(rnd(ZW)|0)*v+1,u-2,v-2)}x.globalAlpha=1;
    x.fillStyle='#6f7784';x.fillRect(0,Z(hd+2.85),cw,3.1*v);x.fillStyle='#5f6774';x.fillRect(0,Z(hd+5.9),cw,6.4*v);
    for(let i=0;i<900;i++){x.globalAlpha=rnd(.05,.16);x.fillStyle=pick(['#8b93a0','#4c5462','#9aa1ab']);x.beginPath();x.ellipse(rnd(cw),Z(hd+2.9)+rnd(9.3*v),rnd(3,40),rnd(1,7),0,0,7);x.fill()}x.globalAlpha=1});
  const gd=mesh(new THREE.PlaneGeometry(XW,ZW),groundM=grain(new THREE.MeshStandardMaterial({map:t,roughness:.85,envMapIntensity:.7})),false);gd.rotation.x=-PI/2;gd.position.set(X0+XW/2,-.02,Z0+ZW/2);gd.receiveShadow=true;w.add(gd);b.add(G3.box,'#9aa7ae',0,-.07,0,W+.7,.12,D+.5);
  // ขอบทาง: ช่วงที่จอดได้เป็นปูนเปล่า จุดไรเดอร์ขาวเหลือง (จอดรับส่งชั่วคราว) ขาวแดง (ห้ามจอด) เฉพาะหน้าทางม้าลาย
  {const r0=hw+.29,r1=hw+3.05,z0=hw+A+1,z1=hw+A+5,seg=(p,q,c)=>{const n=c?Math.max(2,Math.round((q-p)/.7)):Math.ceil((q-p)/2);for(let i=0;i<n;i++){const l=(q-p)/n;b.add(G3.box,c?i%2?'#f4f1ea':c:'#c4beb4',p+(i+.5)*l,.03,hd+2.78,c?l:l-.03,.12,.16)}};seg(-32,r0);seg(r0,r1,'#f2c230');seg(r1,z0);seg(z0,z1,'#d5383a');seg(z1,32)}b.add(G3.box,'#d9d3c8',0,.02,hd+12.4,XW,.1,.2);
  // ลานจอดรถ
  const n=Math.max(4,Math.floor(W/2.2)),bw=W/n;const slots=[...Array(n)].map((_,i)=>-hw+(i+.5)*bw);
  for(let i=0;i<=n;i++)b.add(G3.box,'#f7f7f2',-hw+i*bw,-.008,hd+4.4,.08,.02,2.9);slots.forEach(x=>b.add(puff(1,.11,.16,.04),'#f2c230',x,.05,hd+3.12));b.add(G3.box,'#f7f7f2',0,-.008,hd+5.86,W,.02,.08);
  const px=-hw-.55,pz=hd+2.45;b.add(G3.stem,'#4a5663',px,1.2,pz,.045,2.4,.045).add(puff(.86,.86,.08,.03),'#fff',px,2.5,pz);const P=mesh(new THREE.PlaneGeometry(.76,.76),TXT.P||(TXT.P=new THREE.MeshBasicMaterial({map:cv(128,128,x=>{x.fillStyle='#1f62b8';x.fillRect(0,0,128,128);x.fillStyle='#fff';x.font='600 104px Mitr,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('P',64,70)})})),false);P.position.set(px,2.5,pz+.05);w.add(P);sign3(w,'park','ที่จอดรถ','#1f62b8',px+.1,1.86,pz+.1,1.3);
  // ช่องจอดรถส่งวัตถุดิบ
  {const x=slots[n-1],w1=bw-.16;b.add(G3.box,'#f2a51c',x,-.011,hd+4.4,w1,.02,2.8);for(let i=0;i<5;i++)b.add(G3.box,'#fff3dc',x,-.007,hd+3.25+i*.58,w1*.86,.02,.13,0,.35);sign3(w,'dock','จุดส่งของ','#d9820f',x,.62,hd+3.02,1.25)}
  // ถนนและทางม้าลาย
  for(let i=-16;i<16;i++)b.add(G3.box,'#f7f7f2',i*2,-.008,hd+9.1,1.1,.02,.1);b.add(G3.box,'#f2c230',0,-.008,hd+12.1,XW,.02,.1);for(let i=0;i<8;i++)b.add(G3.box,'#f7f7f2',hw+A+2.6,-.006,hd+6.3+i*.75,2.2,.02,.4);
  // ตึกข้างร้านและหลังร้าน
  const th=brNow(),op=OPEN[G.at];const C=th.C||['#f3d3a6','#e9a98f','#b7d3c6','#f2e2b8','#c9bfe0','#a9cbe0','#efc0b8'];
  let x=-29,i=0;while(!op&&x<29){const q=[4,4.6,3.6,5.2][i%4],h=[7.2,8.8,6.2,10.2,7.8][i%5];bld(w,b,x+q/2,-hd-5.6,q-.08,4,h,C[i%C.length],i);x+=q;i++}
  for(const s of[-1,1])for(let k=0;k<4;k++){const q=4.4,X=s*(hs(s)+(s<0?5.4:5.2)+k*4.5);bld(w,b,X,-1.2-hd*.25,q-.1,Math.min(6,D*.7),[4.7,6.2,7.8,6.2][k],C[(k*2+(s>0?3:1))%C.length],k+(s>0?4:1))}
  if(LAND[G.at])LAND[G.at](w,b,sky,-hd);
  if(!op&&G.at!='office')for(let k=0;k<17;k++){const X=-40+k*5,h=11+((k*7)%5)*2.6;sky.add(G3.box,['#a8c4d8','#b7cfdf','#9dbcd3'][k%3],X,h/2,-hd-17-(k%3)*2,4,h,3);for(let r=0;r<h/1.4-1;r++)for(let c=-1;c<2;c++)if((r*3+c+k)%4){sky.add(G3.box,'#d5e6ef',X+c*1.15,1.5+r*1.4,-hd-15.45-(k%3)*2,.7,.7,.05);if((r*5+c*3+k)%3==0)NW.add(G3.box,'#ffd27a',X+c*1.15,1.5+r*1.4,-hd-15.4-(k%3)*2,.7,.7,.05)}}
  // ต้นไม้ริมทาง เสาไฟ สายไฟ ของข้างทาง
  const pit=(X,Z,s,p)=>{b.add(puff(1.1,.3,1.1,.08),'#e6ded0',X,.12,Z).add(G3.box,'#5a4038',X,.27,Z,.86,.04,.86);tree(F,b,X,Z,s,th.tree!=null?th.tree:p)};
  for(const s of[-1,1]){if(s>0)pit(hs(s)+2.3,-hd+1,.76,3);for(let k=0;k<4;k++)pit(s*(hs(s)+3.8+k*5),hd+.3,.66,k?(k+1)%3:3);for(let k=0;k<3;k++)lamp(b,e,s*(hs(s)+1.35+k*6),hd+2.4);bush(F,s*(hs(s)+1.6),hd-1.2,.42,1);if(s>0)bush(F,hs(s)+1.5,-.2,.38,0)}
  if(!op)for(const X of[-24,-12,0,12,24]){b.add(G3.stem,'#8a8f94',X+3,3.2,-hd-2.6,.09,6.4,.09).add(G3.box,'#6d7378',X+3,5.9,-hd-2.6,1.3,.08,.1).add(G3.cyl,'#9aa4aa',X+3.3,5.2,-hd-2.6,.18,.5,.18)}if(!op)for(const y of[5.98,5.84,5.5])for(let k=-26;k<27;k+=1.5){const f=v=>y-.22*Math.sin(PI*(((v-3)%12+12)%12)/12);b.add(G3.box,'#3a4048',k,(f(k-.75)+f(k+.75))/2,-hd-2.55+(y-5.8)*.8,1.52,.025,.025,0,0,Math.atan2(f(k+.75)-f(k-.75),1.5))}
  const VX=-hw-2.75,VZ=hd-.75;b.add(puff(.8,1.5,.62,.06),'#d5383a',VX,.77,VZ).add(G3.box,'#e8f6fa',VX-.05,.95,VZ+.32,.52,.85,.02);for(let r=0;r<3;r++)for(let c=0;c<4;c++)b.add(G3.stem,['#f2c230','#2f9a5f','#e8752e','#2f6fc0'][(r+c)%4],VX-.24+c*.125,.68+r*.27,VZ+.35,.035,.16,.035);
  b.add(G3.cyl,'#2f8f5a',hw+A+1.5,.4,hd+.9,.2,.8,.2).add(G3.cyl,'#f2c230',hw+A+1.95,.4,hd+.9,.2,.8,.2);
  w.add(mesh(sky.geo(),skyM,false),mesh(NW.geo(),niteM,false));const fm=F.mesh(N.leaf);fm.castShadow=true;fm.customDepthMaterial=N.dep;w.add(fm);return{tex:t,slots,bay:hd+4.45,lane:hd+7.4,far:hd+10.6}};

/* รถ: หันหน้าไปทาง +z เหมือนตัวละคร */
const CARC=['#e2483f','#3f86c9','#f4f1ea','#f2b632','#5aa98a','#8a6fb8','#4a5360'],CG={};
const carGeo=k=>{if(CG[k])return CG[k];const b=new B,[ty,c]=k.split('|'),W2='#26323f',wh=(z,r=.25,x=.58)=>{for(const s of[-1,1])b.add(G3.cyl,'#22252b',s*x,r,z,r,.2,r,0,0,PI/2).add(G3.cyl,'#d9dee0',s*(x+.09),r,z,r*.55,.04,r*.55,0,0,PI/2)},lt=(y,z)=>{for(const s of[-1,1])b.add(G3.sph,'#fff7d6',s*.45,y,z,.12,.09,.05).add(G3.box,'#e0322e',s*.48,y+.02,-z,.16,.12,.05)};
  if(ty=='tuk'){b.add(puff(1.1,.4,1.7,.12),c,0,.46,-.1).add(puff(.6,.5,.5,.12),c,0,.55,.85).add(puff(1.24,.12,1.8,.05),'#f2c230',0,1.62,-.05).add(puff(.95,.4,.25,.08),'#8a2f2a',0,.86,-.65);for(const s of[-1,1])for(const z of[-.85,.7])b.add(G3.stem,'#e9ecec',s*.5,1.1,z,.03,1,.03);b.add(G3.box,'#bfe6ee',0,1.15,.76,.8,.5,.02,-.15);wh(-.6);b.add(G3.cyl,'#22252b',0,.22,.98,.22,.14,.22,0,0,PI/2).add(G3.sph,'#fff7d6',0,.68,1.1,.12,.12,.06)}
  else{const pk=ty=='pick';b.add(puff(1.36,.5,2.7,.17),c,0,.5,0).add(G3.box,'#2f353d',0,.27,0,1.24,.12,2.5);const cz=pk?.35:-.12,cl=pk?1.05:1.6;b.add(puff(1.2,.58,cl,.17),ty=='taxi'?'#f2c230':c,0,.95,cz).add(puff(1.05,.36,cl+.05,.1),W2,0,.95,cz).add(puff(1.23,.34,cl*.72,.1),W2,0,.95,cz).add(G3.box,'#8fb4c6',-.2,.99,cz+cl/2+.03,.16,.28,.01,0,0,-.4);if(!pk)b.add(G3.box,ty=='taxi'?'#f2c230':c,0,.95,cz,1.25,.34,.08);
    if(pk)b.add(G3.box,'#3a4048',0,.76,-.78,1.12,.04,1.02).add(puff(.09,.22,1.1,.03),c,.6,.84,-.78).add(puff(.09,.22,1.1,.03),c,-.6,.84,-.78).add(puff(1.3,.22,.09,.03),c,0,.84,-1.3);if(ty=='taxi')b.add(puff(.5,.17,.2,.05),'#d5383a',0,1.32,cz);
    lt(.56,1.33);b.add(puff(.62,.12,.05,.02),'#2f353d',0,.44,1.35).add(G3.box,'#fff',0,.4,-1.36,.34,.12,.02);for(const s of[-1,1])b.add(puff(.14,.1,.1,.03),c,s*.72,.82,.5);wh(.82);wh(-.82)}
  return CG[k]=b.geo()};
const CARS=[];
const newCar=(ty,c)=>{const G=mesh(carGeo((ty||pick(['hatch','hatch','hatch','pick']))+'|'+(c||pick(CARC))));G.add(shade(2.1,3.5));G.scale.setScalar(1.12);const a={G,path:[],v:0,vm:5};scene.add(G);CARS.push(a);return a};
const dropCar=a=>{scene.remove(a.G);const i=CARS.indexOf(a);if(i>=0)CARS.splice(i,1)};
const drive=(a,dt)=>{const p=a.G.position;if(!a.path.length){if(a.cb){const f=a.cb;a.cb=null;f()}return}
  const[x,z]=a.path[0],dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz),end=a.path.length==1&&!a.go;a.v+=clamp((end?Math.min(a.vm,.5+l*1.8):a.vm*(a.path.length>1&&l<2.2?.6:1))-a.v,-9*dt,5*dt);const d=a.v*dt;
  if(l<=Math.max(d,.05)){p.x=x;p.z=z;a.path.shift();return}p.x+=dx/l*d;p.z+=dz/l*d;let q=Math.atan2(dx,dz)+(a.rev?PI:0)-a.G.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));a.G.rotation.y+=q*Math.min(1,dt*(a.rev?3:5))};
const carIn=(s,cb)=>{const a=newCar(),x=D.slots[s];a.slot=s;a.G.position.set(-D.W/2-17,0,D.lane);a.G.rotation.y=PI/2;a.path=[[x-2.1,D.lane],[x-.55,D.lane-.75],[x,D.lane-1.7],[x,D.bay]];a.cb=()=>{a.G.rotation.y=PI;a.in=1;cb()};return a};
const carOut=a=>{if(a.gone)return;a.gone=1;const x=a.G.position.x;a.rev=1;a.path=[[x,D.lane-1.6],[x-.8,D.lane-.2]];a.cb=()=>{a.slot=null;a.rev=0;a.go=1;a.vm=6;a.path=[[x+3,D.lane],[D.W/2+24,D.lane]];a.cb=()=>dropCar(a)}};
const freeSlot=()=>{const u=new Set(CARS.map(a=>a.slot)),L=D.slots.map((_,i)=>i).filter(i=>!u.has(i)&&i<D.slots.length-1);return L.length?pick(L):null};
let trT=0;const traffic=dt=>{CARS.slice().forEach(a=>drive(a,dt));if((trT-=dt)<0){trT=rnd(3,6.5);const a=newCar(...pick([['taxi','#2f9a5f'],['tuk','#2f6fc0'],['hatch'],['pick'],['taxi','#e8699a']]));a.G.position.set(D.W/2+24,0,D.far);a.G.rotation.y=-PI/2;a.go=1;a.v=a.vm=rnd(5.5,7.5);a.path=[[-D.W/2-24,D.far]];a.cb=()=>dropCar(a)}};
