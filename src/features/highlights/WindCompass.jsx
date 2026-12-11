import React from "react";
import "./WindCompass.css";

function WindCompass({ speed, direction }) {
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);

  return (
    <div className="wind-compass">
      <svg viewBox="0 0 200 200" className="wind-ticks">
        {ticks.map((deg) => {
          const major = deg % 90 === 0;
          const medium = deg % 30 === 0;
          const length = major ? 14 : medium ? 10 : 6;
          return (
            <line
              key={deg}
              x1="100"
              y1="4"
              x2="100"
              y2={4 + length}
              transform={`rotate(${deg} 100 100)`}
              className="tick"
            />
          );
        })}
      </svg>

      <span className="wind-label wind-n">N</span>
      <span className="wind-label wind-e">E</span>
      <span className="wind-label wind-s">S</span>
      <span className="wind-label wind-w">W</span>

      <div className="wind-center">
        <strong>{Math.round(speed)}</strong>
        <small>km/h</small>
      </div>

      <div
        className="wind-pointer"
        style={{ transform: `rotate(${direction}deg)` }}
      >
        <span className="wind-arrow" />
      </div>
    </div>
  );
}

export default WindCompass