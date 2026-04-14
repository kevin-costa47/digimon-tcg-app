import "./index.module.css";
import { Link } from "react-router-dom";
import { authClient } from "../../utils/authClient";
import styles from "./index.module.css";

export default function Header() {
  const { data: session } = authClient.useSession();

  return (
    <div className={styles["headerContainer"]}>
      <h2 data-testid="header-title">Digimon React App</h2>
      <nav className={styles["navContainer"]}>
        <div className={styles["navCol"]}>
          <Link to="/">Home</Link>
          <Link to="/list">List</Link>
        </div>

        <div>
          {session ? (
            <div className={styles["navCol"]}>
              <Link to="/profile">Profile</Link>
              <span onClick={() => authClient.signOut()}>Log Out</span>
            </div>
          ) : (
            <Link to="/signup">Sign Up</Link>
          )}
        </div>
      </nav>
    </div>
  );
}
