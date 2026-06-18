import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Compass, Sparkles, ArrowRight, ArrowLeft, Check } from "lucide-react";
import Header from "../components/Header";
import { useTrip } from "../context/TripContext";

const VIBE_OPTIONS = [
  { label: "🌴 Relaxing", value: "Relaxing" },
  { label: "🏔️ Adventure", value: "Adventure" },
  { label: "🍜 Foodie", value: "Foodie" },
  { label: "🏛️ Cultural", value: "Cultural" },
  { label: "🎉 Nightlife", value: "Nightlife" },
  { label: "📸 Photography", value: "Photography" },
  { label: "🛍️ Shopping", value: "Shopping" },
  { label: "🌿 Nature", value: "Nature" },
  { label: "💎 Luxury", value: "Luxury" },
  { label: "❤️ Romantic", value: "Romantic" },
  { label: "👨‍👩‍👧 Family Friendly", value: "Family Friendly" },
  { label: "🎒 Backpacking", value: "Backpacking" }
];

const FOOD_OPTIONS = [
  { label: "🥦 Vegetarian", value: "Vegetarian" },
  { label: "🌱 Vegan", value: "Vegan" },
  { label: "🍖 Non Vegetarian", value: "Non Vegetarian" },
  { label: "🦞 Seafood", value: "Seafood" },
  { label: "🍢 Street Food", value: "Street Food" },
  { label: "🍽️ Fine Dining", value: "Fine Dining" },
  { label: "☕ Cafe Hopping", value: "Cafe Hopping" },
  { label: "🍰 Desserts", value: "Desserts" },
  { label: "🍛 Local Cuisine", value: "Local Cuisine" }
];

const ACCOMMODATION_OPTIONS = [
  { label: "🏢 Hostel", value: "Hostel", desc: "Social, budget-friendly shared spaces" },
  { label: "🏨 Budget Hotel", value: "Budget Hotel", desc: "No-frills privacy and comfort" },
  { label: "🏢 Mid Range Hotel", value: "Mid Range Hotel", desc: "Modern amenities and reliable quality" },
  { label: "🏰 Luxury Hotel", value: "Luxury Hotel", desc: "Premium stays and elite services" },
  { label: "🏝️ Resort", value: "Resort", desc: "All-inclusive experiences and relaxation" }
];

const PACE_OPTIONS = [
  { label: "🐌 Slow Relaxed", value: "Slow Relaxed", desc: "Immerse deeply, sleep in, zero rush" },
  { label: "⚖️ Balanced", value: "Balanced", desc: "Mix of top sights and leisure time" },
  { label: "⚡ Fast Paced", value: "Fast Paced", desc: "Maximize coverage, cover many spots daily" }
];

