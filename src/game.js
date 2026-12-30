/* game.js: ระบบเกม */
const VP={w:innerWidth,h:innerHeight,rot:false,side:false};
const $=i=>document.getElementById(i),F=n=>Math.round(n).toLocaleString('en-US'),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// รหัส: [ชื่อ, หมวด, บวกราคาต่อหัว, ค่าปลดล็อก, เลเวล, คำบรรยาย, สีน้ำซุป]
const M={
 clear:['ซุปน้ำใส','soup',4,0,1,'กระดูกไก่เคี่ยว หัวไชเท้าหวาน','#e8b84e'],black:['ซุปน้ำดำ','soup',5,0,1,'โป๊ยกั๊ก อบเชย หอมเครื่องยา','#3f1a0c'],tomyum:['ซุปต้มยำ','soup',9,900,2,'กุ้ง ใบมะกรูด เปรี้ยวเผ็ดถึงใจ','#ee5a1c'],bone:['ซุปกระดูกหมู','soup',12,2600,5,'เคี่ยวข้ามคืนจนขาวนวล','#f8ecd4'],kimchi:['ซุปกิมจิ','soup',14,5200,8,'เผ็ดอมเปรี้ยว ใส่เต้าหู้','#e0451f'],mala:['ซุปหม่าล่า','soup',18,9000,11,'ชาลิ้นด้วยพริกเสฉวน','#a81210'],
 shabu:['ซุปชาบูญี่ปุ่น','soup',7,700,2,'สาหร่ายคอมบุกับโชยุ กลมกล่อม','#c07f3a'],tomkha:['ซุปต้มข่า','soup',11,3200,6,'กะทิหอมข่า เปรี้ยวนวล','#f7e6c8'],
 belly:['สามชั้นสไลซ์','meat',5,0,1,'มันสลับเนื้อ จุ่มแล้วนุ่ม'],sausage:['ไส้กรอก','meat',4,0,1,'บั้งแล้วบานสวย เด็กๆ ชอบ'],ham:['แฮมแผ่น','meat',5,600,2,'หอมรมควันอ่อนๆ'],sesame:['หมูหมักงา','meat',7,1100,3,'หมักน้ำมันงา โรยงาคั่ว'],duck:['เป็ดรมควัน','meat',15,6200,8,'หนังหอม เนื้อชมพู'],
 fishball:['ลูกชิ้นปลา','sea',4,0,1,'เด้ง ขาว หวานปลา'],dory:['ปลาดอลลี่','sea',6,900,2,'เนื้อขาวนุ่ม ไม่มีก้าง'],roeball:['ลูกชิ้นไข่กุ้ง','sea',8,2000,4,'ไข่กุ้งแตกในปาก'],octo:['หนวดปลาหมึก','sea',11,3000,6,'กรึบทุกคำ'],scallop:['หอยเชลล์','sea',17,5600,8,'ตัวหนา หวานฉ่ำ'],
 cabbage:['กะหล่ำปลี','veg',3,0,1,'ยิ่งต้มยิ่งหวาน'],enoki:['เห็ดเข็มทอง','veg',4,0,1,'เส้นกรุบ อมน้ำซุป'],carrot:['แครอท','veg',3,300,1,'หั่นแว่น หวานกรอบ'],bokchoy:['กวางตุ้งฮ่องเต้','veg',4,500,1,'ก้านกรอบ ใบนุ่ม'],pumpkin:['ฟักทอง','veg',4,600,2,'เนื้อเหนียว หวานมัน'],broccoli:['บรอกโคลี','veg',5,800,2,'ช่อแน่น ลวกพอสุก'],wakame:['สาหร่ายวากาเมะ','veg',6,1000,3,'ลื่นๆ หอมทะเล'],
 quail:['ไข่นกกระทา','etc',4,0,1,'ลูกจิ๋ว กินเพลิน'],mama:['บะหมี่กึ่งสำเร็จรูป','etc',3,0,1,'เส้นหยิก ดูดซุปเก่ง'],fishtofu:['เต้าหู้ปลา','etc',5,600,2,'นุ่มใน ผิวทอดหอม'],udon:['เส้นอูด้ง','etc',6,900,2,'เส้นใหญ่ เหนียวนุ่ม'],tteok:['ต๊อกเกาหลี','etc',7,1500,4,'แป้งข้าวหนึบหนับ'],cheese:['ชีสบอล','etc',8,1800,4,'กัดแล้วชีสยืด'],
 pork:['หมูสไลซ์','meat',5,0,1,'สันคอติดมันนุ่ม'],chicken:['ไก่สไลซ์','meat',5,0,1,'อกไก่หมักนุ่ม ไม่มัน'],bacon:['เบคอนหมู','meat',8,1500,3,'สามชั้นลายสวย จุ่มแล้วหอม'],bounce:['หมูเด้ง','meat',9,2200,4,'หมักกระเทียมพริกไทย เด้งสู้ฟัน'],liver:['ตับหมู','meat',7,1800,4,'สไลซ์บาง จุ่มแป๊บเดียว'],beef:['เนื้อหินอ่อน','meat',20,7500,9,'มันแทรกละลายในปาก'],
 shrimp:['กุ้งสด','sea',12,2800,5,'ตัวโต เนื้อแน่น หวาน'],squid:['ปลาหมึก','sea',10,2400,5,'วงหนา กรุบกำลังดี'],crab:['ปูอัด','sea',6,1000,3,'ขวัญใจเด็กทุกโต๊ะ'],mussel:['หอยแมลงภู่','sea',11,3600,7,'ตัวอ้วน เนื้อสีส้ม'],salmon:['แซลมอน','sea',22,9800,12,'หั่นหนา ลายไขมันชัด'],
 veg:['ผักรวม','veg',4,0,1,'กะหล่ำ ผักกาดขาว แคร์รอต'],morning:['ผักบุ้ง','veg',4,0,1,'ต้นอวบ กรอบ'],corn:['ข้าวโพดหวาน','veg',5,700,2,'ทำให้น้ำซุปหวานขึ้น'],mush:['เห็ดรวม','veg',7,1300,3,'เห็ดหอมกับเห็ดเข็มทอง'],
 ball:['ลูกชิ้นหมู','etc',5,0,1,'ลูกโต เนื้อเน้น'],noodle:['วุ้นเส้น','etc',4,0,1,'ดูดน้ำซุปจนอร่อย'],egg:['ไข่ไก่สด','etc',4,0,1,'ตอกใส่ชาม คลุกน้ำจิ้ม'],tofu:['เต้าหู้ไข่','etc',5,800,2,'นิ่ม เนียน ละมุน'],jade:['บะหมี่หยก','etc',7,1400,4,'เส้นเหนียวนุ่ม'],dump:['เกี๊ยวอากง','etc',13,4200,7,'ห่อมือทุกตัว สูตรลับ'],
 fries:['เฟรนช์ฟรายส์','snack',3,0,1,'ทอดร้อนๆ กรอบนอกนุ่มใน'],spring:['ปอเปี๊ยะทอด','snack',4,600,2,'ไส้วุ้นเส้นหมูสับ จิ้มบ๊วย'],wonton:['เกี๊ยวทอด','snack',5,1200,3,'กรอบแตกในคำเดียว'],siu:['ขนมจีบ','snack',7,2400,5,'หมูกุ้งแน่นๆ จากเข่ง'],bao:['ซาลาเปา','snack',8,3400,7,'แป้งฟู ไส้หมูแดง'],fchick:['ไก่ทอดอากง','snack',11,5400,9,'หนังกรอบ เนื้อฉ่ำ'],
 oliang:['โอเลี้ยง','drink',3,0,1,'กาแฟโบราณ เข้มหวาน'],kek:['น้ำเก๊กฮวย','drink',4,500,2,'ต้มเอง หอมชื่นใจ'],red:['น้ำแดงโซดา','drink',5,1000,3,'ซ่าๆ ขวัญใจเด็ก'],tea:['ชาไทยเย็น','drink',8,1600,4,'เข้มข้น หวานมัน'],matcha:['มัทฉะนมสด','drink',12,4600,8,'ชาเขียวแท้ ฟองนมนุ่ม'],
 jelly:['เฉาก๊วยน้ำแข็ง','sweet',3,0,1,'เหนียวนุ่ม โรยน้ำตาลทรายแดง'],melon:['แตงโมเย็น','sweet',4,700,2,'หั่นชิ้นพอดีคำ หวานฉ่ำ'],shave:['น้ำแข็งไส','sweet',7,1900,5,'ราดน้ำแดง นมข้น เครื่องแน่น'],mango:['ข้าวเหนียวมะม่วง','sweet',16,8200,11,'มะม่วงน้ำดอกไม้ กะทิหอม'],ice:['ไอศกรีม','sweet',12,3800,8,'สตรอว์เบอร์รี นม มัทฉะ'],bualoi:['บัวลอยกะทิ','sweet',15,6200,10,'แป้งนุ่ม กะทิสดร้อนๆ']};
const CAT={soup:'น้ำซุป',meat:'เนื้อ',sea:'ทะเล',veg:'ผัก',etc:'ลูกชิ้นและเส้น',snack:'ของกินเล่น',drink:'เครื่องดื่ม',sweet:'ของหวาน'},isBar=k=>['snack','drink','sweet'].includes(M[k][1]),FREE=['fries','oliang','jelly'],CK=Object.keys(CAT);
// เรียงตามหมวด: ซุป เนื้อ ทะเล ผัก ลูกชิ้น
const byCat=L=>L.sort((a,b)=>CK.indexOf(M[a][1])-CK.indexOf(M[b][1])||M[a][3]-M[b][3]),BASE=['clear','black','pork','belly','chicken','sausage','fishball','veg','cabbage','morning','enoki','ball','noodle','egg','quail','mama'];
const SN={beef:'เนื้อวัว',shabu:'ซุปชาบู',bone:'ซุปกระดูก',belly:'สามชั้น',roeball:'ลูกชิ้นไข่กุ้ง',octo:'หนวดหมึก',enoki:'เข็มทอง',bokchoy:'กวางตุ้ง',wakame:'สาหร่าย',corn:'ข้าวโพด',quail:'ไข่นก',mama:'บะหมี่ซอง',tteok:'ต๊อก',udon:'อูด้ง',dump:'เกี๊ยว'};
const DEF=()=>({coin:600,gem:10,xp:0,lv:1,day:1,size:0,tab:3,own:[...BASE,...FREE],set:BASE.slice(),mv:2,u:{tray:0,slot:0,fire:0,shoe:0,wait:1,clean:1,cash:1,bar:0,robot:1,prep:0,cook:1,deliv:1,fridge:0,help:1,wash:1,wel:0,maid:1,host:1},deco:{},met:{},hist:[],tot:{sale:0,tb:0,ppl:0,best:0,dv:0},gift:'',buy:0,raw:{}});
let G=DEF(),S=null,run=false,mute=false;
const merge=d=>{const x=DEF(),u={...x.u,...d.u};u.wait=Math.max(1,u.wait);for(const k of['clean','cash','robot','cook','deliv','help','wash','maid','host'])u[k]=Math.max(1,u[k]);const own=[...new Set([...(d.own||[]),...x.own])].filter(k=>M[k]);let set=(d.set||x.set).filter(k=>M[k]&&!isBar(k));if(!set.some(k=>M[k][1]=='soup')||set.filter(k=>M[k][1]!='soup').length<3)set=[...new Set([...set,...x.set])];if(!(d.mv>=2))set=[...new Set([...set,...own.filter(k=>!isBar(k))])];set=byCat(set.slice(0,16+u.slot*2));return Object.assign(x,d,{u,own,set,mv:2,tot:{...x.tot,...d.tot},deco:{...d.deco},met:{...d.met},raw:Object.fromEntries(Object.entries(d.raw||{}).filter(([k,v])=>M[k]&&v>0).map(([k,v])=>[k,Math.min(RMAX,v|0)]))})};
const loadLocal=()=>{try{const d=JSON.parse(localStorage.getItem(CLOUD.key())),o=JSON.parse(localStorage.getItem('sukee-akong-1'));if(d&&d.u)G=merge(d);else if(o&&o.money)G.coin+=Math.min(6000,o.money)}catch(e){}};
const save=()=>{if(CLOUD.on)return CLOUD.queue(G);try{localStorage.setItem(CLOUD.key(),JSON.stringify(G))}catch(e){}};
const patK=()=>1+DK('plant',.08)+DK('fish',.12),need=l=>60+l*45,price=()=>149+[...G.set,...G.own.filter(isBar)].reduce((a,k)=>a+M[k][2],0),stMax=()=>6+G.tab,wage=()=>(G.u.wait+G.u.clean+G.u.cash+G.u.bar+G.u.cook+G.u.deliv+G.u.help+G.u.wash+G.u.maid+G.u.host-9)*150,maxSet=()=>16+G.u.slot*2,DK=(k,v)=>G.deco[k]?v:0;
const RK=[[1,'ผู้จัดการมือใหม่'],[4,'ผู้จัดการตัวจริง'],[8,'เจ้าของร้านดัง'],[12,'เจ้าพ่อหม้อไฟ'],[18,'ตำนานสุกี้']];
const UP=[['tray','กาน้ำชาต้อนรับ',[800,2400,6000],()=>'ลูกค้ารออาหารได้นานขึ้น 10%'],['slot','เพิ่มช่องเมนู',[1500,3500,8000,15000],l=>`จัดเมนูได้ ${16+l*2} อย่างต่อวัน`],['fire','เตาไฟแรง',[1200,4000,11000],()=>'ลูกค้ากินเสร็จไวขึ้น 12%'],['prep','มีดเล่มใหม่ของอากง',[1000,3200,8500],()=>'จัดจานสวย ทิปเพิ่ม 10%'],['fridge','ตู้เย็นครัวใหญ่',[1400,4200,10000],l=>`ครัวเตรียมได้อย่างละ ${10+l*4} ที่ และทำไวขึ้น`],['wel','สวัสดิการพนักงาน',[1300,3800,9500],()=>'อาหารดี ห้องพักสบาย พนักงานเดินเร็วขึ้น 6%'],['shoe','รองเท้าคู่ใจอากง',[900,3000,9000],()=>'อากงเดินเร็วขึ้น 18%']];
const ST=[['help','ผู้ช่วยจัดอาหารของอากง',[0,6500,18000],l=>`มี ${l} คน กดปุ่มเรียกแล้วมาช่วยหยิบของให้ครบโต๊ะ อย่างละ ${[2.3,1.5,.95][l-1]} วินาที`],['cook','พ่อครัว',[0,5000,15000],l=>`มี ${l} คน เตรียมวัตถุดิบในครัวแล้วยกมาเติม`],['deliv','พนักงานเดลิเวอรี่',[0,9000],l=>`มี ${l} คน รับออเดอร์ แพ็กใส่ถุง ส่งให้ไรเดอร์ รับพร้อมกันได้ ${1+l} ออเดอร์`],['robot','หุ่นยนต์เสิร์ฟ',[0,8000,22000,45000],l=>`มี ${l} ตัว ยกจานที่จัดครบแล้วไปส่งโต๊ะ ไม่มีค่าแรง`],['wait','พนักงานเสิร์ฟ',[0,6000,16000,38000],l=>`มี ${l} คน ยกจานที่จัดครบแล้วไปส่งโต๊ะ`],['clean','พนักงานเก็บจาน',[0,7000,20000],l=>`มี ${l} คน เข็นรถเข็นเก็บจาน เช็ดโต๊ะ แล้วส่งไปล้าง`],['maid','แม่บ้าน',[0,5500],l=>`มี ${l} คน ถูพื้นให้สะอาด ถ้าพื้นเลอะ ลูกค้าให้ทิปน้อยลง`],['host','พนักงานต้อนรับ',[0],()=>'ยืนต้อนรับหน้าร้าน ลูกค้าในคิวใจเย็นขึ้น'],['wash','คนล้างจาน',[0,6000],l=>`มี ${l} คน ล้างจานในครัว ถ้าจานล้นอ่าง คนเก็บจานต้องยืนรอ`],['cash','พนักงานคิดเงิน',[0],()=>'ประจำเคาน์เตอร์จ่ายเงิน 1 คน'],['bar','พนักงานเติมบาร์',[4500,15000],l=>l?`มี ${l} คน คอยเติมของที่บาร์`:'เติมของกินเล่น น้ำ และของหวานเอง']];
const DC=[['plant','สวนกระถาง',1200,0,'ลูกค้ารอได้นานขึ้น 8%'],['lan','โคมแดงรอบร้าน',2600,0,'ทิปเพิ่ม 15%'],['fish','ตู้ปลามงคล',4800,0,'ลูกค้ารอได้นานขึ้น 12%'],['cat','แมวกวักยักษ์',0,30,'ลูกค้าเข้าร้านถี่ขึ้น 12%'],['neon','ไฟวิ่งรอบป้าย',0,55,'ลูกค้าเข้าร้านถี่ขึ้น 12%']];

