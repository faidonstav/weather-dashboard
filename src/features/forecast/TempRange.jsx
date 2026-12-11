import React from "react";
import "./TempRange.css"

function TempRange({ min, max, weekMin, weekMax }) {
  const total = weekMax - weekMin || 1;
  const left = ((min - weekMin) / total) * 100;
  const width = ((max - min) / total) * 100;

  return (
    <div className="temp-range">
      <span className="temp-low">{Math.round(min)}°</span>
      <div className="temp-track">
        <div
          className="temp-bar"
          style={{ left: `${left}%`, width: `${width}%` }}
        />
      </div>
      <span className="temp-high">{Math.round(max)}°</span>
    </div>
  );
}

export default TempRange