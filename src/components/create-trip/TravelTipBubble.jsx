import React, { useState, useEffect } from "react";
import { Lightbulb } from "lucide-react";
import travelTips from "../../data/travelTips";

function TravelTipBubble() {
  const [currentTip, setCurrentTip] = useState("");
  const [tipOpacity, setTipOpacity] = useState(1);

  useEffect(() => {
    if (!travelTips || travelTips.length === 0) return;

    const selectRandomTip = () => {
      const idx = Math.floor(Math.random() * travelTips.length);
      setCurrentTip(travelTips[idx]);
    };

    selectRandomTip();

    const interval = setInterval(() => {
      setTipOpacity(0);
      setTimeout(() => {
        selectRandomTip();
        setTipOpacity(1);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!currentTip) return null;

  return (
    <div 
      className="floating-advice-container"
      style={{
        position: "fixed",
        top: "100px",
        right: "25px",
        width: "300px",
        zIndex: 90,
        transition: "all 0.3s ease"
      }}
    >
      <div
        className="glass-panel advice-bubble"
        style={{
          padding: "20px",
          borderRadius: "20px",
          border: "1px solid var(--border-color)",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
          background: "rgba(15, 23, 42, 0.6)",
          backdropFilter: "blur(15px)"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#f59e0b" }}>
          <Lightbulb size={18} fill="#f59e0b" style={{ animation: "pulse 2s infinite" }} />
          <span style={{ fontSize: "12px", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase" }}>
            AI Travel Tip
          </span>
        </div>

        <p
          style={{
            fontSize: "13.5px",
            color: "rgba(255,255,255,0.9)",
            lineHeight: "1.5",
            margin: 0,
            opacity: tipOpacity,
            transition: "opacity 0.3s ease-in-out"
          }}
        >
          "{currentTip}"
        </p>
      </div>
    </div>
  );
}

export default TravelTipBubble;
