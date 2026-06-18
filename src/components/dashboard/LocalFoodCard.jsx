import React from "react";
import { Utensils } from "lucide-react";

function LocalFoodCard({ cities = [] }) {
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
        <Utensils size={24} style={{ color: "var(--accent-color)" }} />
        <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Must Try Foods (Grouped by City)</h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        {cities.map((city, cIdx) => (
          <div key={cIdx} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* City Subheader */}
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "#ec4899", margin: "0 0 4px 0", letterSpacing: "0.5px", textTransform: "uppercase" }}>
              🌇 {city.name}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {(city.foods || []).map((food, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "var(--bg-primary)",
                    padding: "16px",
                    borderRadius: "16px",
                    border: "1px solid var(--border-color)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <strong style={{ fontSize: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>🍜</span>
                    {food.name}
                  </strong>
                  <span style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>{food.desc || food.description}</span>
                </div>
              ))}
              {(city.foods || []).length === 0 && (
                <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>No foods listed for this city.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LocalFoodCard;
