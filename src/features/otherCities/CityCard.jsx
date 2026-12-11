import React from "react";
import WeatherIcon from "../weather/WeatherIcon";
import './OtherCities.css'

function CityCard({ city, onClick }) {
  return (
    <button
      className="city-card"
      onClick={onClick}
      aria-label={`Show weather for ${city.name}, ${city.country}`}
    >
      <div className="city-card-heading">
        <div className="city-name">{city.name}<span>{city.country}</span></div>

      </div>
      <div className="city-temp">
        {Number.isFinite(city.temp) ? `${Math.round(city.temp)}°` : "—"}
        <WeatherIcon type={city.type} size={40} />
      </div>
    
    </button>
  );
}

export default CityCard