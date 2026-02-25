import React from "react";

function Scene({ text }) {
  return (
    <div className="scene">
      <div className="bear">🐻</div>
      <p className="scene-text">{text}</p>
    </div>
  );
}

export default Scene;