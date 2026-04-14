import { useEffect } from "react";
import authClient from "../../utils/authClient";
import styles from "./index.module.css";

export default function Profile() {
  const { data: session } = authClient.useSession();

  useEffect(() => {
    console.log(session);
  }, [session]);

  return (
    <div className={styles["profileOuterContainer"]}>
      <div className={styles["profileContainer"]}>
        <div>
          <img
            src={session?.user?.image || "../../public/logo.png"}
            alt={session?.user?.name}
            width={128}
            height={128}
          />
        </div>

        <div className={styles["profileDetailsContainer"]}>
          <div className={styles["inputContainer"]}>
            <strong>Name</strong>
            <input type="text" value={session?.user?.name} />
          </div>
          <div className={styles["inputContainer"]}>
            <strong>Email</strong>
            <input type="email" value={session?.user?.email} />
          </div>
        </div>

        <div className={styles["buttonContainer"]}>
          <button className={styles["buttonApply"]}>Aplicar Alterações</button>
          <button className={styles["buttonDelete"]}>Apagar Conta</button>
        </div>
      </div>
    </div>
  );
}
