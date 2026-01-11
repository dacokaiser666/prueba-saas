import Link from "next/link";
import { User } from "@/store/usersSlice";
import styles from "./UserCard.module.css";

interface Props {
  user: User;
}

export default function UserCard({ user }: Props) {
  return (
    <Link href={`/users/${user.id}`} className={styles.link}>
      <article className={styles.card}>
        <h3 className={styles.name}>{user.name}</h3>

        <p className={styles.text}>
          <strong>Email:</strong> {user.email}
        </p>

        <p className={styles.text}>
          <strong>Empresa:</strong> {user.company.name}
        </p>
      </article>
    </Link>
  );
}