// เพลงและเสียงเอฟเฟกต์เปิดปิดแยกกัน จำค่าไว้ในเครื่อง
try{const d=JSON.parse(localStorage.getItem('sukee-snd'));if(d){mute=!!d.fx;MUSIC.set(!d.mu)}}catch(e){}
const sndRows=()=>[['m1','เพลงประกอบ',MUSIC.on],['s1','เสียงเอฟเฟกต์',!mute]].map(([i,n,v])=>`<div class="up"><b>${n}</b><button class="buy" id="${i}" aria-pressed="${v}">${v?'เปิดอยู่':'ปิดอยู่'}</button></div>`).join('');
const sndBind=re=>{const keep=()=>{try{localStorage.setItem('sukee-snd',JSON.stringify({fx:mute,mu:!MUSIC.on}))}catch(e){}re()};$('m1').onclick=()=>{MUSIC.set(!MUSIC.on);keep()};$('s1').onclick=()=>{mute=!mute;snd(600);keep()}};
let AC;const snd=(...n)=>{if(mute)return;try{AC=AC||MUSIC.ctx();n.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+i*.08;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.11,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.2)})}catch(e){}};
const IMG={},JIMG={},JV={},im=(k,c='')=>`<img src="${IMG[k]}" alt="${M[k][0]}" class="${c}" draggable="false">`;

/* ---------- ฉาก ---------- */
let R3,scene,camera,sun,world,D,T=[],guests=[],workers=[],kong,GP=[],KG,SG,lowq=0;
const cam={x:0,y:0,z:0,d:20,e:.7,px:0,pz:0,zm:1};
const place=(first)=>{ // สร้างร้านตามขนาดปัจจุบัน
  if(world){scene.remove(world);world.userData.tex.dispose();world.traverse(o=>{if(o.geometry&&!Object.values(dishCache).flat(2).includes(o.geometry))o.geometry.dispose()})}
  world=buildWorld(G.size,G.deco,G.set,G.own);scene.add(world);D=world.userData;
  while(T.length<G.tab){const t=tableMesh(T.length+1);scene.add(t.G);T.push({...t,i:T.length,st:'empty',need:[],inc:[],p:1,mx:1,g:null,key:''})}
  while(T.length>G.tab)scene.remove(T.pop().G);
  T.forEach((t,i)=>{Object.assign(t,D.tab(i));t.G.position.set(t.x,0,t.z)});
  const r=Math.max(D.W+D.A+D.B,D.D)*.66+2;sun.target.position.x=(D.A+D.B)/2;Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:60});sun.shadow.camera.updateProjectionMatrix();sun.position.set(-9+(D.A+D.B)/2,17,11);PL[0].position.set(-D.W*.24,2.7,.4);PL[1].position.set(D.W*.2,2.7,.4);PL[2].position.set(D.W/2+D.A*.95,2.8,.6);PL.forEach(p=>p.distance=Math.max(11,D.W*.8));
  if(R3)R3.shadowMap.needsUpdate=true;staff()};
const staff=()=>{workers.forEach(w=>w!==kong&&scene.remove(w.G));workers=[kong];let c=0;for(const k of['wait','clean','cash','bar','robot','cook','deliv','help','wash','maid','host'])for(let i=0;i<G.u[k];i++){const rb=k=='robot',a=actor(SG[k],SG.leg,rb?1:1.12);a.kind=k;a.sp=k=='cook'?3.4:k=='deliv'?3.2:rb?3.5:k=='wait'?3.1:3.3;
    [a.hx,a.hz,a.hr]=k=='host'?[D.cx-.98,D.D/2+1.02,0]:k=='maid'?[D.lx+.5+i,D.al[D.al.length-1],PI/2]:k=='wash'?[D.W/2+2.3+i*.62,D.zp-.98,0]:k=='help'?[D.cx+.22+(i==2?-.75:0),D.cz+(i==1?-.85:.7),PI/2]:k=='cook'?[D.W/2+D.A-1.12,D.kz[[1,0,2][i]],PI/2]:k=='deliv'?[D.W/2+1.5+i*.8,D.D/2-1,0]:k=='cash'?[D.sx,D.pz,-PI/2]:k=='bar'?[D.lx,D.bar(i*2),PI/2]:rb?[D.cx-1-i*.85,D.D/2-1.8,0]:[D.cx+(c%2?.12:-.12),-D.D/2+.8+c++*.6,-PI/2];
    if(rb){a.glide=1;a.sit(true);a.body.position.y=0;a.G.add(mesh(SG.face,SG.faceM,false))}if(rb){a.load=new THREE.Group;a.G.add(a.load)}else if(k=='deliv'){a.bag=bagMesh();a.bag.position.set(0,.55,.44);a.bag.visible=false;a.G.add(a.bag)}else if(k!='cash'&&!['help','wash','maid','host','clean'].includes(k))giveTray(a,k!='bar'&&k!='cook');if(k=='clean')giveCart(a);if(k=='maid'){a.stick=mopMesh();a.G.add(a.stick);a.pose('eat')}home(a);scene.add(a.G);workers.push(a)}restStaff()};
const home=a=>{a.G.position.set(a.hx,0,a.hz);a.G.rotation.y=a.hr};
// ทางเดิน: แนวตั้งเดินได้ที่ทางขวา (cx) กับหน้าบาร์ (lx) แนวนอนเดินได้ที่หน้าโต๊ะแต่ละแถว
const route=(a,x,z,cb,extra=[])=>{const{cx,lx,al}=D,pt=[],p=a.G.position;let px=p.x,pz=p.z;const go=(X,Z)=>{if(Math.abs(X-px)+Math.abs(Z-pz)>.04){pt.push([X,Z]);px=X;pz=Z}},near=q=>al.reduce((m,v)=>Math.abs(v-q)<Math.abs(m-q)?v:m);
  if(a.out){a.out.forEach(q=>go(...q));a.out=null}if(a.tz!=null){go(px,a.tz);a.tz=null}
  const L=v=>Math.abs(v-lx)<.45,C=v=>Math.abs(v-cx)<.45;
  if(L(x)&&!L(px)){const q=C(px)&&!al.some(v=>Math.abs(v-pz)<.1)?near(z):pz;go(px,q);go(lx,q);go(x,z)}
  else if(L(px)&&!L(x)){const q=al.some(v=>Math.abs(v-z)<.1)?z:near(pz);go(lx,q);if(q!=z){go(cx,q);go(cx,z)}go(x,z)}
  else if(Math.abs(pz-z)<.25||C(px)&&C(x)||L(px)&&L(x))go(x,z);else{go(cx,pz);go(cx,z);go(x,z)}
  a.path=pt.concat(extra);if(!a.path.length)a.path=[[x,z]];a.cb=cb;a.mv=1};

/* ---------- ลูกค้า ---------- */
const JK=Object.keys(JOB),mkJob=k=>{const v=JV[k],i=v.length>1&&rnd()<.5?1:0;return v[i]};
const mkGroup=()=>{const n=pick([1,2,2,2,3,3,4,4]);let kids=n>2?(rnd()<.55?1+(n>3&&rnd()<.5):0):n==2&&rnd()<.2?1:0;
  const job=pick(JK),J=JOB[job],same=!kids&&rnd()<.65,soups=G.set.filter(k=>M[k][1]=='soup'),mx=34*patK()*J.pm;
  return{job,ps:[...Array(n)].map((_,i)=>{const cm=i&&kids-->0?Math.round(rnd(82,140)):0,v=cm?rnd()<.5?mkJob('student'):pick(GP):mkJob(!i||same?job:pick(JK)),a=actor(v.g,v.leg,cm?cm/165:.98);if(cm){a.kid=cm;a.sp=3}scene.add(a.G);guests.push(a);return a}),...(q=>({soup:q[0],soup2:q[1]||q[0]}))(soups.slice().sort(()=>rnd()-.5)),p:mx,mx,sat:0,ph:0,rd:0}};
