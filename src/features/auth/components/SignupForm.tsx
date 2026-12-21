"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUp } from "../actions";
import type { AuthFormState } from "../types";
import { ALLOWED_EMAIL_DOMAIN, MIN_PASSWORD_LENGTH } from "../validation";
import styles from "./auth.module.css";

export function SignupForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(signUp, {});

  if (state.message) {
    return (
      <div>
        <p className={styles.success} role="status">{state.message}</p>
        <p className={styles.switch}>
          ยืนยันแล้ว? <Link href="/login">เข้าสู่ระบบ</Link>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className={styles.form}>
      <label className={styles.label}>
        อีเมล KMITL
        <input
          className={styles.input}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={`รหัสนักศึกษา@${ALLOWED_EMAIL_DOMAIN}`}
          pattern={`.+@${ALLOWED_EMAIL_DOMAIN.replace(/\./g, "\\.")}`}
          title={`ใช้ได้เฉพาะอีเมล @${ALLOWED_EMAIL_DOMAIN}`}
          defaultValue={state.email}
        />
      </label>
      <label className={styles.label}>
        รหัสผ่าน
        <input
          className={styles.input}
          name="password"
          type="password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          autoComplete="new-password"
        />
      </label>
      <label className={styles.label}>
        ยืนยันรหัสผ่าน
        <input
          className={styles.input}
          name="confirmPassword"
          type="password"
          required
          minLength={MIN_PASSWORD_LENGTH}
          autoComplete="new-password"
        />
      </label>
      {state.error && <p className={styles.error} role="alert">{state.error}</p>}
      <button className={styles.button} type="submit" disabled={pending}>
        {pending ? "กำลังสมัคร..." : "สมัครสมาชิก"}
      </button>
      <p className={styles.switch}>
        มีบัญชีแล้ว? <Link href="/login">เข้าสู่ระบบ</Link>
      </p>
    </form>
  );
}
