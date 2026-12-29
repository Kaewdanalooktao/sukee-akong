/* food3.js: หน้าตาเนื้อแต่ละชนิดให้แยกออกทันที ต่างกันทั้งสี ทรง และภาชนะ
   หมู = ถาดแดง สีชมพูอ่อน  วัว = เขียงหินดำขอบทอง สีแดงเข้มลายมัน  ไก่ = จานขาว ชิ้นหนาสีครีม  เป็ด = ถาดไม้ */
const RIM={meat:'#d5281f',veg:'#3f9a45',sea:'#2f7fc0',etc:'#ee8a2a',beef:'#e0a92e',chicken:'#f3eee4',duck:'#a5673a',liver:'#d5281f'};
Object.assign(TX,{
 pork:T_(()=>marble({b:'#f2a3a6',d:'#e58b90',l:'#fbc6c4',f:'#fffaf6',n:3,r:22,v:7,vw:2.2,rim:1})),
 beef:T_(()=>marble({b:'#a3101c',d:'#6c0813',l:'#c22a30',f:'#ffe3d6',v:74,vw:3,n:5,r:11})),
 chicken:T_(()=>marble({b:'#f9dcc0',d:'#efc7a4',l:'#fff0dd',f:'#fffaf0',v:9,vw:1.6})),
 belly:T_(()=>marble({b:'#ee8f92',d:'#d8707a',l:'#f8b5b2',f:'#fffaf5',v:4,vw:1.4,bands:[[.12,.1],[.44,.14],[.8,.09]]})),
 roll:T_(()=>cv(256,64,(x,w,h)=>{x.fillStyle='#d9565a';x.fillRect(0,0,w,h);streak(x,w,h,30,'#a83238',4,.3);x.fillStyle='#fff3ec';x.fillRect(0,0,w,h*.26);x.fillRect(0,h*.52,w,h*.18)})),
 duck:T_(()=>marble({b:'#a8414c',d:'#7f2a36',l:'#c4656c',f:'#e9c1b0',v:6,vw:1.4})),
 liver:T_(()=>marble({b:'#5f1a26',d:'#3d0c14',l:'#7a2f3a',f:'#8f4a54',v:6,vw:1.2}))
});
Object.assign(TEXOF,{bacon:'roll'});
const spiral=sheet(1,1,34,1,(u,v)=>{const a=u*PI*4.6,r=.05+u*.2;return[Math.cos(a)*r,(v-.5)*.34,Math.sin(a)*r]});
const tagLeaf=(b,x=.72,z=-.6)=>b.add(leaf,'#4e9a35',x,.15,z,.42,.5,.42,0,-.8).add(leaf,'#62ad42',x+.08,.15,z+.16,.34,.5,.36,0,-1.5);
Object.assign(DISH,{
 // หมู: แผ่นบางชมพูพับเป็นริ้ว
 pork:(b,g,t)=>{lac(g);for(let r=0;r<3;r++)for(let i=0;i<5;i++)t.add(slice,'#fff',-.62+i*.3,.17+r*.01,-.5+r*.46,1.05,1.05,.62,0,rnd(-.12,.12),-.25);tagLeaf(b)},
 // สามชั้น: แผ่นยาวเรียงขนาน เห็นชั้นมัน
 belly:(b,g,t)=>{lac(g);for(let i=0;i<6;i++)t.add(strip,'#fff',rnd(-.02,.02),.15+i*.014,-.55+i*.22,1.06,1,.9,.1,rnd(-.02,.02))},
 // เบคอน: ม้วนเป็นวงตั้ง
 bacon:(b,g,t)=>{lac(g);[[-.52,-.36],[0,-.4],[.52,-.36],[-.54,.24],[-.02,.2],[.5,.24]].forEach(([x,z],i)=>t.add(spiral,'#fff',x,.31,z,1.02,1.15,1.02,.42,i*1.1,0));tagLeaf(b,.78,.6)},
 // เนื้อวัว: แผ่นใหญ่แดงเข้มลายหิมะ เรียงพัดบนหินดำ
 beef:(b,g,t)=>{lac(g);for(let i=0;i<6;i++){const a=-.95+i*.38;t.add(round,'#fff',Math.sin(a)*.5,.14+i*.016,.28-Math.cos(a)*.5,.86,1,1.02,.05,-a,-.1)}for(let i=0;i<3;i++)t.add(round,'#fff',-.26+i*.27,.26+i*.014,.38,.62,1,.6,0,i*.8,-.12);b.add(G3.cone,'#4c9a35',.74,.24,.52,.06,.26,.06,0,0,-.3).add(G3.cone,'#57a543',.66,.24,.6,.05,.22,.05,.2,0,.2);g.add(G3.lo,'#e0a92e',-.76,.17,.6,.1,.04,.1)},
 // ไก่: ชิ้นหนาหั่นเต๋าสีครีม มีมะนาว
 chicken:(b,g,t)=>{lac(g);heap(g,13,.64,(x,l,z,i)=>g.add(puff(.36,.2,.27,.085),['#ffc9a4','#f7b78e','#ffd6b6'][i%3],x,.23+l*.2,z,1,1,1,rnd(-.15,.15),rnd(3),rnd(-.15,.15)));for(let i=0;i<20;i++)b.add(G3.lo,i%2?'#3a2a20':'#4e9a35',rnd(-.45,.45),.54,rnd(-.4,.4),.017);b.add(G3.cyl,'#ffe45c',.74,.28,-.5,.2,.05,.2,1.1).add(G3.cyl,'#fff6bd',.74,.285,-.49,.16,.055,.16,1.1);tagLeaf(b,.55,-.68)},
 // แฮม: แผ่นกลมชมพูขอบขาวพับครึ่งซ้อน
 ham:(b,g,t)=>{b.add(PLATE,'#f7f7f4');const H=new THREE.CylinderGeometry(1,1,1,20,1,false,-PI/2,PI);for(let i=0;i<7;i++){const a=-1.25+i*.42,x=Math.sin(a)*.42,z=.22-Math.cos(a)*.42;b.add(H,'#fff3ee',x,.2+i*.028,z,.44,.05,.44,-.25,-a);g.add(H,i%2?'#f58f9a':'#f9a5ac',x,.207+i*.028,z+.01,.395,.052,.395,-.25,-a)}g.add(G3.sph,'#e02b20',0,.3,.45,.12).add(G3.sph,'#e02b20',.22,.28,.52,.1);tagLeaf(b,-.1,.62)},
 // หมูหมักงา: ชามดำ เคลือบซอสน้ำตาล
 sesame:(b,g)=>{b.add(BOWL,'#2b2320');b.add(G3.disc,'#6b2f14',0,.5,0,.86,.86,1,-PI/2);heap(g,17,.7,(x,l,z,i)=>g.add(slice,['#9c4a22','#b35a2a','#8a3d1b'][i%3],x,.55+l*.2,z,1.05,1,.55,rnd(-.3,.3),rnd(3),rnd(-.3,.3)));for(let i=0;i<70;i++){const a=rnd(PI*2),r=rnd(.6);b.add(G3.lo,'#fff3d8',Math.cos(a)*r,.93-r*.22,Math.sin(a)*r,.028,.018,.02,0,rnd(3))}spring(b,9,.92,.4)},
 // เป็ด: หนังน้ำตาลหนาชัดบนถาดไม้ เรียงแถวยาว
 duck:(b,g,t)=>{b.add(puff(1.95,.14,1.45,.06),'#b87a45',0,.08,0).add(puff(1.8,.04,1.3,.02),'#cf9258',0,.15,0);for(let r=0;r<2;r++)for(let i=0;i<7;i++){const x=-.66+i*.21,z=-.3+r*.6;g.add(puff(.12,.24,.5,.05),'#b5505a',x,.27,z,1,1,1,0,.06,-.45).add(puff(.05,.26,.52,.022),'#6b2f12',x-.075,.3,z,1,1,1,0,.06,-.45).add(puff(.03,.24,.5,.013),'#f3d9bd',x-.04,.285,z,1,1,1,0,.06,-.45)}tagLeaf(b,.8,-.5);g.add(G3.cyl,'#ff9a2a',.78,.24,.42,.19,.05,.19,1).add(G3.cyl,'#ffc36a',.78,.245,.43,.15,.055,.15,1)},
 // ตับ: แผ่นม่วงเข้มเงา
 liver:(b,g,t)=>{lac(g);for(let r=0;r<2;r++)for(let i=0;i<5;i++)g.add(puff(.44,.06,.56,.028),['#64202c','#742a36','#571823'][(i+r)%3],-.56+i*.28,.18+i*.012,-.32+r*.64,1,1,1,.05,.25,-.2);spring(b,12,.3,.6);for(let i=0;i<5;i++)b.add(G3.stem,'#ffd99a',.6+rnd(.2),.2,.5+rnd(.12),.02,.4,.02,PI/2,0,rnd(-.6,.6))}
});
