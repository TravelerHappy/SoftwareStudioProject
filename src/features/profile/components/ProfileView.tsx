import { LogoutButton } from "@/features/auth";
import styles from "./profile.module.css";

/** Placeholder profile page. Fields will be added later. */
export function ProfileView({ email }: { email: string }) {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.email}>{email}</span>
        <LogoutButton />
      </header>
    </main>
  );
}
