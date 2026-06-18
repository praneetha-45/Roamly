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
    {
      question: "Mountains or Beaches?",
      subtitle: "Choose the environment that speaks to your soul",
      options: [
        { label: "🏔️ Mountains", value: "Mountains" },
        { label: "🏖️ Beaches", value: "Beaches" }
      ],
    },
    {
      question: "Luxury or Budget?",
      subtitle: "Select how you prefer to explore and stay",
      options: [
        { label: "✨ Luxury", value: "Luxury" },
        { label: "💰 Budget", value: "Budget" }
      ],
    },
    {
      question: "Adventure or Relaxation?",
      subtitle: "Decide the pace of your travel plan",
      options: [
        { label: "🚵 Adventure", value: "Adventure" },
        { label: "😌 Relaxation", value: "Relaxation" }
      ],
    },
    {
      question: "Foodie or Sightseeing?",
      subtitle: "Pick your primary focus area",
      options: [
        { label: "🍜 Foodie", value: "Foodie" },
        { label: "📸 Sightseeing", value: "Sightseeing" }
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (answer) => {
    const updatedAnswers = [...answers, answer];
    setAnswers(updatedAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      savePreferences(updatedAnswers);
      toast.success("Preferences saved successfully!");
      setTimeout(() => {
        navigate("/create-trip");
      }, 800);
    }
  };

  const currentQ = questions[currentQuestion];
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
      }}
    >
      {/* Header */}
      <Header />

      {/* Content wrapper */}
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
          {/* Progress Section */}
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
            
            {/* Progress Bar Container */}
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

          {/* Question Text */}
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

          {/* Option Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "20px",
              marginTop: "10px",
            }}
          >
            {currentQ.options.map((option) => (
              <button
                key={option.value}
                className="glass-card"
                onClick={() => handleAnswer(option.value)}
                style={{
                  padding: "35px 20px",
                  fontSize: "18px",
                  fontWeight: "700",
                  color: "var(--text-primary)",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "12px",
                  border: "1px solid var(--border-color)",
                }}
              >
                <span style={{ fontSize: "36px" }}>
                  {option.label.split(" ")[0]}
                </span>
                <span>
                  {option.label.split(" ").slice(1).join(" ")}
                </span>
              </button>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "6px",
              color: "var(--text-muted)",
              fontSize: "12px",
              marginTop: "5px",
            }}
          >
            <Sparkles size={14} style={{ color: "var(--accent-color)" }} />
            Answers will refine your AI trip suggestions
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preferences;