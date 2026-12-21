import styles from "./auth.module.css";

export function AuthCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <h1 className={styles.title}>{title}</h1>
        {children}
      </section>
    </main>
  );
}
