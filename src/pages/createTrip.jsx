import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
import { useTrip } from "../context/TripContext";
import axios from "axios";
import destinations from "../data/places";
import Header from "../components/Header";
import TripForm from "../components/create-trip/TripForm";
import { Sparkles } from "lucide-react";

import LoadingScreen from "../components/create-trip/LoadingScreen";
import TravelTipBubble from "../components/create-trip/TravelTipBubble";
import DestinationPreview from "../components/create-trip/DestinationPreview";
import AICapabilities from "../components/create-trip/AICapabilities";

function CreateTrip() {
  const navigate = useNavigate();
  const location = useLocation();
  const { preferences, saveTripInputs, saveActiveItinerary, addTripToHistory } = useTrip();

  const [from, setFrom] = useState("");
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
    const matched = destinations.find((d) =>
      d.name.toLowerCase().includes(cleanTo)
    );
    if (matched) {
      setPreviewImage(matched.hero);
    } else {
      // Fallback dynamic landscape cover
      setPreviewImage("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80");
    }
  }, [to]);

  // Rotates the image index every 10 seconds (each image stays for 10 seconds)
  /*useEffect(() => {
    if (activeImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % activeImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [activeImages.length]);  */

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
      toast.error("Origin and destination cannot be the same!");
      return;
    }

    const diffDays =
      Math.ceil(Math.abs(eDate - sDate) / (1000 * 60 * 60 * 24)) + 1;
    const daysStr = `${diffDays} Day${diffDays > 1 ? "s" : ""}`;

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
      const tripResponse = await axios.post(
        "http://localhost:5000/api/trips/create",
        {
          origin: from,
          destination: to,
          people: parseInt(travellers.match(/\d+/)?.[0]) || 1,
          budget: Number(budget),
          startDate,
          endDate,
          interests: preferences,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const tripId = tripResponse.data.trip._id;

      const aiResponse = await axios.get(
        `http://localhost:5000/api/ai/generate/${tripId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const itineraryResult = aiResponse.data;

      const fullTripData = {
        id: tripId,
        inputs: tripInputs,
        itinerary: itineraryResult,
        weather: itineraryResult.weatherForecast,
        dateCreated: new Date().toLocaleDateString(),
      };

      saveTripInputs(tripInputs);
      saveActiveItinerary({
        itinerary: itineraryResult,
        weather: itineraryResult.weatherForecast,
      });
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

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "10px",
    border: "1px solid var(--border-color)",
    background: "var(--bg-input, rgba(255,255,255,0.07))",
    color: "var(--text-primary)",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    fontSize: "11px",
    fontWeight: "700",
    letterSpacing: "0.06em",
    color: "var(--text-muted)",
    marginBottom: "6px",
    display: "block",
  };

  if (isLoading) {
    return <LoadingScreen to={to} />;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        width: "100%",
        background: "var(--bg-primary)",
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
          .planner-card-split { grid-template-columns: 1fr !important; }
          .visual-preview-panel {
            height: 180px !important;
            border-right: none !important;
            border-bottom: 1px solid var(--border-color) !important;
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
              textShadow: "0 4px 15px rgba(0,0,0,0.4)",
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
              textShadow: "0 2px 8px rgba(0,0,0,0.4)",
            }}
          >
            Plan your perfect trip with AI-powered insights, weather forecasts and local tips.
          </p>
        </div>

        {/* Card */}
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
            minHeight: "480px",
          }}
        >
          {/* Left: destination image */}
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
            style={{
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              justifyContent: "center",
            }}
          >
            {/* From / To */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <label style={labelStyle}>STARTING LOCATION</label>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="e.g. Mumbai, India"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  required
                />
              </div>
              <div>
                <label style={labelStyle}>WHERE TO?</label>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder="e.g. Switzerland"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Start / End date */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <label style={labelStyle}>START DATE</label>
                <input
                  style={inputStyle}
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label style={labelStyle}>END DATE</label>
                <input
                  style={inputStyle}
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Travellers / Budget */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
              <div>
                <label style={labelStyle}>TRAVELLERS</label>
                <select
                  style={inputStyle}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  required
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={`${n} Traveller${n > 1 ? "s" : ""}`}>
                      {n} Traveller{n > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>BUDGET (₹)</label>
                <input
                  style={inputStyle}
                  type="number"
                  placeholder="Enter budget in ₹"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  min="0"
                  required
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              style={{
                marginTop: "4px",
                padding: "15px",
                borderRadius: "12px",
                border: "none",
                background: "var(--accent-gradient)",
                color: "#fff",
                fontSize: "15px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "opacity 0.2s",
                width: "100%",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <Sparkles size={18} />
              Generate Trip Plan
            </button>
          </TripForm>
        </div>

        <AICapabilities />
      </div>
      </div>
  
  );
}

export default CreateTrip;