import React, { useState, useEffect } from "react";
import Scene from "./Scene";
import MathChallenge from "./MathChallenge";
import RewardPopup from "./RewardPopup";

const scenes = [
  { id: 1, text: "Help the bear collect honey jars!", a: 2, b: 1 },
  { id: 2, text: "The bear found more honey!", a: 3, b: 2 }
];

function StoryEngine() {
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/progress")
      .then(res => res.json())
      .then(data => {
        setLevel(data.level);
        setScore(data.score);
      });
  }, []);

  const handleCorrect = () => {
    const newScore = score + 10;
    const newLevel = level + 1;

    setScore(newScore);
    setLevel(newLevel);
    setShowReward(true);

    fetch("http://localhost:5000/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ level: newLevel, score: newScore })
    });
  };

  const currentScene = scenes[level - 1];

  if (!currentScene) {
    return <h2>🎉 Adventure Complete!</h2>;
  }

  return (
    <div className="story-container">
      <Scene text={currentScene.text} />
      <MathChallenge
        a={currentScene.a}
        b={currentScene.b}
        onCorrect={handleCorrect}
      />
      {showReward && <RewardPopup onClose={() => setShowReward(false)} />}
    </div>
  );
}

export default StoryEngine;