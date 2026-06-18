import React from "react";
import { MapPin } from "lucide-react";

function AttractionsCard({ cities = [] }) {
  return (
    <div
      className="glass-card"
      style={{
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        textAlign: "left",
        height: "100%"
      }}
    >
      {/* Card Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <MapPin size={18} style={{ color: "var(--accent-color)" }} />
          <h2 style={{ fontSize: "16px", fontWeight: "800", margin: 0, color: "var(--text-primary)", fontFamily: "var(--heading)" }}>
            Must Visit Places
          </h2>
        </div>
        <span 
          style={{ 
            fontSize: "11px", 
            color: "var(--accent-color)", 
            fontWeight: "700", 
            cursor: "pointer" 
          }}
        >
          View All
        </span>
      </div>

      {/* Horizontal scroll cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {cities.map((city, cIdx) => (
          <div key={cIdx} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {cities.length > 1 && (
              <span style={{ fontSize: "11px", fontWeight: "800", color: "var(--accent-color)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                🌇 {city.name}
              </span>
            )}
            
            <div 
              style={{ 
                display: "flex", 
                gap: "12px", 
                overflowX: "auto", 
                paddingBottom: "6px",
                scrollbarWidth: "thin"
              }}
            >
              {(city.attractions || []).map((spot, idx) => (
                <div
                  key={idx}
                  style={{
                    width: "135px",
                    flexShrink: 0,
                    background: "var(--bg-primary)",
                    borderRadius: "14px",
                    border: "1px solid var(--border-color)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    textAlign: "left",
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
                  <div 
                    style={{
                      height: "85px",
                      backgroundImage: `url(https://images.unsplash.com/featured/300x200/?${encodeURIComponent(spot.name)},scenery)`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      width: "100%"
                    }}
                  />
                  <div style={{ padding: "10px", display: "flex", flexDirection: "column", gap: "2px" }}>
                    <strong style={{ fontSize: "12px", color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", display: "block" }}>
                      {spot.name}
                    </strong>
                    <span style={{ fontSize: "10px", color: "var(--text-muted)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden", lineHeight: "1.3", height: "2.6em" }}>
                      {spot.desc || spot.description}
                    </span>
                  </div>
                </div>
              ))}
              {(city.attractions || []).length === 0 && (
                <span style={{ fontSize: "12px", color: "var(--text-muted)", padding: "10px 0" }}>No places found.</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AttractionsCard;