const newGroup=()=>{const g=mkGroup();g.ps.forEach(a=>a.grp=g);return g};
const seatOut=g=>{const n=g.ps.length,used=new Set(S.q.flatMap(q=>q.seats||[]));for(let i=D.bench-n;i>=0;i--){const L=[...Array(n)].map((_,k)=>i+k);if(L.every(v=>!used.has(v)))return g.seats=L}return null};
const bx=i=>-D.W/2+.66+i*.62;
const toBench=(g,snap)=>g.ps.forEach((a,i)=>{const x=bx(g.seats[i]),z=D.D/2+.66,f=()=>{a.G.position.set(x,0,z);a.G.rotation.y=0;a.sit(true,1);g.here=1};if(snap)return f();a.path=[[x,D.D/2+1.5+(i%2)*.3],[x,z]];a.mv=1;a.cb=f});
const SEAT=[[-1,-1],[1,-1],[-1,1],[1,1]];
const sitIn=a=>{const[x,z,r]=a.seat;a.G.position.set(x,0,z);a.G.rotation.y=r;a.sit(true)};
// เด็กต้องวัดส่วนสูงก่อน ทั้งครอบครัวจึงเข้าร้านพร้อมกัน: ต่ำกว่า 100 ซม. ฟรี, 100-130 ซม. ครึ่งราคา
const kidK=cm=>!cm||cm>130?1:cm<100?0:.5,kidT=cm=>cm<100?'กินฟรี':cm<=130?'ครึ่งราคา':'ราคาเต็ม';
const measure=(g,done)=>{const L=g.ps.filter(a=>a.kid),z=D.D/2;const one=()=>{const a=L.shift();if(!a)return done();const wait=()=>{if(S.meas){a.wait=.25;a.next=wait;return}S.meas={a,t:0};a.sit(false);a.path=[[a.G.position.x,z+1.55],[D.mx,z+1.55],[D.mx,z+.86]];a.mv=1;a.cb=()=>{a.G.rotation.y=0;S.meas.on=1;a.wait=1.5;a.next=()=>{S.meas=null;snd(880,1100);a.tz=z+1.55;if(L.length){a.path=[[D.mx-.1,z+1.7],[D.cx+.1,z+1.75]];a.mv=1;a.cb=null}one()}}};wait()};one()};
const seatAt=(t,g,snap)=>{t.g=g;t.st='come';if(!snap&&g.ps.some(a=>a.kid))return measure(g,()=>enter(t,g));enter(t,g)};
const enter=(t,g)=>{if(S){const f=!G.met[g.job];G.met[g.job]=(G.met[g.job]||0)+1;if(f){G.gem+=2;pop(t,`${JOB[g.job].n}มาครั้งแรก เพชร +2`,1);snd(660,880)}}let n=g.ps.length,c=0;const S2=SEAT;g.ps.forEach((a,i)=>{const[sx,sz]=S2[i],x=t.x+sx*.98,z=t.z+sz*.33;a.sit(false);a.tz=D.D/2+1.55;a.seat=[x,z,-sx*PI/2];route(a,x,t.a,()=>{sitIn(a);if(++c==n){t.st='order';const J=JOB[g.job];const ss=rollSet(g.ps.some(p=>p.kid));t.set=ss?ss[0]:null;if(ss){g.soup=ss[2][0];paint(t,false)}t.need=ss?ss[2].slice():[g.soup,...dishes(Math.min(3,1+(rnd()<.6||!!J.more)+(G.day>2&&rnd()<(J.more?.75:.4))),J.fav)];t.inc=[];t.sent=0;setP(t,46*J.pm*(1+G.u.tray*.1));snd(440)}},[[x,z]])})};
const dishes=(n,fav)=>G.set.filter(k=>M[k][1]!='soup').map(k=>[rnd()-(M[k][1]==fav?.6:0),k]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);
const setP=(t,s,f)=>{t.mx=t.p=s*(f?1:patK());t.claim=null};
const gone=a=>{a.off=1;scene.remove(a.G);const i=guests.indexOf(a);if(i>=0)guests.splice(i,1)};
const bye=(a,i=0)=>{const s=i%2?1:-1,g=a.grp;a.pose('idle');a.sit(false);route(a,D.cx,D.D/2+1.6,()=>{
  if(g.car){const x=D.slots[g.car.slot]+s*1.02;a.path=[[x,D.D/2+2.3],[x,D.bay+.1]];a.mv=1;a.cb=()=>{gone(a);snd(300);if(g.ps.every(p=>p.off))carOut(g.car)};return} // กลับขึ้นรถ ครบคนแล้วขับออก
  a.path=[[s*(D.W/2+14),D.D/2+1.9+i*.25]];a.mv=1;a.cb=()=>gone(a)})};
const goOut=(g,t)=>g.car&&!g.car.in?(g.ps.forEach(a=>gone(a)),g.car.turn=1):g.ps.forEach((a,i)=>{a.wait=0;a.next=null;if(t)a.tz=a.away?null:t.a;else a.tz=D.D/2+1.6;a.away=0;bye(a,i)});
// กินเสร็จ คนหนึ่งไปจ่ายเงิน ที่เหลือออกไปก่อน
const payX=k=>D.cx+(k?-.1-k*.75:.6);
const goPay=t=>{const g=t.g,n=g.ps.length;S.pay.push({g,a:g.ps[0],amt:Math.round(g.ps.reduce((q,a)=>q+kidK(a.kid)*price(),0)),p:36*patK(),mx:36*patK()});g.ps.forEach((a,i)=>{a.pose('idle');a.sit(false);a.tz=t.a;if(i)bye(a,i)});line();t.g=null;t.on=[];t.need=[];t.st='dirty';t.claim=null;visT(t);spill(t)};
const line=()=>S.pay.forEach((q,k)=>{if(q.k===k)return;const first=q.k==null;q.k=k;const f=()=>{q.here=1;q.a.G.rotation.y=PI/2};if(first)route(q.a,payX(k),D.pz,f);else if(q.here){q.a.path=[[payX(k),D.pz]];q.a.mv=1;q.a.cb=f}else{q.a.path.push([payX(k),D.pz]);q.a.cb=f}});
const take=late=>{const q=S.pay.shift(),g=q.g,n=g.ps.length,s=(g.sat+Math.max(0,q.p/q.mx))/(g.ph+1),tip=late?0:Math.round(clamp(s,.1,1.2)*n*28*messClean()*(1+DK('lan',.15))*JOB[g.job].tp*(1+G.u.prep*.1));earn(q.amt+tip);S.tip+=tip;S.tb++;S.ppl+=n;G.xp+=n*10;pop({x:D.kx-.3,z:D.pz},'+'+F(q.amt+tip));if(late)msg('ลูกค้ารอจ่ายนาน วางเงินไว้ ไม่ให้ทิป');snd(660,880,1100);bye(q.a);line();lvl()};
// ลูกค้าลุกไปหยิบของที่บาร์เอง
const visit=(t,b)=>{const g=t.g,a=g.ps.find(a=>!a.away&&!a.been);if(!a)return;a.been=a.away=1;a.sit(false);a.pose('idle');a.tz=t.a;route(a,D.lx+rnd(-.12,.12),D.bar(b)+rnd(-.3,.3),()=>{a.G.rotation.y=-PI/2;a.wait=.9;a.next=()=>{const k=BARS[b][0],P={x:D.lx,z:D.bar(b)};if(S.st[b]>0){S.st[b]--;stock(b);const d=pick(G.own.filter(q=>M[q][1]==k));a.pose('hold');a.got=d;g.sat+=.12;pop(P,M[d][0],1)}else{g.sat-=.25;pop(P,'ของหมด!');snd(200)}
  route(a,a.seat[0],t.a,()=>{sitIn(a);a.away=0;a.pose('eat');if(a.got){(t.on=t.on||[]).push(a.got);a.got=null;visT(t)}},[[a.seat[0],a.seat[1]]])}})};
const stock=b=>{const B_=D.bars[b],r=S?S.st[b]/stMax():1;B_.ms.forEach((m,i)=>m.visible=i<Math.ceil(r*B_.ms.length))};
const SL=[[.5,-.01],[-.5,.01],[-.19,.46],[.19,.46]];
const setFood=t=>{t.fd.clear();(t.on||[]).filter(k=>M[k][1]!='soup').slice(-4).forEach((k,i)=>{const m=dishMesh(k,1),[x,z]=SL[i];m.scale.setScalar(.165);m.position.set(x,.776,z);t.fd.add(m)})};
// หม้อสองช่อง: ช่องซ้ายเป็นซุปที่สั่ง ช่องขวาเป็นซุปอีกอย่างในเมนูวันนี้
const paint=(t,hot)=>{const a=t.g?t.g.soup:'clear',b=t.g&&t.g.soup2||a;t.br.material.color.copy(lin(hot?M[a][6]:'#5d6468'));t.br2.material.color.copy(lin(hot?M[b][6]:'#5d6468'))};
const visT=t=>{const on=t.on||[],hot=on.some(k=>M[k][1]=='soup');paint(t,hot);t.ms.visible=t.st=='dirty';t.steam=hot&&t.st!='dirty';t.bits.visible=t.steam&&t.st=='eat';setFood(t)};

/* ---------- งานของอากงและพนักงาน ---------- */
const counter=()=>[D.cx+.2,D.cz];
// จานที่อากงจัด: อยู่บนเขียง แล้วย้ายไปบนถาดอากงหรือชั้นวางหุ่นยนต์
const PLT=[];
const plate1=(j,k)=>{const m=dishMesh(k,1),n=(j.m=j.m||[]).length;m.scale.setScalar(.2);m.position.set(D.kx-.3+(n%2)*.42,1.05,D.cz+(n>1?.23:-.23));m.rotation.y=-PI/2;scene.add(m);PLT.push(m);j.m.push(m)};
const loadOn=(a,j)=>(j.m||[]).forEach(m=>{const i=a.load.children.length;a.load.add(m);m.rotation.y=0;if(a.glide){m.scale.setScalar(.21);m.position.set((i%2?.15:-.15),[1.09,.77,.45][(i/2|0)%3],.04)}else{const l=i/4|0;m.scale.setScalar(.17);m.rotation.y=(i%2?-.2:.25);m.position.set((i%2?.185:-.185)+l*.03,.018+l*.1,(i%4<2?.145:-.145)+l*.02)}});
const drop=j=>(j.m||[]).splice(0).forEach(m=>{m.parent&&m.parent.remove(m);PLT.splice(PLT.indexOf(m),1)});
const freeBot=()=>workers.filter(a=>(a.kind=='robot'||a.kind=='wait')&&!a.job&&!a.ord).length>S.ready.length;
// วางอาหารลงโต๊ะทีละจาน
const serveOut=(a,t,q,done)=>{a.G.rotation.y=PI;a.pose('place');let i=0;const one=()=>{a.wait=a.glide?.26:.32;a.next=()=>{if(t.g!==q.g||t.st!='order')return done();const m=q.m.shift(),k=q.items[i++];if(m){m.parent&&m.parent.remove(m);PLT.splice(PLT.indexOf(m),1);if(M[k][1]=='soup'){paint(t,true);t.steam=true}else{const[x,z]=SL[Math.min(3,t.fd.children.length)];m.scale.setScalar(.165);m.position.set(x,.776,z);t.fd.add(m)}snd(480+i*70)}if(q.m.length)return one();perform(t,q,a);done()}};one()};
// ยกจานที่อากงจัดเสร็จแล้วเท่านั้นไปส่งโต๊ะ
const deliver=(a,px,pz)=>{const q=a.job=S.ready.shift(),t=T[q.i],back=()=>{drop(q);a.job=null;a.pose('idle')},f=()=>{a.G.rotation.y=PI/2;a.wait=.35;a.next=()=>{loadOn(a,q);a.pose('carry');if(t.g!==q.g)return back();route(a,t.x+(a.glide?.1:-.2),t.a,()=>serveOut(a,t,q,back))}};Math.hypot(a.G.position.x-px,a.G.position.z-pz)<.3?f():route(a,px,pz,f)};
const fill=b=>{const c=Math.round((stMax()-S.st[b])*4);S.st[b]=stMax();S.sale-=c;S.cost+=c;G.coin=Math.max(0,G.coin-c);stock(b);snd(500,630,760);pop({x:D.lx,z:D.bar(b)},'เติมแล้ว')};
const perform=(t,j,who)=>{if(j.t!='clean'&&t.g!==j.g)return;
  if(j.t=='serve'&&t.st=='order'){const it=j.all?t.need.slice():j.items;it.forEach(k=>{let i=t.need.indexOf(k);if(i>=0){t.need.splice(i,1);(t.on=t.on||[]).push(k)}i=t.inc.indexOf(k);if(i>=0)t.inc.splice(i,1)});snd(523,659);
    if(!t.need.length){t.g.sat+=t.p/t.mx;t.g.ph++;t.st='eat';t.g.ps.forEach(a=>a.pose('eat'));t.el0=0;t.plan=t.g.rd?[]:[[1.2,rnd()<.6?0:1],[3.2,rnd()<.4?1:2]].slice(0,Math.min(2,t.g.ps.length));setP(t,(9+rnd(4))*(1-G.u.fire*.12)*(JOB[t.g.job].quick||JOB[t.g.job].slow||1),1);if(j.pl){S.combo++;S.maxc=Math.max(S.maxc,S.combo);if(S.combo>1){const b=Math.min(10,S.combo)*6;earn(b);S.tip+=b;pop(t,`คอมโบ ${S.combo} +${b}`)}}}visT(t)}
  else if(j.t=='clean'&&t.st=='dirty'){t.st='empty';t.claim=null;visT(t);snd(500,700)}};
