import { useState, type FormEvent } from "react";
import { authClient } from "../../utils/authClient";
import styles from "./index.module.css";

export default function AccountForm({
  changePage,
}: {
  changePage: () => void;
}) {
  const [error, setError] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("email") as string;
    const password = formData.get("password") as string;

    await authClient.signIn
      .email({
        email: name,
        password,
        callbackURL: "/home",
      })
      .then((res) => {
        console.log(res);
        if (res.error && res.error?.message) {
          setError(res.error?.message);
        }
      })
      .catch((err) => console.log(err));
  }

  return (
    <div className={styles["loginContainer"]} data-testid="login-form">
      <h2>Log In Account</h2>

      <div className={styles["loginFormContainer"]}>
        <form
          className={styles["formContainer"]}
          onSubmit={(event) => handleSubmit(event)}>
          <div className={styles["formInput"]}>
            <label htmlFor="name">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Insert Email here"
            />

            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Insert Password here"
            />
          </div>

          {error && <span className={styles["errorMessage"]}>{error}</span>}

          <span className={styles["createAccountText"]}>
            Caso não tenha uma conta, clique em
            <strong onClick={changePage}>criar conta</strong>
          </span>

          <div className={styles["loginButtonContainer"]}>
            <button
              className={styles["loginButton"]}
              data-testid="login-button"
              type="submit">
              Entrar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
