import React from "react";
import { Compass, Heart, Eye } from "lucide-react";

function DashboardHero({ to, heroImage, isFav, onToggleFavorite, onViewItinerary }) {
  return (
    <div
      className="glass-panel"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "var(--shadow-lg)",
        border: "1px solid var(--border-color)",
      }}
    >
      {/* Hero text */}
      <div
        style={{
          padding: "45px",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "18px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "var(--accent-bg-glow)",
              padding: "6px 12px",
              borderRadius: "20px",
              border: "1px solid var(--accent-color)",
              color: "var(--accent-color)",
              fontSize: "12px",
              fontWeight: "700",
            }}
          >
            <Compass size={14} />
            AI GENERATED TRIP PLAN
          </div>

          {/* Favorites Save/Remove Button */}
          <button
            onClick={onToggleFavorite}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: isFav ? "#ef4444" : "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontWeight: "700",
              fontSize: "14px",
              transition: "color 0.2s ease"
            }}
          >
            <Heart size={20} fill={isFav ? "#ef4444" : "none"} />
            {isFav ? "Saved" : "Save Destination"}
          </button>
        </div>

        <h1 style={{ fontSize: "42px", fontWeight: "900", margin: 0, lineHeight: "1.1" }}>
          Your Adventure in {to ? to.split(",")[0] : ""}
        </h1>
        
        <p style={{ margin: 0, fontSize: "16px", color: "var(--text-secondary)" }}>
          We've processed your travel dates and budget to create a custom travel guide featuring weather forecasts, sights, hidden gems, and travel costs in Rupees.
        </p>

        <button
          onClick={onViewItinerary}
          className="glass-btn"
          style={{ padding: "12px 24px", alignSelf: "flex-start", marginTop: "10px" }}
        >
          <Eye size={18} />
          View Full Itinerary
        </button>
      </div>

      {/* Hero Image */}
      <div
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "280px",
        }}
      />
    </div>
  );
}

export default DashboardHero;
