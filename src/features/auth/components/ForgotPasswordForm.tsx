"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset } from "../actions";
import type { AuthFormState } from "../types";
import { ALLOWED_EMAIL_DOMAIN } from "../validation";
import styles from "./auth.module.css";

export function ForgotPasswordForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(
    requestPasswordReset,
    {},
  );

  if (state.message) {
    return (
      <div>
        <p className={styles.success} role="status">{state.message}</p>
        <p className={styles.switch}>
          <Link href="/login">กลับไปหน้าเข้าสู่ระบบ</Link>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className={styles.form}>
      {notice && !state.error && <p className={styles.error} role="alert">{notice}</p>}
      <p className={styles.hint}>กรอกอีเมลที่ใช้สมัคร ระบบจะส่งลิงก์สำหรับตั้งรหัสผ่านใหม่ไปให้</p>
      <label className={styles.label}>
        อีเมล KMITL
        <input
          className={styles.input}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={`รหัสนักศึกษา@${ALLOWED_EMAIL_DOMAIN}`}
          defaultValue={state.email}
        />
      </label>
      {state.error && <p className={styles.error} role="alert">{state.error}</p>}
      <button className={styles.button} type="submit" disabled={pending}>
        {pending ? "กำลังส่ง..." : "ส่งลิงก์ตั้งรหัสผ่านใหม่"}
      </button>
      <p className={styles.switch}>
        <Link href="/login">กลับไปหน้าเข้าสู่ระบบ</Link>
      </p>
    </form>
  );
}
