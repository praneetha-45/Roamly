import { useNavigate, useLocation } from "react-router-dom";
import { Sun, Moon, Compass, LogOut } from "lucide-react";
import toast from "react-hot-toast";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/roamly.png";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toggleTheme, isDark } = useTheme();
  const { isAuthenticated, logout } = useAuth();

  const isAuthPage = location.pathname === "/login" || location.pathname === "/signup";

  const handleLogoutClick = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate("/");
  };

  return (
    <nav
      className="glass-panel"
      style={{
        height: "80px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 40px",
        margin: "15px 25px 0 25px",
        borderBottom: "1px solid var(--border-color)",
        position: "sticky",
        top: "15px",
        zIndex: 100,
      }}
    >
      {/* Logo Section */}
      <div
        onClick={() => navigate("/")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          cursor: "pointer",
        }}
      >
        <img
          src={logo}
          alt="Roamly Logo"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid var(--accent-color)",
          }}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
        
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Compass className="icon" style={{ color: "var(--accent-color)", width: "26px", height: "26px" }} />
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "800",
              margin: 0,
              letterSpacing: "-0.5px",
              background: "var(--accent-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Roamly
          </h1>
        </div>
      </div>

      {/* Navigation and Controls */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        
        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          style={{
            background: "var(--bg-button)",
            border: "1px solid var(--border-color)",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            color: "var(--text-primary)",
            transition: "all 0.2s ease",
            marginRight: "8px"
          }}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Dynamic Navigation Links based on Auth */}
        {isAuthenticated ? (
          <>
            <button
              onClick={() => navigate("/dashboard")}
              style={{
                padding: "8px 12px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "14px",
                color: location.pathname === "/dashboard" ? "var(--accent-color)" : "var(--text-primary)",
                fontWeight: location.pathname === "/dashboard" ? "700" : "600",
                transition: "color 0.2s ease"
              }}
            >
              Dashboard
            </button>
            <button
              onClick={() => navigate("/favorites")}
              style={{
                padding: "8px 12px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "14px",
                color: location.pathname === "/favorites" ? "var(--accent-color)" : "var(--text-primary)",
                fontWeight: location.pathname === "/favorites" ? "700" : "600",
                transition: "color 0.2s ease"
              }}
            >
              Favorites
            </button>
            <button
              onClick={() => navigate("/my-trips")}
              style={{
                padding: "8px 12px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "14px",
                color: location.pathname === "/my-trips" ? "var(--accent-color)" : "var(--text-primary)",
                fontWeight: location.pathname === "/my-trips" ? "700" : "600",
                transition: "color 0.2s ease"
              }}
            >
              My Trips
            </button>
            <button
              onClick={() => navigate("/profile")}
              style={{
                padding: "8px 12px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "14px",
                color: location.pathname === "/profile" ? "var(--accent-color)" : "var(--text-primary)",
                fontWeight: location.pathname === "/profile" ? "700" : "600",
                transition: "color 0.2s ease",
                marginRight: "8px"
              }}
            >
              Profile
            </button>
            <button
              onClick={handleLogoutClick}
              className="glass-btn-secondary"
              style={{ 
                padding: "8px 16px", 
                borderRadius: "10px", 
                fontSize: "13px", 
                display: "flex", 
                alignItems: "center", 
                gap: "6px",
                borderColor: "rgba(239, 68, 68, 0.4)",
                color: "#ef4444",
                background: "rgba(239, 68, 68, 0.05)"
              }}
            >
              <LogOut size={15} />
              Logout
            </button>
          </>
        ) : (
          <>
            {isAuthPage ? (
              <button
                onClick={() => navigate("/")}
                className="glass-btn-secondary"
                style={{ padding: "8px 20px", borderRadius: "10px", fontSize: "14px" }}
              >
                Home
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="glass-btn-secondary"
                  style={{ padding: "8px 20px", borderRadius: "10px", fontSize: "14px" }}
                >
                  Login
                </button>
                <button
                  onClick={() => navigate("/signup")}
                  className="glass-btn"
                  style={{ padding: "8px 20px", borderRadius: "10px", fontSize: "14px" }}
                >
                  Sign Up
                </button>
              </>
            )}
          </>
        )}
      </div>
    </nav>
  );
}

export default Header;