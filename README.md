# SoftwareStudioProject

เว็บฝึกภาษาอังกฤษสำหรับนักศึกษา KMITL (ใช้ได้เฉพาะอีเมล `@kmitl.ac.th`)

- **Stack:** Next.js (App Router) + Supabase Auth, deploy บน Vercel
- **ตั้งค่าครั้งแรก:** ดู [docs/SETUP.md](docs/SETUP.md)

## โครงสร้างโฟลเดอร์

```
src/
  app/                    หน้าเว็บตาม URL (ไฟล์สั้นๆ เรียกใช้โค้ดจาก features)
    login/  signup/  profile/
    auth/confirm/         ลิงก์ยืนยันอีเมล
    auth/error/           หน้าแจ้งลิงก์ยืนยันใช้ไม่ได้
  features/               แยกตามฟีเจอร์ แต่ละฟีเจอร์มีของตัวเองครบ
    auth/                 สมัคร / login / logout / ตรวจโดเมนอีเมล
      components/  actions.ts  validation.ts
    profile/              หน้า Profile
      components/
  lib/supabase/           ตัวเชื่อม Supabase ที่ทุกฟีเจอร์ใช้ร่วมกัน
  proxy.ts                กันหน้าที่ต้อง login (เดิมชื่อ middleware)
supabase/migrations/      SQL ที่ต้องรันใน Supabase
docs/                     คู่มือ
```

เพิ่มฟีเจอร์ใหม่ (เช่น แบบทดสอบวัดระดับ) ให้สร้าง `src/features/<ชื่อฟีเจอร์>/` และหน้าใน `src/app/<path>/`
ถ้าหน้านั้นต้อง login ให้เพิ่ม path ใน `PROTECTED_PREFIXES` ที่ `src/lib/supabase/proxy.ts`

## คำสั่ง

```
npm run dev
```

```
npm run build
```

```
npm run lint
```
