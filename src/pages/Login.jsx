import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const login = () => {
    localStorage.setItem("user", "true");
    navigate("/");
  };

  return (
    <div className="auth">
      <h2>Login</h2>
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button onClick={login}>Login</button>
      <p>
        New user? <Link to="/register-user">Create Account</Link>
      </p>
    </div>
  );
}
