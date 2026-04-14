import { useCallback, useState } from "react";
import LoginForm from "../../components/LoginForm";
import SignUpForm from "../../components/SignUpForm";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  console.log(isLogin);

  const changePage = useCallback(() => {
    setIsLogin((prevIsLogin) => !prevIsLogin);
  }, []);

  return (
    <>
      {isLogin ? (
        <LoginForm changePage={changePage} />
      ) : (
        <SignUpForm changePage={changePage} />
      )}
    </>
  );
}
