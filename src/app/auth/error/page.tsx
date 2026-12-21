import Link from "next/link";
import { AuthCard } from "@/features/auth";

export default function AuthErrorPage() {
  return (
    <AuthCard title="ยืนยันอีเมลไม่สำเร็จ">
      <p style={{ textAlign: "center", marginBottom: 16 }}>
        ลิงก์อาจหมดอายุหรือถูกใช้ไปแล้ว ลองเข้าสู่ระบบ หรือสมัครใหม่อีกครั้ง
      </p>
      <p style={{ textAlign: "center" }}>
        <Link href="/login">ไปหน้าเข้าสู่ระบบ</Link>
      </p>
    </AuthCard>
  );
}
