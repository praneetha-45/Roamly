import React from "react";
import { Flame } from "lucide-react";

function HiddenGemsCard({ cities = [] }) {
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
        <Flame size={24} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Hidden Gems (Grouped by City)</h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {cities.map((city, cIdx) => (
          <div key={cIdx} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* City Subheader */}
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#f59e0b", margin: "0 0 4px 0", letterSpacing: "0.5px", textTransform: "uppercase" }}>
              🌇 {city.name}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {(city.gems || []).map((gem, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: "16px",
                    background: "var(--bg-primary)",
                    padding: "16px",
                    borderRadius: "16px",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "900",
                      flexShrink: 0,
                    }}
                  >
                    ✦
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "16px" }}>{gem.name}</strong>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>{gem.desc || gem.description}</span>
                  </div>
                </div>
              ))}
              {(city.gems || []).length === 0 && (
                <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>No hidden gems listed for this city.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HiddenGemsCard;
