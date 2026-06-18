import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  PlaneTakeoff, 
  Briefcase, 
  Heart, 
  User, 
  ShieldAlert, 
  LogOut, 
  Bot, 
  Compass,
  MessageSquare
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

function Sidebar({ currentActive = "dashboard" }) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully.");
    navigate("/");
  };

  const handleAdminClick = () => {
    toast.error("Admin privileges required. Access denied.");
  };

  const handleAskAssistant = () => {
    toast.success("AI Assistant is ready! Type a question in your chat or results view.");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { id: "plan", label: "Plan New Trip", icon: PlaneTakeoff, path: "/create-trip" },
    { id: "trips", label: "My Trips", icon: Briefcase, path: "/my-trips" },
    { id: "favorites", label: "Favorites", icon: Heart, path: "/favorites" },
    { id: "profile", label: "Profile", icon: User, path: "/profile" },
  ];

  return (
    <div
      className="glass-panel"
      style={{
        width: "280px",
        height: "calc(100vh - 30px)",
        position: "sticky",
        top: "15px",
        left: "15px",
        margin: "15px 0 15px 15px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "30px 20px",
        boxSizing: "border-box",
        border: "1px solid var(--border-color)",
        zIndex: 50,
        flexShrink: 0,
        boxShadow: "var(--shadow-lg)"
      }}
    >
      {/* Brand Logo Header */}
      <div 
        onClick={() => navigate("/")}
        style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "10px", 
          cursor: "pointer", 
          paddingBottom: "25px",
          borderBottom: "1px solid var(--border-color)",
          marginBottom: "20px"
        }}
      >
        <Compass style={{ color: "var(--accent-color)", width: "32px", height: "32px" }} />
        <div style={{ textAlign: "left" }}>
          <h2 style={{ fontSize: "22px", fontWeight: "900", margin: 0, letterSpacing: "-0.5px", background: "var(--accent-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Roamly
          </h2>
          <span style={{ fontSize: "11px", color: "var(--text-muted)", display: "block", marginTop: "-2px" }}>Smart Travel Planner</span>
        </div>
      </div>

      {/* Main Navigation Links */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px", flex: 1 }}>
        {navItems.map((item) => {
          const isActive = currentActive === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "14px 16px",
                border: "none",
                borderRadius: "14px",
                background: isActive ? "var(--accent-gradient)" : "transparent",
                color: isActive ? "var(--text-inverse)" : "var(--text-secondary)",
                cursor: "pointer",
                fontWeight: isActive ? "700" : "600",
                fontSize: "14px",
                width: "100%",
                textAlign: "left",
                transition: "all 0.2s ease",
                boxShadow: isActive ? "0 4px 12px var(--accent-bg-glow)" : "none"
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "var(--bg-button)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--text-secondary)";
                }
              }}
            >
              <Icon size={18} />
              {item.label}
            </button>
          );
        })}

        {/* Mock Admin Panel link */}
        <button
          onClick={handleAdminClick}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "14px 16px",
            border: "none",
            borderRadius: "14px",
            background: "transparent",
            color: "var(--text-secondary)",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            width: "100%",
            textAlign: "left",
            transition: "all 0.2s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--bg-button)";
            e.currentTarget.style.color = "var(--text-primary)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
            e.currentTarget.style.color = "var(--text-secondary)";
          }}
        >
          <ShieldAlert size={18} />
          Admin Panel
        </button>

        {/* Logout Link */}
        <button
          onClick={handleLogout}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "14px 16px",
            border: "none",
            borderRadius: "14px",
            background: "transparent",
            color: "#ef4444",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
            width: "100%",
            textAlign: "left",
            transition: "all 0.2s ease",
            marginTop: "auto"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(239, 68, 68, 0.08)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Robot AI Assistant Card */}
      <div
        className="glass-card"
        style={{
          marginTop: "20px",
          padding: "20px 16px",
          background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.15) 100%)",
          border: "1px solid rgba(168, 85, 247, 0.25)",
          borderRadius: "16px",
          position: "relative",
          textAlign: "left",
          overflow: "hidden"
        }}
      >
        {/* Floating robot graphic glow */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
          <Bot size={20} style={{ color: "var(--accent-color)" }} />
          <strong style={{ fontSize: "13px", fontWeight: "800", color: "var(--text-primary)" }}>
            AI Travel Assistant
          </strong>
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-secondary)", margin: "0 0 14px 0", lineHeight: "1.4" }}>
          Need help planning your next adventure? I'm here!
        </p>
        <button
          onClick={handleAskAssistant}
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: "10px",
            background: "var(--accent-gradient)",
            border: "none",
            color: "var(--text-inverse)",
            fontSize: "11px",
            fontWeight: "800",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
            boxShadow: "0 4px 10px rgba(129, 140, 248, 0.2)"
          }}
        >
          <MessageSquare size={12} />
          Ask Roamly
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
