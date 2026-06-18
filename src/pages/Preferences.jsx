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

<<<<<<< HEAD
  const questions = [
    // 1 — Environment
    {
      question: "Mountains or Beaches?",
      subtitle: "Choose the environment that speaks to your soul",
      type: "grid",
      multi: false,
      options: [
        { label: "🏔️ Mountains",   value: "Mountains" },
        { label: "🏖️ Beaches",     value: "Beaches" },
        { label: "🏙️ Cities",      value: "Cities" },
        { label: "🌲 Forests",     value: "Forests" },
        { label: "🏜️ Deserts",     value: "Deserts" },
        { label: "❄️ Snow",        value: "Snow" },
      ],
    },

    // 2 — Travel Pace
    {
      question: "What's your travel pace?",
      subtitle: "How do you like to move through a destination?",
      type: "grid",
      multi: false,
      options: [
        { label: "🐢 Slow & Deep",   value: "Slow" },
        { label: "🚗 Balanced",      value: "Balanced" },
        { label: "⚡ Fast & Full",   value: "Fast" },
      ],
    },

    // 3 — Budget Style
    {
      question: "What's your budget style?",
      subtitle: "This shapes accommodation, dining, and activity picks",
      type: "grid",
      multi: false,
      options: [
        { label: "🎒 Budget",         value: "Budget" },
        { label: "☕ Mid-range",      value: "Mid-range" },
        { label: "💎 Luxury",         value: "Luxury" },
        { label: "✨ Splurge-worthy", value: "Splurge" },
      ],
    },

    // 4 — Interests (multi-select tags)
    {
      question: "What excites you most?",
      subtitle: "Pick all that apply — we'll prioritize these in your itinerary",
      type: "tags",
      multi: true,
      options: [
        { label: "🏛️ History & heritage",      value: "History" },
        { label: "🍜 Local food & cuisine",    value: "Food" },
        { label: "🪂 Adventure sports",        value: "Adventure" },
        { label: "🌃 Nightlife",               value: "Nightlife" },
        { label: "🎨 Art & museums",           value: "Art" },
        { label: "🏗️ Architecture",            value: "Architecture" },
        { label: "📷 Street photography",      value: "Photography" },
        { label: "🧘 Wellness & spa",          value: "Wellness" },
        { label: "🛍️ Shopping",               value: "Shopping" },
        { label: "🎵 Live music",              value: "Music" },
        { label: "🥾 Nature hikes",            value: "Hiking" },
        { label: "🛕 Religious sites",         value: "Religious" },
        { label: "🦁 Wildlife",               value: "Wildlife" },
        { label: "🎉 Festivals",              value: "Festivals" },
        { label: "⛵ Boat & water trips",      value: "Water" },
        { label: "👨‍🍳 Cooking classes",        value: "Cooking" },
        { label: "💎 Off-beaten-path gems",   value: "HiddenGems" },
        { label: "🤝 Volunteer experiences",  value: "Volunteer" },
      ],
    },

    // 5 — Food Preferences (multi-select tags)
    {
      question: "What are your food preferences?",
      subtitle: "Helps us recommend the right restaurants and food stops",
      type: "tags",
      multi: true,
      options: [
        { label: "🥗 Vegetarian",        value: "Vegetarian" },
        { label: "🌱 Vegan",             value: "Vegan" },
        { label: "☪️ Halal",             value: "Halal" },
        { label: "✡️ Kosher",            value: "Kosher" },
        { label: "🌾 Gluten-free",       value: "GlutenFree" },
        { label: "🦞 Seafood lover",     value: "Seafood" },
        { label: "🥙 Street food",       value: "StreetFood" },
        { label: "🍷 Fine dining",       value: "FineDining" },
        { label: "🗺️ Local cuisine only", value: "LocalOnly" },
        { label: "🍽️ Open to anything", value: "Anything" },
        { label: "🌶️ No spicy food",    value: "NoSpicy" },
        { label: "⚠️ Allergy-conscious", value: "Allergies" },
      ],
    },

    // 6 — Trip Type
    {
      question: "What kind of trip is this?",
      subtitle: "Sets the overall tone of your itinerary",
      type: "grid",
      multi: false,
      options: [
        { label: "💑 Romantic",          value: "Romantic" },
        { label: "👯 Friends trip",      value: "Friends" },
        { label: "🧍 Solo",             value: "Solo" },
        { label: "👨‍👩‍👧 Family",         value: "Family" },
        { label: "💼 Bleisure",          value: "Bleisure" },
        { label: "🧘 Wellness retreat",  value: "Wellness" },
      ],
    },

    // 7 — Physical Activity Level
    {
      question: "Physical activity level?",
      subtitle: "So we don't book a 20km hike for a relaxation trip",
      type: "grid",
      multi: false,
      options: [
        { label: "🛋️ Very low",         value: "VeryLow" },
        { label: "🚶 Light walking",    value: "Light" },
        { label: "🏃 Moderate",         value: "Moderate" },
        { label: "🧗 High intensity",   value: "High" },
      ],
    },

    // 8 — Time of Day Preference (multi-select tags)
    {
      question: "How do you spend your day?",
      subtitle: "Adjusts your itinerary's morning / afternoon / evening balance",
      type: "tags",
      multi: true,
      options: [
        { label: "🌅 Early bird (6–9am)",      value: "EarlyBird" },
        { label: "☀️ Morning explorer",         value: "Morning" },
        { label: "😴 Midday breaks",            value: "Siesta" },
        { label: "🌤️ Afternoon adventurer",    value: "Afternoon" },
        { label: "🌆 Evening stroller",         value: "Evening" },
        { label: "🌙 Late nights out",          value: "LateNight" },
        { label: "🔄 Flexible / no preference", value: "Flexible" },
      ],
    },

    // 9 — Discovery Style Sliders
    {
      question: "Fine-tune your preferences",
      subtitle: "Drag each slider to set your personal balance",
      type: "sliders",
      multi: false,
      sliders: [
        { key: "popularVsHidden",      left: "Hidden gems",   right: "Popular spots",   defaultVal: 50 },
        { key: "outdoorVsIndoor",      left: "Outdoor",       right: "Indoor",           defaultVal: 40 },
        { key: "spontaneousVsPlanned", left: "Spontaneous",   right: "Fully planned",    defaultVal: 60 },
        { key: "natureVsCulture",      left: "Nature",        right: "Culture & arts",   defaultVal: 50 },
        { key: "quietVsSocial",        left: "Quiet & private", right: "Social & lively", defaultVal: 50 },
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [multiSelected, setMultiSelected] = useState([]);
  const [sliderValues, setSliderValues] = useState({});

  const currentQ = questions[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100;

  // Initialize slider defaults on first render of slider step
  const getSliderValues = () => {
    if (currentQ.type !== "sliders") return {};
    const defaults = {};
    currentQ.sliders.forEach((s) => {
      defaults[s.key] = sliderValues[s.key] !== undefined ? sliderValues[s.key] : s.defaultVal;
    });
    return defaults;
  };

  const handleSingleSelect = (value) => {
    const updatedAnswers = [...answers, value];
    setAnswers(updatedAnswers);
    setMultiSelected([]);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finish(updatedAnswers);
    }
  };

  const toggleMulti = (value) => {
    setMultiSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleMultiConfirm = () => {
    if (multiSelected.length === 0) {
      toast.error("Please select at least one option");
      return;
    }
    const updatedAnswers = [...answers, multiSelected];
    setAnswers(updatedAnswers);
    setMultiSelected([]);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finish(updatedAnswers);
    }
  };

  const handleSliderConfirm = () => {
    const vals = getSliderValues();
    const updatedAnswers = [...answers, vals];
    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      finish(updatedAnswers);
    }
  };

  const finish = (finalAnswers) => {
    savePreferences(finalAnswers);
    toast.success("Preferences saved successfully!");
    setTimeout(() => navigate("/create-trip"), 800);
  };

  const goBack = () => {
    if (currentQuestion === 0) return;
    setCurrentQuestion(currentQuestion - 1);
    setAnswers(answers.slice(0, -1));
    setMultiSelected([]);
  };

  // ── Render helpers ────────────────────────────────────────────

  const renderGrid = () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: currentQ.options.length <= 3 ? "1fr 1fr 1fr" : "1fr 1fr",
        gap: "16px",
        marginTop: "10px",
      }}
    >
      {currentQ.options.map((option) => (
        <button
          key={option.value}
          className="glass-card"
          onClick={() => handleSingleSelect(option.value)}
          style={{
            padding: "28px 16px",
            fontSize: "16px",
            fontWeight: "700",
            color: "var(--text-primary)",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            border: "1px solid var(--border-color)",
            transition: "transform 0.15s ease, border-color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <span style={{ fontSize: "32px" }}>{option.label.split(" ")[0]}</span>
          <span>{option.label.split(" ").slice(1).join(" ")}</span>
        </button>
      ))}
    </div>
  );

  const renderTags = () => (
    <>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          marginTop: "10px",
        }}
      >
        {currentQ.options.map((option) => {
          const selected = multiSelected.includes(option.value);
          return (
            <button
              key={option.value}
              onClick={() => toggleMulti(option.value)}
              style={{
                padding: "8px 16px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                border: selected
                  ? "1.5px solid var(--accent-color)"
                  : "1px solid var(--border-color)",
                background: selected ? "var(--accent-color)20" : "transparent",
                color: selected ? "var(--accent-color)" : "var(--text-secondary)",
                transition: "all 0.2s ease",
              }}
            >
              {option.label}
            </button>
          );
        })}
      </div>
      <button
        onClick={handleMultiConfirm}
        style={{
          marginTop: "24px",
          padding: "14px 40px",
          borderRadius: "12px",
          fontSize: "15px",
          fontWeight: "700",
          cursor: "pointer",
          background: "var(--accent-gradient)",
          color: "#fff",
          border: "none",
          width: "100%",
          transition: "opacity 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Continue →
      </button>
    </>
  );

  const renderSliders = () => {
    const vals = getSliderValues();
    return (
      <>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "10px" }}>
          {currentQ.sliders.map((sl) => (
            <div key={sl.key}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "6px",
                  fontSize: "12px",
                  color: "var(--text-secondary)",
                }}
              >
                <span>{sl.left}</span>
                <span style={{ fontWeight: "700", color: "var(--accent-color)" }}>
                  {sl.left.split(" ")[0]} vs {sl.right.split(" ")[0]}
                </span>
                <span>{sl.right}</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                defaultValue={vals[sl.key]}
                onChange={(e) =>
                  setSliderValues((prev) => ({ ...prev, [sl.key]: parseInt(e.target.value) }))
                }
                style={{ width: "100%", accentColor: "var(--accent-color)" }}
              />
            </div>
          ))}
        </div>
        <button
          onClick={handleSliderConfirm}
          style={{
            marginTop: "28px",
            padding: "14px 40px",
            borderRadius: "12px",
            fontSize: "15px",
            fontWeight: "700",
            cursor: "pointer",
            background: "var(--accent-gradient)",
            color: "#fff",
            border: "none",
            width: "100%",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Continue →
        </button>
      </>
    );
  };

  // ── JSX ──────────────────────────────────────────────────────
