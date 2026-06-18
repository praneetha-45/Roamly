import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  CloudSun, 
  MapPin, 
  Compass, 
  Utensils, 
  PieChart as ChartIcon, 
  TrendingUp, 
  Calendar, 
  Users, 
  Wallet, 
  ArrowLeft,
  Flame,
  Plane,
  Train,
  Car,
  Heart,
  Eye,
  Info
} from "lucide-react";
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend 
} from "recharts";
import Header from "../components/Header";
import destinations from "../data/places";
import { useTrip } from "../context/TripContext";
import toast from "react-hot-toast";

// Helper for transport icons
const getTransportIcon = (mode) => {
  const lower = mode.toLowerCase();
  if (lower.includes("flight") || lower.includes("plane") || lower.includes("air")) return Plane;
  if (lower.includes("train") || lower.includes("rail") || lower.includes("metro")) return Train;
  return Car; // fallback
};

// Helper for weather icons/emojis based on condition group
const getWeatherEmoji = (group) => {
  const lower = (group || "").toLowerCase();
  if (lower.includes("clear") || lower.includes("sun")) return "☀️";
  if (lower.includes("cloud") || lower.includes("mist") || lower.includes("fog")) return "☁️";
  if (lower.includes("rain") || lower.includes("drizzle") || lower.includes("shower")) return "🌧️";
  if (lower.includes("snow") || lower.includes("ice")) return "❄️";
  if (lower.includes("storm") || lower.includes("thunder")) return "⛈️";
  return "🌤️";
};