const earn=n=>{S.sale+=n;G.coin+=n};
const lvl=()=>{while(G.xp>=need(G.lv)){G.xp-=need(G.lv);G.lv++;G.gem+=5;msg(`เลเวลอัป! เลเวล ${G.lv} ได้เพชร 5 เม็ด`);snd(523,659,784,1046)}};
/* ผู้เล่นคืออากง: เลือกโต๊ะ กดอาหารลงช่องเอง ครบแล้วกดเสิร์ฟทีเดียว */
const lack=t=>{const w=t.need.slice();t.inc.forEach(k=>{const i=w.indexOf(k);if(i>=0)w.splice(i,1)});return w};
const curT=()=>S&&S.cur!=null?S.cur>99?S.dv.find(o=>o.i==S.cur)||null:T[S.cur]:null,tn=t=>t.dv?`เดลิเวอรี่ #${t.no}`:`โต๊ะ ${t.i+1}`,openT=t=>t.st=='order'&&!t.sent;
const setBoard=()=>{drop(S.bd);const t=curT();if(t)t.inc.forEach(k=>plate1(S.bd,k))};
const choose=i=>{if(S.cur===i)return;S.cur=i;setBoard();drawSlots()};
const keepCur=()=>{const t=curT();if(t&&openT(t)&&t.g===S.cg)return;const n=T.concat(S.dv).filter(openT).sort((a,b)=>a.p-b.p)[0];S.cur=null;S.cg=n?n.g:null;if(n)choose(n.i);else{drop(S.bd);drawSlots()}};
const put=k=>{const t=curT();if(!t)return msg('ยังไม่มีโต๊ะสั่งอาหาร');if(!lack(t).length)return msg('ครบทุกช่องแล้ว กดเสิร์ฟได้เลย');
  if(!lack(t).includes(k)){S.combo=0;return no(`${tn(t)} ไม่ได้สั่ง${M[k][0]}${t.inc.includes(k)?'เพิ่ม':''}`)}
  if(!S.sk[k]){S.kp=k;snd(300,260);return msg(S.kc[k]?`ครัวกำลังเตรียม${M[k][0]}อยู่`:`${M[k][0]}หมด บอกครัวให้รีบทำแล้ว`)}
  useSk(k);putIn(t,k);
  const a=kong;if(!a.path.length&&!(a.wait>0)&&!S.J.some(q=>q.got)){a.G.rotation.y=PI/2;a.pose('eat');a.wait=.25;a.next=()=>a.pose('idle')}};
const no=m=>{snd(200,160);const q=$('slots').classList;q.remove('no');void $('slots').offsetWidth;q.add('no');msg(m)};
const putIn=(t,k)=>{t.inc.push(k);plate1(S.bd,k);const c=useRaw(k)?0:LOW(k);if(!c)S.sv+=LOW(k);S.sale-=c;S.cost+=c;G.coin=Math.max(0,G.coin-c);snd(480+t.inc.length*90);drawSlots()};
const serve=()=>{const t=curT();if(!run||!t)return;const w=lack(t);if(w.length)return msg('ยังขาด'+w.map(k=>M[k][0]).join(' '));
  const j={t:'serve',i:t.i,g:t.g,items:t.need.slice(),n:t.need.length,pl:1,m:S.bd.m||[]};
  // เรียงจานตามออเดอร์ แล้วยกขึ้นชั้นรอเสิร์ฟ
  const inc=t.inc.slice();j.m=j.items.map(k=>{const i=inc.indexOf(k);inc.splice(i,1);return S.bd.m.splice(i,1)[0]});S.bd={m:[]};j.m.forEach((m,i)=>{m.scale.setScalar(.14);m.position.set(D.kx+.3,1.54+S.ready.length*.16,D.cz-.39+i*.26)});
  if(t.dv){packIt(t,j);snd(660,880,990);S.cur=null;keepCur();return drawPlay()}
  t.inc=t.need.slice();t.sent=1;const more=T.some(openT)||S.J.length;if(more&&freeBot())S.ready.push(j);else{j.got=1;S.J.push(j)}snd(660,880,990);S.cur=null;keepCur();drawPlay()};
const kongDo=()=>{const J=S.J,a=kong;if(a.path.length||a.wait>0)return;
  for(const j of J.slice())if(j.t=='serve'&&T[j.i].g!==j.g){drop(j);J.splice(J.indexOf(j),1);a.pose('idle')}
  if(S.prep&&!J.length){S.prep=0;msg(G.day<3?'แตะอาหารลงช่องให้ครบตามที่โต๊ะสั่ง แล้วกดเสิร์ฟ':'เปิดประตูรับลูกค้าแล้ว!');snd(523,784)}
  const[x,z]=counter(),at=Math.hypot(a.G.position.x-x,a.G.position.z-z)<.3,go=f=>at?f():route(a,x,z,f);
  if(!J.length){a.pose('idle');if(!at)route(a,x,z,()=>a.G.rotation.y=PI/2);return}
  const j=J.find(q=>q.up)||J.find(q=>q.t=='serve')||J[0],end=j=>{drop(j);J.splice(J.indexOf(j),1);if(!J.some(q=>q.up))a.pose('idle')};
  if(j.t=='serve'){if(!j.up)return go(()=>{a.G.rotation.y=PI/2;a.wait=.2;a.next=()=>{j.up=1;loadOn(a,j);a.pose('carry')}});a.pose('carry');const t=T[j.i];return route(a,t.x,t.a,()=>serveOut(a,t,j,()=>{end(j);a.wait=.15}))}
  if(j.t=='fill'){if(!j.up)return go(()=>{a.G.rotation.y=PI/2;a.pose('eat');const L=J.filter(q=>q.t=='fill');a.wait=.5+L.length*.35;a.next=()=>{L.forEach(q=>{q.got=q.up=1;for(const k of G.own.filter(k=>M[k][1]==BARS[q.i][0]).slice(-(L.length>1?1:2)))plate1(q,k);loadOn(a,q)});a.pose('carry')}});
    return route(a,D.lx,D.bar(j.i),()=>{a.G.rotation.y=-PI/2;a.pose('place');a.wait=.45;a.next=()=>{fill(j.i);end(j);if(J.some(q=>q.up))a.pose('carry')}})}
  const t=T[j.i];route(a,t.x+.25,t.a,()=>{a.G.rotation.y=PI;perform(t,j,a);end(j);a.wait=.18})};
const staffDo=a=>{if(a.path.length||a.wait>0)return;if(a.kind=='help')return;if(a.kind=='wash')return washDo(a);if(a.kind=='host')return;if(a.kind=='maid')return maidDo(a);if(a.kind=='cook')return cookDo(a);if(a.kind=='deliv')return delivDo(a);const f=t=>!t.claim&&!S.J.some(j=>j.i==t.i&&(j.t=='serve'||j.t=='clean'));let j,t;
  if(a.kind=='robot'){const[x,z]=counter(),px=x-.55,pz=z+(a.hx<D.cx-1.5?-.35:.35),near=Math.hypot(a.G.position.x-px,a.G.position.z-pz)<.3;
    if(!a.job&&S.ready.length)return deliver(a,px,pz);
    if(!a.job&&curT()&&!curT().dv&&curT().inc.length&&!workers.some(w=>w!==a&&w.kind=='robot'&&w.std&&!w.job)){a.std=1;if(!near)route(a,px,pz,()=>a.G.rotation.y=PI/2);return}
    a.std=0;if(!a.job&&Math.hypot(a.G.position.x-a.hx,a.G.position.z-a.hz)>.2)route(a,a.hx,a.hz,()=>a.G.rotation.y=0);return}
  if(a.kind=='cash'){if(S.pay[0]&&S.pay[0].here){a.wait=1.2;a.next=()=>{if(S.pay[0]&&S.pay[0].here)take()}}return}
  if(a.kind=='bar'){const b=[0,1,2].filter(b=>S.st[b]<stMax()*.6&&!S.bc[b]&&!S.J.some(j=>j.t=='fill'&&j.i==b)).sort((x,y)=>S.st[x]-S.st[y])[0];if(b!=null){S.bc[b]=1;const[x,z]=counter();return route(a,x-.1,z-.8,()=>{a.wait=.8;a.next=()=>{const q={};G.own.filter(k=>M[k][1]==BARS[b][0]).slice(-4).forEach(k=>plate1(q,k));loadOn(a,q);a.pose('carry');route(a,D.lx,D.bar(b),()=>{a.G.rotation.y=-PI/2;a.pose('place');a.wait=.5;a.next=()=>{drop(q);fill(b);S.bc[b]=0;a.pose('idle')}})}})}}
  else 
  if(a.kind=='wait'){const[x,z]=counter();if(S.ready.length)return deliver(a,x-.2,z-.75)}
  else{const pile=()=>a.pile.forEach((m,i)=>m.visible=i<a.dirt),d=T.filter(t=>t.st=='dirty'&&f(t));t=a.dirt<CTN&&d[0];cartAt(a,0);
    if(t){t.claim=a;j={t:'clean',i:t.i,g:t.g};a.pose(a.dirt?'carry':'idle');return route(a,t.x-.1,t.a,()=>{a.G.rotation.y=PI;cartAt(a,1);a.pose('place');a.wait=.7;a.next=()=>{perform(t,j,a);if(t.claim===a)t.claim=null;a.dirt++;pile();cartAt(a,0);a.pose('carry')}})}
    if(a.dirt)return toWash(a,pile)}
  if(Math.hypot(a.G.position.x-a.hx,a.G.position.z-a.hz)>.4)route(a,a.hx,a.hz,()=>a.G.rotation.y=a.hr)};
const tapT=i=>{const t=T[i];if(!run||!t)return;
  if(t.st=='order'){if(t.sent)return msg('โต๊ะนี้กำลังไปเสิร์ฟ');if(S.cur===i&&!lack(t).length)return serve();S.cg=t.g;choose(i);snd(560);msg(`จัดอาหารให้โต๊ะ ${i+1} ${JOB[t.g.job].n}`)}
  else if(t.st=='dirty'&&!t.claim&&!S.J.some(j=>j.i==i&&j.t=='clean')){S.J.push({t:'clean',i});snd(600)}
  else if(t.st=='eat')msg('โต๊ะนี้กำลังกินอร่อย')};

const tapDv=o=>{if(!run||!o)return;if(o.st=='ring')return msg('พนักงานกำลังรับออเดอร์');if(o.st!='order')return msg('กำลังแพ็กให้ไรเดอร์');if(S.cur===o.i&&!lack(o).length)return serve();S.cg=o.g;choose(o.i);snd(560);msg(`จัดอาหารให้เดลิเวอรี่ #${o.no}`)};
const tapBar=b=>{if(!run)return;if(S.bc[b]||S.J.some(j=>j.t=='fill'&&j.i==b))return;if(S.st[b]>=stMax())return msg(BARS[b][1]+'ยังเต็มอยู่');S.J.push({t:'fill',i:b});snd(600)};
const tapPay=()=>run&&msg('พนักงานคิดเงินดูแลเคาน์เตอร์ให้แล้ว');

