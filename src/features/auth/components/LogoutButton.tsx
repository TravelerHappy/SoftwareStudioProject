import { signOut } from "../actions";
import styles from "./auth.module.css";

export function LogoutButton() {
  return (
    <form action={signOut}>
      <button className={styles.secondaryButton} type="submit">
        ออกจากระบบ
      </button>
    </form>
  );
}
