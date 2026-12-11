import React from "react";
import "./SunArc.css";

const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

function SunArc({ sunrise, sunset, now }) {
  const start = new Date(sunrise).getTime();
  const end = new Date(sunset).getTime();
  const current = new Date(now).getTime();

  // 0 = sunrise, 1 = sunset
  const progress = Math.min(Math.max((current - start) / (end - start), 0), 1);

  const cx = 100;
  const cy = 100;
  const r = 90;
  const sunX = cx - r * Math.cos(Math.PI * progress);
  const sunY = cy - r * Math.sin(Math.PI * progress);

  return (
    <div className="sun-card">
      <div className="sun-arc-wrap">
        <svg viewBox="0 0 200 110" className="sun-arc">
          <defs>
            <linearGradient id="sunFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-accent-amber)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--color-accent-amber)" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* horizon line */}
          <line x1="0" y1="100" x2="200" y2="100" className="sun-horizon" />

          {/* filled area up to the sun */}
          <path
            d={`M 10 100 A ${r} ${r} 0 0 1 ${sunX} ${sunY} L ${sunX} 100 Z`}
            fill="url(#sunFill)"
          />

          {/* solid arc already travelled */}
          <path
            d={`M 10 100 A ${r} ${r} 0 0 1 ${sunX} ${sunY}`}
            className="sun-path-done"
          />

          {/* dashed arc still to come */}
          <path
            d={`M ${sunX} ${sunY} A ${r} ${r} 0 0 1 190 100`}
            className="sun-path-left"
          />

          {/* sun */}
          <circle cx={sunX} cy={sunY} r="6" className="sun-dot" />
        </svg>

        <span
          className="sun-time-label"
          style={{ left: `${(sunX / 200) * 100}%`, top: `${(sunY / 110) * 100}%` }}
        >
          {formatTime(now)}
        </span>
      </div>

      <div className="sun-info">
        <div>
          <strong>Sunrise</strong>
          <small>{formatTime(sunrise)}</small>
        </div>
        <div className="sun-info-right">
          <strong>Sunset</strong>
          <small>{formatTime(sunset)}</small>
        </div>
      </div>
    </div>
  );
}

export default SunArc