# ร้านสุกี้อากง

เกม 3D บริหารร้านสุกี้ ผู้เล่นเป็นอากง จัดอาหารลงช่องให้ครบตามออเดอร์แล้วเสิร์ฟ ขยายร้าน จ้างพนักงาน และปลดล็อก 44 เมนู

เปิด `index.html` ผ่านเว็บเซิร์ฟเวอร์ได้เลย เช่น `python3 -m http.server`

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | ไฟล์เกมที่รวมแล้ว สร้างจาก `src/` อย่าแก้ตรงนี้ |
| `config.js` | ค่าเชื่อมต่อ Supabase |
| `manifest.webmanifest`, `sw.js`, `icons/`, `src/app.js` | ทำให้ติดตั้งเป็นแอปบนมือถือได้ |
| `src/cloud.js` | ล็อกอินและบันทึกบนคลาวด์ |
| `src/game.js` | ระบบเกมและหน้าจอ |
| `src/world.js`, `src/food.js`, `src/food2.js`, `src/food3.js`, `src/jobs.js` | ร้าน ตัวละคร อาหาร อาชีพลูกค้า |
| `src/mood.js` | แสงบ่ายถึงค่ำ ไฟประดับ ของแต่งร้าน |
| `src/kitchen.js` | ผู้ช่วยอากง ชุดเซต โซนครัว จำนวนวัตถุดิบ เดลิเวอรี่ และไรเดอร์ |
| `src/music.js` | เพลงประกอบ แต่งใหม่และสร้างเสียงสดในเบราว์เซอร์ |
| `src/city.js`, `src/nature.js` | ย่านในเมือง ลานจอดรถ รถ และต้นไม้ |
| `supabase/migrations/` | ตารางฐานข้อมูลและสิทธิ์การเข้าถึง |

แก้ไฟล์ใน `src/` แล้วรัน `python3 build.py`

## ฐานข้อมูลและล็อกอิน

ผู้เล่นสมัครและล็อกอินด้วย username กับ password ไม่ต้องใช้อีเมล

- `config.js` ใส่ Project URL และ Publishable key ห้ามใส่ secret หรือ service_role key
- `supabase/migrations/` ตาราง `game_saves` (เซฟเกม) และ `signup_attempts` (จำกัดการสมัคร 30 ครั้งต่อชั่วโมงต่อเครือข่าย)
- `supabase/functions/signup/` สร้างบัญชี ต้อง deploy โดยปิด verify JWT เพราะเรียกก่อนล็อกอิน

Supabase Auth ต้องมีอีเมลเสมอ ระบบจึงเก็บ username เป็น `username@players.invalid` ซึ่งส่งอีเมลไม่ได้ ผู้เล่นที่ลืมรหัสผ่านต้องให้ผู้ดูแลตั้งใหม่ใน Supabase

ถ้าย้ายไปโปรเจกต์ใหม่: รัน SQL ตามลำดับ, deploy ฟังก์ชัน `signup` แล้วแก้ `config.js`

ถ้า `config.js` ว่าง เกมเล่นได้โดยไม่ล็อกอิน และเก็บข้อมูลไว้ในเครื่อง

## เปิดเป็นเว็บด้วย GitHub Pages

Settings > Pages > Deploy from a branch > `main` / root

## ข้อมูลที่เก็บ

ตาราง `game_saves` เก็บเซฟเกม 1 แถวต่อบัญชี แต่ละคนอ่านและแก้ได้เฉพาะของตัวเอง (RLS) ส่วนรหัสผ่าน Supabase Auth เก็บแบบเข้ารหัสทางเดียว
ผู้เล่นแก้ตัวเลขในเซฟของตัวเองได้ ถ้าจะทำตารางอันดับ ต้องตรวจคะแนนฝั่งเซิร์ฟเวอร์ก่อน

ทดสอบสิทธิ์ฐานข้อมูล: `npm i --no-save @electric-sql/pglite && node tests/rls.mjs`
