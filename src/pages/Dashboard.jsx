import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Bell, 
  MapPin, 
  Wallet, 
  CheckCircle, 
  Sun, 
  Sparkles, 
  Lightbulb, 
  ArrowRight,
  ChevronDown
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import destinations from "../data/places";
import { useTrip } from "../context/TripContext";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

// Import refactored dashboard subcomponents
import WeatherCard from "../components/dashboard/WeatherCard";
import AttractionsCard from "../components/dashboard/AttractionsCard";
import HiddenGemsCard from "../components/dashboard/HiddenGemsCard";
import LocalFoodCard from "../components/dashboard/LocalFoodCard";
import BudgetChartCard from "../components/dashboard/BudgetChartCard";

// Helper for best season estimation
const getBestTimeToVisit = (destinationName) => {
  const dest = (destinationName || "").toLowerCase();
  if (dest.includes("switzerland")) return { time: "May - Sep", desc: "Pleasant & Comfortable" };
  if (dest.includes("bali")) return { time: "Apr - Oct", desc: "Dry Season, Perfect Beaches" };
  if (dest.includes("tokyo") || dest.includes("japan")) return { time: "Mar - May", desc: "Cherry Blossoms & Cool Weather" };
  if (dest.includes("paris") || dest.includes("france")) return { time: "Apr - Jun", desc: "Mild Weather & Flower Blooms" };
  if (dest.includes("london") || dest.includes("uk") || dest.includes("kingdom")) return { time: "May - Sep", desc: "Warm Days & Summer Festivals" };
  if (dest.includes("new york") || dest.includes("usa") || dest.includes("states")) return { time: "Sep - Nov", desc: "Autumn Foliage & Cool Breeze" };
  if (dest.includes("rome") || dest.includes("italy")) return { time: "Apr - Jun", desc: "Spring Sunshine & Sightseeing" };
  if (dest.includes("santorini") || dest.includes("greece")) return { time: "May - Oct", desc: "Sunny Skies & Warm Seas" };
  if (dest.includes("dubai")) return { time: "Nov - Mar", desc: "Cool Evenings & Outdoor Events" };
  if (dest.includes("maldives")) return { time: "Nov - Apr", desc: "Sunny Days & Clear Waters" };
  return { time: "Nov - Apr", desc: "Pleasant Weather & Best Sightseeing" };
};

