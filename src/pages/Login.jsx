
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Building2,
} from "lucide-react";

import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    // Demo credentials
    if (
      email.trim().toLowerCase() === "admin@procureflow.com" &&
      password === "Admin@123"
    ) {
      sessionStorage.setItem("procureflow_logged_in", "true");

      if (rememberMe) {
        localStorage.setItem("procureflow_remembered_email", email);
      } else {
        localStorage.removeItem("procureflow_remembered_email");
      }

      navigate("/", { replace: true });
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-brand-panel">
        <div className="login-brand">
          <Building2 size={32} />
          <h2>ProcureFlow</h2>
        </div>

        <div className="login-brand-content">
          <h1>Smart Procurement Management</h1>

          <p>
            Manage suppliers, purchase requests, purchase orders
            and inventory from one centralized platform.
          </p>
        </div>

        <div className="login-brand-footer">
          © 2026 ProcureFlow. All rights reserved.
        </div>
      </div>

      <div className="login-form-panel">
        <form className="login-form" onSubmit={handleLogin}>

          <div className="login-heading">
            <h1>Welcome Back!</h1>
            <p>Sign in to access your procurement dashboard.</p>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <div className="login-input-group">
            <label>Email Address</label>

            <div className="login-input-wrapper">
              <Mail size={19} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="login-input-group">
            <label>Password</label>

            <div className="login-input-wrapper">
              <LockKeyhole size={19} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
          </div>

          <button type="submit" className="login-submit-btn">
            Sign In
          </button>

          <p className="login-demo-info">
            Demo Email: admin@procureflow.com
            <br />
            Demo Password: Admin@123
          </p>

        </form>
      </div>

    </div>
  );
}

export default Login;
