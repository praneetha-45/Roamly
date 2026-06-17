import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [success, setSuccess] = useState(false);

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

    if (!isPasswordValid) {
      return;
    }

    if (password !== confirmPassword) {
      return;
    }

    setSuccess(true);

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Create Account</h2>

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a secure password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {password && (
              <div style={styles.validationBox}>
                <p style={{ color: hasUpperCase ? "green" : "red" }}>
                  {hasUpperCase ? "✓" : "✗"} Contains an uppercase letter
                </p>

                <p style={{ color: hasLowerCase ? "green" : "red" }}>
                  {hasLowerCase ? "✓" : "✗"} Contains a lowercase letter
                </p>

                <p style={{ color: hasNumber ? "green" : "red" }}>
                  {hasNumber ? "✓" : "✗"} Contains a numeric digit
                </p>

                <p style={{ color: hasSpecialChar ? "green" : "red" }}>
                  {hasSpecialChar ? "✓" : "✗"} Contains a special character
                </p>

                <p
                  style={{
                    color: password.length >= 8 ? "green" : "red",
                  }}
                >
                  {password.length >= 8 ? "✓" : "✗"} Contains at least 8
                  characters
                </p>
              </div>
            )}
          </div>

          <div style={styles.inputGroup}>
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              style={styles.input}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            {confirmPassword && password !== confirmPassword && (
              <p style={styles.error}>
                Password confirmation does not match.
              </p>
            )}

            {confirmPassword &&
              password === confirmPassword &&
              confirmPassword.length > 0 && (
                <p style={styles.success}>
                  ✓ Passwords match successfully.
                </p>
              )}
          </div>

          {success && (
            <p style={styles.accountSuccess}>
              ✓ Account created successfully! Redirecting to login...
            </p>
          )}

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>

        <p style={styles.text}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f7fc",
  },
  card: {
    width: "400px",
    background: "#fff",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    marginBottom: "15px",
  },
  input: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginTop: "5px",
    fontSize: "14px",
    outline: "none",
  },
  validationBox: {
    marginTop: "8px",
    fontSize: "13px",
    lineHeight: "1.6",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    marginTop: "10px",
  },
  text: {
    textAlign: "center",
    marginTop: "15px",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    fontSize: "13px",
    marginTop: "5px",
  },
  success: {
    color: "green",
    fontSize: "13px",
    marginTop: "5px",
  },
  accountSuccess: {
    color: "green",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "10px",
    fontWeight: "500",
  },
};

export default Signup;