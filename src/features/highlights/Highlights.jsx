import HighlightCard from "./HighlightCard";
import RainChart from "./RainChart";

import { Droplets, Wind, Thermometer, Sun, CloudRain, Sunrise } from "lucide-react";
import "./Highlights.css";
import  WindCompass from "./WindCompass";
import SunArc from "./SunArc";
import DayCurve from "./DayCurve";
import HumidityCard from "./HumidityCard";
import UvGauge from "./UvGauge";

function Highlights({ weather }) {
  if(!weather) return null;
  const current = weather?.current;
  const daily = weather?.daily;
  const hourly = weather?.hourly;


  const sunriseTime = daily ? new Date(daily.sunrise[0]) : null;
  const sunsetTime = daily ? new Date(daily.sunset[0]) : null;

  const windSpeed = current?.wind_speed_10m;
  const windDirection = current?.wind_direction_10m;
  const windDirectionValue = Number.isFinite(windDirection) ? Math.round(windDirection) : null;
  
  const humidity = current?.relative_humidity_2m;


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

        <HighlightCard title="Humidity" icon={Droplets}>
          <HumidityCard 
            humidity={Number.isFinite(humidity) ? Math.round(humidity) : "--"}
          />
        </HighlightCard>

        <HighlightCard title="UV Index" icon={Sun}>
            <UvGauge 
              uvValue = {uvValue}
              uvLabel= {uvLabel}
            />
        </HighlightCard>

      </div>
    </section>
  );
}

export default Highlights



