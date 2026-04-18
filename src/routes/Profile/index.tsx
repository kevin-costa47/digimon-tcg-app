/* eslint-disable @typescript-eslint/no-explicit-any */
import authClient from "../../utils/authClient";
import styles from "./index.module.css";
import Button from "../../components/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { data: session } = authClient.useSession();
  const navigate = useNavigate();

  const [name, setName] = useState(session?.user?.name);
  const [preview, setPreview] = useState<string | null | undefined>(
    session?.user?.image,
  );

  const updateProfile = async () => {
    console.log(session);

    try {
      if (!session) {
        return;
      }

      const { data } = await authClient.updateUser({
        name: name,
        image: preview,
      });

      if (data && data?.status) {
        console.log("User updated successfully:", data);

        navigate("/home");
      }

      // await authClient.changeEmail({
      //   newEmail: email || session?.user?.email,
      //   callbackURL: "/home",
      // });
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  const changeImage = (e) => {
    if (e.target.files[0]) {
      console.log(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className={styles["profileOuterContainer"]}>
      <div className={styles["profileContainer"]}>
        <div className={styles["accountContainer"]}>
          <div>
            <img
              src={preview || "/logo.png"}
              alt={session?.user?.name}
              width={128}
              height={128}
            />
          </div>
          <div className={styles["profileDetailsContainer"]}>
            <div className={styles["inputContainer"]}>
              <strong>Name</strong>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className={styles["inputContainer"]}>
              <strong>Image</strong>
              <input type="file" onChange={changeImage} accept="image/*" />
            </div>
          </div>
        </div>

        <div className={styles["buttonContainer"]}>
          <Button style="secondary">Apagar Conta</Button>
          <Button onClick={() => updateProfile()}>Aplicar Alterações</Button>
        </div>
      </div>
    </div>
  );
}
