/** Only KMITL accounts may sign up. Also enforced in the database (see supabase/migrations). */
export const ALLOWED_EMAIL_DOMAIN = "kmitl.ac.th";
export const MIN_PASSWORD_LENGTH = 8;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function isAllowedEmail(email: string): boolean {
  const normalized = normalizeEmail(email);
  const at = normalized.lastIndexOf("@");
  if (at <= 0) return false;
  return normalized.slice(at + 1) === ALLOWED_EMAIL_DOMAIN;
}

export function validateSignup(email: string, password: string, confirm: string): string | null {
  if (!isAllowedEmail(email)) return `ใช้ได้เฉพาะอีเมล @${ALLOWED_EMAIL_DOMAIN} เท่านั้น`;
  return validateNewPassword(password, confirm);
}

export function validateNewPassword(password: string, confirm: string): string | null {
  if (password.length < MIN_PASSWORD_LENGTH)
    return `รหัสผ่านต้องมีอย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร`;
  if (password !== confirm) return "รหัสผ่านทั้งสองช่องไม่ตรงกัน";
  return null;
}
