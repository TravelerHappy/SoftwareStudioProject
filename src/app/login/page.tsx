import { AuthCard, LoginForm } from "@/features/auth";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { confirmed } = await searchParams;
  return (
    <AuthCard title="เข้าสู่ระบบ">
      <LoginForm notice={confirmed ? "ยืนยันอีเมลแล้ว เข้าสู่ระบบได้เลย" : undefined} />
    </AuthCard>
  );
}
