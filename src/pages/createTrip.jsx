import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import Sidebar from "../components/Sidebar";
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

const CURATED_SCENIC_IMAGES = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", // Yosemite Valley
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80", // Bali Temple
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", // Swiss Alps
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", // Santorini
  "https://images.unsplash.com/photo-1493976040374-dfdb4c0f0ac2?auto=format&fit=crop&w=800&q=80", // Kyoto bamboo forest
  "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80", // Maldives
  "https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=800&q=80", // Iceland
  "https://images.unsplash.com/photo-1486806756980-ff6160eac194?auto=format&fit=crop&w=800&q=80"  // Amalfi Coast
];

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

  // State for optional inputs, prefilled from onboarding preferences if present
  const [travelPace, setTravelPace] = useState(() => preferences?.travelPace || "");
  const [accommodationPreference, setAccommodationPreference] = useState(() => preferences?.accommodationPreference || "");

  const [isLoading, setIsLoading] = useState(false);

  // Index tracker for the cycling visual slideshow
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Derive the active list of images based on the destination 'to' input dynamically
  const getActiveImagesList = () => {
    if (!to) {
      return CURATED_SCENIC_IMAGES;
    }
    const cleanTo = to.toLowerCase().split(",")[0].trim();
    const matched = destinations.find(d => d.name.toLowerCase().includes(cleanTo));
    if (matched) {
      return [matched.hero, ...matched.photos];
    }
    return CURATED_SCENIC_IMAGES;
  };

  const activeImages = getActiveImagesList();
  
  // Safe index resolution: guards against index out-of-bounds on list length change (e.g. typing)
  const safeIndex = currentImageIndex < activeImages.length ? currentImageIndex : 0;
  const previewImage = activeImages[safeIndex] || CURATED_SCENIC_IMAGES[0];

  // Reset index to 0 whenever the destination input 'to' changes to start slideshow from the beginning
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [to]);

  // Rotates the image index every 10 seconds (each image stays for 10 seconds)
  useEffect(() => {
    if (activeImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % activeImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [activeImages.length]);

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
      // Optional MERN parameters contract
      vibes: preferences?.vibes || [],
      foodPreferences: preferences?.foodPreferences || [],
      accommodationPreference,
      travelPace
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
        width: "100%",
        background: "var(--bg-primary)",
        position: "relative",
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

      {/* Left Sidebar */}
      <Sidebar currentActive="plan" />

      {/* Main content area */}
      <div
        style={{
          flex: 1,
          height: "100vh",
          overflowY: "auto",
          position: "relative",
          padding: "30px 40px 40px 30px",
          boxSizing: "border-box",
          backgroundImage: `linear-gradient(to bottom, rgba(11, 15, 25, 0.65), rgba(11, 15, 25, 0.85)), url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Floating AI Advice Assistant Bubble (positioned top-right) */}
        <TravelTipBubble />

        {/* Inner container */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            maxWidth: "1100px",
            margin: "0 auto",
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
            travelPace={travelPace}
            setTravelPace={setTravelPace}
            accommodationPreference={accommodationPreference}
            setAccommodationPreference={setAccommodationPreference}
            onSubmit={handleGenerateTrip}
          />
        </div>

        {/* Feature Highlights Grid Section */}
        <AICapabilities />
      </div>
      </div>
    </div>
  );
}

export default CreateTrip;