/* ---------- รอบวัน ---------- */
const LEN=100;
const missions=()=>{const n=Math.round(4+G.tab*1.1),s=Math.round(n*2.2*price()/100)*100,k=[['คอมโบเสิร์ฟครบ',4,()=>S.maxc],['ทิปรวม (บาท)',120+G.tab*50,()=>S.tip],['ดูแลลูกค้า (คน)',Math.round(n*2.4),()=>S.ppl]][G.day%3];return[['เสิร์ฟลูกค้า (โต๊ะ)',n,()=>S.tb],['ยอดขาย (บาท)',s,()=>S.sale],k]};
const drawMis=()=>{const m=missions();$('mis').innerHTML=`<h2>ภารกิจวันที่ ${G.day}</h2>`+m.map(([n,g,f])=>{const v=S?Math.max(0,f()):0;return`<p class="${v>=g?'ok':''}"><i></i><span>${n}<small>${F(Math.min(v,g))} / ${F(g)}</small></span></p>`}).join('')};
const clearAll=()=>{CARS.slice().forEach(dropCar);guests.forEach(a=>scene.remove(a.G));guests=[];T.forEach(t=>{Object.assign(t,{st:'empty',g:null,need:[],inc:[],on:[],claim:null,p:1,mx:1});visT(t)});workers.forEach(a=>{a.path=[];a.cb=a.next=a.out=null;a.wait=0;a.mv=0;a.tz=null;a.pose('idle');a.job=null;a.ord=0;a.dish=null;a.chop=0;if(a.mop){a.mop=0;a.body.rotation.y=0}if(a.cart)cartAt(a,0);if(a.kind=='maid')a.pose('eat');if(a.bag)a.bag.visible=false;if(a.pile){a.dirt=0;a.pile.forEach(m=>m.visible=false)}if(a!==kong)home(a)});PLT.splice(0).forEach(m=>m.parent&&m.parent.remove(m));[0,1,2].forEach(b=>D.bars[b].ms.forEach(m=>m.visible=true));Object.values(D.trs).forEach(m=>m.visible=true);D.dirty.forEach(m=>m.visible=false);D.clean.forEach((m,i)=>m.visible=i<7)};
const demo=()=>{clearAll();T.forEach((t,i)=>{if(i%3==2)return;const g=newGroup();seatAt(t,g,1);g.ps.forEach(a=>{const f=a.cb;a.path=[];a.cb=null;a.mv=0;f();a.pose('eat')});t.st='eat';t.need=[];t.on=[g.soup,...dishes(3)];t.p=t.mx=1;visT(t)});for(const s of[0,5]){const g=newGroup();if(s+g.ps.length<=D.bench){g.seats=g.ps.map((_,i)=>D.bench-1-s-i);toBench(g,1)}}kong.G.position.set(D.cx-Math.min(3.4,D.W*.3),0,D.D/2+2);kong.G.rotation.y=.12;kong.pose('wave');D.slots.forEach((x,i)=>{if(Math.abs(x-kong.G.position.x+.5)<1.9||rnd()<.12)return;const c=newCar();c.slot=i;c.in=1;c.G.position.set(x,0,D.bay);c.G.rotation.y=PI});{const b=bikeIn(1,null);b.path=[];b.cb=null;b.R.visible=false;b.G.position.set(D.bk(1),0,D.bay-.4);b.G.rotation.y=PI;const v=b.jv,a=actor(v.g,v.leg,.98);a.G.position.set(D.bk(0)+.3,0,D.D/2+.6);a.G.rotation.y=PI;scene.add(a.G);guests.push(a)}const rb=workers.find(w=>w.kind=='robot');if(rb){rb.G.position.set(kong.G.position.x-1.45,0,D.D/2+1.9);rb.G.rotation.y=.25;['shrimp','veg'].forEach(k=>{const m=dishMesh(k,1),j={m:[m]};PLT.push(m);loadOn(rb,j)})}};
const startDay=()=>{MUSIC.song('play');clearAll();S={t:LEN,sale:0,tip:0,tb:0,ppl:0,lost:0,combo:0,maxc:0,cost:0,q:[],J:[],next:.3,k:0,end:0,pay:[],st:[0,0,0],bc:[0,0,0],prep:1,ready:[],meas:null,cur:null,cg:null,bd:{m:[]},miss:0,sk:Object.fromEntries(G.set.map(k=>[k,skMax()])),kc:{},kp:null,dv:[],dn:G.day<2?22:11,dno:0,dc:0,ds:0,dx:0,hp:0,hg:null,team:0,tcd:0,tn:0,hk:'n',sv:0,dd:0,dcl:4,mess:[]};S.J=[0,1,2].map(i=>({t:'fill',i}));[0,1,2].forEach(stock);showDd();const[x,z]=counter();kong.G.position.set(x,0,z);kong.G.rotation.y=-PI/2;kong.G.scale.setScalar(1.22);cam.px=cam.pz=0;cam.zm=1;$('ov').hidden=$('home').hidden=$('top').hidden=$('mis').hidden=$('say').hidden=true;$('play').hidden=false;run=true;kI='';drawHelp();drawSets();drawSlots();badges();drawPlay();msg('อากงกำลังจัดอาหารขึ้นบาร์ก่อนเปิดร้าน');snd(523,784)};
const step=dt=>{
  if(S.prep){kongDo();return}
  if(S.t>20&&S.t-dt<=20){MUSIC.rush(1.13);msg('อีก 20 วินาทีปิดรับลูกค้า')}
  S.t=Math.max(0,S.t-dt);S.k=Math.max(0,S.k-dt);
  if(S.t>0){S.next-=dt;if(S.next<=0){if(S.q.length<6){const g=newGroup();if(seatOut(g)){S.q.push(g);if(rnd()<.6)greet(rnd()<.5?0:2);const sl=rnd()<.7?freeSlot():null;
    if(sl==null){g.ps.forEach((a,i)=>a.G.position.set(-D.W/2-7-i*.6,0,D.D/2+1.6+(i%2)*.5));toBench(g)}
    else{g.ps.forEach(a=>a.G.visible=false);g.car=carIn(sl,()=>{if(g.car.turn)return carOut(g.car);snd(260,330);const x=D.slots[sl];g.ps.forEach((a,i)=>{const X=x+(i%2?1.02:-1.02);a.G.visible=true;a.G.position.set(X,0,D.bay+(i>1?.7:0))});toBench(g);g.ps.forEach((a,i)=>a.path.unshift([x+(i%2?1.02:-1.02),D.D/2+2.4]))})}}else g.ps.forEach(a=>{scene.remove(a.G);guests.splice(guests.indexOf(a),1)})}S.next=Math.max(2.8,24/G.tab)*(1-DK('cat',.12)-DK('neon',.12))*rnd(.8,1.2)}}
  else if(S.q.length){S.q.forEach(g=>goOut(g));S.q=[];msg('ปิดรับลูกค้าแล้ว เคลียร์โต๊ะที่เหลือ')}
  const e=T.find(t=>t.st=='empty'),qi=S.q.findIndex(g=>g.here);if(e&&qi>=0){seatAt(e,S.q.splice(qi,1)[0]);greet(rnd()<.5?1:3)}
  S.q=S.q.filter(g=>{if(g.here)g.p-=dt*.65;if(g.p<=0){lost(g);goOut(g);return false}return true});
  S.pay.forEach(q=>{if(q.here)q.p-=dt});if(S.pay[0]&&S.pay[0].p<=0)take(1);
  T.forEach(t=>{
    if(t.st=='order'){t.p-=dt*(t.claim||t.sent?.25:1);if(t.p<=0){const g=t.g;lost(g,t);t.g=null;t.on=[];t.need=[];t.inc=[];t.st='dirty';t.claim=null;goOut(g,t);visT(t)}}
    else if(t.st=='eat'){t.p-=dt;t.el0+=dt;while(t.plan[0]&&t.el0>t.plan[0][0])visit(t,t.plan.shift()[1]);if(t.p<=0&&!t.g.ps.some(a=>a.away)){t.g.ps.forEach(a=>a.pose('idle'));if(!t.g.rd&&S.t>4&&rnd()<.45){t.g.rd=1;t.set=null;t.need=dishes(1+(rnd()<.5),JOB[t.g.job].fav);t.inc=[];t.sent=0;t.st='order';setP(t,40*JOB[t.g.job].pm*(1+G.u.tray*.1));snd(700,700)}else{goPay(t);snd(784)}}}});
  dvStep(dt);keepCur();helpStep(dt);teamStep(dt);kongDo();workers.forEach(a=>a!==kong&&staffDo(a));
  if(S.t<=0&&!S.q.length&&!S.pay.length&&!S.dv.length&&T.every(t=>t.st=='empty'||t.st=='dirty')&&!S.end){S.end=1;setTimeout(endDay,900)}};
const lost=(g,t)=>{S.lost++;S.combo=0;snd(220,160);if(t)pop(t,'ลูกค้าหนี!');else msg('ลูกค้าในคิวรอไม่ไหว กลับไปแล้ว')};
const endDay=()=>{run=false;MUSIC.song('home');const m=missions(),ok=m.filter(([,g,f])=>f()>=g).length,rc=ok*(250+G.day*50),rg=ok*3,wg=wage();G.coin=Math.max(0,G.coin+rc-wg);G.gem+=rg;G.hist=[...G.hist,Math.round(S.sale)].slice(-10);const q=G.tot;q.sale+=S.sale;q.tb+=S.tb;q.ppl+=S.ppl;q.dv+=S.dc;q.best=Math.max(q.best,S.sale);const s=S,d=G.day;G.day++;save();snd(523,659,784,1046);
  panel(`ปิดร้านวันที่ ${d}`,`<div class="big">${F(s.sale)} บาท</div><div class="sum"><span>เสิร์ฟสำเร็จ</span><b>${s.tb} โต๊ะ (${s.ppl} คน)</b><span>เดลิเวอรี่ (รวมในยอดแล้ว)</span><b>${s.dc} ออเดอร์ ${F(s.ds)}</b>${s.dx?`<span>เดลิเวอรี่ถูกยกเลิก</span><b>${s.dx} ออเดอร์</b>`:''}${s.sv?`<span>ใช้ของจากตลาด ประหยัดไป</span><b>${F(s.sv)} บาท</b>`:''}<span>ลูกค้าหนี</span><b>${s.lost} กลุ่ม</b><span>ทิปและคอมโบ (รวมในยอดแล้ว)</span><b>${F(s.tip)}</b><span>ค่าวัตถุดิบ (หักแล้ว)</span><b>${F(s.cost)}</b><span>ค่าแรงพนักงาน</span><b>${wg?'-'+F(wg):0}</b><span>ภารกิจสำเร็จ ${ok} จาก 3</span><b>+${F(rc)} และเพชร ${rg}</b></div><button class="buy red w" id="x1">กลับไปดูแลร้าน</button>`,goHome);$('x1').onclick=goHome};
const goHome=()=>{MUSIC.song('home');S=null;run=false;$('ov').hidden=$('play').hidden=true;$('home').hidden=$('top').hidden=$('mis').hidden=$('say').hidden=false;cam.px=cam.pz=0;cam.zm=1;kong.G.scale.setScalar(1.5);demo();hud();save()};

/* ---------- หน้าจอ ---------- */
let mT,kI='',kH='';const msg=m=>{if($('play').hidden)return;$('msg').textContent=m;clearTimeout(mT);mT=setTimeout(()=>$('msg').textContent='',3200)};
const hud=()=>{$('hRank').textContent=RK.filter(r=>G.lv>=r[0]).pop()[1];$('hLv').textContent='เลเวล '+G.lv;$('hXp').style.transform=`scaleX(${G.xp/need(G.lv)})`;$('hCoin').textContent=F(G.coin);$('hGem').textContent=F(G.gem);$('cus').textContent=`${LV[G.size].n} ${G.tab}/${D.cap} โต๊ะ`;$('mIc').src=IMG[G.set.find(k=>M[k][1]!='soup')];drawMis();$('go').querySelector('span').textContent='เปิดร้านวันที่ '+G.day};
let sK='';const drawSlots=()=>{const t=curT(),r=t?t.inc.slice():[],L=t?t.need.map(k=>{const i=r.indexOf(k);if(i>=0)r.splice(i,1);return[k,i>=0]}):[],ok=t&&L.every(x=>x[1]),k=t?t.i+L.join():'';if(k==sK&&$('slots').children.length)return;sK=k;
  $('slt').textContent=t?`${tn(t)}${t.set?' '+SETO[t.set][1]:t.dv?'':' '+(JOB[t.g.job].s||JOB[t.g.job].n)}${ok?' ครบแล้ว!':` ขาด ${L.filter(x=>!x[1]).length}`}`:'รอลูกค้าสั่งอาหาร';
  $('slots').innerHTML=[0,1,2,3].map(i=>L[i]?`<button data-k="${L[i][0]}" class="${L[i][1]?'in':'gh'}" aria-label="${M[L[i][0]][0]} ${L[i][1]?'จัดแล้ว แตะเพื่อเอาออก':'ยังว่าง'}">${im(L[i][0])}</button>`:'<button class="x" tabindex="-1" aria-label="ไม่ใช้ช่องนี้"></button>').join('');$('srv').disabled=!ok;$('srv').classList.toggle('on',!!ok);$('srv').textContent=t&&t.dv?'แพ็กส่ง':'เสิร์ฟ';const id=t&&!ok?t.set||'':'';$('sets').querySelectorAll('button').forEach(b=>{const v=b.dataset.s==id;b.classList.toggle('on',v);if(v&&(b.offsetLeft<$('sets').scrollLeft||b.offsetLeft+b.offsetWidth>$('sets').scrollLeft+$('sets').clientWidth))$('sets').scrollLeft=b.offsetLeft-8});drawItems()};
const drawSets=()=>{const L=setsOn();$('sets').hidden=!L.length;$('sets').innerHTML=L.map(([k,n,v])=>`<button data-s="${k}" aria-label="${n} ${v.map(q=>M[q][0]).join(' ')}">${im(v[1])}<span>${n}</span></button>`).join('')};
// ป้ายชนิดเนื้อ ให้แยกหมู วัว ไก่ เป็ดได้ทันที
const AN={pork:'หมู',belly:'หมู',bacon:'หมู',ham:'หมู',sesame:'หมู',liver:'หมู',bounce:'หมู',ball:'หมู',beef:'วัว',chicken:'ไก่',duck:'เป็ด'},ANC={หมู:'pig',วัว:'cow',ไก่:'hen',เป็ด:'dk'},an=k=>AN[k]?`<b class="an ${ANC[AN[k]]}">${AN[k]}</b>`:'';
const drawItems=()=>{const t=curT(),w=new Set(G.day<3&&t?lack(t):[]),n=G.set.length,k=[...w].join()+VP.w+VP.h;if(k==kI)return;const old=$('items').scrollLeft;kI=k;
  // แผงแนวนอน: ให้เห็นครบก่อน ถ้าไม่พอจึงเลื่อนไปทางขวา โดยโชว์ปุ่มถัดไปครึ่งหนึ่ง
  const W=$('items').clientWidth||VP.w-16,rows=VP.side?2:VP.w>900?(n>13?2:1):VP.h>640&&n>10?3:2,c=Math.ceil(n/rows),mn=55,vis=Math.floor((W+6)/64)+.45,x=$('items');
  x.style.gridTemplateRows=`repeat(${rows},auto)`;x.style.gridAutoColumns=(W-6*(c-1))/c>=mn?'minmax(0,1fr)':`${(W-6*Math.floor(vis))/vis|0}px`;
  x.innerHTML=G.set.map(d=>`<button data-k="${d}" class="c-${M[d][1]} ${w.has(d)?'hint':''}" aria-label="${M[d][0]}">${im(d)}${an(d)}<span>${SN[d]||M[d][0]}</span><u></u></button>`).join('');x.scrollLeft=old;badges();
  const h=x.querySelector('.hint');if(h&&w.size&&(h.offsetLeft<x.scrollLeft||h.offsetLeft+h.offsetWidth>x.scrollLeft+x.clientWidth))x.scrollLeft=h.offsetLeft-20};
