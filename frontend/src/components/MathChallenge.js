import React, { useState, useEffect } from "react";

function MathChallenge({ a, b, onCorrect }) {
  const [answer, setAnswer] = useState("");
  const correctAnswer = a + b;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Enter") checkAnswer();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const checkAnswer = () => {
    if (parseInt(answer) === correctAnswer) {
      onCorrect();
      setAnswer("");
    } else {
      alert("😊 Try again!");
    }
  };

  return (
    <div className="challenge">
      <div className="visual-math">
        {"🍯".repeat(a)} + {"🍯".repeat(b)}
      </div>

      <input
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Your answer"
      />

      <button onClick={checkAnswer}>Check</button>
    </div>
  );
}

export default MathChallenge;