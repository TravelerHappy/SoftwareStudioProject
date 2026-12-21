import { AuthCard, ForgotPasswordForm } from "@/features/auth";

export default async function ForgotPasswordPage({
  searchParams,
}: PageProps<"/forgot-password">) {
  const { expired } = await searchParams;
  return (
    <AuthCard title="ลืมรหัสผ่าน">
      <ForgotPasswordForm
        notice={
          expired
            ? "ลิงก์หมดอายุ หรือถูกเปิดจากเบราว์เซอร์อื่น กรุณาขอลิงก์ใหม่และเปิดในเบราว์เซอร์เดียวกัน"
            : undefined
        }
      />
    </AuthCard>
  );
}
