import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const register = () => {
    localStorage.setItem("user", "true");
    navigate("/");
  };

  return (
    <div className="auth">
      <h2>Create Account</h2>
      <input placeholder="Name" />
      <input placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button onClick={register}>Register</button>
      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
