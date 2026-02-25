import React from "react";

function RewardPopup({ onClose }) {
  return (
    <div className="reward-popup">
      <div className="reward-box">
        <h2>🎉 Great Job!</h2>
        <button onClick={onClose}>Continue</button>
      </div>
    </div>
  );
}

export default RewardPopup;