// จำนวนวัตถุดิบที่ครัวเตรียมไว้ อัปเดตโดยไม่สร้างปุ่มใหม่
const badges=()=>{if(S)for(const b of $('items').children){const n=S.sk[b.dataset.k],u=b.querySelector('u'),t=n?String(n):'หมด';if(u&&u.textContent!=t){u.textContent=t;b.classList.toggle('out',!n);b.classList.toggle('low',n>0&&n<3)}}};
const pv=new V(),proj=(x,y,z)=>{pv.set(x,y,z).project(camera);return[(pv.x+1)/2*VP.w,(1-pv.y)/2*VP.h]};
const pop=(t,s,sm)=>{const[x,y]=proj(t.x,1.9,t.z),e=document.createElement('div');e.className='pop'+(sm?' s':'');e.textContent=s;e.style.left=x+'px';e.style.top=y+'px';$('bub').append(e);setTimeout(()=>e.remove(),1300)};
const XB=[{y:1.2,f:()=>VP.w/VP.h<.8?[cam.px>D.B*.6?'กลับหน้าร้าน':'ห้องพนักงาน ›','bb sm']:['','bb'],at:()=>cam.px>D.B*.6?[-D.W/2,D.zr-1]:[D.W/2+D.A+D.B,D.zr-2],r:()=>1,go:()=>{const v=cam.px>D.B*.6;cam.px=v?0:D.W/2+.7;cam.pz=0;cam.zm=v?1:.76;snd(600)}},...[0,1,2].map(s=>({y:2+s*.95,f:()=>{const o=S.dv.find(o=>o.slot==s);if(!o||o.st=='done')return['','bb'];if(o.st=='ring')return['ออเดอร์เข้า!','bb sm lo'];if(o.st!='order')return[o.st=='pack'?'กำลังแพ็ก':'รอไรเดอร์','bb sm'];const r=o.inc.slice();return[`<em>#${o.no} ${o.set?SETO[o.set][1]:'เดลิเวอรี่'}</em>`+o.need.map(k=>{const i=r.indexOf(k);if(i>=0)r.splice(i,1);return`<s class="${i>=0?'ok ':''}${AN[k]?'t-'+ANC[AN[k]]:''}">${im(k)}</s>`}).join('')+'<u><i></i></u>','bb dv'+(S.cur===o.i?' full':'')]},at:()=>[D.bk(s),D.D/2],r:()=>{const o=S.dv.find(o=>o.slot==s);return o?o.p/o.mx:1},go:()=>tapDv(S.dv.find(o=>o.slot==s)),big:1})),{y:2.1,f:()=>{const a=workers.find(a=>a.dish);return a?['ครัวเตรียม'+M[a.dish][0],'bb sm']:['','bb']},at:()=>[D.W/2+D.A-1,D.kz[1]],r:()=>1,go:()=>msg('ครัวเตรียมวัตถุดิบมาเติมให้เอง แตะเมนูที่หมดเพื่อเร่งได้')},{y:2.3,f:()=>{const m=S.meas;return m&&m.on?[m.t<.6?'กำลังวัด...':`${m.a.kid} ซม. ${kidT(m.a.kid)}`,'bb sm lo']:['','bb']},at:()=>[D.mx,D.D/2+.5],r:()=>1,go:()=>{}},{y:2.35,f:()=>{const n=S.pay.filter(q=>q.here).length;return n>1?[`รอจ่าย ${n} คิว<u><i></i></u>`,'bb sm']:['','bb']},at:()=>[D.kx-.2,D.pz],r:()=>S.pay[0]?S.pay[0].p/S.pay[0].mx:1,go:()=>tapPay()},...[0,1,2].map(b=>({y:2.1,f:()=>{const g=S.bc[b]||S.J.some(j=>j.t=='fill'&&j.i==b);return S.st[b]<=stMax()*.5||g&&S.prep?[g?(S.prep?'กำลังจัดอาหาร':'กำลังมาเติม'):'เติม'+BARS[b][1]+'<u><i></i></u>','bb sm'+(g?'':' lo')]:['','bb']},at:()=>[-D.W/2+.7,D.bar(b)],r:()=>S.st[b]/stMax(),go:()=>tapBar(b)}))];
const bubble=(t,h,c,x0,y0,z0,r,lab,big)=>{if(!t.el){t.el=document.createElement('button');t.el.onclick=t.go;$('bub').append(t.el);t.key=null}
   if(h+c!=t.key){t.key=h+c;t.el.className=c;t.el.innerHTML=h;t.el.setAttribute('aria-label',lab||t.el.textContent);t.bar=t.el.querySelector('u i');t.bw=0}
   t.el.style.display=h?'':'none';if(!h)return;
   const[x,y]=proj(x0,y0,z0),[x2]=proj(x0+1,y0,z0),px=x2-x;if(!t.bw||t.px!=(px|0)){t.px=px|0;t.el.style.setProperty('--s',clamp(px*(big?.98:1.05),26,58)+'px');t.el.style.maxWidth=!c.includes('sm')&&!c.includes('pay')?clamp(px*2.6,92,220)+'px':'none';t.bw=t.el.offsetWidth;t.bh=t.el.offsetHeight}
   t.el.style.transform=`translate(${clamp(x-t.bw/2,2,VP.w-t.bw-2)}px,${y-t.bh}px)`;t.el.style.zIndex=(z0*10|0)+200;if(t.bar){r=clamp(r,0,1);t.bar.style.transform=`scaleX(${r})`;t.bar.style.background=r>.5?'#38a34a':r>.25?'#f2a516':'#d5161d'}};
const bubbles=()=>{T.forEach(t=>{t.go=t.go||(()=>tapT(t.i));let h='',c='bb';if(run){if(t.st=='order'){if(!t.sent){const r=t.inc.slice();h=`<em>${t.i+1} ${t.set?SETO[t.set][1]:JOB[t.g.job].s||JOB[t.g.job].n}</em>`+t.need.map(k=>{const i=r.indexOf(k);if(i>=0)r.splice(i,1);return`<s class="${i>=0?'ok ':''}${AN[k]?'t-'+ANC[AN[k]]:''}">${im(k)}</s>`}).join('')+'<u><i></i></u>';if(S.cur===t.i)c+=' full'}else{h=(S.ready.some(j=>j.i==t.i)?'รอผู้ช่วยมารับ':'กำลังไปเสิร์ฟ')+'<u><i></i></u>';c+=' sm'}}else if(t.st=='dirty'){h=S.J.some(j=>j.t=='clean'&&j.i==t.i)||t.claim?'กำลังไปเก็บ':'เก็บจาน';c+=' sm'}}
   bubble(t,h,c,t.x,1.75,t.z,t.p/t.mx,`โต๊ะ ${t.i+1} ${t.st=='order'?JOB[t.g.job].n+' สั่ง '+t.need.map(k=>M[k][0]).join(' '):'เก็บจาน'}`,t.need.length>2)});
  XB.forEach(q=>{const[h,c]=run?q.f():['','bb'],[x,z]=q.at();bubble(q,h,c,x,q.y,z,run?q.r():1,null,q.big)})};
const say=document.createElement('div');say.id='say';say.innerHTML='ยินดีต้อนรับ<br>จ้าาา!';$('app').insertBefore(say,$('top'));
const drawPlay=()=>{const m=missions(),g=m[1][1];$('dDay').textContent='วันที่ '+G.day;$('dT').textContent=S.prep?'เตรียมเปิดร้าน':S.t>0?`เหลือ ${Math.ceil(S.t)} วินาที`:'ปิดรับลูกค้า';$('dS').textContent=`ยอดขาย ${F(S.sale)} / ${F(g)}${VP.w<430?'':`   ลูกค้า ${S.ppl} คน`}`;$('dBar').style.transform=`scaleX(${clamp(S.sale/g,0,1)})`;$('kc').style.transform=`scaleX(${S.k/40})`;drawItems()};

/* ---------- แผงต่างๆ ---------- */
const panel=(t,h,close)=>{const o=$('ov');o.innerHTML=`<div class="sheet"><header><h2>${t}</h2><span>${F(G.coin)} บาท</span><button id="shx" aria-label="ปิด">×</button></header><div class="bd">${h}</div></div>`;o.hidden=false;$('shx').onclick=close||(()=>{o.hidden=true})};
const row=(n,s,k,c,o={})=>{const gem=o.gem,lk=o.lv&&G.lv<o.lv;return`<div class="up"><div><b>${n}</b><small>${s}</small></div><button class="buy" data-b="${k}" ${c==null||lk||(gem?G.gem<c:G.coin<c)?'disabled':''}>${c==null?'ครบแล้ว':lk?'เลเวล '+o.lv:gem?c+' เพชร':F(c)}</button></div>`};
let tab='all';
const PAN={
 up(){const n=LV[G.size+1],tc=G.tab<D.cap?Math.round(700*Math.pow(1.32,G.tab-3)/50)*50:null;panel('ขยายร้าน',`<h3>ขนาดร้าน: ${LV[G.size].n}</h3>`+(n?row('ขยายเป็น'+n.n,`พื้นที่วางโต๊ะเพิ่มจาก ${D.cap} เป็น ${n.c*n.r} ตัว`,'size',n.cost,n):row('ขยายร้าน','ใหญ่ที่สุดแล้ว','size',null))+row('ซื้อโต๊ะเพิ่ม',tc?`มี ${G.tab} จาก ${D.cap} ตัว`:n?'พื้นที่เต็ม ต้องขยายร้านก่อน':'โต๊ะเต็มทุกที่แล้ว','tab',tc)+'<h3>อุปกรณ์</h3>'+UP.map(([k,a,c,f])=>row(a,f(G.u[k]),'u-'+k,c[G.u[k]])).join(''))},
 shop(){const g=new Date,td=`${g.getFullYear()}-${g.getMonth()+1}-${g.getDate()}`;panel('ร้านค้า',`<div class="up"><div><b>ของขวัญประจำวัน</b><small>500 บาท และเพชร 5 เม็ด</small></div><button class="buy red" data-b="gift" data-d="${td}" ${G.gift==td?'disabled':''}>${G.gift==td?'รับแล้ว':'รับเลย'}</button></div><h3>จ้างพนักงาน</h3><p style="margin:-4px 0 8px">พนักงาน 9 คนแรกเป็นหลานอากง ไม่คิดค่าแรง คนที่จ้างเพิ่มวันละ 150 บาท</p>`+ST.map(([k,a,c,f])=>row(a,f(G.u[k]),'u-'+k,c[G.u[k]])).join('')+'<h3>ของแต่งร้าน</h3>'+DC.map(([k,a,c,gm,s])=>row(a,s,'d-'+k,G.deco[k]?null:gm||c,{gem:!!gm})).join(''))},
 menu(){const L=byCat(Object.keys(M).filter(k=>tab=='all'||M[k][1]==tab));panel('เมนูอาหาร',`<p style="margin:0 0 10px">เมนูวันนี้ <b>${G.set.length}/${maxSet()}</b> อย่าง ราคาบุฟเฟต์หัวละ <b>${price()} บาท</b> ของกินเล่น น้ำ และของหวานอยู่บนบาร์ ให้ลูกค้าหยิบเอง<br>เด็กสูงไม่ถึง 100 ซม. กินฟรี และ 100 ถึง 130 ซม. ครึ่งราคา</p>${(L=>L.length?`<h3>ชุดขายดีวันนี้</h3><div class="sl">${SETS.map(([k,n,v])=>{const w=v.filter(q=>!G.set.includes(q));return`<div class="${w.length?'lk':''}"><b>${n}</b><i>${v.map(q=>im(q)).join('')}</i><small>${w.length?'ยังขาด '+w.map(q=>M[q][0]).join(' '):'พร้อมขาย'}</small></div>`}).join('')}</div>`:'')(SETS)}<div class="tabs">${[['all','ทั้งหมด'],...Object.entries(CAT)].map(([k,n])=>`<button data-t="${k}" class="${tab==k?'on':''}">${n}</button>`).join('')}</div><div class="dg">${L.map(k=>{const[n,c,v,p,l,s]=M[k],o=G.own.includes(k),on=G.set.includes(k)||o&&isBar(k);return`<div class="dc ${on?'on':''} ${o?'':'lk'}"><div class="ph">${im(k)}${an(k)}</div><b>${n}</b><small>${s}<br>หัวละ +${v} บาท</small>${o&&isBar(k)?'<button class="buy" disabled>อยู่บนบาร์แล้ว</button>':o?`<button class="buy ${on?'red':''}" data-b="m-${k}">${on?'เอาออก':'ใส่เมนู'}</button>`:`<button class="buy" data-b="b-${k}" ${G.lv<l||G.coin<p?'disabled':''}>${G.lv<l?'เลเวล '+l:F(p)+' บาท'}</button>`}</div>`}).join('')}</div>`);$('ov').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;PAN.menu()})},
 stat(){const h=G.hist,m=Math.max(1,...h),q=G.tot;panel('สถิติร้าน',`<h3>ยอดขาย ${h.length||''} วันล่าสุด</h3>${h.length?`<div class="hs">${h.map((v,i)=>`<div>${v>=1000?(v/1000).toFixed(1)+'พ':v}<i style="height:${v/m*78}%"></i>${G.day-h.length+i}</div>`).join('')}</div>`:'<p>เปิดร้านวันแรกก่อน แล้วกราฟจะขึ้นตรงนี้</p>'}<div class="sum" style="margin-top:16px"><span>ยอดขายรวม</span><b>${F(q.sale)} บาท</b><span>วันที่ขายดีที่สุด</span><b>${F(q.best)} บาท</b><span>เสิร์ฟไปแล้ว</span><b>${F(q.tb)} โต๊ะ</b><span>เดลิเวอรี่</span><b>${F(q.dv)} ออเดอร์</b><span>ลูกค้าทั้งหมด</span><b>${F(q.ppl)} คน</b><span>สะสมเมนู</span><b>${G.own.length} จาก ${Object.keys(M).length}</b></div><h3>สมุดลูกค้า ${Object.keys(G.met).length} จาก ${JK.length} อาชีพ</h3><div class="dg">${JK.map(k=>{const v=G.met[k];return`<div class="dc jb ${v?'':'lk'}"><div class="ph"><img src="${JIMG[k]}" alt=""></div><b>${v?JOB[k].n:'ยังไม่เจอ'}</b><small>${v?JOB[k].t+`<br>มาแล้ว ${v} ครั้ง`:'เปิดร้านรอต้อนรับ'}</small></div>`}).join('')}</div>`)},
 set(){let a=false;const p=()=>{panel('ตั้งค่า',`${sndRows()}${APP.row()}<div class="up"><div><b>เริ่มเกมใหม่</b><small>ลบเงิน ร้าน และเมนูทั้งหมด</small></div><button class="buy red" id="s2">${a?'แตะอีกครั้ง':'ล้างข้อมูล'}</button></div>${CLOUD.on?`<div class="up"><div><b id="s4" style="overflow-wrap:anywhere"></b><small id="s5">${CLOUD.status()}</small></div><button class="buy" id="s3">ออกจากระบบ</button></div>`:''}<p>ลากหน้าจอเพื่อเลื่อนมุมมอง ห้องพนักงานอยู่ขวาสุดถัดจากครัว ถ่างสองนิ้วหรือหมุนล้อเมาส์เพื่อซูม</p>`);if(CLOUD.on){$('s4').textContent='ผู้เล่น '+CLOUD.name();$('s3').onclick=async()=>{$('s3').disabled=true;if(!await CLOUD.logout()){$('s3').disabled=false;$('s5').textContent='ยังบันทึกขึ้นคลาวด์ไม่ได้ ต่ออินเทอร์เน็ตก่อนออกจากระบบ'}}}sndBind(p);APP.bind();$('s2').onclick=()=>{if(!a){a=true;return p()}G=DEF();save();$('ov').hidden=true;place();goHome()}};p()}};
