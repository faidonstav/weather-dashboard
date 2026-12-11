import React from "react";
import "./HumidityCard.css";

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const DROP = "M12 3 C12 3 5.5 10 5.5 14.5 a6.5 6.5 0 0 0 13 0 C18.5 10 12 3 12 3 Z";

// low: empty drop
function DropEmpty() {
  return (
    <svg {...iconProps}>
      <path d={DROP} />
    </svg>
  );
}

// normal: half-filled drop
function DropHalf() {
  return (
    <svg {...iconProps}>
      <path d={DROP} />
      <path d="M5.5 14.5 H18.5 a6.5 6.5 0 0 1 -13 0 Z" fill="currentColor" />
    </svg>
  );
}

// high: full drop plus a second small drop
function DropsFull() {
  return (
    <svg {...iconProps}>
      <path d={DROP} fill="currentColor" transform="translate(-2 3) scale(0.85)" />
      <path d="M18 4 C18 4 15 7.5 15 9.5 a3 3 0 0 0 6 0 C21 7.5 18 4 18 4 Z" />
    </svg>
  );
}

function getHumidityLevel(value) {
  if (value < 30) {
    return { level: "low", label: "Low moisture", hint: "The air feels dry.", Icon: DropEmpty };
  }
  if (value <= 70) {
    return { level: "normal", label: "Comfortable", hint: "The air feels pleasant.", Icon: DropHalf };
  }
  return { level: "high", label: "High moisture", hint: "The air feels sticky.", Icon: DropsFull };
}

function HumidityCard({ humidity }) {
  const { level, label, hint, Icon } = getHumidityLevel(humidity);

  return (
    <div className="humidity-card" data-level={level}>

      <div className="humidity-main">
        <div className="humidity-icon">
          <Icon />
        </div>
        <span className="humidity-value">{Math.round(humidity)}%</span>
      </div>

      <span className="humidity-pill">{label}</span>
      <p className="humidity-hint">{hint}</p>
    </div>
  );
}

export default HumidityCard