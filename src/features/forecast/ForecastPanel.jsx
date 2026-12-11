import { getWeatherInfo } from "../../utils/weatherCodes";
import React, { useState } from "react";
import "./ForecastPanel.css"
import TempRange from "./TempRange";
import WeatherIcon from "../weather/WeatherIcon";
function ForecastPanel({ weather, loading }) {
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  
  if(!weather) return null;
  const daily = weather.daily;
  const { temperature_2m_max, temperature_2m_min } = weather.daily;


  return (
    <section className="forecast-panel panel">
        <div className="section-heading">
          <h3>Forecast</h3>
        </div>
      <div className="daily-forecast">

        {daily?.time?.length ? (
          <div className="daily-list">
            {daily.time.map((date, index) => {
              const label = index === 0
                ? "Today"
                : new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
                    weekday: "long",
                    timeZone: "UTC",
                  });
              const condition = getWeatherInfo(daily.weather_code[index]);
              const high = Math.round(daily.temperature_2m_max[index]);
              const low = Math.round(daily.temperature_2m_min[index]);
              const weekMin = Math.min(...temperature_2m_min);
              const weekMax = Math.max(...temperature_2m_max);
              return (
                  <div className="forecast-row" key={date}>
                  <span className="forecast-day">
                    {label}
                  </span>
                  <WeatherIcon type={condition.icon} size={30} />
                  <TempRange
                    min={low}
                    max={high}
                    weekMin={weekMin}
                    weekMax={weekMax}
                  />
                </div>
              );
            })}
          </div>
        ) : (
          <p className="forecast-empty">
            {loading ? "Loading daily forecast..." : "Daily forecast is unavailable."}
          </p>
        )}

      </div>
    </section>
  );
}

export default ForecastPanel