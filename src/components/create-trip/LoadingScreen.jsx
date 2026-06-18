import React from "react";
import { Compass, Sparkles } from "lucide-react";
import Header from "../Header";

function LoadingScreen({ to }) {
  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        display: "flex", 
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        background: "radial-gradient(circle at top right, var(--bg-ambient-1), transparent), radial-gradient(circle at bottom left, var(--bg-ambient-2), transparent)",
      }}
    >
      <Header />
      
      <div 
        className="glass-panel" 
        style={{ 
          padding: "50px 40px", 
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center", 
          gap: "24px",
          maxWidth: "550px",
          width: "90%",
          textAlign: "center",
          boxShadow: "var(--shadow-lg)",
          border: "1px solid var(--border-color)",
        }}
      >
        <div style={{ position: "relative", width: "80px", height: "80px" }}>
          <Compass 
            className="icon" 
            style={{ 
              animation: "spin 3s linear infinite", 
              width: "80px", 
              height: "80px", 
              color: "var(--accent-color)" 
            }} 
          />
          <Sparkles 
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              animation: "pulse 1.5s infinite",
              color: "#f59e0b"
            }}
            size={20}
          />
        </div>
        
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <h3 style={{ fontSize: "24px", fontWeight: "800", margin: 0 }}>
            Creating your personalized AI itinerary...
          </h3>
          <p style={{ margin: 0, fontSize: "15px", color: "var(--text-secondary)", lineHeight: "1.6" }}>
            Consulting Gemini AI and matching seasonal climate grids for {to || "your destination"}...
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(1); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
}

export default LoadingScreen;
