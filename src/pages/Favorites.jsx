import React from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Trash2, Calendar, Compass, ArrowRight, Star } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useTrip } from "../context/TripContext";
import toast from "react-hot-toast";

function Favorites() {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useTrip();

  const handleRemoveFavorite = (dest) => {
    toggleFavorite(dest);
    toast.success(`Removed ${dest.name.split(",")[0]} from favorites.`);
  };

  const handlePlanTrip = (destName) => {
    // Navigate to create-trip and pass target destination in state to auto-fill it!
    navigate("/create-trip", { state: { targetDestination: destName } });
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
      <Sidebar currentActive="favorites" />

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
            SAVED EXPLORATIONS
          </span>
          <h1 style={{ fontSize: "40px", fontWeight: "900", marginTop: "12px", marginBottom: "6px" }}>
            Favorite Destinations
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "15px", margin: 0 }}>
            Quick access to the destinations you love. Generate custom plans for any of them at any time.
          </p>
        </div>

        {favorites && favorites.length > 0 ? (
          /* Favorites Card Grid */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "25px",
              marginTop: "15px"
            }}
          >
            {favorites.map((fav, idx) => (
              <div
                key={idx}
                className="glass-card"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  height: "380px",
                  border: "1px solid var(--border-color-card)",
                }}
              >
                {/* Image Section */}
                <div
                  style={{
                    height: "180px",
                    backgroundImage: `url(${fav.hero})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative"
                  }}
                >
                  {/* Remove Button overlay */}
                  <button
                    onClick={() => handleRemoveFavorite(fav)}
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      background: "rgba(239, 68, 68, 0.9)",
                      border: "none",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      color: "white",
                      cursor: "pointer",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                      transition: "transform 0.2s ease"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.1)"}
                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                    title="Remove from favorites"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Content Section */}
                <div
                  style={{
                    padding: "20px",
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    textAlign: "left"
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: "800", margin: 0 }}>
                      {fav.name}
                    </h3>
                    <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: 0, lineHeight: "1.5", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {fav.description || `Beautiful dynamic details curated for ${fav.name}.`}
                    </p>
                  </div>

                  <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                    <button
                      onClick={() => handlePlanTrip(fav.name)}
                      className="glass-btn"
                      style={{ 
                        flex: 1, 
                        padding: "10px 16px", 
                        borderRadius: "10px", 
                        fontSize: "13px",
                        fontWeight: "700" 
                      }}
                    >
                      Plan Trip
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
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
            <h3 style={{ fontSize: "22px", fontWeight: "800", margin: 0 }}>No Saved Destinations Yet</h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", maxWidth: "450px", margin: 0, lineHeight: "1.5" }}>
              Explore destinations from the dashboard or homepage and click "Save Destination" to compile your dream travel list here.
            </p>
            <button onClick={() => navigate("/")} className="glass-btn" style={{ marginTop: "10px" }}>
              Browse Destinations
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Favorites;
