import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Header from "../components/Header";
import destinations from "../data/places";
import { useAuth } from "../context/AuthContext";

function Landing() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-play interval
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === destinations.length - 1 ? 0 : prev + 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev === 0 ? destinations.length - 1 : prev - 1));
    setTimeout(() => setIsAnimating(false), 500);
  };

  const currentDestination = destinations[currentIndex];

  const handleStartPlanning = () => {
    if (isAuthenticated) {
      navigate("/preferences");
    } else {
      navigate("/login");
    }
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Background Images with Crossfade */}
      <div style={{ position: "absolute", inset: 0, zIndex: -1 }}>
        {destinations.map((dest, idx) => (
          <div
            key={dest.name}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url(${dest.hero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: idx === currentIndex ? 1 : 0,
              transition: "opacity 0.8s ease-in-out",
              transform: idx === currentIndex ? "scale(1.05)" : "scale(1.0)",
              filter: "brightness(0.65)",
            }}
          />
        ))}
        {/* Soft color overlay to boost glass effect */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(15, 23, 42, 0.4))",
          }}
        />
      </div>

      {/* Header */}
      <Header />

      {/* Carousel Core Section */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "40px 60px",
          position: "relative",
          zIndex: 5,
        }}
      >
        {/* Text Details Card (Glassmorphic) */}
        <div
          className="glass-panel"
          onClick={handleStartPlanning}
          style={{
            maxWidth: "600px",
            padding: "45px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            cursor: "pointer",
            transition: "transform 0.3s ease, border-color 0.3s ease",
            alignItems: "flex-start",
            textAlign: "left",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-4px)";
            e.currentTarget.style.borderColor = "var(--accent-color)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.borderColor = "var(--border-color)";
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "var(--accent-bg-glow)",
              padding: "6px 12px",
              borderRadius: "20px",
              border: "1px solid var(--accent-color)",
              color: "white",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            <MapPin size={16} />
            Explore Destination
          </div>

          <h2
            style={{
              fontSize: "56px",
              color: "#ffffff",
              fontWeight: "900",
              lineHeight: "1.1",
              margin: 0,
              textShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          >
            {currentDestination.name}
          </h2>

          <p
            style={{
              fontSize: "18px",
              color: "rgba(255, 255, 255, 0.85)",
              lineHeight: "1.6",
              margin: 0,
            }}
          >
            {currentDestination.description}
          </p>

          <div
            className="glass-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleStartPlanning();
            }}
            style={{
              marginTop: "10px",
              background: "var(--accent-gradient)",
              alignSelf: "flex-start",
            }}
          >
            Start Planning Trip
            <ArrowRight size={18} />
          </div>
        </div>

        {/* Thumbnail Preview Deck on the right (Desktop only) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            alignItems: "flex-end",
            maxHeight: "450px",
            overflowY: "auto",
            paddingRight: "10px",
            scrollbarWidth: "none",
          }}
        >
          {destinations.map((dest, idx) => {
            // Show current, next 2 and previous 1 for a rotating ring look
            const isNear = Math.abs(idx - currentIndex) <= 2 || idx === destinations.length - 1 && currentIndex <= 1 || idx === 0 && currentIndex >= destinations.length - 2;
            if (!isNear) return null;

            return (
              <div
                key={dest.name + "-thumb"}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isAuthenticated) {
                    navigate("/login");
                  } else {
                    setCurrentIndex(idx);
                  }
                }}
                style={{
                  width: "180px",
                  height: "80px",
                  borderRadius: "12px",
                  backgroundImage: `url(${dest.hero})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: idx === currentIndex ? "3px solid var(--accent-color)" : "1.5px solid rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "10px",
                  transition: "all 0.3s ease",
                  transform: idx === currentIndex ? "scale(1.05)" : "scale(1.0)",
                  opacity: idx === currentIndex ? 1 : 0.7,
                  position: "relative",
                  boxShadow: "0 8px 16px rgba(0,0,0,0.3)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.08)";
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = idx === currentIndex ? "scale(1.05)" : "scale(1.0)";
                  e.currentTarget.style.opacity = idx === currentIndex ? "1" : "0.7";
                }}
              >
                {/* Dark shade inside thumb */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(0, 0, 0, 0.4)",
                    borderRadius: "9px",
                    zIndex: 1,
                  }}
                />
                <span
                  style={{
                    color: "white",
                    fontWeight: "700",
                    fontSize: "12px",
                    zIndex: 2,
                    textShadow: "0 1px 3px rgba(0,0,0,0.8)",
                  }}
                >
                  {dest.name.split(",")[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Controls */}
      <div
        style={{
          position: "absolute",
          left: "60px",
          bottom: "40px",
          display: "flex",
          gap: "16px",
          zIndex: 10,
        }}
      >
        <button
          onClick={handlePrev}
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            color: "white",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-color)";
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={handleNext}
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer",
            color: "white",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-color)";
            e.currentTarget.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          <ChevronRight size={24} />
        </button>

        {/* Carousel Slide Indicators */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "20px" }}>
          {destinations.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? "32px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: idx === currentIndex ? "var(--accent-color)" : "rgba(255, 255, 255, 0.4)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Landing;