import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Header from "../components/Header";
import { useTrip } from "../context/TripContext";
import { generateItinerary } from "../services/geminiService";
import { fetchWeatherForecast } from "../services/weatherService";
import destinations from "../data/places";

// Import refactored modular subcomponents
import LoadingScreen from "../components/create-trip/LoadingScreen";
import TravelTipBubble from "../components/create-trip/TravelTipBubble";
import DestinationPreview from "../components/create-trip/DestinationPreview";
import TripForm from "../components/create-trip/TripForm";
import AICapabilities from "../components/create-trip/AICapabilities";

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

  // Dynamic preview image
  const [previewImage, setPreviewImage] = useState("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80");

  // Dynamic preview image effect based on typed destination
  useEffect(() => {
    if (!to) {
      setPreviewImage("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80");
      return;
    }
    const cleanTo = to.toLowerCase().split(",")[0].trim();
    const matched = destinations.find(d => d.name.toLowerCase().includes(cleanTo));
    if (matched) {
      setPreviewImage(matched.hero);
    } else {
      // Fallback dynamic landscape cover
      setPreviewImage("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80");
    }
  }, [to]);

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
      preferences
    };

    try {
      const itineraryPromise = generateItinerary(tripInputs);
      const weatherPromise = fetchWeatherForecast(to, startDate, endDate);

      const [itineraryResult, weatherResult] = await Promise.all([itineraryPromise, weatherPromise]);

      const fullTripData = {
        id: `trip_${Date.now()}`,
        inputs: tripInputs,
        itinerary: itineraryResult,
        weather: weatherResult,
        dateCreated: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })
      };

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
    return <LoadingScreen to={to} />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        position: "relative",
        overflowX: "hidden",
        // Beautiful Yosemite Valley scenery photo background
        backgroundImage: `linear-gradient(to bottom, rgba(11, 15, 25, 0.5), rgba(11, 15, 25, 0.75)), url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        paddingBottom: "80px"
      }}
    >
      {/* Dynamic Keyframes Injection */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        @keyframes subtleZoom {
          0% { transform: scale(1.0); }
          100% { transform: scale(1.05); }
        }
        @keyframes borderGlow {
          0% { border-color: var(--border-color); }
          50% { border-color: var(--accent-color); }
          100% { border-color: var(--border-color); }
        }
        .advice-bubble {
          animation: float 4s ease-in-out infinite;
        }
        .visual-preview-img {
          transition: background-image 0.6s ease-in-out;
        }
        @media (max-width: 900px) {
          .planner-card-split {
            grid-template-columns: 1fr !important;
          }
          .visual-preview-panel {
            height: 180px !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border-color) !important;
          }
          .floating-advice-container {
            position: relative !important;
            top: auto !important;
            right: auto !important;
            width: 100% !important;
            max-width: 600px !important;
            margin: 20px auto 0 !important;
            float: none !important;
          }
        }
      `}</style>

      {/* Header */}
      <Header />

      {/* Floating AI Advice Assistant Bubble (positioned top-right) */}
      <TravelTipBubble />

      {/* Main Workspace Layout */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "30px 20px",
          position: "relative",
          zIndex: 5,
          maxWidth: "1100px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box"
        }}
      >
        {/* Shortened Dynamic Heading Intro */}
        <div style={{ textAlign: "center", marginBottom: "30px", color: "white" }}>
          <h2
            style={{
              fontSize: "44px",
              fontWeight: "900",
              marginBottom: "10px",
              letterSpacing: "-1px",
              lineHeight: "1.1",
              color: "#ffffff",
              textShadow: "0 4px 15px rgba(0,0,0,0.4)"
            }}
          >
            Smart Trips. Smarter Plans.
          </h2>
          <p
            style={{
              color: "rgba(255, 255, 255, 0.85)",
              fontSize: "16px",
              lineHeight: "1.4",
              margin: 0,
              textShadow: "0 2px 8px rgba(0,0,0,0.4)"
            }}
          >
            Plan your perfect trip with AI-powered insights, weather forecasts and local tips.
          </p>
        </div>

        {/* Airbnb-style centered split glassmorphism card */}
        <div
          className="glass-panel planner-card-split"
          style={{
            width: "100%",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(25px)",
            WebkitBackdropFilter: "blur(25px)",
            display: "grid",
            gridTemplateColumns: "4fr 6fr",
            minHeight: "480px"
          }}
        >
          {/* LEFT: Dynamic Destination Preview Column */}
          <DestinationPreview previewImage={previewImage} />

          {/* RIGHT: Compact Inputs Panel Column */}
          <TripForm
            from={from}
            setFrom={setFrom}
            to={to}
            setTo={setTo}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            travellers={travellers}
            setTravellers={setTravellers}
            budget={budget}
            setBudget={setBudget}
            travelStyle={travelStyle}
            setTravelStyle={setTravelStyle}
            transportPreference={transportPreference}
            setTransportPreference={setTransportPreference}
            onSubmit={handleGenerateTrip}
          />
        </div>

        {/* Feature Highlights Grid Section */}
        <AICapabilities />
      </div>
    </div>
  );
}

export default CreateTrip;