function Dashboard() {
  const navigate = useNavigate();
  const { currentTrip, activeItinerary, toggleFavorite, isFavorite, myTrips } = useTrip();
  const { user } = useAuth();

  // Redirect to Create Trip if no active trip or itinerary is available
  useEffect(() => {
    if (!currentTrip || !activeItinerary) {
      if (myTrips && myTrips.length > 0) {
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
      <div style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "var(--bg-primary)" }}>
        <p style={{ color: "var(--text-secondary)", fontWeight: "600" }}>Redirecting to trip planning...</p>
      </div>
    );
  }

  const { from, to, travellers, startDate, endDate, budget, days } = currentTrip;
  const { itinerary: geminiData } = activeItinerary;
  const weatherForecast = activeItinerary.weather || [];
  const travelTips = geminiData.travelTips || [];

  const cities = geminiData.cities || [
    {
      name: to.split(",")[0].trim(),
      reasoning: `Selected because it matches your vibes for ${to}.`,
      attractions: geminiData.attractions || [],
      gems: geminiData.gems || [],
      foods: geminiData.foods || []
    }
  ];

  // Find image asset from places.js for background cover
  const destinationKey = to.toLowerCase().split(",")[0].trim();
  const placeData = destinations.find(p => p.name.toLowerCase().includes(destinationKey)) || {
    hero: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80",
    description: `A beautiful escape to ${to} featuring local culture and landmarks.`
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

  const breakdown = geminiData.budgetBreakdown || { accommodation: 20000, travel: 30000, food: 10000, activities: 10000 };
  const totalCost = (breakdown.accommodation || 0) + (breakdown.travel || 0) + (breakdown.food || 0) + (breakdown.activities || 0);

  // User details fallback
  const userName = user?.fullName ? user.fullName.split(" ")[0] : "Explorer";
  const userAvatar = user?.avatar || "https://api.dicebear.com/7.x/adventurer/svg?seed=Roamly";

  const season = getBestTimeToVisit(to);

  // Default Travel Tip text
  const primaryTipText = travelTips.length > 0 
    ? travelTips[0] 
    : `Remember to keep local currency handy and double-check weather guides before departing!`;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        width: "100%",
        background: "var(--bg-primary)",
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box"
      }}
    >
      {/* Left Navigation Sidebar */}
      <Sidebar currentActive="dashboard" />

      {/* Main content scroll column */}
      <div
        style={{
          flex: 1,
          height: "100vh",
          overflowY: "auto",
          padding: "30px 40px 40px 30px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }}
      >
        {/* Scenic Backdrop Header Banner Card */}
        <div
          className="glass-panel"
          style={{
            position: "relative",
            minHeight: "260px",
            borderRadius: "24px",
            overflow: "hidden",
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url(${placeData.hero})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "30px",
            boxSizing: "border-box",
            border: "1px solid rgba(255,255,255,0.15)",
            boxShadow: "var(--shadow-md)"
          }}
        >
          {/* Top Bar inside Banner */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%" }}>
            {/* Title & Greetings */}
            <div style={{ textAlign: "left", color: "white" }}>
              <span style={{ fontSize: "14px", fontWeight: "600", color: "rgba(255,255,255,0.85)" }}>
                Hello, {userName}! 👋
              </span>
              <h1 style={{ fontSize: "36px", fontWeight: "900", margin: "6px 0 2px 0", fontFamily: "var(--heading)", lineHeight: "1.1", textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>
                Let's plan your perfect getaway
              </h1>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)", margin: 0, textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}>
                Smart trips • Best places • Within your budget
              </p>
            </div>

            {/* Profile Dropdown & Badge Container */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "12px" }}>
              {/* User profile row */}
              <div 
                style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "10px", 
                  background: "rgba(0, 0, 0, 0.4)", 
                  padding: "6px 14px", 
                  borderRadius: "20px",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "white",
                  fontSize: "13px",
                  fontWeight: "700"
                }}
              >
                <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bell size={14} style={{ marginRight: "10px", color: "rgba(255,255,255,0.8)", cursor: "pointer" }} />
                  <img 
                    src={userAvatar} 
                    alt={userName} 
                    style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#fff", border: "1px solid rgba(255,255,255,0.2)" }} 
                  />
                </div>
                <span>Hi, {userName}</span>
                <ChevronDown size={14} style={{ opacity: 0.7 }} />
              </div>

              {/* Destination Badge */}
              <div 
                style={{ 
                  background: "rgba(255, 255, 255, 0.15)", 
                  backdropFilter: "blur(12px)", 
                  border: "1px solid rgba(255,255,255,0.2)",
                  padding: "8px 14px", 
                  borderRadius: "14px",
                  color: "white",
                  textAlign: "right",
                  maxWidth: "200px"
                }}
              >
                <strong style={{ fontSize: "11px", display: "block", textTransform: "uppercase", letterSpacing: "0.5px", color: "rgba(255,255,255,0.9)" }}>
                  📍 {to.split(",")[0]}
                </strong>
                <span style={{ fontSize: "9px", color: "rgba(255,255,255,0.7)" }}>Dream. Explore. Discover.</span>
              </div>
            </div>
          </div>

          {/* Form parameters overlay at bottom of banner */}
          <div 
            style={{ 
              background: "var(--bg-card)",
              backdropFilter: "blur(20px)",
              border: "1px solid var(--border-color)",
              padding: "16px 20px", 
              borderRadius: "16px",
              display: "flex",
              gap: "20px",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
              boxSizing: "border-box",
              marginTop: "20px",
              flexWrap: "wrap",
              boxShadow: "var(--shadow-sm)"
            }}
          >
            {/* From */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left", flex: 1, minWidth: "120px" }}>
              <span style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: "800", textTransform: "uppercase" }}>From</span>
              <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>{from}</strong>
            </div>

            {/* To */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left", flex: 1, minWidth: "120px" }}>
              <span style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: "800", textTransform: "uppercase" }}>To</span>
              <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>{to}</strong>
            </div>

            {/* Travellers */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left", flex: 1, minWidth: "80px" }}>
              <span style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: "800", textTransform: "uppercase" }}>Travellers</span>
              <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>{travellers}</strong>
            </div>

            {/* Days of stay */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left", flex: 1, minWidth: "80px" }}>
              <span style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: "800", textTransform: "uppercase" }}>Days of Stay</span>
              <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>{days} Days</strong>
            </div>

            {/* Budget */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: "left", flex: 1, minWidth: "100px" }}>
              <span style={{ fontSize: "10px", color: "var(--text-muted)", fontWeight: "800", textTransform: "uppercase" }}>Budget</span>
              <strong style={{ fontSize: "14px", color: "var(--text-primary)" }}>{budget}</strong>
            </div>

            {/* Button */}
            <button
              onClick={() => navigate("/create-trip")}
              style={{
                background: "var(--accent-gradient)",
                border: "none",
                borderRadius: "12px",
                color: "var(--text-inverse)",
                fontWeight: "700",
                fontSize: "13px",
                padding: "12px 24px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 12px var(--accent-bg-glow)",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = 0.9}
              onMouseLeave={(e) => e.currentTarget.style.opacity = 1}
            >
              <Sparkles size={14} />
              Plan My Trip
            </button>
          </div>
        </div>

        {/* 4 Stats Cards Grid Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px", width: "100%" }}>
          {/* Card 1: Destination */}
          <div className="glass-card" style={{ padding: "20px", display: "flex", alignItems: "center", gap: "16px", borderRadius: "16px", border: "1px solid var(--border-color-card)", textAlign: "left" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(16, 185, 129, 0.08)", display: "flex", alignItems: "center", justifyBox: "center", justifyContent: "center", color: "#10b981", flexShrink: 0 }}>
              <MapPin size={20} />
            </div>
            <div>
              <span style={{ fontSize: "9px", color: "var(--text-muted)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>Destination</span>
              <h3 style={{ fontSize: "15px", fontWeight: "900", margin: "2px 0", color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "160px" }}>{to.split(",")[0]}</h3>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: "500" }}>{days} Days • {travellers.split(" ")[0]} Travellers</span>
            </div>
          </div>

          {/* Card 2: Total Budget */}
          <div className="glass-card" style={{ padding: "20px", display: "flex", alignItems: "center", gap: "16px", borderRadius: "16px", border: "1px solid var(--border-color-card)", textAlign: "left" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(139, 92, 246, 0.08)", display: "flex", alignItems: "center", justifyBox: "center", justifyContent: "center", color: "#8b5cf6", flexShrink: 0 }}>
              <Wallet size={20} />
            </div>
            <div>
              <span style={{ fontSize: "9px", color: "var(--text-muted)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>Total Budget</span>
              <h3 style={{ fontSize: "15px", fontWeight: "900", margin: "2px 0", color: "var(--text-primary)" }}>₹{totalCost.toLocaleString("en-IN")}</h3>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: "500" }}>Estimated Cost</span>
            </div>
          </div>

          {/* Card 3: Trip Status */}
          <div className="glass-card" style={{ padding: "20px", display: "flex", alignItems: "center", gap: "16px", borderRadius: "16px", border: "1px solid var(--border-color-card)", textAlign: "left" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(59, 130, 246, 0.08)", display: "flex", alignItems: "center", justifyBox: "center", justifyContent: "center", color: "#3b82f6", flexShrink: 0 }}>
              <CheckCircle size={20} />
            </div>
            <div>
              <span style={{ fontSize: "9px", color: "var(--text-muted)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>Trip Status</span>
              <h3 style={{ fontSize: "15px", fontWeight: "900", margin: "2px 0", color: "#3b82f6" }}>Within Budget</h3>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: "500" }}>You're all set to go! ✈️</span>
            </div>
          </div>

          {/* Card 4: Best Time to Visit */}
          <div className="glass-card" style={{ padding: "20px", display: "flex", alignItems: "center", gap: "16px", borderRadius: "16px", border: "1px solid var(--border-color-card)", textAlign: "left" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(245, 158, 11, 0.08)", display: "flex", alignItems: "center", justifyBox: "center", justifyContent: "center", color: "#f59e0b", flexShrink: 0 }}>
              <Sun size={20} />
            </div>
            <div>
              <span style={{ fontSize: "9px", color: "var(--text-muted)", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px" }}>Best Time to Visit</span>
              <h3 style={{ fontSize: "15px", fontWeight: "900", margin: "2px 0", color: "#f59e0b" }}>{season.time}</h3>
              <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "150px", display: "block" }}>{season.desc}</span>
            </div>
          </div>
        </div>

        {/* Row 1 Grid: Weather & Budget side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "24px", width: "100%", alignItems: "stretch" }}>
          <WeatherCard weatherForecast={weatherForecast} />
          <BudgetChartCard breakdown={breakdown} budget={budget} />
        </div>

        {/* Row 2 Grid: Sights, Gems & Local Food side by side in a 3-column row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px", width: "100%" }}>
          <AttractionsCard cities={cities} />
          <HiddenGemsCard cities={cities} />
          <LocalFoodCard cities={cities} />
        </div>

        {/* Travel Tip Banner & Action */}
        <div
          className="glass-panel"
          style={{
            padding: "20px 24px",
            borderRadius: "18px",
            border: "1px solid rgba(245, 158, 11, 0.15)",
            background: "rgba(245, 158, 11, 0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            textAlign: "left"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1, minWidth: "250px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(245, 158, 11, 0.12)", display: "flex", alignItems: "center", justifyBox: "center", justifyContent: "center", color: "#f59e0b", flexShrink: 0 }}>
              <Lightbulb size={18} />
            </div>
            <div>
              <strong style={{ fontSize: "12px", color: "#d97706", display: "block", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Travel Tip
              </strong>
              <p style={{ fontSize: "13px", color: "var(--text-secondary)", margin: "2px 0 0 0", lineHeight: "1.4" }}>
                {primaryTipText}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/results")}
            style={{
              background: "rgba(129, 140, 248, 0.1)",
              border: "1px solid var(--border-color)",
              color: "var(--accent-color)",
              fontSize: "13px",
              fontWeight: "700",
              padding: "10px 18px",
              borderRadius: "10px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--accent-color)";
              e.currentTarget.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(129, 140, 248, 0.1)";
              e.currentTarget.style.color = "var(--accent-color)";
            }}
          >
            Explore More Tips
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;