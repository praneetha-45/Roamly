import React from "react";
import { TrendingUp, Plane, Train, Car } from "lucide-react";

// Helper for transport icons
const getTransportIcon = (mode = "") => {
  const lower = mode.toLowerCase();
  if (lower.includes("flight") || lower.includes("plane") || lower.includes("air")) return Plane;
  if (lower.includes("train") || lower.includes("rail") || lower.includes("metro")) return Train;
  return Car; // fallback
};

function TransportationCard({ transportList = [] }) {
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
        <TrendingUp size={24} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Transport Recommendations</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
        {transportList.map((t, idx) => {
          const IconComponent = getTransportIcon(t.mode);
          return (
            <div
              key={idx}
              style={{
                background: "var(--bg-primary)",
                padding: "16px",
                borderRadius: "16px",
                border: "1px solid var(--border-color)",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: "var(--accent-bg-glow)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    color: "var(--accent-color)",
                  }}
                >
                  <IconComponent size={18} />
                </div>
                <span style={{ fontSize: "11px", padding: "3px 8px", borderRadius: "10px", background: "var(--bg-button)", color: "var(--accent-color)", fontWeight: "700" }}>
                  {t.speed || "Recommended"}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <strong style={{ fontSize: "16px" }}>{t.mode}</strong>
                <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Duration: {t.time || t.duration || "Flexible"}</span>
              </div>

              <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "8px", marginTop: "2px", fontWeight: "800", fontSize: "16px", color: "var(--accent-color)" }}>
                Est: {t.cost || t.price || "N/A"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TransportationCard;
