import React from "react";
import { MapPin, Users, Calendar, Wallet } from "lucide-react";

function DashboardSummary({ from, to, travellers, startDate, endDate, budget, days }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: "10px 24px",
        display: "flex",
        gap: "24px",
        flexWrap: "wrap",
        alignItems: "center",
        fontSize: "14px",
        border: "1px solid var(--border-color)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <MapPin size={16} style={{ color: "var(--accent-color)" }} />
        <strong>{from}</strong> → <strong>{to}</strong>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <Users size={16} style={{ color: "var(--accent-color)" }} />
        <span>{travellers}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <Calendar size={16} style={{ color: "var(--accent-color)" }} />
        <span>
          {startDate} to {endDate} ({days})
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <Wallet size={16} style={{ color: "var(--accent-color)" }} />
        <span>{budget}</span>
      </div>
    </div>
  );
}

export default DashboardSummary;
