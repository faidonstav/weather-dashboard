import React from "react";
import "./DayCurve.css"

const W = 300;
const H = 160;
const PAD_X = 16;
const PAD_TOP = 28;
const PAD_BOTTOM = 40;

// turns points into a smooth curve (Catmull-Rom to Bezier)
function smoothPath(pts) {
  return pts.reduce((d, p, i, arr) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const p0 = arr[i - 2] || arr[i - 1];
    const p1 = arr[i - 1];
    const p3 = arr[i + 1] || p;
    const c1x = p1.x + (p.x - p0.x) / 6;
    const c1y = p1.y + (p.y - p0.y) / 6;
    const c2x = p.x - (p3.x - p1.x) / 6;
    const c2y = p.y - (p3.y - p1.y) / 6;
    return `${d} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p.x} ${p.y}`;
  }, "");
}

function DayCurve({ hourly, current }) {
  const temps = hourly.temperature_2m.slice(0, 24);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const range = max - min || 1;

  const points = temps.map((t, i) => ({
    x: PAD_X + (i / 23) * (W - PAD_X * 2),
    y: PAD_TOP + ((max - t) / range) * (H - PAD_TOP - PAD_BOTTOM),
  }));

  const minIndex = temps.indexOf(min);
  const maxIndex = temps.indexOf(max);
  const nowIndex = Number(current.time.slice(11, 13)); // hour of the city
  const now = points[nowIndex];

  return (
    <div className="day-curve">
      <svg viewBox={`0 0 ${W} ${H}`} className="day-curve-svg">
        <path d={smoothPath(points)} className="curve-line" />

        {/* max */}
        <circle cx={points[maxIndex].x} cy={points[maxIndex].y} r="4" className="dot-max" />
        <text x={points[maxIndex].x} y={points[maxIndex].y - 10} className="curve-label" textAnchor="middle">
          {Math.round(max)}°
        </text>

        {/* min */}
        <circle cx={points[minIndex].x} cy={points[minIndex].y} r="4" className="dot-min" />
        <text x={points[minIndex].x} y={points[minIndex].y + 18} className="curve-label" textAnchor="middle">
          {Math.round(min)}°
        </text>

        {/* current hour */}
        <line x1={now.x} y1={now.y} x2={now.x} y2={H - PAD_BOTTOM} className="now-line" />
        <circle cx={now.x} cy={now.y} r="6" className="dot-now" />

        {/* time labels */}
        {[0, 6, 12, 18, 23].map((h) => (
          <text
            key={h}
            x={PAD_X + (h / 23) * (W - PAD_X * 2)}
            y={H - 6}
            className="curve-time"
            textAnchor="middle"
          >
            {String(h).padStart(2, "0")}:00
          </text>
        ))}
      </svg>

      <div className="day-curve-info">
        
        <span>Feels like {Math.round(current.apparent_temperature)}°</span>
      </div>
    </div>
  );
}

export default DayCurve