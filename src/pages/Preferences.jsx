import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Compass, Sparkles } from "lucide-react";
import Header from "../components/Header";
import { useTrip } from "../context/TripContext";

function Preferences() {
  const navigate = useNavigate();
  const { savePreferences } = useTrip();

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

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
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
            maxWidth: "600px",
            padding: "45px 35px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
            boxShadow: "var(--shadow-lg)",
            border: "1px solid var(--border-color)",
          }}
        >
          {/* Progress */}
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
                Tailoring Your Experience
              </span>
              <span>
                {currentQuestion + 1} of {questions.length}
              </span>
            </div>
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preferences;