function Dashboard() {
  const navigate = useNavigate();
  const { currentTrip, activeItinerary, toggleFavorite, isFavorite, myTrips } = useTrip();

  // Redirect to Create Trip if no active trip or itinerary is available
  useEffect(() => {
    if (!currentTrip || !activeItinerary) {
      if (myTrips && myTrips.length > 0) {
        // Automatically load latest trip
        toast.info("Loading your most recent trip.");
      } else {
        toast.error("Please plan a trip first!");
        navigate("/create-trip");
      }
    }
  }, [currentTrip, activeItinerary, myTrips, navigate]);

  // Fallback checking to prevent render errors while redirecting
  if (!currentTrip || !activeItinerary) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Header />
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <p>Redirecting to trip planning...</p>
        </div>
      </div>
    );
  }

  const { from, to, travellers, startDate, endDate, budget, days } = currentTrip;
  const { itinerary: geminiData } = activeItinerary;
  const weatherForecast = activeItinerary.weather || [];

  // Find image asset from places.js for background
  const destinationKey = to.toLowerCase().split(",")[0].trim();
  const placeData = destinations.find(p => p.name.toLowerCase().includes(destinationKey)) || {
    hero: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80",
    description: `A beautiful escape to ${to} featuring local culture, heritage, and scenic points.`
  };

  const isFav = isFavorite(to);

  const handleToggleFavorite = () => {
    toggleFavorite({
      name: to,
      hero: placeData.hero,
      description: placeData.description || `Plan your escape to ${to}.`
    });
    toast.success(isFav ? "Removed from Favorites" : "Saved to Favorites!");
  };

  // Recharts Chart Details
  const breakdown = geminiData.budgetBreakdown || { accommodation: 20000, travel: 30000, food: 10000, activities: 10000 };
  const totalCost = breakdown.accommodation + breakdown.travel + breakdown.food + breakdown.activities;

  const budgetData = [
    { name: "Accommodation", value: breakdown.accommodation, color: "#6366f1" },
    { name: "Flights & Travel", value: breakdown.travel, color: "#a855f7" },
    { name: "Food & Meals", value: breakdown.food, color: "#ec4899" },
    { name: "Activities & Spots", value: breakdown.activities, color: "#3b82f6" }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        paddingBottom: "50px",
      }}
    >
      {/* Header */}
      <Header />

      {/* Main Workspace */}
      <div
        style={{
          flex: 1,
          padding: "30px 40px",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          maxWidth: "1300px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 5,
        }}
      >
        {/* Navigation & Header Summary */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px" }}>
          <button
            onClick={() => navigate("/create-trip")}
            className="glass-btn-secondary"
            style={{ padding: "8px 16px", borderRadius: "10px", fontSize: "14px" }}
          >
            <ArrowLeft size={16} />
            Edit Trip details
          </button>

          {/* Trip Summary Section */}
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
        </div>

        {/* Dashboard Title & Hero Grid */}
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
                onClick={handleToggleFavorite}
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
              Your Adventure in {to.split(",")[0]}
            </h1>
            
            <p style={{ margin: 0, fontSize: "16px", color: "var(--text-secondary)" }}>
              We've processed your travel dates and budget to create a custom travel guide featuring weather forecasts, sights, hidden gems, and travel costs in Rupees.
            </p>

            <button
              onClick={() => navigate("/results")}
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
              backgroundImage: `url(${placeData.hero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              minHeight: "280px",
            }}
          />
        </div>

        {/* First Row Grid: Weather & Transportation */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 2fr", gap: "30px", flexWrap: "wrap" }}>
          {/* Weather Card */}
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
              <CloudSun size={24} style={{ color: "var(--accent-color)" }} />
              <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Weather Forecast</h2>
            </div>

            {/* Daily Weather List with Scroll */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxHeight: "300px", overflowY: "auto", paddingRight: "5px" }}>
              {weatherForecast.length > 0 ? (
                weatherForecast.map((w, idx) => (
                  <div 
                    key={idx}
                    style={{ 
                      display: "flex", 
                      justifyContent: "space-between", 
                      alignItems: "center", 
                      padding: "12px 16px", 
                      background: "var(--bg-primary)", 
                      borderRadius: "12px", 
                      border: "1px solid var(--border-color)"
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "14px", fontWeight: "700" }}>{w.dayName}</span>
                      <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{w.formattedDate}</span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <span style={{ fontSize: "22px" }}>{getWeatherEmoji(w.conditionGroup)}</span>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                        <span style={{ fontSize: "16px", fontWeight: "800" }}>{w.temp}</span>
                        <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{w.cond}</span>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: "11px", color: "var(--text-muted)", gap: "2px" }}>
                      <span>💧 Hum: {w.humidity}</span>
                      <span>💨 Wind: {w.wind}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>No weather forecast available.</p>
              )}
            </div>
          </div>

          {/* Transportation Card */}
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
              <TrendingUp size={24} style={{ color: "var(--accent-color)" }} />
              <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Transport Recommendations</h2>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
              {(geminiData.transportation || geminiData.transport || []).map((t, idx) => {
                const IconComponent = getTransportIcon(t.mode);
                return (
                  <div
                    key={idx}
                    style={{
                      background: "var(--bg-primary)",
                      padding: "16px",
                      borderRadius: "16px",
                      border: "1px solid var(--border-color)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          background: "var(--accent-bg-glow)",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          color: "var(--accent-color)",
                        }}
                      >
                        <IconComponent size={18} />
                      </div>
                      <span style={{ fontSize: "11px", padding: "3px 8px", borderRadius: "10px", background: "var(--bg-button)", color: "var(--accent-color)", fontWeight: "700" }}>
                        {t.speed || "Recommended"}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                      <strong style={{ fontSize: "16px" }}>{t.mode}</strong>
                      <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Duration: {t.time || t.duration || "Flexible"}</span>
                    </div>

                    <div style={{ borderTop: "1px solid var(--border-color)", paddingTop: "8px", marginTop: "2px", fontWeight: "800", fontSize: "16px", color: "var(--accent-color)" }}>
                      Est: {t.cost || t.price || "N/A"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Second Row Grid: Attractions & Hidden Gems */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", flexWrap: "wrap" }}>
          {/* Attractions Column */}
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
              <MapPin size={24} style={{ color: "var(--accent-color)" }} />
              <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Top Attractions</h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {(geminiData.attractions || []).map((spot, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: "16px",
                    background: "var(--bg-primary)",
                    padding: "16px",
                    borderRadius: "16px",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: "var(--accent-gradient)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "900",
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "16px" }}>{spot.name}</strong>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>{spot.desc || spot.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hidden Gems Column */}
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
              <Flame size={24} style={{ color: "var(--accent-color)" }} />
              <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Hidden Gems</h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {(geminiData.gems || geminiData.hiddenGems || []).map((gem, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    gap: "16px",
                    background: "var(--bg-primary)",
                    padding: "16px",
                    borderRadius: "16px",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "900",
                      flexShrink: 0,
                    }}
                  >
                    ✦
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    <strong style={{ fontSize: "16px" }}>{gem.name}</strong>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)", lineHeight: "1.5" }}>{gem.desc || gem.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Third Row Grid: Local Food & Budget Breakdown Chart */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: "30px", flexWrap: "wrap" }}>
          {/* Local Food Card */}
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
              <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Local Food Recommendations</h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {(geminiData.foods || geminiData.foodRecommendations || []).map((food, idx) => (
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
            </div>
          </div>

          {/* Budget Breakdown Chart Card */}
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
              <ChartIcon size={24} style={{ color: "var(--accent-color)" }} />
              <h2 style={{ fontSize: "20px", fontWeight: "800", margin: 0 }}>Budget Analysis ({budget})</h2>
            </div>

            <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
              Here is the calculated spending split. Estimate total trip cost: <strong>{totalCost.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })}</strong>.
            </p>

            <div style={{ display: "flex", alignItems: "center", height: "240px", width: "100%", justifyContent: "center" }}>
              <ResponsiveContainer width="95%" height="100%">
                <PieChart>
                  <Pie
                    data={budgetData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {budgetData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `₹${value.toLocaleString('en-IN')}`} 
                    contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "10px", color: "var(--text-primary)" }}
                  />
                  <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: "12px", color: "var(--text-primary)" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;