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
        <CloudSun size={24} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Weather Forecast</h2>
      </div>

      {/* Daily Weather List with Scroll */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "300px", overflowY: "auto", paddingRight: "5px" }}>
        {weatherForecast.length > 0 ? (
          weatherForecast.map((w, idx) => (
            <div 
              key={idx}
              style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center", 
                padding: "12px 16px", 
                background: "var(--bg-primary)", 
                borderRadius: "12px", 
                border: "1px solid var(--border-color)"
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: "14px", fontWeight: "700" }}>{w.dayName}</span>
                <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{w.formattedDate}</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "22px" }}>{getWeatherEmoji(w.conditionGroup)}</span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                  <span style={{ fontSize: "16px", fontWeight: "800" }}>{w.temp}</span>
                  <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{w.cond}</span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: "11px", color: "var(--text-muted)", gap: "2px" }}>
                <span>💧 Hum: {w.humidity}</span>
                <span>💨 Wind: {w.wind}</span>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>No weather forecast available.</p>
        )}
      </div>
    </div>
  );
}

export default WeatherCard;
