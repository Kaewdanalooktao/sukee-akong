/* cloud.js: ล็อกอินและบันทึกเกมบน Supabase */
const CLOUD=(()=>{
  const cfg=window.SUKEE_CONFIG||{},on=!!(cfg.supabaseUrl&&cfg.supabaseKey),BASE_KEY='sukee-akong-2',el=i=>document.getElementById(i);
  let sb=null,user=null,rev=0,dirty=null,timer=0,busy=null,stopped=false,state='saved',onConflict=()=>{};
  const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
  const key=()=>BASE_KEY+':'+user.id,meta=()=>key()+':meta';
  if(on&&window.supabase)sb=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseKey,{auth:{detectSessionInUrl:false}});
  // Supabase Auth ต้องใช้อีเมล จึงแปลง username เป็นที่อยู่ภายในที่ส่งอีเมลไม่ได้ (ตรงกับ Edge Function signup)
  const mail=u=>u+'@players.invalid',okName=u=>/^[a-z0-9_]{3,20}$/.test(u);
  const TH={invalid_credentials:'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง',bad_username:'ชื่อผู้ใช้ใช้ได้เฉพาะ a-z ตัวเลข และ _ ยาว 3 ถึง 20 ตัว',bad_password:'รหัสผ่านต้องยาวอย่างน้อย 8 ตัว และไม่เกิน 72 ตัว',password_has_username:'รหัสผ่านต้องไม่มีชื่อผู้ใช้อยู่ข้างใน',username_taken:'ชื่อผู้ใช้นี้มีคนใช้แล้ว ลองชื่ออื่น',weak_password:'รหัสผ่านเดาง่ายไป ลองยาวขึ้นหรือผสมตัวเลข',too_many:'มีการสมัครจากเครือข่ายนี้มากเกินไป รอ 1 ชั่วโมงแล้วลองใหม่',over_request_rate_limit:'ลองหลายครั้งเกินไป รอสักครู่'};
  const why=e=>TH[e&&e.code]||(e&&(e.name=='AuthRetryableFetchError'||/fetch|network/i.test(e.message||''))?'เชื่อมต่อไม่ได้ ตรวจอินเทอร์เน็ตแล้วลองใหม่':'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้ง');
  const signUp=async(username,password)=>{const r=await fetch(cfg.supabaseUrl+'/functions/v1/signup',{method:'POST',headers:{'Content-Type':'application/json',apikey:cfg.supabaseKey},body:JSON.stringify({username,password})});return r.ok?{}:{error:await r.json().catch(()=>({}))}};

  /* หน้าล็อกอิน */
  const form=()=>new Promise(done=>{
    const draw=(up,name='')=>{
      el('auth').innerHTML=`<form class="ac" novalidate><img src="${LOGO}" alt=""><h1>ร้านสุกี้อากง</h1><div class="tb2"><button type="button" id="aI" aria-pressed="${!up}">เข้าสู่ระบบ</button><button type="button" id="aU" aria-pressed="${up}">สมัครสมาชิก</button></div>
      <label for="aE">ชื่อผู้ใช้ (username)</label><input id="aE" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20" aria-describedby="aH" required>${up?'<p id="aH">ใช้ a-z ตัวเลข และ _ ยาว 3 ถึง 20 ตัว</p>':''}
      <label for="aP">รหัสผ่าน (password)</label><input id="aP" type="password" autocomplete="${up?'new-password':'current-password'}" required>${up?'<label for="aQ">รหัสผ่านอีกครั้ง</label><input id="aQ" type="password" autocomplete="new-password" required><p>อย่างน้อย 8 ตัว จดเก็บไว้ให้ดี เพราะยังไม่มีระบบกู้รหัสผ่าน</p>':''}
      <label class="ck"><input type="checkbox" id="aS">แสดงรหัสผ่าน</label><p id="aX" role="alert"></p><button class="buy red w" id="aG">${up?'สร้างบัญชี':'เข้าร้าน'}</button>${APP.show()?'<button type="button" class="buy w" id="aIn" style="font-size:17px;min-height:46px;margin-top:4px">ติดตั้งเป็นแอปบนมือถือ</button>':''}</form>`;if(el('aIn'))el('aIn').onclick=APP.go;
      el('aE').value=name;el('aI').onclick=()=>draw(false,el('aE').value);el('aU').onclick=()=>draw(true,el('aE').value);
      el('aS').onchange=()=>{for(const i of['aP','aQ'])if(el(i))el(i).type=el('aS').checked?'text':'password'};
      el('auth').firstElementChild.onsubmit=async e=>{e.preventDefault();const U=el('aE').value.trim().toLowerCase(),P=el('aP').value,err=t=>el('aX').textContent=t;err('');
        if(!okName(U))return err(TH.bad_username);if(!P)return err('กรอกรหัสผ่าน');
        if(up){if(P.length<8)return err('รหัสผ่านต้องยาวอย่างน้อย 8 ตัว');if(P.toLowerCase().includes(U))return err(TH.password_has_username);if(P!==el('aQ').value)return err('รหัสผ่านสองช่องไม่ตรงกัน')}
        const b=el('aG'),t=b.textContent;b.disabled=true;b.textContent='รอสักครู่';let r;
        try{r=up?await signUp(U,P):{};if(!r.error)r=await sb.auth.signInWithPassword({email:mail(U),password:P})}catch(x){r={error:x}}
        if(r.error){b.disabled=false;b.textContent=t;return err(why(r.error))}
        done(r.data.user)}};
    draw(false)});
  const stop=(t,b='ลองใหม่')=>new Promise(r=>{el('auth').hidden=false;el('auth').innerHTML=`<div class="ac"><h2>เข้าร้านไม่ได้</h2><p id="aN"></p><button class="buy red w" id="aG">${b}</button></div>`;el('aN').textContent=t;el('aG').onclick=r});

  /* คืนค่าเซฟของผู้เล่นคนนี้ ถ้าโหลดไม่ได้จะไม่เริ่มเกม กันเซฟเปล่าทับของเดิม */
  const login=async()=>{
    if(!sb){await stop('โหลดระบบล็อกอินไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วลองใหม่');location.reload();return new Promise(()=>{})}
    const{data}=await sb.auth.getSession();user=data.session&&data.session.user;
    if(!user){el('auth').hidden=false;user=await form()}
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
  return{on,login,loaded:g=>{if(fresh)base=canon(g)},queue,logout,key:()=>on&&user?key():BASE_KEY,name:()=>user?(user.user_metadata||{}).username||(user.email||'').split('@')[0]:'',status:()=>({saved:'บันทึกบนคลาวด์แล้ว',wait:'กำลังบันทึก',off:'ออฟไลน์ จะบันทึกให้เมื่อเน็ตกลับมา',conflict:'มีการเล่นจากเครื่องอื่น'})[state],conflict:f=>onConflict=f};
})();
