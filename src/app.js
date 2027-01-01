/* ---------- ติดตั้งเป็นแอปบนมือถือ (PWA) ใช้เฉพาะหน้าเว็บจริงที่มี manifest ---------- */
const APP=(()=>{
  const web=!!document.querySelector('link[rel=manifest]'),ua=navigator.userAgent;let ev=null;
  const ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,inapp=/\bLine\/|FBAN|FBAV|Instagram/i.test(ua);
  const inst=()=>navigator.standalone===true||['standalone','fullscreen'].some(m=>matchMedia(`(display-mode:${m})`).matches)&&!document.fullscreenElement;
  if(web){if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
    addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});addEventListener('appinstalled',()=>{ev=null})}
  const steps=()=>inapp?['แตะเมนูของหน้านี้ แล้วเลือกเปิดในเบราว์เซอร์ '+(ios?'Safari':'Chrome'),'แตะปุ่มติดตั้งแอปอีกครั้งในเบราว์เซอร์นั้น']
    :ios?['แตะปุ่มแชร์ของ Safari (สี่เหลี่ยมมีลูกศรชี้ขึ้น)','เลือก เพิ่มไปยังหน้าจอโฮม','แตะ เพิ่ม แล้วเปิดเกมจากไอคอนอากง']
    :['แตะเมนูสามจุดของ Chrome มุมขวาบน','เลือก ติดตั้งแอป หรือ เพิ่มลงในหน้าจอหลัก','เปิดเกมจากไอคอนอากง'];
  const go=async()=>{if(ev){const e=ev;ev=null;e.prompt();return void await e.userChoice}
    const d=document.createElement('div');d.id='ins';d.innerHTML=`<div class="ac"><h2>ติดตั้งเป็นแอป</h2><ol>${steps().map(s=>`<li>${s}</li>`).join('')}</ol><button class="buy red w" type="button">เข้าใจแล้ว</button></div>`;
    d.querySelector('button').onclick=()=>d.remove();document.getElementById('app').append(d);d.querySelector('button').focus()};
  const show=()=>web&&!inst();
  /* iPadOS/iOS 26.0 และ 26.1: เกมที่เปิดจากไอคอนหน้าจอโฮมมีเสียงแค่ครั้งแรก (WebKit 291892, 295518) หน้าเว็บแก้เองไม่ได้ จึงให้ทางไปเปิดใน Safari */
  const quiet=()=>web&&ios&&inst()?`<div class="up"><div><b>เปิดจากไอคอนแล้วเงียบ?</b><small>iPadOS 26 รุ่นแรกๆ ทำให้เกมจากไอคอนไม่มีเสียง เปิดใน Safari แทน หรืออัปเดต iPad เป็นรุ่นล่าสุด ล็อกอินชื่อเดิม เซฟอยู่ครบ</small></div><a class="buy red" style="text-decoration:none;display:grid;place-items:center" href="x-safari-${location.origin+location.pathname}">เปิดใน Safari</a></div>`:'';
  return{show,go,quiet,row:()=>show()?'<div class="up"><div><b>ติดตั้งเป็นแอป</b><small>มีไอคอนบนหน้าจอมือถือ เปิดเล่นเต็มจอ</small></div><button class="buy" id="aIns">ติดตั้ง</button></div>':'',bind:()=>{const b=document.getElementById('aIns');if(b)b.onclick=go}}})();
