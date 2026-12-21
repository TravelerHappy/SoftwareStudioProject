"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn } from "../actions";
import type { AuthFormState } from "../types";
import { ALLOWED_EMAIL_DOMAIN } from "../validation";
import styles from "./auth.module.css";

export function LoginForm({ notice }: { notice?: string }) {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(signIn, {});

  return (
    <form action={action} className={styles.form}>
      {notice && !state.error && <p className={styles.success} role="status">{notice}</p>}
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
      <label className={styles.label}>
        รหัสผ่าน
        <input
          className={styles.input}
          name="password"
          type="password"
          required
          autoComplete="current-password"
        />
      </label>
      <p className={styles.forgot}>
        <Link href="/forgot-password">ลืมรหัสผ่าน?</Link>
      </p>
      {state.error && <p className={styles.error} role="alert">{state.error}</p>}
      <button className={styles.button} type="submit" disabled={pending}>
        {pending ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
      </button>
      <p className={styles.switch}>
        ยังไม่มีบัญชี? <Link href="/signup">สมัครสมาชิก</Link>
      </p>
    </form>
  );
}
