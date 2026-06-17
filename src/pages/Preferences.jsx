import React, { useState } from "react";

function Preferences() {
  const questions = [
    {
      question: "What type of destination do you prefer?",
      options: ["🏔️ Mountains", "🏖️ Beaches"],
    },
    {
      question: "What is your travel style?",
      options: ["✨ Luxury", "💰 Budget"],
    },
    {
      question: "What kind of experience do you enjoy?",
      options: ["🚵 Adventure", "😌 Relaxation"],
    },
    {
      question: "What interests you more while traveling?",
      options: ["🍜 Foodie Experiences", "📸 Sightseeing"],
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
      alert("Preferences Saved Successfully!");
      console.log(updatedAnswers);

      // Navigate to dashboard/home page here
      // navigate("/home")
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.progress}>
          Question {currentQuestion + 1} of {questions.length}
        </div>

        <h2 style={styles.question}>
          {questions[currentQuestion].question}
        </h2>

        <div style={styles.options}>
          {questions[currentQuestion].options.map((option) => (
            <button
              key={option}
              style={styles.optionCard}
              onClick={() => handleAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px",
  },

  card: {
    width: "550px",
    background: "#fff",
    borderRadius: "20px",
    padding: "40px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
    textAlign: "center",
  },

  progress: {
    color: "#6c63ff",
    fontWeight: "600",
    marginBottom: "20px",
  },

  question: {
    color: "#333",
    marginBottom: "35px",
    fontSize: "28px",
  },

  options: {
    display: "grid",
    gap: "20px",
  },

  optionCard: {
    padding: "20px",
    border: "2px solid #e5e7eb",
    borderRadius: "15px",
    background: "#fff",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Preferences;