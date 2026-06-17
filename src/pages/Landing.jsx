import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Landing() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);

  const places = [
    {
      name: "Paris, France 🇫🇷",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Tokyo, Japan 🇯🇵",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Dubai, UAE 🇦🇪",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "New York, USA 🇺🇸",
      image:
        "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Rome, Italy 🇮🇹",
      image:
        "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "London, UK 🇬🇧",
      image:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Bali, Indonesia 🇮🇩",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Maldives 🇲🇻",
      image:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Santorini, Greece 🇬🇷",
      image:
        "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Sydney, Australia 🇦🇺",
      image:
        "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1600&q=80",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode
          ? "linear-gradient(135deg,#020617,#0f172a,#1e293b)"
          : "linear-gradient(135deg,#f8fafc,#dbeafe,#f1f5f9)",
      }}
    >
      {/* Navbar */}
<nav
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 40px",
    background: darkMode
      ? "rgba(15,23,42,0.85)"
      : "rgba(255,255,255,0.75)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    borderBottom: darkMode
      ? "1px solid rgba(255,255,255,0.1)"
      : "1px solid rgba(0,0,0,0.05)",
  }}
>
  {/* Professional Logo */}
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: "15px",
    }}
  >
    <div
      style={{
        width: "80px",
        height: "80px",
        borderRadius: "50%",
        background:
          "linear-gradient(135deg,#2563eb,#3b82f6,#60a5fa)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "38px",
        boxShadow: "0 8px 25px rgba(37,99,235,0.4)",
      }}
    >
      📍
    </div>

    <div>
      <h1
        style={{
          margin: 0,
          fontSize: "42px",
          fontWeight: "800",
          color: darkMode ? "#ffffff" : "#111827",
          lineHeight: 1,
          letterSpacing: "-1px",
        }}
      >
        Roamly
      </h1>

      <p
        style={{
          margin: 0,
          fontSize: "13px",
          color: darkMode ? "#94a3b8" : "#64748b",
          letterSpacing: "2px",
          fontWeight: "600",
        }}
      >
        AI TRAVEL PLANNER
      </p>
    </div>
  </div>

  {/* Buttons */}
  <div
    style={{
      display: "flex",
      gap: "12px",
      alignItems: "center",
    }}
  >
    <button
      onClick={() => setDarkMode(!darkMode)}
      style={{
        padding: "12px 18px",
        borderRadius: "12px",
        border: "none",
        cursor: "pointer",
        fontWeight: "bold",
        background: darkMode ? "#334155" : "#e2e8f0",
        color: darkMode ? "white" : "#111827",
      }}
    >
      {darkMode ? "☀ Light" : "🌙 Dark"}
    </button>

    <button
      onClick={() => navigate("/login")}
      style={{
        padding: "12px 24px",
        borderRadius: "12px",
        border: "1px solid #2563eb",
        background: "white",
        color: "#2563eb",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      Login
    </button>

    <button
      onClick={() => navigate("/signup")}
      style={{
        padding: "12px 24px",
        borderRadius: "12px",
        border: "none",
        background: "#2563eb",
        color: "white",
        cursor: "pointer",
        fontWeight: "bold",
      }}
    >
      Sign Up
    </button>
  </div>
</nav>

      {/* Destination Cards */}
      <div
        style={{
          width: "90%",
          margin: "auto",
          paddingTop: "40px",
          paddingBottom: "80px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(420px,1fr))",
          gap: "35px",
        }}
      >
        {places.map((place, index) => (
          <div
            key={index}
            onClick={() => navigate("/login")}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform =
                "translateY(-10px) scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform =
                "translateY(0px) scale(1)";
            }}
            style={{
              cursor: "pointer",
              overflow: "hidden",
              borderRadius: "30px",
              background: darkMode
                ? "rgba(255,255,255,0.08)"
                : "rgba(255,255,255,0.45)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              border: darkMode
                ? "1px solid rgba(255,255,255,0.15)"
                : "1px solid rgba(255,255,255,0.6)",
              boxShadow: darkMode
                ? "0 8px 32px rgba(0,0,0,0.35)"
                : "0 8px 32px rgba(31,38,135,0.15)",
              transition: "all 0.3s ease",
            }}
          >
            <img
              src={place.image}
              alt={place.name}
              style={{
                width: "100%",
                height: "320px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px" }}>
              <h3
                style={{
                  color: darkMode ? "#ffffff" : "#111827",
                  fontSize: "24px",
                  margin: 0,
                }}
              >
                {place.name}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer
        style={{
          textAlign: "center",
          padding: "25px",
          color: darkMode ? "#cbd5e1" : "#374151",
        }}
      >
        © 2026 Roamly • AI Powered Travel Planning Platform ✈
      </footer>
    </div>
  );
}

export default Landing;