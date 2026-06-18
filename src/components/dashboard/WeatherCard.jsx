import React from "react";
import { CloudSun } from "lucide-react";

// Helper for weather icons/emojis based on condition group
const getWeatherEmoji = (group) => {
  const lower = (group || "").toLowerCase();
  if (lower.includes("clear") || lower.includes("sun")) return "☀️";
  if (lower.includes("cloud") || lower.includes("mist") || lower.includes("fog")) return "☁️";
  if (lower.includes("rain") || lower.includes("drizzle") || lower.includes("shower")) return "🌧️";
  if (lower.includes("snow") || lower.includes("ice")) return "❄️";
  if (lower.includes("storm") || lower.includes("thunder")) return "⛈️";
  return "🌤️";
};

function WeatherCard({ weatherForecast = [] }) {
  return (
    <div
      className="glass-card"
      style={{
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        textAlign: "left",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px" }}>
        <CloudSun size={22} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "18px", fontWeight: "800", margin: 0, color: "var(--text-primary)", fontFamily: "var(--heading)" }}>
          Weather Forecast
        </h2>
      </div>

      {/* Daily Weather List - Horizontally styled columns */}
      <div 
        style={{ 
          display: "flex", 
          gap: "12px", 
          width: "100%", 
          overflowX: "auto", 
          paddingBottom: "5px",
          scrollbarWidth: "thin"
        }}
      >
        {weatherForecast.length > 0 ? (
          weatherForecast.map((w, idx) => (
            <div 
              key={idx}
              style={{ 
                flex: "1 1 0px",
                minWidth: "90px",
                display: "flex", 
                flexDirection: "column", 
                alignItems: "center", 
                padding: "16px 12px", 
                background: "var(--bg-primary)", 
                borderRadius: "16px", 
                border: "1px solid var(--border-color)",
                textAlign: "center",
                gap: "8px",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-color)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-secondary)" }}>
                Day {idx + 1}
              </span>
              
              <span style={{ fontSize: "28px", margin: "4px 0" }}>
                {getWeatherEmoji(w.conditionGroup)}
              </span>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span style={{ fontSize: "16px", fontWeight: "800", color: "var(--text-primary)" }}>
                  {w.temp}
                </span>
                <span style={{ fontSize: "11px", color: "var(--text-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", width: "100%", display: "block" }}>
                  {w.cond}
                </span>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: "var(--text-secondary)", fontSize: "14px", width: "100%", textAlign: "center", padding: "20px 0" }}>
            No weather forecast available.
          </p>
        )}
      </div>
    </div>
  );
}

export default WeatherCard;
