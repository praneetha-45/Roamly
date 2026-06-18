import React from "react";
import { useNavigate } from "react-router-dom";
<<<<<<< HEAD
import { ArrowLeft, Calendar, Compass, Shield, Smile,Wallet, Sparkles, MapPin, Star, Bed, AlertTriangle } from "lucide-react";
import Header from "../components/Header";
=======
import { ArrowLeft, Calendar, Compass, Shield, Smile, Sparkles, MapPin, Star, Bed, AlertTriangle } from "lucide-react";
import Sidebar from "../components/Sidebar";
>>>>>>> f9ca5d44931c6d32db95a81b5e3d0338513cb48b
import { useTrip } from "../context/TripContext";

function Results() {
  const navigate = useNavigate();
  const { currentTrip, activeItinerary } = useTrip();

  if (!currentTrip || !activeItinerary) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", width: "100%", background: "var(--bg-primary)" }}>
        <Sidebar currentActive="dashboard" />
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div className="glass-panel" style={{ padding: "30px", textAlign: "center" }}>
            <p>No active itinerary found. Please generate a trip first.</p>
            <button onClick={() => navigate("/create-trip")} className="glass-btn" style={{ marginTop: "15px" }}>
              Plan Trip
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { to } = currentTrip;
  const { itinerary: geminiData } = activeItinerary;

  const itineraryDays = Object.entries(geminiData.itinerary || {} ); 
  const hotels = geminiData.hotels || [];
  const foods = geminiData.restaurants || [];
  const breakdown = geminiData.budgetBreakdown || { accommodation: 0, travel: 0, food: 0, activities: 0 };
  const totalCost = breakdown.accommodation + breakdown.travel + breakdown.food + breakdown.activities;
  const travelTips = geminiData.travelTips || [];
  const etiquette = geminiData.etiquette || [];
  const packing = geminiData.packingList || [];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        width: "100%",
        background: "var(--bg-primary)",
        position: "relative",
      }}
    >
      {/* Left Sidebar */}
      <Sidebar currentActive="dashboard" />

      {/* Main Container */}
      <div
        style={{
          flex: 1,
          height: "100vh",
          overflowY: "auto",
          padding: "30px 40px 40px 30px",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 5,
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }}
      >
        {/* Navigation */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
          <button
            onClick={() => navigate("/dashboard")}
            className="glass-btn-secondary"
            style={{ padding: "8px 16px", borderRadius: "10px", fontSize: "14px" }}
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>
        </div>

        {/* Page Header */}
        <div style={{ textAlign: "left" }}>
          <span style={{ fontSize: "12px", padding: "6px 12px", background: "var(--accent-bg-glow)", borderRadius: "20px", color: "var(--accent-color)", fontWeight: "700", border: "1px solid var(--accent-color)" }}>
            COMPLETE ITINERARY
          </span>
          <h1 style={{ fontSize: "40px", fontWeight: "900", marginTop: "12px", marginBottom: "6px" }}>
            Detailed Guide: {to}
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", margin: 0 }}>
            Your full day-by-day plan, hotel listings, culinary specialties, budget summaries, and packing essentials.
          </p>
        </div>

        {/* Main Content Layout */}
        <div 
          style={{ 
            display: "grid", 
            gridTemplateColumns: "1.6fr 1fr", 
            gap: "30px", 
            alignItems: "flex-start"
          }}
        >
          {/* Left Column: Day-wise Itinerary */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div 
              className="glass-card" 
              style={{ 
                padding: "30px", 
                textAlign: "left"
              }}
            >
              <h2 style={{ fontSize: "24px", fontWeight: "800", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px", marginBottom: "20px" }}>
                <Calendar size={22} style={{ color: "var(--accent-color)" }} />
                Day-by-Day Itinerary
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
                {itineraryDays.map(([day,activities], idx) => (
                  <div 
                    key={idx}
                    style={{
                      position: "relative",
                      paddingLeft: "35px",
                      borderLeft: "2px solid var(--border-color-hover)"
                    }}
                  >
                    {/* Circle Day Marker */}
                    <div
                      style={{
                        position: "absolute",
                        left: "-11px",
                        top: "2px",
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        background: "var(--accent-color)",
                        border: "3px solid var(--bg-card)",
                        boxShadow: "0 0 10px var(--accent-bg-glow)"
                      }}
                    />
                    <h3>{day.toUpperCase()}</h3>

              {activities.map((act, actIdx) => (
               <div key={actIdx}>
                     {act}
                    </div>
                    ) )}
                    <h3 style={{ fontSize: "18px", fontWeight: "800", marginBottom: "12px" }}>
                      Day {item.day}: {item.title}
                    </h3>

                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {item.activities && item.activities.map((act, actIdx) => (
                        <div 
                          key={actIdx}
                          style={{
                            background: "var(--bg-primary)",
                            padding: "14px 18px",
                            borderRadius: "12px",
                            border: "1px solid var(--border-color)",
                            fontSize: "14px",
                            color: "var(--text-secondary)",
                            lineHeight: "1.5"
                          }}
                        >
                          {act}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Hotels, Foods, Budget, Tips */}
          <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
            
            {/* Recommended Hotels */}
            <div className="glass-card" style={{ padding: "30px", textAlign: "left" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px", marginBottom: "18px" }}>
                <Bed size={20} style={{ color: "var(--accent-color)" }} />
                Recommended Hotels
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {hotels.map((hotel, idx) => (
                  <div 
                    key={idx}
                    style={{
                      background: "var(--bg-primary)",
                      padding: "16px",
                      borderRadius: "16px",
                      border: "1px solid var(--border-color)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <strong style={{ fontSize: "15px" }}>{hotel.name}</strong>
                      <span style={{ fontSize: "12px", padding: "2px 6px", background: "var(--accent-bg-glow)", color: "var(--accent-color)", borderRadius: "6px", fontWeight: "700", display: "flex", alignItems: "center", gap: "2px" }}>
                        <Star size={10} fill="currentColor" />
                        {hotel.rating}
                      </span>
                    </div>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                      {hotel.desc || hotel.description}
                    </span>
                    <div style={{ fontSize: "14px", fontWeight: "800", color: "var(--accent-color)", borderTop: "1px dashed var(--border-color)", paddingTop: "8px", marginTop: "4px" }}>
                      Price: {hotel.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Budget Summary Table */}
            <div className="glass-card" style={{ padding: "30px", textAlign: "left" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px", marginBottom: "18px" }}>
                <Wallet size={20} style={{ color: "var(--accent-color)" }} />
                Budget Summary
              </h2>

              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px", color: "var(--text-secondary)" }}>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "600" }}>Accommodation</td>
                    <td style={{ padding: "10px 0", textAlign: "right", fontWeight: "700" }}>₹{(breakdown.accommodation || 0).toLocaleString("en-IN")}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "600" }}>Flights & Transport</td>
                    <td style={{ padding: "10px 0", textAlign: "right", fontWeight: "700" }}>₹{(breakdown.travel || 0).toLocaleString("en-IN")}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "600" }}>Food & Meals</td>
                    <td style={{ padding: "10px 0", textAlign: "right", fontWeight: "700" }}>₹{(breakdown.food || 0).toLocaleString("en-IN")}</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                    <td style={{ padding: "10px 0", fontWeight: "600" }}>Activities & Sightseeing</td>
                    <td style={{ padding: "10px 0", textAlign: "right", fontWeight: "700" }}>₹{(breakdown.activities || 0).toLocaleString("en-IN")}</td>
                  </tr>
                  <tr style={{ fontSize: "16px", color: "var(--text-primary)" }}>
                    <td style={{ padding: "12px 0 0 0", fontWeight: "800" }}>Total Cost</td>
                    <td style={{ padding: "12px 0 0 0", textAlign: "right", fontWeight: "900", color: "var(--accent-color)" }}>₹{totalCost.toLocaleString("en-IN")}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Travel Tips & Packing Suggestions */}
            <div className="glass-card" style={{ padding: "30px", textAlign: "left" }}>
              <h2 style={{ fontSize: "20px", fontWeight: "800", display: "flex", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border-color)", paddingBottom: "12px", marginBottom: "18px" }}>
                <Shield size={20} style={{ color: "var(--accent-color)" }} />
                Traveler Guidelines
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Travel Tips */}
                {travelTips.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                      <Sparkles size={14} style={{ color: "#f59e0b" }} />
                      Useful Travel Tips
                    </h4>
                    <ul style={{ paddingLeft: "20px", fontSize: "13px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {travelTips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                    </ul>
                  </div>
                )}

                {/* Cultural Etiquette */}
                {etiquette.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                      <Smile size={14} style={{ color: "var(--accent-color)" }} />
                      Cultural Etiquette
                    </h4>
                    <ul style={{ paddingLeft: "20px", fontSize: "13px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {etiquette.map((item, idx) => <li key={idx}>{item}</li>)}
                    </ul>
                  </div>
                )}

                {/* Packing Suggestions */}
                {packing.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                      <MapPin size={14} style={{ color: "#10b981" }} />
                      Recommended Packing List
                    </h4>
                    <ul style={{ paddingLeft: "20px", fontSize: "13px", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {packing.map((item, idx) => <li key={idx}>{item}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Results;