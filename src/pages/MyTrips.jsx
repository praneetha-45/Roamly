import React from "react";
import { useNavigate } from "react-router-dom";
import { Compass, Calendar, Wallet, Users, ArrowRight, Trash2, ShieldAlert } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useTrip } from "../context/TripContext";
import toast from "react-hot-toast";

function MyTrips() {
  const navigate = useNavigate();
  const { myTrips, saveTripInputs, saveActiveItinerary, removeTripFromHistory } = useTrip();

  const handleLoadTrip = (trip) => {
    saveTripInputs(trip.inputs);
    saveActiveItinerary({ itinerary: trip.itinerary, weather: trip.weather });
    toast.success(`Loaded itinerary for ${trip.inputs.to.split(",")[0]}`);
    navigate("/dashboard");
  };

  const handleDeleteTrip = (e, id) => {
    e.stopPropagation(); // prevent loading trip
    removeTripFromHistory(id);
    toast.success("Trip deleted.");
  };

  // Determine status (Upcoming, Active, Completed) based on today's date
  const getTripStatus = (startStr, endStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const start = new Date(startStr);
    start.setHours(0, 0, 0, 0);
    
    const end = new Date(endStr);
    end.setHours(0, 0, 0, 0);

    if (today < start) {
      return { label: "Upcoming", color: "#3b82f6", bg: "rgba(59, 130, 246, 0.15)" };
    } else if (today >= start && today <= end) {
      return { label: "Active", color: "#10b981", bg: "rgba(16, 185, 129, 0.15)" };
    } else {
      return { label: "Completed", color: "#64748b", bg: "rgba(100, 116, 139, 0.15)" };
    }
  };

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
      <Sidebar currentActive="trips" />

      {/* Main Content Workspace */}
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
          gap: "24px",
          textAlign: "left"
        }}
      >
        <div>
          <span style={{ fontSize: "12px", padding: "6px 12px", background: "var(--accent-bg-glow)", borderRadius: "20px", color: "var(--accent-color)", fontWeight: "700", border: "1px solid var(--accent-color)" }}>
            TRAVEL HISTORY
          </span>
          <h1 style={{ fontSize: "40px", fontWeight: "900", marginTop: "12px", marginBottom: "6px" }}>
            My Planned Trips
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", margin: 0 }}>
            Review your previously generated travel plans, check their statuses, and load them onto your dashboard instantly.
          </p>
        </div>

        {myTrips && myTrips.length > 0 ? (
          /* Trips List */
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "15px" }}>
            {myTrips.map((trip) => {
              const status = getTripStatus(trip.inputs.startDate, trip.inputs.endDate);
              return (
                <div
                  key={trip.id}
                  onClick={() => handleLoadTrip(trip)}
                  className="glass-card"
                  style={{
                    padding: "24px 30px",
                    borderRadius: "20px",
                    cursor: "pointer",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid var(--border-color)",
                    flexWrap: "wrap",
                    gap: "20px",
                    transition: "all 0.2s ease"
                  }}
                >
                  {/* Left Column: Trip Info */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1, minWidth: "250px", textAlign: "left" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                      <h3 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>
                        {trip.inputs.to}
                      </h3>
                      
                      {/* Trip Status Badge */}
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: "700",
                          padding: "4px 10px",
                          borderRadius: "12px",
                          color: status.color,
                          background: status.bg,
                          border: `1px solid ${status.color}30`
                        }}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", fontSize: "13px", color: "var(--text-secondary)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Calendar size={14} style={{ color: "var(--accent-color)" }} />
                        <span>{trip.inputs.startDate} to {trip.inputs.endDate} ({trip.inputs.days})</span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Users size={14} style={{ color: "var(--accent-color)" }} />
                        <span>{trip.inputs.travellers}</span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Wallet size={14} style={{ color: "var(--accent-color)" }} />
                        <span>{trip.inputs.budget}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Actions */}
                  <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                    <button
                      onClick={(e) => handleDeleteTrip(e, trip.id)}
                      style={{
                        background: "var(--bg-button)",
                        border: "1px solid var(--border-color)",
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        color: "#ef4444",
                        cursor: "pointer",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#ef4444";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "var(--bg-button)";
                        e.currentTarget.style.color = "#ef4444";
                      }}
                      title="Delete trip from history"
                    >
                      <Trash2 size={16} />
                    </button>

                    <button
                      className="glass-btn-secondary"
                      style={{ 
                        padding: "10px 20px", 
                        borderRadius: "10px", 
                        fontSize: "13px", 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "6px" 
                      }}
                    >
                      View Dashboard
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div
            className="glass-panel"
            style={{
              padding: "60px 40px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "20px",
              marginTop: "20px"
            }}
          >
            <Compass style={{ width: "60px", height: "60px", color: "var(--text-muted)" }} />
            <h3 style={{ fontSize: "22px", fontWeight: "800", margin: 0 }}>No Trips Found</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", maxWidth: "450px", margin: 0, lineHeight: "1.5" }}>
              It looks like you haven't generated any AI travel plans yet. Customize your inputs and generate a plan to save it here!
            </p>
            <button onClick={() => navigate("/create-trip")} className="glass-btn" style={{ marginTop: "10px" }}>
              Create a Trip Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyTrips;