function Preferences() {
  const navigate = useNavigate();
  const { savePreferences } = useTrip();

  const [step, setStep] = useState(1);

  // Travel Personality State
  const [vibes, setVibes] = useState([]);
  const [foodPreferences, setFoodPreferences] = useState([]);
  const [accommodationPreference, setAccommodationPreference] = useState("");
  const [travelPace, setTravelPace] = useState("");

  const handleToggleVibe = (val) => {
    setVibes(prev => 
      prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    );
  };

  const handleToggleFood = (val) => {
    setFoodPreferences(prev => 
      prev.includes(val) ? prev.filter(f => f !== val) : [...prev, val]
    );
  };

  const handleNext = () => {
    if (step === 1 && vibes.length === 0) {
      toast.error("Please select at least one Travel Vibe!");
      return;
    }
    if (step === 2 && foodPreferences.length === 0) {
      toast.error("Please select at least one Food Preference!");
      return;
    }
    if (step === 3 && !accommodationPreference) {
      toast.error("Please select an Accommodation Preference!");
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleComplete = () => {
    if (!travelPace) {
      toast.error("Please select your Travel Pace!");
      return;
    }

    const onboardingPrefs = {
      vibes,
      foodPreferences,
      accommodationPreference,
      travelPace
    };

    savePreferences(onboardingPrefs);
    toast.success("Personality onboarding completed!");
    navigate("/create-trip");
  };

  const progressPercent = (step / 4) * 100;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        background: "radial-gradient(circle at top right, var(--bg-ambient-1), transparent), radial-gradient(circle at bottom left, var(--bg-ambient-2), transparent)",
      }}
    >
      <Header />

      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
        }}
      >
        <div
          className="glass-panel"
          style={{
            width: "100%",
            maxWidth: "700px",
            padding: "45px 35px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {/* Progress Indicator */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "14px",
                fontWeight: "700",
                color: "var(--accent-color)",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Compass size={16} />
                Travel Personality Onboarding
              </span>
              <span>
                Step {step} of 4
              </span>
            </div>
            
            {/* Progress Bar */}
            <div
              style={{
                height: "6px",
                width: "100%",
                background: "var(--bg-button)",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progressPercent}%`,
                  background: "var(--accent-gradient)",
                  borderRadius: "10px",
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>

          {/* Step 1: Vibes */}
          {step === 1 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 style={{ fontSize: "26px", fontWeight: "800", margin: 0 }}>Select your Travel Vibes</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>What activities are you seeking for this journey?</p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))", gap: "12px", marginTop: "10px" }}>
                {VIBE_OPTIONS.map((opt) => {
                  const selected = vibes.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleToggleVibe(opt.value)}
                      className="glass-card"
                      style={{
                        padding: "20px 10px",
                        fontSize: "14.5px",
                        fontWeight: "700",
                        cursor: "pointer",
                        border: selected ? "2px solid var(--accent-color)" : "1px solid var(--border-color)",
                        background: selected ? "var(--accent-bg-glow)" : "var(--bg-card)",
                        color: "var(--text-primary)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "8px",
                        transition: "all 0.2s ease",
                        position: "relative"
                      }}
                    >
                      <span style={{ fontSize: "24px" }}>{opt.label.split(" ")[0]}</span>
                      <span>{opt.label.split(" ").slice(1).join(" ")}</span>
                      {selected && (
                        <Check size={14} style={{ position: "absolute", top: "8px", right: "8px", color: "var(--accent-color)" }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Food Preferences */}
          {step === 2 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 style={{ fontSize: "26px", fontWeight: "800", margin: 0 }}>Culinary & Food Preferences</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>Help us customize restaurant maps and meal choices</p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: "12px", marginTop: "10px" }}>
                {FOOD_OPTIONS.map((opt) => {
                  const selected = foodPreferences.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleToggleFood(opt.value)}
                      className="glass-card"
                      style={{
                        padding: "16px 10px",
                        fontSize: "14.5px",
                        fontWeight: "700",
                        cursor: "pointer",
                        border: selected ? "2px solid var(--accent-color)" : "1px solid var(--border-color)",
                        background: selected ? "var(--accent-bg-glow)" : "var(--bg-card)",
                        color: "var(--text-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        transition: "all 0.2s ease"
                      }}
                    >
                      <span style={{ fontSize: "20px" }}>{opt.label.split(" ")[0]}</span>
                      <span>{opt.label.split(" ").slice(1).join(" ")}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Accommodations */}
          {step === 3 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 style={{ fontSize: "26px", fontWeight: "800", margin: 0 }}>Where would you like to stay?</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>We will search for lodging matching this style</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "10px" }}>
                {ACCOMMODATION_OPTIONS.map((opt) => {
                  const selected = accommodationPreference === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setAccommodationPreference(opt.value)}
                      className="glass-card"
                      style={{
                        padding: "16px 20px",
                        textAlign: "left",
                        cursor: "pointer",
                        border: selected ? "2px solid var(--accent-color)" : "1px solid var(--border-color)",
                        background: selected ? "var(--accent-bg-glow)" : "var(--bg-card)",
                        color: "var(--text-primary)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        transition: "all 0.2s ease"
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: "16px", display: "block" }}>{opt.label}</strong>
                        <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{opt.desc}</span>
                      </div>
                      {selected && <Check size={18} style={{ color: "var(--accent-color)" }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Pace */}
          {step === 4 && (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <h2 style={{ fontSize: "26px", fontWeight: "800", margin: 0 }}>What is your Travel Pace?</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>Determines how many hours of activities are scheduled daily</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "10px" }}>
                {PACE_OPTIONS.map((opt) => {
                  const selected = travelPace === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => setTravelPace(opt.value)}
                      className="glass-card"
                      style={{
                        padding: "18px 20px",
                        textAlign: "left",
                        cursor: "pointer",
                        border: selected ? "2px solid var(--accent-color)" : "1px solid var(--border-color)",
                        background: selected ? "var(--accent-bg-glow)" : "var(--bg-card)",
                        color: "var(--text-primary)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        transition: "all 0.2s ease"
                      }}
                    >
                      <div>
                        <strong style={{ fontSize: "16px", display: "block" }}>{opt.label}</strong>
                        <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{opt.desc}</span>
                      </div>
                      {selected && <Check size={18} style={{ color: "var(--accent-color)" }} />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "15px" }}>
            {step > 1 ? (
              <button
                onClick={handleBack}
                className="glass-btn-secondary"
                style={{
                  padding: "12px 24px",
                  borderRadius: "12px",
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <div /> // Spacer
            )}

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="glass-btn"
                style={{
                  padding: "12px 24px",
                  borderRadius: "12px",
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                Next
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                className="glass-btn"
                style={{
                  padding: "12px 28px",
                  borderRadius: "12px",
                  fontSize: "15px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
                  boxShadow: "0 4px 15px rgba(99, 102, 241, 0.4)"
                }}
              >
                Complete
                <Sparkles size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preferences;