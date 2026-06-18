import React from "react";
import { Compass, Info } from "lucide-react";

function SelectedCitiesCard({ cities = [] }) {
  return (
    <div
      className="glass-card"
      style={{
        padding: "30px",
        textAlign: "left",
        display: "flex",
        flexDirection: "column",
        gap: "20px"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px" }}>
        <Compass size={24} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Selected Cities & AI Reasoning</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        {cities.map((city, idx) => (
          <div
            key={idx}
            style={{
              background: "var(--bg-primary)",
              padding: "20px",
              borderRadius: "18px",
              border: "1px solid var(--border-color)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              position: "relative",
              overflow: "hidden"
            }}
          >
            {/* Header badge */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-primary)" }}>
                📍 {city.name}
              </span>
              <span style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "10px", background: "var(--accent-bg-glow)", color: "var(--accent-color)", fontWeight: "800" }}>
                City 0{idx + 1}
              </span>
            </div>

            {/* AI Explanation reasoning */}
            <div 
              style={{ 
                background: "rgba(255,255,255,0.02)", 
                padding: "12px 14px", 
                borderRadius: "10px", 
                borderLeft: "3px solid var(--accent-color)",
                fontSize: "13.5px",
                lineHeight: "1.5",
                color: "var(--text-secondary)",
                display: "flex",
                gap: "8px",
                alignItems: "flex-start"
              }}
            >
              <Info size={16} style={{ color: "var(--accent-color)", flexShrink: 0, marginTop: "2px" }} />
              <span>{city.reasoning || `${city.name} matches your travel pace and budget tier preferences.`}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectedCitiesCard;
