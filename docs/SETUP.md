# คู่มือตั้งค่า Supabase และ Vercel

ทำตามลำดับทีละขั้น คำสั่งแต่ละบล็อกคัดลอกไปรันได้ทันที

## 1. สร้างโปรเจกต์ Supabase

1. เข้า https://supabase.com แล้ว Sign in ด้วย GitHub
2. กด **New project** ตั้งชื่อ (เช่น `kmitl-english`) ตั้งรหัสผ่านฐานข้อมูล แล้วเลือก Region **Southeast Asia (Singapore)**
3. รอสร้างเสร็จ (ประมาณ 1-2 นาที)

## 2. คัดลอกค่าเชื่อมต่อ

ไปที่ **Project Settings > API Keys** และ **Project Settings > Data API**

- **Project URL** → ใช้เป็น `NEXT_PUBLIC_SUPABASE_URL`
- **Publishable key** (หรือ `anon` key แบบเดิม) → ใช้เป็น `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

ห้ามใช้ `service_role` / secret key ในเว็บนี้

## 3. บล็อกอีเมลที่ไม่ใช่ @kmitl.ac.th ฝั่งฐานข้อมูล

1. ไปที่ **SQL Editor > New query**
2. คัดลอกทั้งไฟล์ `supabase/migrations/0001_restrict_kmitl_email.sql` มาวาง แล้วกด **Run**

ขั้นนี้ทำให้ต่อให้มีคนยิง API ของ Supabase ตรงๆ ก็สมัครด้วยอีเมลอื่นไม่ได้

## 4. ตั้งค่าการยืนยันอีเมล

1. **Authentication > Sign In / Providers > Email**: เปิด **Enable Email provider** และ **Confirm email** (ปกติเปิดอยู่แล้ว)
2. **Authentication > Emails > Confirm signup**: แก้ลิงก์ในเทมเพลตเป็น

```
<a href="{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email&next=/profile">ยืนยันอีเมล</a>
```

   (ลิงก์แบบนี้ใช้ได้แม้เปิดอีเมลคนละเครื่อง/คนละเบราว์เซอร์กับที่สมัคร)

3. **Authentication > URL Configuration**
   - **Site URL**: ตอนทดสอบในเครื่องใส่ `http://localhost:3000` พอขึ้น Vercel แล้วเปลี่ยนเป็น URL ของ Vercel
   - **Redirect URLs**: เพิ่ม `http://localhost:3000/**` และ `https://<ชื่อโปรเจกต์>.vercel.app/**`

> อีเมลของ Supabase แบบฟรีส่งได้จำนวนจำกัดต่อชั่วโมง ถ้าทดสอบบ่อยแล้วขึ้นว่า rate limit ให้รอสักพัก
> ถ้าไม่เห็นอีเมล ให้ดูในโฟลเดอร์ Junk/Spam ของอีเมล KMITL ด้วย

## 5. รันในเครื่อง

สร้างไฟล์ `.env.local` จากตัวอย่าง (Windows PowerShell)

```
Copy-Item .env.example .env.local
```

เปิด `.env.local` แล้วใส่ค่าจากขั้นที่ 2

ติดตั้งแพ็กเกจ

```
npm install
```

รันเว็บ

```
npm run dev
```

เปิด http://localhost:3000 จะเด้งไปหน้า `/login`

## 6. ขึ้น Vercel

1. เข้า https://vercel.com แล้ว Sign in ด้วย GitHub
2. กด **Add New > Project** แล้วเลือก repo `SoftwareStudioProject` (ถ้าไม่เห็น กด **Adjust GitHub App Permissions** ให้สิทธิ์ repo นี้)
3. Framework Preset จะเป็น **Next.js** อัตโนมัติ ไม่ต้องแก้ Build Command
4. เปิด **Environment Variables** แล้วเพิ่ม 3 ตัว
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_SITE_URL` = `https://<ชื่อโปรเจกต์>.vercel.app`
5. กด **Deploy**
6. กลับไปที่ Supabase ขั้นที่ 4 ข้อ 3 แล้วเปลี่ยน **Site URL** เป็น URL ของ Vercel

Vercel จะ deploy branch `main` เป็นเว็บจริง ส่วน branch อื่น (เช่น `dev1`, `login`) จะได้ลิงก์ Preview แยกให้ทดสอบ
ถ้าอยากให้ลิงก์ Preview ยืนยันอีเมลได้ด้วย ให้เพิ่ม `https://*-<ชื่อทีม>.vercel.app/**` ใน Redirect URLs
