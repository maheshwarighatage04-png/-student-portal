import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    // 🔥 ADMIN CHECK (HARDCODED)
    if (email === "admin@gmail.com" && password === "admin") {
      localStorage.setItem("userRole", "admin");
      navigate("/admin");
      return;
    }

    // Mock regular login (no backend needed)
    if (email.includes("@") && password.length >= 3) {
      localStorage.setItem("token", "mock-login-success");
      localStorage.setItem("userRole", "student");
      navigate("/application");
    } else {
      setError("Please use a valid email and password (min 3 chars)");
    }
  };


  return (
    <div className="page-container">
      <div className="auth-form">
        <h2 className="page-title">Login</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="form-group">
          <input 
            className="form-field" 
            type="email"
            placeholder="Email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
          />
          <input 
            className="form-field" 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
          />
        </div>

        <button className="submit-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="nav-link" onClick={() => navigate("/signup")}>
          Don't have an account? Go to Signup
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
