"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { AuthFormState } from "./types";
import { ALLOWED_EMAIL_DOMAIN, isAllowedEmail, normalizeEmail, validateSignup } from "./validation";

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
  const { error } = await supabase.auth.signUp({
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
    return { error: `สมัครไม่สำเร็จ: ${error.message}`, email };
  }

  return {
    message: `ส่งลิงก์ยืนยันไปที่ ${email} แล้ว กรุณากดลิงก์ในอีเมลก่อนเข้าสู่ระบบ`,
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

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
