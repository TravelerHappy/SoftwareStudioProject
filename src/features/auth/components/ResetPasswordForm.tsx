"use client";

import { useActionState } from "react";
import { updatePassword } from "../actions";
import type { AuthFormState } from "../types";
import { MIN_PASSWORD_LENGTH } from "../validation";
import styles from "./auth.module.css";

export function ResetPasswordForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(updatePassword, {});

  return (
    <form action={action} className={styles.form}>
      <label className={styles.label}>
        รหัสผ่านใหม่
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
        ยืนยันรหัสผ่านใหม่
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
        {pending ? "กำลังบันทึก..." : "บันทึกรหัสผ่านใหม่"}
      </button>
    </form>
  );
}