$('ov').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b||b.disabled)return;const k=b.dataset.b,sc=$('ov').querySelector('.bd').scrollTop;let P='up',cost=+b.textContent.replace(/[^\d]/g,''),re=0;
  if(k=='size'){G.coin-=cost;G.size++;re=1}else if(k=='tab'){G.coin-=cost;G.tab++;re=1}
  else if(k=='gift'){G.gift=b.dataset.d;G.coin+=500;G.gem+=5;P='shop'}
  else if(k[0]=='u'){const q=k.slice(2);G.coin-=cost;G.u[q]++;if(ST.some(x=>x[0]==q)){P='shop';re=1}}
  else if(k[0]=='d'){const q=DC.find(x=>x[0]==k.slice(2));q[3]?G.gem-=q[3]:G.coin-=q[2];G.deco[q[0]]=1;P='shop';re=1}
  else{const q=k.slice(2);P='menu';if(k[0]=='b'){G.coin-=M[q][3];G.own.push(q);if(!isBar(q)&&G.set.length<maxSet())G.set.push(q);re=1}
    else if(G.set.includes(q)){const r=G.set.filter(x=>x!=q);if(!r.some(x=>M[x][1]=='soup')||r.filter(x=>M[x][1]!='soup').length<3){snd(180);return note('ต้องมีน้ำซุปอย่างน้อย 1 และของสดอย่างน้อย 3 อย่าง')}G.set=r;re=1}
    else if(G.set.length>=maxSet()){snd(180);return note('ช่องเมนูเต็ม เอาอย่างอื่นออก หรือเพิ่มช่องในหน้าขยายร้าน')}else{G.set.push(q);re=1}}
  byCat(G.set);snd(784,988);if(re){place();demo()}save();hud();
  if(k=='size'){$('ov').hidden=true;cam.boom=1;say.innerHTML='ร้านเราใหญ่<br>ขึ้นแล้ว!';setTimeout(()=>say.innerHTML='ยินดีต้อนรับ<br>จ้าาา!',5000);return}
  PAN[P]();$('ov').querySelector('.bd').scrollTop=sc});
const note=s=>{const p=$('ov').querySelector('.bd');let n=$('nt');if(!n){n=document.createElement('p');n.id='nt';n.setAttribute('role','alert');n.style.cssText='position:sticky;top:-14px;z-index:3;margin:-14px -14px 10px;padding:10px 14px;background:#3a1c12;color:#fff';p.prepend(n)}n.textContent=s;p.scrollTop=0};
$('home').onclick=e=>{const b=e.target.closest('[data-p]');if(b){snd(600);b.dataset.p=='mk'?openMk():PAN[b.dataset.p]()}};$('go').onclick=startDay;$('gear').onclick=()=>PAN.set();
$('items').onclick=e=>{const b=e.target.closest('button');if(b&&run)put(b.dataset.k)};
$('sets').onclick=e=>{const b=e.target.closest('button');if(b&&run)putSet(b.dataset.s)};
$('slots').onclick=e=>{const b=e.target.closest('.in'),t=curT();if(!b||!run||!t)return;t.inc.splice(t.inc.indexOf(b.dataset.k),1);S.sk[b.dataset.k]++;showSk();setBoard();snd(300);drawSlots()};
$('srv').onclick=serve;$('help').onclick=callHelp;
$('kong').onclick=()=>{if(!run)return;if(S.k>0)return msg(`อากงกำลังห่อเกี๊ยว อีก ${Math.ceil(S.k)} วินาที`);S.k=40;S.q.forEach(g=>g.p=g.mx);S.pay.forEach(q=>q.p=q.mx);T.forEach(t=>{if(t.st=='order'){t.p=t.mx;pop(t,'อิ่มใจ!')}});snd(523,659,784,1046);msg('แจกเกี๊ยวฟรี ลูกค้าหายหงุดหงิดกันหมด')};
const pause=()=>{if(!run)return;run=false;MUSIC.duck(true);const res=()=>{$('ov').hidden=true;run=true;MUSIC.duck(false)};const dr=()=>{panel('พักร้านแป๊บนึง',`<p style="margin-top:0">อากงขอจิบชาก่อน เวลาหยุดเดินอยู่</p>${sndRows()}<button class="buy red w" id="p1" style="margin-top:6px">เปิดร้านต่อ</button><button class="buy w" id="p2" style="margin-top:12px;font-size:16px">เลิกวันนี้ กลับหน้าร้าน</button>`,res);sndBind(dr);$('p1').onclick=res;$('p2').onclick=goHome};dr()};
$('pz').onclick=pause;document.addEventListener('visibilitychange',()=>document.hidden&&pause());

/* ---------- กล้องและการแตะ ---------- */
const pt=e=>VP.rot?[e.clientY,window.innerWidth-e.clientX]:[e.clientX,e.clientY];
const PT=new Map;let mvd=0,pd=0;const cv0=$('gl');
cv0.addEventListener('pointerdown',e=>{PT.set(e.pointerId,pt(e));if(PT.size==1)mvd=0;pd=0;try{cv0.setPointerCapture(e.pointerId)}catch(_){}});
cv0.addEventListener('pointermove',e=>{const p=PT.get(e.pointerId);if(!p)return;const c=pt(e),dx=c[0]-p[0],dy=c[1]-p[1];PT.set(e.pointerId,c);mvd+=Math.abs(dx)+Math.abs(dy);if(PT.size==2){const[a,b]=[...PT.values()],q=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)cam.zm=clamp(cam.zm*pd/q,.4,1.3);pd=q}else if(PT.size==1&&mvd>8){const u=2*cam.d*Math.tan(camera.fov*PI/360)/VP.h;cam.px=clamp(cam.px-dx*u,-D.W/2,D.W/2+D.A+D.B);cam.pz=clamp(cam.pz-dy*u*1.4,-D.D/2,D.D/2)}});
const pu=e=>{if(PT.delete(e.pointerId)&&e.type=='pointerup'&&mvd<9&&run){const r=new THREE.Raycaster,c=pt(e);r.setFromCamera({x:c[0]/VP.w*2-1,y:1-c[1]/VP.h*2},camera);const q=r.ray.intersectPlane(new THREE.Plane(new V(0,1,0),-.8),new V);const t=q&&T.find(t=>Math.abs(q.x-t.x)<1.4&&Math.abs(q.z-t.z)<1.05);if(t)tapT(t.i);else if(q&&q.x<-D.W/2+1.3){const b=[0,1,2].find(b=>Math.abs(q.z-D.bar(b))<D.kl/6);if(b!=null)tapBar(b)}else if(q&&Math.abs(q.x-D.cx)<1.1&&Math.abs(q.z-D.D/2)<.8){DR.req=2.5;snd(988,1318)}else if(q&&q.x>D.W/2&&q.x<D.W/2+D.A+.5&&q.z>D.zp&&S.dv[0])tapDv(S.dv.filter(openT).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0]||S.dv[0]);else if(q&&q.x>D.cx+.4&&q.x<D.W/2&&Math.abs(q.z-D.pz)<1.2)tapPay()}pd=0};
cv0.addEventListener('pointerup',pu);cv0.addEventListener('pointercancel',pu);cv0.addEventListener('wheel',e=>{e.preventDefault();cam.zm=clamp(cam.zm*(1+Math.sign(e.deltaY)*.08),.4,1.3)},{passive:false});
const aim=(dt,snap)=>{const sd=0,w=VP.w-sd,h=VP.h,as=w/h,tv=Math.tan(camera.fov*PI/360);let x,y,z,d,e;
  if(S){const dk=$('dock').offsetHeight,vh=Math.max(.35,(h-dk-(VP.side?38:60))/h);e=.86;d=Math.max((D.W+D.A+(as<.8?-.1:D.B+.6))/2/(tv*as),(D.D*.78+(VP.side?3.4:as<.8?4.6:7))/2/(tv*vh))*cam.zm*(as<.8?1.06:1)+1;x=(D.A+(as<.8?0:D.B))/2;y=.6;const mid=(dk-(VP.side?38:60))/2/h*2*d*tv;z=mid/Math.sin(e)*1.02+(as<.8?1.7:VP.side?.9:1.5);x+=cam.px+sd/h*d*tv;z+=cam.pz}
  else{e=as<.8?.42:.36;const sw=Math.min(D.W-1.2,8.4);const vw=as<.8?Math.min(D.W+.6,8.6):D.W+D.A+4;d=Math.max(vw/2/(tv*as),9)*cam.zm;x=as<.8?0:D.A*.3;y=as<.8?2.35:h<480?2.9:2;z=D.D/2-2.4;d+=2.4;if(h<480){d*=1.16;y-=.35}if(as<.8)y+=-.2;x+=cam.px;z+=cam.pz}
  if(VP.it){const q=VP.it/h*d*tv*1.6;S?z-=q:y+=q} // เลื่อนภาพลงให้พ้นรอยบากของมือถือ
  if(cam.boom>0){cam.boom-=dt*.35;d*=1+.6*Math.sin(Math.max(0,cam.boom)*PI);e+=.25*Math.sin(Math.max(0,cam.boom)*PI)}
  const k=snap?1:1-Math.exp(-dt*5);for(const[a,b]of[['x',x],['y',y],['z',z],['d',d],['e',e]])cam[a]+=(b-cam[a])*k;
  camera.position.set(cam.x+cam.d*.07,cam.y+Math.sin(cam.e)*cam.d,cam.z+Math.cos(cam.e)*cam.d);camera.lookAt(cam.x,cam.y,cam.z);scene.fog.near=cam.d+D.D/2+4;scene.fog.far=cam.d+D.D/2+26};
// มุมมองหน้าจอ: rot = หมุนภาพเป็นแนวนอนในเครื่องที่ล็อกแนวตั้ง, side = แผงจัดอาหารอยู่ด้านขวา
let wantRot=false;try{wantRot=localStorage.getItem('sukee-rot')=='1'}catch(e){}
const view=()=>{const W=window.innerWidth,H=window.innerHeight,tall=H>W,rot=wantRot&&tall,a=$('app');Object.assign(VP,{rot,w:rot?H:W,h:rot?W:H});VP.side=VP.w/VP.h>1.25&&VP.h<=620;
  for(const[k,v]of Object.entries({rot,side:VP.side,tall,nar:VP.w<700,mid:VP.w>=760,wide:VP.w>=900,shrt:VP.h<=480}))a.classList.toggle(k,v);
  a.style.cssText=rot?`inset:auto;left:0;top:0;width:${H}px;height:${W}px;transform-origin:0 0;transform:translateX(${W}px) rotate(90deg)`:'';
  document.querySelectorAll('.rotb').forEach(b=>b.setAttribute('aria-label',rot?'กลับเป็นแนวตั้ง':'เล่นแนวนอน'));
  VP.it=Math.max(0,(parseFloat(getComputedStyle($('top')).top)||0)-10)};
