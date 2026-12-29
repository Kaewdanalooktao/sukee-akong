# ร้านสุกี้อากง

เกม 3D บริหารร้านสุกี้ ผู้เล่นเป็นอากง จัดอาหารลงช่องให้ครบตามออเดอร์แล้วเสิร์ฟ ขยายร้าน จ้างพนักงาน และปลดล็อก 44 เมนู

เปิด `index.html` ผ่านเว็บเซิร์ฟเวอร์ได้เลย เช่น `python3 -m http.server`

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | ไฟล์เกมที่รวมแล้ว สร้างจาก `src/` อย่าแก้ตรงนี้ |
| `config.js` | ค่าเชื่อมต่อ Supabase |
| `src/cloud.js` | ล็อกอินและบันทึกบนคลาวด์ |
| `src/game.js` | ระบบเกมและหน้าจอ |
| `src/world.js`, `src/food.js`, `src/jobs.js` | ร้าน ตัวละคร อาหาร อาชีพลูกค้า |
| `src/city.js`, `src/nature.js` | ย่านในเมือง ลานจอดรถ รถ และต้นไม้ |
| `supabase/migrations/` | ตารางฐานข้อมูลและสิทธิ์การเข้าถึง |

แก้ไฟล์ใน `src/` แล้วรัน `python3 build.py`

## ตั้งค่าฐานข้อมูลและล็อกอิน

1. สร้างโปรเจกต์ Supabase แล้วรัน SQL ใน `supabase/migrations/` ที่ SQL Editor
2. ใส่ Project URL และ Publishable key ใน `config.js` ห้ามใส่ secret หรือ service_role key
3. ที่ Authentication > URL Configuration ใส่ที่อยู่เว็บเกมทั้งใน Site URL และ Redirect URLs
4. ที่ Authentication > Emails ตั้ง SMTP ของตัวเอง เพื่อให้อีเมลยืนยันส่งถึงผู้เล่นทั่วไป
5. ล็อกอินด้วย Google: สร้าง OAuth client ใน Google Cloud, ใส่ Client ID และ Secret ที่ Authentication > Providers > Google แล้วเปลี่ยน `google: true` ใน `config.js`

ถ้า `config.js` ว่าง เกมเล่นได้โดยไม่ล็อกอิน และเก็บข้อมูลไว้ในเครื่อง

## เปิดเป็นเว็บด้วย GitHub Pages

Settings > Pages > Deploy from a branch > `main` / root

## ข้อมูลที่เก็บ

ตาราง `game_saves` เก็บเซฟเกม 1 แถวต่อบัญชี แต่ละคนอ่านและแก้ได้เฉพาะของตัวเอง (RLS) ส่วนอีเมลและรหัสผ่าน Supabase Auth ดูแล
ผู้เล่นแก้ตัวเลขในเซฟของตัวเองได้ ถ้าจะทำตารางอันดับ ต้องตรวจคะแนนฝั่งเซิร์ฟเวอร์ก่อน

ทดสอบสิทธิ์ฐานข้อมูล: `npm i --no-save @electric-sql/pglite && node tests/rls.mjs`
