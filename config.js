// ค่าเชื่อมต่อ Supabase: ใส่ Project URL และ Publishable key (เปิดเผยได้ ความปลอดภัยอยู่ที่ RLS)
// ห้ามใส่ secret key หรือ service_role key ในไฟล์นี้เด็ดขาด
// ถ้าเว้นว่าง เกมจะเล่นได้โดยไม่ล็อกอิน และเก็บข้อมูลไว้ในเครื่อง
window.SUKEE_CONFIG = {
  supabaseUrl: '',
  supabaseKey: '',
  google: false // เปลี่ยนเป็น true หลังตั้งค่า Google ใน Supabase แล้ว
};
