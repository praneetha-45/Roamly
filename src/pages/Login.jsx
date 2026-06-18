import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Mail, Lock, LogIn, Sparkles } from "lucide-react";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  // Load remembered email on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem("roamly_remembered_email");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    const res = await login(email, password, rememberMe);

    if (!res.success) {
      if (res.error === "not_found") {
        toast.error("User does not exist. Please create an account.", {
          duration: 2000
        });
        setTimeout(() => {
          navigate("/signup");
        }, 2000);
      } else if (res.error === "wrong_password") {
        toast.error("Incorrect password! Please try again.");
      }
      return;
    }

    toast.success("Welcome back to Roamly!");
    setTimeout(() => {
      navigate("/preferences");
    }, 1000);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      {/* Header with Navigation and Theme Toggler */}
      <Header />

      {/* Main Container */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        {/* Glassmorphic Login Card */}
        <div
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "440px",
            padding: "45px 35px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {/* Top Icon / Header */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "var(--accent-bg-glow)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                border: "1px solid var(--accent-color)",
                color: "var(--accent-color)",
                marginBottom: "8px",
              }}
            >
              <Sparkles size={28} />
            </div>

            <h2 style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>
              Welcome Back
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>
              Login to continue planning your next escape
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Email Input */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
              <label
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "var(--text-primary)",
                }}
              >
                Email Address
              </label>
              <div style={{ position: "relative", width: "100%" }}>
                <Mail
                  size={18}
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--text-secondary)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input"
                  style={{ paddingLeft: "45px" }}
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "8px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  alignItems: "center",
                }}
              >
                <label
                  style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "var(--text-primary)",
                  }}
                >
                  Password
                </label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toast.info("Password recovery is currently disabled.");
                  }}
                  style={{ fontSize: "12px", fontWeight: "600" }}
                >
                  Forgot Password?
                </a>
              </div>
              <div style={{ position: "relative", width: "100%" }}>
                <Lock
                  size={18}
                  style={{
                    position: "absolute",
                    left: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--text-secondary)",
                    pointerEvents: "none",
                  }}
                />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input"
                  style={{ paddingLeft: "45px" }}
                  required
                />
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", alignSelf: "flex-start" }}>
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{
                  width: "16px",
                  height: "16px",
                  cursor: "pointer",
                  accentColor: "var(--accent-color)"
                }}
              />
              <label
                htmlFor="rememberMe"
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  cursor: "pointer",
                  userSelect: "none"
                }}
              >
                Remember Me
              </label>
            </div>

            {/* Login Button */}
            <button type="submit" className="glass-btn" style={{ marginTop: "10px", width: "100%" }}>
              <LogIn size={18} />
              Login
            </button>
          </form>

          {/* Signup Link */}
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                fontWeight: "700",
                color: "var(--accent-color)",
              }}
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;