const flip=()=>{wantRot=!wantRot;try{localStorage.setItem('sukee-rot',wantRot?'1':'0')}catch(e){}size();if(S)drawItems();aim(0,1)};
document.querySelectorAll('.rotb').forEach(b=>b.onclick=flip);
const size=()=>{view();R3.setPixelRatio(Math.min(devicePixelRatio||1,[2.5,1.75,1.25,1][lowq]));R3.setSize(VP.w,VP.h,false);camera.aspect=VP.w/VP.h;camera.updateProjectionMatrix();T.forEach(t=>t.bw=0);if(mkOn&&openMk.back)openMk.back()};

/* ไอน้ำ */
let SM=[];const steam=n=>{let c=0;T.forEach(t=>{if(!t.steam)return;for(let i=0;i<3;i++){let s=SM[c];if(!s){s=new THREE.Sprite(SM.m);SM.push(s);scene.add(s)}const q=(n/2300+i/3+t.i*.17)%1;s.visible=true;s.position.set(t.x+Math.sin(q*5+i*2)*.12,1+q*.95,t.z);s.scale.setScalar(Math.sin(q*PI)*.62);c++}});for(;c<SM.length;c++)SM[c].visible=false};

// ประตูเลื่อน: คนแรกกดปุ่ม ประตูเปิดแล้วจึงเดินผ่าน
const DR={o:0,req:0,press:0};
const gate=a=>{const p=a.G.position,n=a.path[0],h=D.D/2;if(!n||Math.abs(p.x-D.cx)>.5||Math.abs(p.z-h)>1||(n[1]-h)*(p.z-h)>=0)return false;if(DR.req<=0&&DR.o<.1){DR.press=.3;a.pose('eat');a.pr=1;snd(988,1318)}DR.req=.7;if(DR.o<.7&&Math.abs(p.z-h)>.4){a.L.rotation.x=a.R.rotation.x=0;return true}if(a.pr){a.pr=0;a.pose('idle')}return false};
const moveDoor=dt=>{DR.req-=dt;DR.press-=dt;const to=DR.req>0&&DR.press<=0?1:DR.req>0?DR.o:0;DR.o+=clamp(to-DR.o,-dt*1.8,dt*2.6);D.door.forEach(g=>g.position.x=D.cx+g.s*(.38+DR.o*.72));const c=DR.req>0?'#2fbf5a':'#d5161d';if(DR.c!==c||DR.b!==D.btn){DR.c=c;DR.b=D.btn;D.btn.material.color.copy(lin(c));D.btn.material.emissive.copy(lin(c))}
  const m=S&&S.meas;if(m&&m.on)m.t+=dt;const y=m&&m.on?m.a.kid/110+.1:1.72;D.ptr.position.y+=(y-D.ptr.position.y)*Math.min(1,dt*7)};
const tick=dt=>{if(run)step(dt);if(S&&!run)return;traffic(dt);const hold=a=>{if(a.wait>0){a.wait-=dt;if(a.wait<=0&&a.next){const f=a.next;a.next=null;f()}}};guests.slice().forEach(a=>{hold(a);if(!gate(a))walk(a,dt,a.kid?3:3.3)});moveDoor(dt);workers.forEach(a=>{hold(a);walk(a,dt,a===kong?4.3*(1+G.u.shoe*.18):a.sp*(a.glide?1:1+G.u.wel*.06))});REST.forEach(a=>{hold(a);walk(a,dt)})};
let last=0,slow=0,hu=0;
const loop=n=>{const raw=last?(n-last)/1000:0,dt=Math.min(.1,raw);last=n;if(document.hidden)return void requestAnimationFrame(loop);
  if(raw>.034&&raw<1){if(++slow>70&&lowq<3){lowq++;slow=0;if(sun.shadow.map&&sun.shadow.mapSize.x>2048){sun.shadow.mapSize.set(2048,2048);sun.shadow.map.dispose();sun.shadow.map=null}size();if(lowq>2)sun.castShadow=false}}else slow=Math.max(0,slow-2);
  tick(dt);
  guests.forEach((a,i)=>{if(!a.L.visible)a.body.rotation.x=.06+Math.sin(n/420+a.ph)*.05});
  if(!S){kong.body.rotation.z=Math.sin(n/500)*.05;kong.body.position.y=Math.abs(Math.sin(n/500))*.04;const p=kong.G.position,[x,y]=proj(p.x+.5,2.75,p.z);say.style.transform=`translate(${clamp(x,4,VP.w-150)}px,${y-30}px)`}else kong.body.rotation.z=0;
  workers.forEach(a=>{if(a.chop)a.body.rotation.x=.1+Math.sin(n/55)*.05});workers.forEach(a=>{if(a.mop){const q=Math.sin(n/170);a.body.rotation.y=q*.22;a.stick.rotation.y=q*.5}});if(!S&&Math.random()<.004)greet(0,1.6);steam(n);petals(n);mood(S?(S.prep?.12:clamp(.12+(1-S.t/LEN)*.95,0,1)):.66);aim(dt);if(!mkOn){R3.render(scene,camera);bubbles()};if(S&&(hu+=dt)>.15){hu=0;drawPlay()}requestAnimationFrame(loop)};

/* ---------- เริ่ม ---------- */
const boot=async()=>{$('lg').src=$('ava').src=LOGO;const wait=()=>new Promise(r=>setTimeout(r,0));await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
  try{R3=new THREE.WebGLRenderer({canvas:cv0,antialias:true,alpha:true})}catch(e){$('lt').textContent='เครื่องนี้เปิดภาพ 3D ไม่ได้ ลองเปิดในเบราว์เซอร์อื่นนะครับ';return}
  setup(R3);const env=envFor(R3),th=thumber(R3,env),K=Object.keys(M);for(let i=0;i<K.length;i++){IMG[K[i]]=th(K[i]);if(i%3==2){$('lb').style.transform=`scaleX(${(i+1)/K.length*.85})`;$('lt').textContent='กำลังเตรียม'+M[K[i]][0];await wait()}}
  TXN=R3.capabilities.maxTextureSize>=8192&&(navigator.deviceMemory||4)>=4?4096:2048;
  matP=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,envMapIntensity:.55,side:THREE.DoubleSide});R3.toneMapping=THREE.ACESFilmicToneMapping;R3.toneMappingExposure=.86;
  
  try{await Promise.race([document.fonts.load('600 100px Mitr','ร้านสุกี้อากง'),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  signMat=new THREE.MeshBasicMaterial({map:signTex(),toneMapped:false});logoTex=await new Promise(r=>{const i=new Image;i.onload=()=>r(cv(320,320,x=>x.drawImage(i,0,0)));i.onerror=()=>r(null);i.src=LOGO});
  scene=new THREE.Scene;scene.environment=env;scene.fog=new THREE.Fog(lin('#b4cfe2').getHex(),30,60);camera=new THREE.PerspectiveCamera(32,1,.5,200);
  sun=new THREE.DirectionalLight(0xffe6c0,1.6);sun.castShadow=true;sun.shadow.mapSize.set(TXN,TXN);sun.shadow.radius=2.2;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun,sun.target,hemi=new THREE.HemisphereLight(0xdcecff,0xa88a70,.3));for(const[c,k]of[[0xffa850,1.5],[0xffa850,1.5],[0xfff0d8,1]]){const p=new THREE.PointLight(c,k,15,1.3);p.k=k;PL.push(p);scene.add(p)}
  SM.m=new THREE.SpriteMaterial({map:cv(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}),transparent:true,opacity:.42,depthWrite:false});
  for(let i=0;i<14;i++){const o={skin:SKN[i%4],hair:HAR[i*3%4],shirt:SHT[i%8],pants:['#3d4a66','#5a4638','#2f3440'][i%3],hs:[0,1,0,2,0,3,1][i%7]};GP.push({g:{idle:person(o),eat:person({...o,pose:'eat'}),hold:person({...o,pose:'hold'})},leg:legG(o)})}
  JK.forEach((k,n)=>{const j=JOB[k];JV[k]=[0,1].map(v=>{const o={skin:SKN[(n+v)%4],hair:HAR[(n*3+v)%4],hs:j.o.girl?[2,1][v]:[0,1][v],...j.o,x:j.x},c={},g={};for(const p of['idle','eat','hold'])Object.defineProperty(g,p,{get:()=>c[p]||(c[p]=person({...o,pose:p}))});return{g,leg:legG(o)}})});
  const ps=new THREE.Scene,pc=new THREE.PerspectiveCamera(26,1,.1,20),pl=new THREE.DirectionalLight(0xfff4e8,1.1);pl.position.set(-2,4,4);ps.environment=env;ps.add(pl,new THREE.HemisphereLight(0xffffff,0xb99a88,.3));pc.position.set(.7,1.35,3.1);pc.lookAt(0,.98,0);for(let i=0;i<JK.length;i++){const m=mesh(JV[JK[i]][0].g.idle);ps.add(m);R3.render(ps,pc);ps.remove(m);JIMG[JK[i]]=R3.domElement.toDataURL('image/webp',.88);if(i%4==3){$('lt').textContent='กำลังเชิญ'+JOB[JK[i]].n+'มากินสุกี้';await wait()}}
  const ko={skin:'#ffd0a8',shirt:'#c8161d',pants:'#2f2624',kong:1,shoe:'#3a1c12'};KG={idle:person(ko),wave:person({...ko,pose:'wave'}),carry:person({...ko,pose:'carry'}),place:person({...ko,pose:'place'}),eat:person({...ko,pose:'eat'})};kong=actor(KG,legG(ko),1.5);scene.add(kong.G);
  const so={skin:SKN[0],hair:HAR[0],shirt:'#d5161d',pants:'#2c2422',staff:1};SG={leg:legG(so)};[['wait',1],['clean',0],['cash',2],['bar',3]].forEach(([k,h])=>SG[k]={idle:person({...so,hs:h}),...Object.fromEntries(['carry','place','tuck'].map(p=>[p,person({...so,hs:h,pose:p})]))});
  SG.deliv=Object.fromEntries(['idle','carry','eat'].map(p=>[p,person({...so,shirt:'#17754a',trim:'#17754a',hs:1,pose:p})]));SG.cook=Object.fromEntries(['idle','carry','place','eat'].map(p=>[p,person({...JOB.chef.o,apron:'#c8161d',trim:'#f2b63a',skin:SKN[1],hair:HAR[2],x:JOB.chef.x,pose:p})]));
  SG.help=Object.fromEntries(['idle','eat'].map(p=>[p,person({...so,shirt:'#f2a51c',apron:'#8a1420',trim:'#f2b63a',hs:2,pose:p})]));SG.clean=(q=>({idle:SG.clean.idle,eat:q,carry:q,place:q}))(person({...so,hs:0,pose:'eat'}));SG.maid=(q=>({idle:q,eat:q}))(person({...so,shirt:'#e27a9c',apron:'#ffffff',trim:'#e27a9c',hs:2,hair:HAR[1],skin:SKN[1],pose:'eat'}));SG.host=Object.fromEntries(['idle','wave'].map(p=>[p,person({...so,shirt:'#8a1420',apron:'#2c2422',trim:'#f2b63a',hs:2,skin:SKN[0],pose:p})]));SG.wash=Object.fromEntries(['idle','eat'].map(p=>[p,person({...so,shirt:'#7fb8e0',apron:'#1f4f7a',trim:'#ffd23a',hs:0,pose:p})]));SG.rest=[[1,SKN[0],HAR[0]],[0,SKN[2],HAR[1]],[2,SKN[1],HAR[2]],[3,SKN[3],HAR[3]]].map(([h,sk,hr])=>Object.fromEntries(['idle','eat','wash'].map(p=>[p,person({skin:sk,hair:hr,shirt:'#d5161d',pants:'#2c2422',hs:h,apron:p=='eat'?'#fff1dc':0,pose:p=='idle'?p:'eat'})])));SG.robot={idle:robotG()};SG.face=robotF();SG.faceM=new THREE.MeshBasicMaterial({vertexColors:true});giveTray(kong);const pb=new B;for(let i=0;i<3;i++)pb.add(PLATE,'#f4eee4',rnd(-.01,.01),i*.032,rnd(-.01,.01),.15);pb.add(G3.lo,'#a86a3c',.03,.09,.02,.04,.015,.03).add(G3.lo,'#6fb23a',-.05,.09,-.03,.03,.012,.03).add(G3.stem,'#c98a4e',0,.11,0,.007,.3,.007,PI/2,0,.5);SG.pile=pb.geo();
  $('lb').style.transform='scaleX(1)';await wait();place();size();goHome();aim(0,1);addEventListener('resize',size);$('load').remove();requestAnimationFrame(loop)};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({G,mute}));
const start=async d=>{
  if(CLOUD.on){const c=await CLOUD.login();if(c&&c.u){G=merge(c);CLOUD.loaded(G)}else save();
    CLOUD.conflict(()=>{run=false;const re=()=>location.reload();panel('มีการเล่นจากเครื่องอื่น','<p style="margin-top:0">บัญชีนี้มีข้อมูลใหม่กว่าจากอีกเครื่องหนึ่ง โหลดข้อมูลล่าสุดก่อนเล่นต่อนะครับ</p><button class="buy red w" id="cf">โหลดข้อมูลล่าสุด</button>',re);$('cf').onclick=re})}
  else{loadLocal();if(d&&d.G)G=merge(d.G)}
  if(d&&d.mute!=null)mute=!!d.mute;boot()};
hot?.ready?hot.ready(start):start(hot?.data??{});
