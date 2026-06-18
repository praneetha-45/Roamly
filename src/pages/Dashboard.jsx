import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "../components/Header";
import destinations from "../data/places";
import { useTrip } from "../context/TripContext";
import toast from "react-hot-toast";

// Import refactored dashboard subcomponents
import DashboardSummary from "../components/dashboard/DashboardSummary";
import DashboardHero from "../components/dashboard/DashboardHero";
import SelectedCitiesCard from "../components/dashboard/SelectedCitiesCard";
import WeatherCard from "../components/dashboard/WeatherCard";
import TransportationCard from "../components/dashboard/TransportationCard";
import AttractionsCard from "../components/dashboard/AttractionsCard";
import HiddenGemsCard from "../components/dashboard/HiddenGemsCard";
import LocalFoodCard from "../components/dashboard/LocalFoodCard";
import BudgetChartCard from "../components/dashboard/BudgetChartCard";

function Dashboard() {
  const navigate = useNavigate();
  const { currentTrip, activeItinerary, toggleFavorite, isFavorite, myTrips } = useTrip();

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

  // Grouped cities list matching user vibes, preferences, and attractions
  const cities = geminiData.cities || [
    {
      name: to.split(",")[0].trim(),
      reasoning: `Selected because it matches your travel vibes, accommodation style, and pace preferences for ${to}.`,
      attractions: geminiData.attractions || [],
      gems: geminiData.gems || [],
      foods: geminiData.foods || []
    }
  ];

  // Find image asset from places.js for background cover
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

  const breakdown = geminiData.budgetBreakdown || { accommodation: 20000, travel: 30000, food: 10000, activities: 10000 };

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

      {/* Main Workspace Layout */}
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
        {/* Navigation & Header Summary bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px" }}>
          <button
            onClick={() => navigate("/create-trip")}
            className="glass-btn-secondary"
            style={{ padding: "8px 16px", borderRadius: "10px", fontSize: "14px" }}
          >
            <ArrowLeft size={16} />
            Edit Trip details
          </button>

          <DashboardSummary
            from={from}
            to={to}
            travellers={travellers}
            startDate={startDate}
            endDate={endDate}
            budget={budget}
            days={days}
          />
        </div>

        {/* Welcome Dashboard Banner Hero Card */}
        <DashboardHero 
          to={to} 
          heroImage={placeData.hero} 
          isFav={isFav} 
          onToggleFavorite={handleToggleFavorite} 
          onViewItinerary={() => navigate("/results")} 
        />

        {/* Selected Cities & AI Reasoning */}
        <SelectedCitiesCard cities={cities} />

        {/* Row 1 Grid: Weather & Transportation cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 2fr", gap: "30px", flexWrap: "wrap" }}>
          <WeatherCard weatherForecast={weatherForecast} />
          <TransportationCard transportList={geminiData.transportation || geminiData.transport || []} />
        </div>

        {/* Row 2 Grid: Sights Attractions & Hidden Gems cards (Grouped by City) */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px", flexWrap: "wrap" }}>
          <AttractionsCard cities={cities} />
          <HiddenGemsCard cities={cities} />
        </div>

        {/* Row 3 Grid: Local Food specialties & Budget analysis charts */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: "30px", flexWrap: "wrap" }}>
          <LocalFoodCard cities={cities} />
          <BudgetChartCard breakdown={breakdown} budget={budget} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;