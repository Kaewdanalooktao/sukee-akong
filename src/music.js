/* music.js: เพลงประกอบแต่งใหม่ สร้างเสียงสดด้วย Web Audio ไม่มีไฟล์เพลง
   โน้ต 1 ช่อง = เขบ็ตหนึ่งชั้น, . = เว้น, 8 ช่องต่อห้อง */
const MUSIC=(()=>{
  const SONG={
    home:{k:.62,o:1,bpm:94,swing:.14,lead:'marimba',chords:'C Am F G C Am Dm G F G Em Am F G C C',
      mel:['E5 . G5 . A5 G5 E5 .','C5 . E5 . D5 C5 A4 .','A4 . C5 . F5 E5 C5 .','D5 . . G4 B4 . D5 .','E5 . G5 . A5 G5 C6 .','B5 A5 . E5 . C5 . .','D5 . F5 . A5 . F5 D5','G5 . . . . D5 G5 .',
           'A5 . C6 A5 . F5 A5 .','G5 . B5 G5 . D5 G5 .','E5 G5 . B5 . G5 E5 .','A5 . . E5 C5 . E5 .','F5 . A5 . G5 F5 . D5','E5 D5 . B4 . D5 . G5','C5 . E5 G5 . E5 C5 .','C6 . . . . . . .'],
      hat:'..x...x.',kick:'x.......',clap:'....x...'},
    play:{k:.7,o:.5,bpm:106,swing:.05,lead:'pluck',chords:'C C F G C Am F G Am F C G F G C C',
      mel:['G5 E5 G5 . C6 . G5 .','E5 G5 . E5 D5 C5 . .','F5 . A5 F5 . C5 F5 A5','G5 . D5 . G5 A5 B5 .','C6 . G5 E5 . G5 C6 .','A5 . E5 . C5 E5 A5 .','F5 A5 . C6 . A5 F5 .','D5 . G5 . B5 . D6 .',
           'C6 . A5 . E5 . A5 C6','A5 . F5 . C5 . F5 A5','G5 E5 . G5 . C6 . G5','B5 . G5 . D5 G5 B5 .','A5 A5 . C6 A5 . F5 .','B5 B5 . D6 B5 . G5 .','E6 . D6 C6 . G5 E5 G5','C6 . G5 . C6 . . .'],
      hat:'x.xxx.xx',kick:'x...x...',clap:'..x...x.'}};
  const CH={C:['C','E','G'],Am:['A','C','E'],F:['F','A','C'],G:['G','B','D'],Dm:['D','F','A'],Em:['E','G','B']},S={C:0,D:2,E:4,F:5,G:7,A:9,B:11},hz=(n,o)=>440*Math.pow(2,(S[n]+(o+1)*12-69)/12);
  let ctx=null,out=null,noise=null,on=true,name='',bar=0,step=0,next=0,timer=0,rush=1,duck=1,dead=false;
  // iPad/iPhone: เสียงเว็บจะเงียบตามโหมดปิดเสียงของเครื่อง จึงขอเล่นแบบเดียวกับแอปเพลง
  const ip=/iP(ad|hone|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
  // ios = กำลังใช้ตัวเล่นไฟล์ (แบบที่ 1) ถ้าเครื่องไม่ยอมเล่นจะสลับไปใช้ระบบเสียงสด (แบบที่ 2) และสลับกลับได้
  let ios=ip,bad=false,stale=false,fails=0;try{if(ip&&localStorage.getItem('sukee-au')=='2')ios=false}catch(e){}
  let held=false;const sess=()=>{try{const s=navigator.audioSession;if(!s)return;if(!held)s.type='auto';s.type='playback';held=true}catch(e){}};
  /* iPad และ iPhone: เล่นทุกเสียงผ่านตัวเล่นเสียงปกติของเครื่อง (<audio>) แบบเดียวกับเว็บเพลง เพราะระบบเสียงสดของเว็บอาจเงียบ
     เพลงใช้ไฟล์ snd/*.mp3 ถ้าโหลดไม่ได้จะสร้างเพลงในเครื่องแทน */
  const EL={m:null,u:{},p:[],c:{},i:0,cur:null,err:''};
  const wav=(a,sr)=>{const n=a.length,b=new ArrayBuffer(44+n*2),v=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,a[i]))*32767,true);if(n<60000){let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return'data:audio/wav;base64,'+btoa(s)}return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
  /* เสียงเอฟเฟกต์: ปรับทุกโน้ตเข้าคีย์เดียวกับเพลง (โด เร มี ซอล ลา) เพลงตอนขายเล่นต่ำลงหนึ่งช่วงเสียง จึงไม่ทับกัน
     เสียงจากการแตะของผู้เล่นดังชัด เสียงงานของพนักงานเบากว่าและไม่ถี่ */
  const PEN=[];for(let o=2;o<8;o++)for(const n of[0,2,4,7,9])PEN.push(440*Math.pow(2,(n+(o+1)*12-69)/12));
  const snap=f=>f?PEN.reduce((a,b)=>Math.abs(Math.log(b/f))<Math.abs(Math.log(a/f))?b:a):0;
  let tapT=-1e4,lastP=-1e4,lastS=-1e4;for(const k of['pointerdown','touchend','click','keydown'])addEventListener(k,()=>tapT=performance.now(),{capture:true,passive:true});
  // คืน [โน้ต, เบาไหม] หรือ null ถ้าถี่เกินไป
  const cue=ns=>{const n=performance.now(),soft=n-tapT>260;if(soft?n-lastS<450||n-lastP<260:n-lastP<70)return null;if(soft)lastS=n;else lastP=n;return[(soft?ns.slice(0,2):ns).map(snap),soft]};
  const beep=(ns,soft)=>{const k=ns.join()+soft;if(EL.c[k])return EL.c[k];const sr=22050,a=new Float32Array(sr*(ns.length*.08+.26)|0);ns.forEach((f,i)=>{if(!f)return;const s=i*.08*sr|0;for(let j=0;j<.26*sr&&s+j<a.length;j++){const t=j/sr,w=6.28318*f*t;a[s+j]+=(Math.sin(w)+.18*Math.sin(w*2)*Math.exp(-t*30))*(soft?.1:.3)*Math.exp(-t*17)*Math.min(1,j/90)*Math.min(1,(.26*sr-j)/400)}});return EL.c[k]=wav(a,sr)};
  const go=a=>{const p=a.play();if(p)p.then(()=>{EL.err='';a.ok=1},e=>{if(e.name!='AbortError')EL.err=e.name})};
  const elSong=()=>{const a=EL.m;if(!a||!EL.ok)return;const u=EL.u[name];if(!on||!name||duck<1||document.hidden||!u){a.pause();return}if(EL.cur!=name){EL.cur=name;a.src=u}a.playbackRate=rush;if(a.paused)go(a)};
  const elWake=()=>{if(document.hidden)return;sess();
    if(EL.ok&&EL.p.some(a=>!a.ok&&a.paused))for(const a of EL.p)if(!a.ok&&a.paused)go(a);
    if(!EL.ok){EL.ok=true;const q=wav(new Float32Array(2205),22050),mk=()=>{const a=new Audio;a.setAttribute('playsinline','');a.preload='auto';a.src=q;document.body.append(a);go(a);return a};EL.m=mk();EL.m.loop=true;EL.m.addEventListener('error',()=>{if(/^snd/.test(EL.u[name]||''))elMake()});for(let i=0;i<4;i++)EL.p.push(mk())}elSong()};
  /* iPad พักจอหรือสลับแอปแล้วตัวเล่นเสียงอาจค้างโดยยังบอกว่าเล่นอยู่ จึงดูว่าเวลาเพลงเดินจริงไหม
     ค้าง = แตะครั้งถัดไปสร้างใหม่ทั้งชุด สร้างใหม่แล้วยังค้าง = เปลี่ยนวิธีเล่นเสียง */
  const elReset=()=>{for(const a of[EL.m,...EL.p])if(a){try{a.pause();a.removeAttribute('src');a.load()}catch(e){}a.remove()}EL.m=null;EL.p=[];EL.ok=false;EL.cur=null;EL.err=''};
  const swap=()=>{elReset();if(ctx){try{ctx.close()}catch(e){}ctx=null;out=null;next=0;dead=false}clearInterval(timer);timer=0;ios=!ios;if(ios&&!EL.u[name])elLoad()};
  /* iPad: ปิดหรือสลับออกจากแอปทั้งที่เสียงยังเล่นอยู่ อาจทำให้แอปบนหน้าจอโฮมเงียบในครั้งถัดไป
     จึงหยุดและคืนระบบเสียงให้เครื่องทุกครั้งที่ออก แล้วสร้างใหม่ตอนแตะครั้งแรกที่กลับมา */
  const letGo=()=>{if(!ip)return;clearTimeout(wake.t);elReset();clearInterval(timer);timer=0;if(ctx){const c=ctx;ctx=null;out=null;next=0;dead=false;try{c.close()}catch(e){}}held=false;bad=stale=false;fails=0;seen.n=0;try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(e){}};
  const heal=()=>{if(!ip||document.hidden||!(bad||stale))return;if(bad&&(++fails>1||ios&&EL.err&&EL.err!='NotAllowedError')){fails=0;swap()}else if(ios)elReset();else dead=true;bad=stale=false;seen.n=0};
  const seen={t:-1,n:0};
  const watch=()=>{if(!on||!name||duck<1||document.hidden||!(ios?EL.ok&&EL.u[name]:ctx)){seen.n=0;return}const a=EL.m,t=ios?(a&&!a.paused?a.currentTime:-2):ctx.state=='running'?ctx.currentTime:-2;if(t>=0&&t!=seen.t){seen.n=0;bad=false;fails=0}else if(++seen.n>=(ios&&a&&!a.error&&!a.paused&&a.readyState<3?7:3))bad=true;seen.t=t};
  if(ip)setInterval(watch,1000);
  // ใช้ไฟล์เพลงจริงทั้งบนเว็บและในแอป Claude  ถ้าโหลดไฟล์ไม่ได้จึงสร้างเพลงในเครื่องแทน
  let made=false;const elLoad=()=>{for(const n of['home','play'])EL.u[n]=EL.u[n]||`snd/${n}.mp3?v=3`;elSong()};
  const elMake=async()=>{if(made)return;made=true;for(const n of['home','play']){EL.u[n]='';try{const d=await API.render(n);let k=0;for(const v of d)k=Math.max(k,Math.abs(v));EL.u[n]=wav(d.map(v=>v*.36/(k||1)),44100)}catch(x){EL.err='render'}EL.cur=null;elSong()}};
  const make=()=>{if(ctx)return ctx;ctx=new (window.AudioContext||window.webkitAudioContext)();wire(ctx);return ctx};
  const wire=c=>{out=c.createGain();out.gain.value=0;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6500;const cp=c.createDynamicsCompressor();cp.threshold.value=-18;out.connect(lp).connect(cp).connect(c.destination);
    // ก้องเบาๆ ให้เสียงนุ่ม
    const d=c.createDelay(.5),f=c.createGain(),w=c.createGain();d.delayTime.value=.19;f.gain.value=.22;w.gain.value=.2;out.connect(d);d.connect(f).connect(d);d.connect(w).connect(lp);
    noise=c.createBuffer(1,c.sampleRate*.2,c.sampleRate);const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1};
  const tone=(t,f,type,v,len,det=0)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;o.detune.value=det;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.03)};
  const hit=(t,freq,q,v,len)=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=freq;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(g).connect(out);s.start(t);s.stop(t+len+.02)};
  const V={marimba:(t,f,k)=>{tone(t,f,'sine',.34*k,.55);tone(t,f*3.93,'sine',.05*k,.09)},pluck:(t,f,k)=>{tone(t,f,'triangle',.26*k,.34);tone(t,f*2,'sine',.05*k,.16)},bell:(t,f)=>{tone(t,f*2,'sine',.05,.8);tone(t,f*5.4,'sine',.012,.2)}};
  const kick=t=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(48,t+.1);g.gain.setValueAtTime(.34,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(out);o.start(t);o.stop(t+.18)};
  const play=(t,sg,b,s,e)=>{const m=sg.mel[b].split(' ')[s],c=CH[sg.chords.split(' ')[b]];
    if(m!='.'){const f=hz(m[0],+m[1])*sg.o;V[sg.lead](t,f,sg.k);if(sg.o==1&&b>7&&s%4==0)V.bell(t,f)}
    if(s==0)tone(t,hz(c[0],2)*2,'triangle',.3,e*3);if(s==4)tone(t,hz(c[2],2)*2,'triangle',.22,e*2.4);if(s==7&&b%2)tone(t,hz(c[0],2)*2,'triangle',.14,e);
    // อูคูเลเล่ดีดคอร์ดจังหวะยก
    if(s==2||s==6||s==5&&sg.bpm>110)c.forEach((n,i)=>tone(t+i*.012,hz(n,4),'triangle',.075,.2,i*3));
    if(sg.kick[s]=='x')kick(t);if(sg.clap[s]=='x')hit(t,1700,1.2,.12,.09);if(sg.hat[s]=='x')hit(t,7200,1.4,s%4==2?.075:.04,.04);if(b%8==7&&s>5)hit(t,1150,9,.22,.06)};
  const pump=()=>{if(!name||ctx.state!='running')return;const sg=SONG[name];if(next<ctx.currentTime)next=ctx.currentTime+.05;while(next<ctx.currentTime+.22){const e=30/(sg.bpm*rush);play(next+(step%2?e*sg.swing:0),sg,bar,step,e);next+=e;if(++step>7){step=0;bar=(bar+1)%16}}};
  const level=()=>out&&out.gain.setTargetAtTime(on&&name?.5*duck:0,ctx.currentTime,.12);
  const wake=()=>{heal();if(ios)return elWake();if(ip)sess();if(document.hidden||!ctx&&!(on&&name))return;try{if(dead){dead=false;try{ctx.close()}catch(e){}ctx=null;next=0}make();if(ctx.state!='running'){const p=ctx.resume();p&&p.catch(()=>{})}
    // บางครั้ง iPad บอกว่าเล่นอยู่แต่เสียงค้าง ถ้าเวลาไม่เดินให้สร้างระบบเสียงใหม่ตอนแตะครั้งถัดไป
    const c=ctx,t0=c.currentTime;clearTimeout(wake.t);wake.t=setTimeout(()=>{if(c==ctx&&!document.hidden&&c.currentTime==t0)dead=true},900);if(!on||!name)return;if(!timer)timer=setInterval(pump,70);level()}catch(e){}};
  // เบราว์เซอร์ให้เริ่มเสียงได้หลังผู้เล่นแตะครั้งแรก
  for(const k of ios?['touchend','click','keydown']:['pointerup','touchend','click','keydown'])addEventListener(k,wake,{capture:true,passive:true});
  if(ip)addEventListener('pagehide',letGo);
  document.addEventListener('visibilitychange',()=>{if(ip){if(document.hidden)letGo();return}if(ios)return elSong();if(!ctx)return;if(document.hidden){clearTimeout(wake.t);ctx.suspend()}else wake()});
  addEventListener('pageshow',()=>ctx&&wake());
  const API={ok:()=>!ip||!on||!name||duck<1||!bad&&(!ios?!!ctx&&ctx.state=='running':!!(EL.m&&!EL.m.paused&&EL.m.currentTime>0&&EL.cur)),ctx:make,wake,ip,get ios(){return ios},swap:()=>{swap();bad=stale=false;fails=0;seen.n=0;try{localStorage.setItem('sukee-au',ios?'1':'2')}catch(e){}wake()},dip:()=>{if(!ctx||!out||!on||!name)return;const t=ctx.currentTime,g=out.gain;g.setTargetAtTime(.3*duck,t,.02);g.setTargetAtTime(.5*duck,t+.22,.15)},cue,sfx:(n,soft)=>{if(!EL.ok)return;const a=EL.p[EL.i++%EL.p.length];a.src=beep(n,soft);go(a)},
    report:()=>{const p=EL.p[(EL.i+EL.p.length-1)%EL.p.length],ok=p&&!EL.err&&p.currentTime>0;return(ok?'เครื่องกำลังเล่นเสียงอยู่ ถ้ายังเงียบ ให้กดปุ่มเพิ่มเสียงข้างเครื่อง และดูว่าไม่ได้ต่อหูฟังบลูทูธ':'เครื่องยังไม่ยอมเล่นเสียง ลองกดอีกครั้ง หรือเปิดเกมใน Safari')+` (รหัส ${ok?'OK':'NO'}-${EL.err||'0'}-${EL.m&&!EL.m.paused?'เพลงเล่น':'เพลงหยุด'}-${Object.keys(EL.u).length})`},
    live:()=>!!ctx&&ctx.state=='running'&&!dead,song:n=>{rush=1;duck=1;if(n!=name){name=n;bar=step=0;next=0}if(ios)return elSong();if(ctx){wake();level()}},rush:v=>{rush=v;if(ios)elSong()},duck:v=>{duck=v?.3:1;if(ios)elSong();else if(ctx)level()},set:v=>{on=v;if(ios)return elSong();if(v)wake();else{if(ctx)level();clearInterval(timer);timer=0}},get on(){return on},
    // ใช้ทดสอบ: เรนเดอร์เพลงเป็นข้อมูลเสียง
    render:async n=>{const sg=SONG[n],e=30/sg.bpm,N=Math.round(e*128*44100),keep=[ctx,out,noise],oc=new OfflineAudioContext(1,N+44100,44100);ctx=oc;try{wire(oc);out.gain.value=.5;for(let i=0;i<128;i++)play(i*e+.02+(i%2?e*sg.swing:0),sg,i/8|0,i%8,e)}finally{[ctx,out,noise]=keep}
      const d=(await oc.startRendering()).getChannelData(0),o=d.slice(0,N);for(let i=N;i<d.length;i++)o[i-N]+=d[i];return o}};
  if(ios)setTimeout(elLoad,0);
  return API;
})();
