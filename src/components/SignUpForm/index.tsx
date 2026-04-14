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
    const name = formData.get("name") as string;
    const password = formData.get("password") as string;
    const email = formData.get("email") as string;

    const { data, error } = await authClient.signUp.email({
      email,
      password,
      name,
      callbackURL: "/home",
    });

    if (error && error?.message) {
      setError(error?.message);
    } else {
      console.log("User created!", data);
    }
  }

  return (
    <div className={styles["loginContainer"]}>
      <h2>Create Account</h2>

      <div className={styles["loginFormContainer"]}>
        <form
          className={styles["formContainer"]}
          onSubmit={(event) => handleSubmit(event)}>
          <div className={styles["formInput"]}>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Insert your Name here"
            />

            <label htmlFor="email">email:</label>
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
            Caso tenha uma conta, pode entrar na sua conta
            <strong onClick={changePage}>aqui</strong>
          </span>

          <div className={styles["loginButtonContainer"]}>
            <button
              className={styles["loginButton"]}
              data-testid="submit-filters"
              type="submit">
              Criar Conta
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
