"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AuthFormState } from "./types";
import {
  ALLOWED_EMAIL_DOMAIN,
  isAllowedEmail,
  normalizeEmail,
  validateNewPassword,
  validateSignup,
} from "./validation";

async function siteUrl(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${host}`;
}

export async function signUp(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  const invalid = validateSignup(email, password, confirm);
  if (invalid) return { error: invalid, email };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${await siteUrl()}/auth/confirm?next=/profile` },
  });

  if (error) {
    // The database trigger rejects non-KMITL emails even if this check is bypassed.
    if (/kmitl|database error/i.test(error.message)) {
      return { error: `ใช้ได้เฉพาะอีเมล @${ALLOWED_EMAIL_DOMAIN} เท่านั้น`, email };
    }
    if (/rate limit/i.test(error.message)) {
      return { error: "ส่งอีเมลบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่", email };
    }
    if (error.code === "user_already_exists") {
      return { error: "อีเมลนี้ได้ลงทะเบียนในระบบแล้ว", email };
    }
    return { error: `สมัครไม่สำเร็จ: ${error.message}`, email };
  }

  // With email confirmation on, Supabase does not return an error for an email
  // that is already registered and confirmed. It returns a user with no identities.
  if (data.user && data.user.identities?.length === 0) {
    return { error: "อีเมลนี้ได้ลงทะเบียนในระบบแล้ว", email };
  }

  return {
    message: `ระบบได้ส่งลิงก์ยืนยันไปยัง ${email} แล้ว กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ`,
    email,
  };
}

export async function signIn(_prev: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));
  const password = String(formData.get("password") ?? "");

  if (!isAllowedEmail(email)) {
    return { error: `ใช้ได้เฉพาะอีเมล @${ALLOWED_EMAIL_DOMAIN} เท่านั้น`, email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "email_not_confirmed") {
      return { error: "ยังไม่ได้ยืนยันอีเมล กรุณากดลิงก์ยืนยันในอีเมลก่อน", email };
    }
    return { error: "อีเมลหรือรหัสผ่านไม่ถูกต้อง", email };
  }

  redirect("/profile");
}

export async function requestPasswordReset(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = normalizeEmail(String(formData.get("email") ?? ""));

  if (!isAllowedEmail(email)) {
    return { error: `ใช้ได้เฉพาะอีเมล @${ALLOWED_EMAIL_DOMAIN} เท่านั้น`, email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteUrl()}/auth/confirm?type=recovery&next=/reset-password`,
  });

  if (error && /rate limit/i.test(error.message)) {
    return { error: "ส่งอีเมลบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่", email };
  }
  if (error) return { error: `ส่งอีเมลไม่สำเร็จ: ${error.message}`, email };

  // Same message whether or not the email exists.
  return {
    message: `หากอีเมล ${email} มีบัญชีอยู่ในระบบ ระบบได้ส่งลิงก์สำหรับตั้งรหัสผ่านใหม่ไปแล้ว กรุณาตรวจสอบอีเมลของท่าน`,
    email,
  };
}

export async function updatePassword(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirmPassword") ?? "");

  const invalid = validateNewPassword(password, confirm);
  if (invalid) return { error: invalid };

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    if (error.code === "same_password") {
      return { error: "รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม" };
    }
    return { error: `เปลี่ยนรหัสผ่านไม่สำเร็จ: ${error.message}` };
  }

  // Sign out so the user logs in again with the new password.
  await supabase.auth.signOut();
  redirect("/login?reset=1");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
