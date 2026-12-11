import HighlightCard from "./HighlightCard";
import RainChart from "./RainChart";

import { Droplets, Cloud, Wind , Compass, Thermometer, Sun, CloudRain, Sunrise} from "lucide-react";
import React from "react";
import "./Highlights.css"
import { uvStatus } from "../../utils/uvStatus";
import  WindCompass from "./WindCompass";
import SunArc from "./SunArc";
import DayCurve from "./DayCurve";
import HumidityCard from "./HumidityCard";

function Highlights({ weather }) {
  if(!weather) return null;
  const current = weather?.current;
  const daily = weather?.daily;
  const hourly = weather?.hourly;


  const sunriseTime = daily ? new Date(daily.sunrise[0]) : null;
  const sunsetTime = daily ? new Date(daily.sunset[0]) : null;

  const givenSecondsDay = daily?.daylight_duration[0];
  const hours = Math.floor(givenSecondsDay / 3600);
  const minutes = Math.floor((givenSecondsDay - (hours * 3600)) / 60);
  const dayLength = hours.toString().padStart(2, '0') + 'H' + minutes.toString().padStart(2, '0') + 'M';


  const windSpeed = current?.wind_speed_10m;
  const windDirection = current?.wind_direction_10m;
  const humidity = current?.relative_humidity_2m;
  const windUnit = weather?.current_units?.wind_speed_10m ?? "km/h";
  const windDirectionUnit = weather?.current_units?.wind_direction_10m ?? "°";
  const windDirectionValue = Number.isFinite(windDirection) ? Math.round(windDirection) : null;
  const cardinalDirections = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const cardinalDirection = windDirectionValue === null
    ? "--"
    : cardinalDirections[Math.round(windDirectionValue / 45) % 8];

  const uvIndex = daily?.uv_index_max[0];
  const uvValue = Number.isFinite(uvIndex) ? uvIndex : null;
  const uvLabel = uvValue === null ? "--" : uvValue.toFixed(1).replace(".0", "");

  return (
    <section className="highlights">
      <h2>Today Highlight</h2>
      <div className="highlight-grid">
        <HighlightCard title="Temperature" icon={Thermometer}>
          <DayCurve
            hourly={hourly}
            current={current}
          />
        </HighlightCard>
        <HighlightCard title="Sunrise" icon={Sunrise}>
          <SunArc 
            sunrise={sunriseTime}
            sunset={sunsetTime}
            now={current.time}
          />

        </HighlightCard>
        
        <HighlightCard title="Chance of Rain" icon={CloudRain}>
          <RainChart
            probability={daily?.precipitation_probability_max?.[0]}
            amount={daily?.precipitation_sum?.[0]}
          />
        </HighlightCard>
        <HighlightCard title="Wind Status" icon={Wind}>

          <WindCompass
            speed={Number.isFinite(windSpeed) ? windSpeed.toFixed(1) : "--"}
            direction={windDirectionValue}
          />



        </HighlightCard>
        <HighlightCard title="Humidity" icon={Droplets} className="humidity-card">
          <HumidityCard humidity={Number.isFinite(humidity) ? Math.round(humidity) : "--"}
          />
          

        </HighlightCard>
        <HighlightCard title="UV Index" icon={Sun}>
          <div className="uv-content">
            <svg viewBox="0 0 180 105" className="uv-gauge" role="meter" aria-label={`UV index ${uvLabel} out of 10`} aria-valuemin="0" aria-valuemax="11" aria-valuenow={uvValue ?? 0} >
            <path d="M16 91 A74 74 0 0 1 164 91" fill="none" stroke="var(--color-uv-track)" strokeWidth="7" strokeLinecap="round" pathLength="10" />
            <path d="M16 91 A74 74 0 0 1 164 91" fill="none" stroke="var(--color-accent-cyan)" strokeWidth="7" strokeLinecap="round" pathLength="10" strokeDasharray={`${uvValue} 10`}/>
            
            </svg>
            <div className="uv-value"><strong>{uvLabel}</strong><span>{uvStatus(uvLabel)}</span></div>
            <p className="uv-label">{`UV index ${uvLabel} out of 11`}</p>
          </div>
        </HighlightCard>
      </div>
    </section>
  );
}

export default Highlights



