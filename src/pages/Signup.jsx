import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[@$!%*?&]/.test(password);

  const isPasswordValid =
    hasUpperCase &&
    hasLowerCase &&
    hasNumber &&
    hasSpecialChar &&
    password.length >= 8;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isPasswordValid) return;

    if (password !== confirmPassword) return;

    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 50px",
          background: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              background: "#2563eb",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              fontSize: "20px",
            }}
          >
            📍
          </div>

          <h1
            style={{
              margin: 0,
              color: "#2563eb",
              fontSize: "32px",
              fontWeight: "700",
            }}
          >
            Roamly
          </h1>
        </div>

        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "10px 22px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Login
        </button>
      </nav>

      {/* Signup Card */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "50px 20px",
        }}
      >
        <div
          style={{
            width: "480px",
            background: "#ffffff",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgb(243, 236, 236)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#f7f9fd",
              marginBottom: "10px",
            }}
          >
            Create Account
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "#6b7280",
              marginBottom: "30px",
            }}
          >
            Join Roamly and start planning smarter trips
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                required
                style={styles.input}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                style={styles.input}
              />
            </div>

            <div style={{ marginBottom: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Password
              </label>

              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />

              {password && (
                <div
                  style={{
                    marginTop: "10px",
                    fontSize: "13px",
                    lineHeight: "1.8",
                  }}
                >
                  <div style={{ color: hasUpperCase ? "green" : "red" }}>
                    {hasUpperCase ? "✓" : "✗"} Uppercase Letter
                  </div>

                  <div style={{ color: hasLowerCase ? "green" : "red" }}>
                    {hasLowerCase ? "✓" : "✗"} Lowercase Letter
                  </div>

                  <div style={{ color: hasNumber ? "green" : "red" }}>
                    {hasNumber ? "✓" : "✗"} Number
                  </div>

                  <div style={{ color: hasSpecialChar ? "green" : "red" }}>
                    {hasSpecialChar ? "✓" : "✗"} Special Character
                  </div>

                  <div
                    style={{
                      color:
                        password.length >= 8 ? "green" : "red",
                    }}
                  >
                    {password.length >= 8 ? "✓" : "✗"} Minimum 8 Characters
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: "500",
                }}
              >
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                required
                style={styles.input}
              />

              {confirmPassword &&
                password !== confirmPassword && (
                  <p
                    style={{
                      color: "red",
                      marginTop: "8px",
                      fontSize: "13px",
                    }}
                  >
                    Passwords do not match
                  </p>
                )}

              {confirmPassword &&
                password === confirmPassword && (
                  <p
                    style={{
                      color: "green",
                      marginTop: "8px",
                      fontSize: "13px",
                    }}
                  >
                    ✓ Passwords match
                  </p>
                )}
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "14px",
                background: "#2563eb",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              Create Account
            </button>
          </form>

          <p
            style={{
              textAlign: "center",
              marginTop: "25px",
              color: "#6b7280",
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#2563eb",
                textDecoration: "none",
                fontWeight: "600",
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

const styles = {
  input: {
    width: "100%",
    padding: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    boxSizing: "border-box",
  },
};

export default Signup;