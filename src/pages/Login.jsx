
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Fill demo account details
  const fillDemo = (selectedRole) => {
    setRole(selectedRole);
    setError("");

    if (selectedRole === "manager") {
      setEmail("manager@gmail.com");
      setPassword("manager123");
    } else {
      setEmail("employee@gmail.com");
      setPassword("employee123");
    }
  };

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Manager Login
    if (
      role === "manager" &&
      email === "manager@gmail.com" &&
      password === "manager123"
    ) {
      login({
        email,
        role: "manager",
      });

      navigate("/manager", { replace: true });
      return;
    }

    // Employee Login
    if (
      role === "employee" &&
      email === "employee@gmail.com" &&
      password === "employee123"
    ) {
      login({
        email,
        role: "employee",
        employeeId: 1,
        employeeName: "Rahul Sharma",
      });

      navigate("/employee", { replace: true });
      return;
    }

    setError("Invalid email or password. Please try again.");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Brand */}
        <div className="login-brand">
          <div className="login-brand-icon">C</div>
          <span>
            Crystal <strong>People</strong>
          </span>
        </div>

        {/* Heading */}
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Sign in to access your performance dashboard.</p>
        </div>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleLogin}>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Login As</label>

            <select
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setError("");
              }}
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button type="submit" className="login-btn">
            Sign In
          </button>

        </form>

        {/* Demo Credentials */}
        <div className="demo-section">

          <div className="demo-heading">
            <h3>Demo Credentials</h3>
            <span>For evaluation</span>
          </div>

          <div className="demo-cards">

            {/* Manager Account */}
            <div className="demo-card">
              <div>
                <div className="demo-role-header">
                  <div className="demo-role-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="7" width="18" height="14" rx="2" />
                      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <path d="M3 12h18M10 12v2h4v-2" />
                    </svg>
                  </div>

                  <h4>Manager Account</h4>
                </div>

                <p>manager@gmail.com</p>
                <p>manager123</p>
              </div>

              <button
                type="button"
                onClick={() => fillDemo("manager")}
              >
                Use Account
              </button>
            </div>

            {/* Employee Account */}
            <div className="demo-card">
              <div>
                <div className="demo-role-header">
                  <div className="demo-role-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                    </svg>
                  </div>

                  <h4>Employee Account</h4>
                </div>

                <p>employee@gmail.com</p>
                <p>employee123</p>
              </div>

              <button
                type="button"
                onClick={() => fillDemo("employee")}
              >
                Use Account
              </button>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="login-footer">
          © 2026 Crystal People Lite
        </div>

      </div>
    </div>
  );
}

export default Login;
