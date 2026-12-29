/* cloud.js: ล็อกอินและบันทึกเกมบน Supabase */
const CLOUD=(()=>{
  const cfg=window.SUKEE_CONFIG||{},on=!!(cfg.supabaseUrl&&cfg.supabaseKey),BASE_KEY='sukee-akong-2',here=location.origin+location.pathname,el=i=>document.getElementById(i);
  let sb=null,user=null,rev=0,dirty=null,timer=0,busy=null,stopped=false,recover=false,state='saved',onConflict=()=>{};
  const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
  const key=()=>BASE_KEY+':'+user.id,meta=()=>key()+':meta';
  const linkErr=/error_(code|description)=/.test(location.hash+location.search);
  if(on&&window.supabase){sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey);sb.auth.onAuthStateChange(e=>{if(e=='PASSWORD_RECOVERY')recover=true})}
  const TH={invalid_credentials:'อีเมลหรือรหัสผ่านไม่ถูกต้อง',email_not_confirmed:'ยังไม่ได้ยืนยันอีเมล เปิดลิงก์ในอีเมลก่อนนะครับ',user_already_exists:'อีเมลนี้มีบัญชีแล้ว ลองเข้าสู่ระบบ',email_exists:'อีเมลนี้มีบัญชีแล้ว ลองเข้าสู่ระบบ',weak_password:'รหัสผ่านเดาง่ายไป ลองยาวขึ้นหรือผสมตัวเลข',same_password:'ต้องเป็นรหัสผ่านใหม่ที่ไม่ซ้ำของเดิม',email_address_invalid:'รูปแบบอีเมลไม่ถูกต้อง',over_email_send_rate_limit:'ส่งอีเมลบ่อยเกินไป รอสักพักแล้วลองใหม่',over_request_rate_limit:'ลองหลายครั้งเกินไป รอสักครู่',email_address_not_authorized:'ระบบยังส่งอีเมลให้ที่อยู่นี้ไม่ได้ แจ้งผู้ดูแลเกมนะครับ',signup_disabled:'ตอนนี้ปิดรับสมัครสมาชิก'};
  const why=e=>TH[e&&e.code]||(e&&(e.name=='AuthRetryableFetchError'||/fetch|network/i.test(e.message||''))?'เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่':'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้ง');

  /* หน้าล็อกอิน */
  const form=(mode,note='',mail='')=>new Promise(done=>{
    const N={in:['เข้าสู่ระบบ','เข้าร้าน'],up:['สมัครสมาชิก','สร้างบัญชี'],forgot:['ลืมรหัสผ่าน','ส่งลิงก์ตั้งรหัสใหม่'],reset:['ตั้งรหัสผ่านใหม่','บันทึกรหัสผ่าน']};
    const draw=(m,n='',em='')=>{mode=m;const pw=m!='forgot',ma=m!='reset';
      el('auth').innerHTML=`<form class="ac" novalidate><img src="${LOGO}" alt=""><h1>ร้านสุกี้อากง</h1>${m=='in'||m=='up'?`<div class="tb2"><button type="button" data-m="in" aria-pressed="${m=='in'}">เข้าสู่ระบบ</button><button type="button" data-m="up" aria-pressed="${m=='up'}">สมัครสมาชิก</button></div>`:`<h2>${N[m][0]}</h2>`}
      <p id="aN" role="status"></p>${ma?'<label for="aE">อีเมล</label><input id="aE" type="email" autocomplete="email" inputmode="email" required>':''}${pw?`<label for="aP">รหัสผ่าน${m=='in'?'':' (อย่างน้อย 8 ตัว)'}</label><input id="aP" type="password" autocomplete="${m=='in'?'current-password':'new-password'}" required>`:''}
      <p id="aX" role="alert"></p><button class="buy red w" id="aG">${N[m][1]}</button>
      ${cfg.google&&(m=='in'||m=='up')?'<button type="button" class="gg" id="aO"><svg viewBox="0 0 48 48" width="22"><path fill="#4285F4" d="M45 24.500c0-1.600-.1-2.800-.4-4H24v7.500h12c-.2 2-1.500 5-4.500 7l6.900 5.300C42.500 36.600 45 31 45 24.500z"/><path fill="#34A853" d="M24 46c6 0 11-2 14.500-5.300L31.500 35.300C29.700 36.600 27.200 37.500 24 37.500c-5.800 0-10.700-3.800-12.500-9.100l-7.100 5.500C8 41 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.500 28.400c-.5-1.400-.7-2.900-.7-4.400s.3-3 .7-4.400l-7.100-5.500C2.900 17 2 20.400 2 24s.9 7 2.400 9.900z"/><path fill="#EA4335" d="M24 10.500c4.100 0 6.900 1.800 8.500 3.300l6.200-6C35 4.200 30 2 24 2 15.400 2 8 7 4.400 14.100l7.100 5.500C13.300 14.300 18.200 10.500 24 10.500z"/></svg>เข้าด้วยบัญชี Google</button>':''}
      ${m=='in'?'<button type="button" class="ln" data-m="forgot">ลืมรหัสผ่าน</button>':m=='forgot'?'<button type="button" class="ln" data-m="in">กลับไปเข้าสู่ระบบ</button>':''}</form>`;
      el('aN').textContent=n;if(ma)el('aE').value=em;
      el('auth').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>draw(b.dataset.m,'',el('aE').value));
      if(el('aO'))el('aO').onclick=async()=>{const{error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:here}});if(error)el('aX').textContent=why(error)};
      el('auth').firstElementChild.onsubmit=async e=>{e.preventDefault();const E=ma?el('aE').value.trim():'',P=pw?el('aP').value:'',err=t=>el('aX').textContent=t;err('');
        if(ma&&!/^\S+@\S+\.\S+$/.test(E))return err('กรอกอีเมลให้ถูกต้อง');if(pw&&!P)return err('กรอกรหัสผ่าน');if(pw&&m!='in'&&P.length<8)return err('รหัสผ่านต้องยาวอย่างน้อย 8 ตัว');
        const b=el('aG');b.disabled=true;b.textContent='รอสักครู่';let r;
        try{r=m=='in'?await sb.auth.signInWithPassword({email:E,password:P}):m=='up'?await sb.auth.signUp({email:E,password:P,options:{emailRedirectTo:here}}):m=='forgot'?await sb.auth.resetPasswordForEmail(E,{redirectTo:here}):await sb.auth.updateUser({password:P})}catch(x){r={error:x}}
        if(r.error){b.disabled=false;b.textContent=N[m][1];return err(why(r.error))}
        if(m=='forgot')return draw('in','ถ้าอีเมลนี้มีบัญชี เราส่งลิงก์ตั้งรหัสใหม่ให้แล้ว',E);
        if(m=='up'&&!r.data.session)return draw('in','เปิดลิงก์ยืนยันในอีเมล แล้วกลับมาเข้าสู่ระบบ ถ้าไม่พบให้ดูในถังขยะ หรืออีเมลนี้อาจมีบัญชีอยู่แล้ว',E);
        done(r.data.user)}};
    draw(mode,note,mail)});
  const stop=(t,b='ลองใหม่')=>new Promise(r=>{el('auth').hidden=false;el('auth').innerHTML=`<div class="ac"><h2>เข้าร้านไม่ได้</h2><p id="aN"></p><button class="buy red w" id="aG">${b}</button></div>`;el('aN').textContent=t;el('aG').onclick=r});

  /* คืนค่าเซฟของผู้เล่นคนนี้ ถ้าโหลดไม่ได้จะไม่เริ่มเกม กันเซฟเปล่าทับของเดิม */
  const login=async()=>{
    if(!sb){await stop('โหลดระบบล็อกอินไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่');location.reload();return new Promise(()=>{})}
    const{data}=await sb.auth.getSession();user=data.session&&data.session.user;await new Promise(r=>setTimeout(r,0));
    if(!user||recover){el('auth').hidden=false;user=await form(recover?'reset':'in',linkErr?'ลิงก์หมดอายุหรือถูกใช้ไปแล้ว ขอลิงก์ใหม่ได้':'')||user}
    if(location.hash)history.replaceState(null,'',here);
    for(;;){const{data:row,error}=await sb.from('game_saves').select('data,rev').eq('user_id',user.id).maybeSingle();
      if(error){await stop('โหลดข้อมูลร้านจากคลาวด์ไม่ได้ ลองใหม่อีกครั้ง');continue}
      el('auth').hidden=true;el('auth').innerHTML='';const loc=ls.get(key()),mt=ls.get(meta())||{};
      if(row){rev=row.rev;if(mt.dirty&&mt.rev===rev&&loc){queue(loc);return loc}fresh=true;return row.data}
      rev=0;return loc||ls.get(BASE_KEY)}};

  /* บันทึก: เก็บในเครื่องทันที แล้วส่งขึ้นคลาวด์ตามหลัง */
  let base='',fresh=false; // fresh = เซฟในมือตรงกับบนคลาวด์แล้ว
  const canon=g=>JSON.stringify(g,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort((a,b)=>a[0]<b[0]?-1:1)):v);
  const queue=g=>{if(!user||stopped)return;const c=canon(g);if(c==base)return;base=c;dirty=JSON.parse(JSON.stringify(g));state='wait';ls.set(key(),dirty);ls.set(meta(),{rev,dirty:true});clearTimeout(timer);timer=setTimeout(push,900)};
  const push=()=>busy||(busy=(async()=>{clearTimeout(timer);while(dirty&&!stopped){const d=dirty;dirty=null;let r;
      try{r=rev?await sb.from('game_saves').update({data:d,rev:rev+1}).eq('user_id',user.id).eq('rev',rev).select('rev'):await sb.from('game_saves').insert({user_id:user.id,data:d,rev:1}).select('rev')}catch(e){r={error:e}}
      if(r.error&&r.error.code!='23505'){dirty=dirty||d;state='off';timer=setTimeout(push,15000);return false}
      if(r.error||!r.data.length){stopped=true;state='conflict';ls.set(meta(),{rev,dirty:false});onConflict();return false}
      if(!rev)ls.del(BASE_KEY);rev=r.data[0].rev;state=dirty?'wait':'saved';ls.set(meta(),{rev,dirty:!!dirty})}return true})().finally(()=>busy=null));
  addEventListener('online',()=>dirty&&push());document.addEventListener('visibilitychange',()=>document.hidden&&dirty&&push());
  const logout=async()=>{if(busy)await busy;if(dirty&&!await push()&&!stopped)return false;ls.del(key());ls.del(meta());await sb.auth.signOut({scope:'local'});location.reload();return true};
  return{on,login,loaded:g=>{if(fresh)base=canon(g)},queue,logout,key:()=>on&&user?key():BASE_KEY,email:()=>user?user.email||'บัญชี Google':'',status:()=>({saved:'บันทึกบนคลาวด์แล้ว',wait:'กำลังบันทึก',off:'ออฟไลน์ จะบันทึกให้เมื่อเน็ตกลับมา',conflict:'มีการเล่นจากเครื่องอื่น'})[state],conflict:f=>onConflict=f};
})();
