import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { PlaneTakeoff, MapPin, Users, Calendar, Wallet, Search, Sparkles, Compass, Car, Luggage } from "lucide-react";
import Header from "../components/Header";
import { useTrip } from "../context/TripContext";
import { generateItinerary } from "../services/geminiService";
import { fetchWeatherForecast } from "../services/weatherService";

function CreateTrip() {
  const navigate = useNavigate();
  const location = useLocation();
  const { preferences, saveTripInputs, saveActiveItinerary, addTripToHistory } = useTrip();

  // State for required inputs
  const [from, setFrom] = useState("Hyderabad, India");
  const [to, setTo] = useState(() => location.state?.targetDestination || "");
  const [travellers, setTravellers] = useState("2 Travellers");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("Mid-Range (₹₹)");

  // State for optional inputs
  const [travelStyle, setTravelStyle] = useState("");
  const [transportPreference, setTransportPreference] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  const travellerOptions = ["1 Traveller", "2 Travellers", "3-4 Travellers (Family)", "5+ Travellers (Group)"];
  const budgetOptions = ["Economy (₹)", "Mid-Range (₹₹)", "Luxury (₹₹₹)"];
  
  const travelStyleOptions = [
    { value: "", label: "No Preference" },
    { value: "Adventure", label: "🚵 Adventure" },
    { value: "Relaxation", label: "😌 Relaxation" },
    { value: "Cultural", label: "🏛️ Cultural & Historical" },
    { value: "Nature", label: "🍃 Nature & Wildlife" },
    { value: "Wellness", label: "🧘 Spa & Wellness" }
  ];

  const transportOptions = [
    { value: "", label: "No Preference" },
    { value: "Flight", label: "✈️ Flight" },
    { value: "Train", label: "🚆 Train" },
    { value: "Bus", label: "🚌 Bus" },
    { value: "Taxi/Car", label: "🚗 Taxi / Car" }
  ];

  const handleGenerateTrip = async (e) => {
    e.preventDefault();

    if (!from || !to || !travellers || !startDate || !endDate || !budget) {
      toast.error("Please fill in all required fields!");
      return;
    }

    const sDate = new Date(startDate);
    const eDate = new Date(endDate);
    if (eDate < sDate) {
      toast.error("End date cannot be before start date!");
      return;
    }

    if (from.toLowerCase().trim() === to.toLowerCase().trim()) {
      toast.error("Origin and Destination cannot be the same!");
      return;
    }

    const diffDays = Math.ceil(Math.abs(eDate - sDate) / (1000 * 60 * 60 * 24)) + 1;
    const daysStr = `${diffDays} Day${diffDays > 1 ? 's' : ''}`;

    setIsLoading(true);

    const tripInputs = {
      from,
      to,
      travellers,
      startDate,
      endDate,
      budget,
      days: daysStr,
      travelStyle,
      transportPreference,
      preferences // preferences saved from the preferences questionnaire
    };

    try {
      // Fetch Gemini Itinerary
      const itineraryPromise = generateItinerary(tripInputs);
      // Fetch Weather Forecast
      const weatherPromise = fetchWeatherForecast(to, startDate, endDate);

      const [itineraryResult, weatherResult] = await Promise.all([itineraryPromise, weatherPromise]);

      const fullTripData = {
        id: `trip_${Date.now()}`,
        inputs: tripInputs,
        itinerary: itineraryResult,
        weather: weatherResult,
        dateCreated: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })
      };

      // Store in context
      saveTripInputs(tripInputs);
      saveActiveItinerary({ itinerary: itineraryResult, weather: weatherResult });
      addTripToHistory(fullTripData);

      toast.success("AI Itinerary generated successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Error generating trip. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div 
        style={{ 
          minHeight: "100vh", 
          display: "flex", 
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          position: "relative"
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
            marginTop: "40px"
          }}
        >
          {/* Animated Spinner container */}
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
              Analyzing your preferences and checking climate patterns for {to || "your destination"} to curate the ultimate day-wise travel planner.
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

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        paddingBottom: "60px"
      }}
    >
      {/* Header */}
      <Header />

      {/* Main Container */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 20px",
          position: "relative",
          zIndex: 5,
        }}
      >
        {/* Intro */}
        <div style={{ textAlign: "center", marginBottom: "40px", maxWidth: "800px" }}>
          <h2
            style={{
              fontSize: "46px",
              fontWeight: "900",
              marginBottom: "15px",
              letterSpacing: "-1px",
              lineHeight: "1.1"
            }}
          >
            Smart Trips. Smarter Plans.
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "18px",
              lineHeight: "1.5",
              margin: 0
            }}
          >
            Plan your perfect trip with AI-powered insights, local tips, weather forecasts and budget planning.
          </p>
        </div>

        {/* MakeMyTrip Style Glass Panel Form */}
        <form
          onSubmit={handleGenerateTrip}
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "1150px",
            padding: "35px",
            display: "flex",
            flexDirection: "column",
            gap: "30px",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {/* Section: Required Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "var(--accent-color)", letterSpacing: "1px", textAlign: "left" }}>
              Trip Requirements
            </span>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "1px",
                background: "var(--border-color)",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid var(--border-color)",
              }}
            >
              {/* ORIGIN Field */}
              <div style={{ background: "var(--bg-card)", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <PlaneTakeoff size={14} style={{ color: "var(--accent-color)" }} />
                  Origin
                </div>
                <input
                  type="text"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="Starting Point (e.g. Hyderabad)"
                  required
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "16px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    width: "100%",
                    borderBottom: "1px dashed var(--border-color)",
                    padding: "4px 0",
                  }}
                />
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Where do you start?</span>
              </div>

              {/* DESTINATION Field */}
              <div style={{ background: "var(--bg-card)", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <MapPin size={14} style={{ color: "var(--accent-color)" }} />
                  Destination
                </div>
                <input
                  type="text"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Where to? (e.g. Bali)"
                  required
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "16px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    width: "100%",
                    borderBottom: "1px dashed var(--border-color)",
                    padding: "4px 0",
                  }}
                />
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Any country or city</span>
              </div>

              {/* TRAVELLERS Field */}
              <div style={{ background: "var(--bg-card)", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <Users size={14} style={{ color: "var(--accent-color)" }} />
                  Travellers
                </div>
                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "16px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    cursor: "pointer",
                    width: "100%",
                    padding: "4px 0",
                  }}
                >
                  {travellerOptions.map((opt) => (
                    <option key={opt} value={opt} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                      {opt}
                    </option>
                  ))}
                </select>
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Number of members</span>
              </div>

              {/* START DATE Field */}
              <div style={{ background: "var(--bg-card)", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <Calendar size={14} style={{ color: "var(--accent-color)" }} />
                  Start Date
                </div>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    width: "100%",
                    cursor: "pointer",
                  }}
                />
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Departure date</span>
              </div>

              {/* END DATE Field */}
              <div style={{ background: "var(--bg-card)", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <Calendar size={14} style={{ color: "var(--accent-color)" }} />
                  End Date
                </div>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    width: "100%",
                    cursor: "pointer",
                  }}
                />
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Return date</span>
              </div>

              {/* BUDGET Field */}
              <div style={{ background: "var(--bg-card)", padding: "18px", display: "flex", flexDirection: "column", gap: "6px", textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <Wallet size={14} style={{ color: "var(--accent-color)" }} />
                  Budget
                </div>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "16px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    cursor: "pointer",
                    width: "100%",
                    padding: "4px 0",
                  }}
                >
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                      {opt}
                    </option>
                  ))}
                </select>
                <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Spending level</span>
              </div>
            </div>
          </div>

          {/* Section: Optional Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "1px", textAlign: "left" }}>
              Optional Preferences
            </span>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              {/* Travel Style Select */}
              <div 
                className="glass-card" 
                style={{ 
                  padding: "18px 24px", 
                  display: "flex", 
                  flexDirection: "column", 
                  gap: "6px", 
                  textAlign: "left",
                  borderRadius: "16px",
                  border: "1px solid var(--border-color)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <Luggage size={14} style={{ color: "var(--accent-color)" }} />
                  Travel Style
                </div>
                <select
                  value={travelStyle}
                  onChange={(e) => setTravelStyle(e.target.value)}
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    cursor: "pointer",
                    width: "100%",
                    padding: "4px 0"
                  }}
                >
                  {travelStyleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Transport Preference Select */}
              <div 
                className="glass-card" 
                style={{ 
                  padding: "18px 24px", 
                  display: "flex", 
                  flexDirection: "column", 
                  gap: "6px", 
                  textAlign: "left",
                  borderRadius: "16px",
                  border: "1px solid var(--border-color)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px", fontWeight: "700", textTransform: "uppercase" }}>
                  <Car size={14} style={{ color: "var(--accent-color)" }} />
                  Transport Preference
                </div>
                <select
                  value={transportPreference}
                  onChange={(e) => setTransportPreference(e.target.value)}
                  style={{
                    background: "transparent",
                    border: "none",
                    fontSize: "15px",
                    fontWeight: "700",
                    color: "var(--text-primary)",
                    outline: "none",
                    cursor: "pointer",
                    width: "100%",
                    padding: "4px 0"
                  }}
                >
                  {transportOptions.map((opt) => (
                    <option key={opt.value} value={opt.value} style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Search Button Container */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: "10px" }}>
            <button
              type="submit"
              className="glass-btn"
              style={{
                padding: "16px 50px",
                fontSize: "18px",
                borderRadius: "30px",
                boxShadow: "0 8px 25px var(--accent-bg-glow)",
              }}
            >
              <Sparkles size={20} />
              Generate AI Trip
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateTrip;