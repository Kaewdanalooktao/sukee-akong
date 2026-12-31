/* music.js: เพลงประกอบแต่งใหม่ สร้างเสียงสดด้วย Web Audio ไม่มีไฟล์เพลง
   โน้ต 1 ช่อง = เขบ็ตหนึ่งชั้น, . = เว้น, 8 ช่องต่อห้อง */
const MUSIC=(()=>{
  const SONG={
    home:{bpm:94,swing:.14,lead:'marimba',chords:'C Am F G C Am Dm G F G Em Am F G C C',
      mel:['E5 . G5 . A5 G5 E5 .','C5 . E5 . D5 C5 A4 .','A4 . C5 . F5 E5 C5 .','D5 . . G4 B4 . D5 .','E5 . G5 . A5 G5 C6 .','B5 A5 . E5 . C5 . .','D5 . F5 . A5 . F5 D5','G5 . . . . D5 G5 .',
           'A5 . C6 A5 . F5 A5 .','G5 . B5 G5 . D5 G5 .','E5 G5 . B5 . G5 E5 .','A5 . . E5 C5 . E5 .','F5 . A5 . G5 F5 . D5','E5 D5 . B4 . D5 . G5','C5 . E5 G5 . E5 C5 .','C6 . . . . . . .'],
      hat:'..x...x.',kick:'x.......',clap:'....x...'},
    play:{bpm:128,swing:.05,lead:'pluck',chords:'C C F G C Am F G Am F C G F G C C',
      mel:['G5 E5 G5 . C6 . G5 .','E5 G5 . E5 D5 C5 . .','F5 . A5 F5 . C5 F5 A5','G5 . D5 . G5 A5 B5 .','C6 . G5 E5 . G5 C6 .','A5 . E5 . C5 E5 A5 .','F5 A5 . C6 . A5 F5 .','D5 . G5 . B5 . D6 .',
           'C6 . A5 . E5 . A5 C6','A5 . F5 . C5 . F5 A5','G5 E5 . G5 . C6 . G5','B5 . G5 . D5 G5 B5 .','A5 A5 . C6 A5 . F5 .','B5 B5 . D6 B5 . G5 .','E6 . D6 C6 . G5 E5 G5','C6 . G5 . C6 . . .'],
      hat:'x.xxx.xx',kick:'x...x...',clap:'..x...x.'}};
  const CH={C:['C','E','G'],Am:['A','C','E'],F:['F','A','C'],G:['G','B','D'],Dm:['D','F','A'],Em:['E','G','B']},S={C:0,D:2,E:4,F:5,G:7,A:9,B:11},hz=(n,o)=>440*Math.pow(2,(S[n]+(o+1)*12-69)/12);
  let ctx=null,out=null,noise=null,on=true,name='',bar=0,step=0,next=0,timer=0,rush=1,duck=1,dead=false,tag=null;
  // iPad/iPhone: เสียงเว็บจะเงียบตามโหมดปิดเสียงของเครื่อง จึงขอเล่นแบบเดียวกับแอปเพลง
  const ios=/iP(ad|hone|od)/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
  const session=()=>{try{if(navigator.audioSession){navigator.audioSession.type='playback';return}}catch(e){}
    if(!ios)return;if(!tag){const n=4000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);tag=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));tag.loop=true;tag.setAttribute('playsinline','')}if(tag.paused){const p=tag.play();p&&p.catch(()=>{})}};
  const make=()=>{if(ctx)return ctx;ctx=new (window.AudioContext||window.webkitAudioContext)();wire(ctx);return ctx};
  const wire=c=>{out=c.createGain();out.gain.value=0;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6500;const cp=c.createDynamicsCompressor();cp.threshold.value=-18;out.connect(lp).connect(cp).connect(c.destination);
    // ก้องเบาๆ ให้เสียงนุ่ม
    const d=c.createDelay(.5),f=c.createGain(),w=c.createGain();d.delayTime.value=.19;f.gain.value=.22;w.gain.value=.2;out.connect(d);d.connect(f).connect(d);d.connect(w).connect(lp);
    noise=c.createBuffer(1,c.sampleRate*.2,c.sampleRate);const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1};
  const tone=(t,f,type,v,len,det=0)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.value=f;o.detune.value=det;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len+.03)};
  const hit=(t,freq,q,v,len)=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=freq;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+len);s.connect(b).connect(g).connect(out);s.start(t);s.stop(t+len+.02)};
  const V={marimba:(t,f)=>{tone(t,f,'sine',.34,.55);tone(t,f*3.93,'sine',.07,.09)},pluck:(t,f)=>{tone(t,f,'triangle',.26,.34);tone(t,f*2,'sine',.07,.16);tone(t,f,'square',.018,.12)},bell:(t,f)=>{tone(t,f*2,'sine',.05,.8);tone(t,f*5.4,'sine',.012,.2)}};
  const kick=t=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(48,t+.1);g.gain.setValueAtTime(.34,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g).connect(out);o.start(t);o.stop(t+.18)};
  const play=(t,sg,b,s,e)=>{const m=sg.mel[b].split(' ')[s],c=CH[sg.chords.split(' ')[b]];
    if(m!='.'){const f=hz(m[0],+m[1]);V[sg.lead](t,f);if(b>7&&s%2==0)V.bell(t,f)}
    if(s==0)tone(t,hz(c[0],2)*2,'triangle',.3,e*3);if(s==4)tone(t,hz(c[2],2)*2,'triangle',.22,e*2.4);if(s==7&&b%2)tone(t,hz(c[0],2)*2,'triangle',.14,e);
    // อูคูเลเล่ดีดคอร์ดจังหวะยก
    if(s==2||s==6||s==5&&sg.bpm>110)c.forEach((n,i)=>tone(t+i*.012,hz(n,4),'triangle',.075,.2,i*3));
    if(sg.kick[s]=='x')kick(t);if(sg.clap[s]=='x')hit(t,1700,1.2,.12,.09);if(sg.hat[s]=='x')hit(t,7200,1.4,s%4==2?.075:.04,.04);if(b%8==7&&s>5)hit(t,1150,9,.22,.06)};
  const pump=()=>{if(!name||ctx.state!='running')return;const sg=SONG[name];if(next<ctx.currentTime)next=ctx.currentTime+.05;while(next<ctx.currentTime+.22){const e=30/(sg.bpm*rush);play(next+(step%2?e*sg.swing:0),sg,bar,step,e);next+=e;if(++step>7){step=0;bar=(bar+1)%16}}};
  const level=()=>out&&out.gain.setTargetAtTime(on&&name?.7*duck:0,ctx.currentTime,.12);
  const wake=()=>{if(document.hidden||!ctx&&!(on&&name))return;try{if(dead){dead=false;try{ctx.close()}catch(e){}ctx=null;next=0}session();make();if(ctx.state!='running'){const p=ctx.resume();p&&p.catch(()=>{})}
    // บางครั้ง iPad บอกว่าเล่นอยู่แต่เสียงค้าง ถ้าเวลาไม่เดินให้สร้างระบบเสียงใหม่ตอนแตะครั้งถัดไป
    const c=ctx,t0=c.currentTime;clearTimeout(wake.t);wake.t=setTimeout(()=>{if(c==ctx&&!document.hidden&&c.currentTime==t0)dead=true},900);if(!on||!name)return;if(!timer)timer=setInterval(pump,70);level()}catch(e){}};
  // เบราว์เซอร์ให้เริ่มเสียงได้หลังผู้เล่นแตะครั้งแรก
  for(const k of['pointerup','touchend','click','keydown'])addEventListener(k,wake,{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden){clearTimeout(wake.t);ctx.suspend();if(tag)tag.pause()}else wake()});
  addEventListener('pageshow',()=>ctx&&wake());
  return{ctx:make,wake,ios,live:()=>!!ctx&&ctx.state=='running'&&!dead,song:n=>{rush=1;duck=1;if(n!=name){name=n;bar=step=0;next=0}if(ctx){wake();level()}},rush:v=>rush=v,duck:v=>{duck=v?.3:1;if(ctx)level()},set:v=>{on=v;if(v)wake();else{if(ctx)level();clearInterval(timer);timer=0}},get on(){return on},
    // ใช้ทดสอบ: เรนเดอร์เพลงเป็นข้อมูลเสียง
    render:async n=>{const sg=SONG[n],e=30/sg.bpm,L=e*128+1,keep=[ctx,out,noise],oc=new OfflineAudioContext(1,Math.ceil(L*22050),22050);ctx=oc;wire(oc);out.gain.value=.5;for(let i=0;i<128;i++)play(i*e+.02+(i%2?e*sg.swing:0),sg,i/8|0,i%8,e);const b=await oc.startRendering();[ctx,out,noise]=keep;return b.getChannelData(0)}};
})();
