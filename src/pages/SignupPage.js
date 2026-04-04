import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    setError("");
    setSuccess("");

    if (name.length < 2 || !email.includes("@") || password.length < 6) {
      setError("Name min 2 chars, valid email, password min 6 chars");
      return;
    }

    // Mock signup
    localStorage.setItem("signup-success", "true");
    setSuccess("Signup successful! Redirecting to login...");
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <div className="page-container">
      <div className="auth-form">
        <h2 className="page-title">Create Account</h2>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <div className="form-group">
          <input 
            className="form-field" 
            placeholder="Full Name" 
            value={name}
            onChange={(e) => setName(e.target.value)} 
          />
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

        <button className="submit-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <p className="nav-link" onClick={() => navigate("/login")}>
          Already have an account? Login
        </p>
      </div>
    </div>
  );
}

export default SignupPage;