=======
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
>>>>>>> f9ca5d44931c6d32db95a81b5e3d0338513cb48b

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
<<<<<<< HEAD
          {/* Progress */}
=======
          {/* Progress Indicator */}
>>>>>>> f9ca5d44931c6d32db95a81b5e3d0338513cb48b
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
<<<<<<< HEAD
=======
            
            {/* Progress Bar */}
>>>>>>> f9ca5d44931c6d32db95a81b5e3d0338513cb48b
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

<<<<<<< HEAD
          {/* Question text */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <h2
              style={{
                fontSize: "26px",
                fontWeight: "800",
                margin: 0,
                lineHeight: "1.3",
              }}
            >
              {currentQ.question}
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "14px", margin: 0 }}>
              {currentQ.subtitle}
            </p>
          </div>

          {/* Dynamic content */}
          {currentQ.type === "grid"    && renderGrid()}
          {currentQ.type === "tags"    && renderTags()}
          {currentQ.type === "sliders" && renderSliders()}

          {/* Footer row: Back + hint */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "-10px",
            }}
          >
            <button
              onClick={goBack}
              disabled={currentQuestion === 0}
              style={{
                background: "transparent",
                border: "none",
                cursor: currentQuestion === 0 ? "default" : "pointer",
                fontSize: "13px",
                color: currentQuestion === 0 ? "var(--text-muted)" : "var(--text-secondary)",
                opacity: currentQuestion === 0 ? 0.4 : 1,
              }}
            >
              ← Back
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "var(--text-muted)",
                fontSize: "12px",
              }}
            >
              <Sparkles size={14} style={{ color: "var(--accent-color)" }} />
              Answers will refine your AI trip suggestions
            </div>
=======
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
>>>>>>> f9ca5d44931c6d32db95a81b5e3d0338513cb48b
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preferences;