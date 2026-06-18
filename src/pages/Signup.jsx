import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { User, Mail, Lock, ShieldCheck, UserPlus } from "lucide-react";
import Header from "../components/Header";
import { useAuth } from "../context/AuthContext";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fullName || !email || !password || !confirmPassword) {
      toast.error("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    const res = await signup(fullName, email, password);

    if (!res.success) {
      if (res.error === "exists") {
        toast.error("An account with this email already exists!");
      } else {
        toast.error("Failed to create account. Please try again.");
      }
      return;
    }

    toast.success("Account created successfully! Welcome to Roamly.");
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
      {/* Navbar wrapper */}
      <Header />

      {/* Main content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "50px 20px",
        }}
      >
        <div
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "480px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <h2 style={{ fontSize: "28px", fontWeight: "800", margin: 0 }}>
              Create Account
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0, textAlign: "center" }}>
              Join Roamly to discover and plan your next journey
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Full Name */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
              <label style={{ fontSize: "14px", fontWeight: "600" }}>Full Name</label>
              <div style={{ position: "relative", width: "100%" }}>
                <User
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
                  type="text"
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="glass-input"
                  style={{ paddingLeft: "45px" }}
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
              <label style={{ fontSize: "14px", fontWeight: "600" }}>Email Address</label>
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
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-input"
                  style={{ paddingLeft: "45px" }}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
              <label style={{ fontSize: "14px", fontWeight: "600" }}>Password</label>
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
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="glass-input"
                  style={{ paddingLeft: "45px" }}
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
              <label style={{ fontSize: "14px", fontWeight: "600" }}>Confirm Password</label>
              <div style={{ position: "relative", width: "100%" }}>
                <ShieldCheck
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
                  placeholder="Re-enter password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="glass-input"
                  style={{ paddingLeft: "45px" }}
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="glass-btn"
              style={{ width: "100%", marginTop: "10px" }}
            >
              <UserPlus size={18} />
              Create Account
            </button>
          </form>

          {/* Login Link */}
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                fontWeight: "700",
                color: "var(--accent-color)",
              }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;