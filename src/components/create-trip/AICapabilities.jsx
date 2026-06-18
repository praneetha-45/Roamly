import React from "react";
import { CloudSun, Flame, Utensils, TrendingUp } from "lucide-react";

function AICapabilities() {
  return (
    <div style={{ width: "100%", marginTop: "35px", display: "flex", flexDirection: "column", gap: "12px" }}>
      <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,0.7)", textShadow: "0 1px 3px rgba(0,0,0,0.4)", textAlign: "center" }}>
        Included AI Capabilities
      </span>
      
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px"
        }}
      >
        {/* Capability 1: Weather Forecast */}
        <div
          className="glass-card"
          style={{
            padding: "20px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-color-card)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--accent-color)" }}>
            <CloudSun size={20} />
            <strong style={{ fontSize: "15px" }}>Weather Forecast</strong>
          </div>
          <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", margin: 0, lineHeight: "1.4" }}>
            Checks live seasonal models for the exact duration of your travel dates.
          </p>
        </div>

        {/* Capability 2: Hidden Gems */}
        <div
          className="glass-card"
          style={{
            padding: "20px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-color-card)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#f59e0b" }}>
            <Flame size={20} />
            <strong style={{ fontSize: "15px" }}>Hidden Gems</strong>
          </div>
          <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", margin: 0, lineHeight: "1.4" }}>
            Discovers secret tourist hotspots and trails curated dynamically by Gemini.
          </p>
        </div>

        {/* Capability 3: Local Food */}
        <div
          className="glass-card"
          style={{
            padding: "20px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-color-card)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#ec4899" }}>
            <Utensils size={20} />
            <strong style={{ fontSize: "15px" }}>Local Food</strong>
          </div>
          <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", margin: 0, lineHeight: "1.4" }}>
            Suggests traditional specialties and street markets tailored to foodies.
          </p>
        </div>

        {/* Capability 4: Budget Optimizer */}
        <div
          className="glass-card"
          style={{
            padding: "20px",
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            background: "var(--bg-card)",
            border: "1px solid var(--border-color-card)"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#3b82f6" }}>
            <TrendingUp size={20} />
            <strong style={{ fontSize: "15px" }}>Budget Optimizer</strong>
          </div>
          <p style={{ fontSize: "12.5px", color: "var(--text-secondary)", margin: 0, lineHeight: "1.4" }}>
            Divides travel, activities, and lodging costs based on selected tier.
          </p>
        </div>

      </div>
    </div>
  );
}

export default AICapabilities;
