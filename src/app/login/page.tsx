import { AuthCard, LoginForm } from "@/features/auth";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { confirmed, reset } = await searchParams;
  const notice = reset
    ? "เปลี่ยนรหัสผ่านเรียบร้อยแล้ว กรุณาเข้าสู่ระบบด้วยรหัสผ่านใหม่"
    : confirmed
      ? "ยืนยันอีเมลเรียบร้อยแล้ว กรุณาเข้าสู่ระบบ"
      : undefined;
  return (
    <AuthCard title="เข้าสู่ระบบ">
      <LoginForm notice={notice} />
    </AuthCard>
  );
}
