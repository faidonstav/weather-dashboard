import React from "react";
import {getWeatherInfo} from "../utils/weatherCodes";

function Saved({ savedCities, onSelectCity, onRemoveCity}) {

  return (
    <section className="saved-places">
      <div className="saved-places-heading">
        <h1>Saved places</h1>
        <p>Quickly return to the locations you follow.</p>
      </div>
      {savedCities.length === 0 ? (
        <p className="saved-places-empty">
          No saved places yet. Use Save to add the current location.
        </p>
      ) : (
        <div className="saved-places-list">
            
          {savedCities.map((city) => {
            const weatherInfo = getWeatherInfo(city.weather_code);

            return (
              <article
                className="saved-place"
                key={`${city.latitude},${city.longitude}`}
              >
                <button
                  className="saved-place-select"
                  onClick={() => onSelectCity(city)}
                  aria-label={`Show weather for ${city.name}, ${city.country}`}
                  style={{
                    backgroundImage: `url("${weatherInfo.background}")`,
                  }}
                >
                  <span className="saved-place-top">
                    <span className="saved-place-name">
                      <strong>{city.name}</strong>
                      <small>{city.country}</small>
                    </span>
                  </span>

                  <span className="saved-place-weather">
                    <span className="saved-place-temperature">
                      {city.temperature_2m != null
                        ? `${Math.round(city.temperature_2m)}°C`
                        : "—°C"}
                    </span>
                    <span className="saved-place-condition">
                      {city.weather_code != null ? weatherInfo.label : "Weather unavailable"}
                    </span>
                  </span>

                  <span className="saved-place-details">
                    <span className="saved-place-detail">
                      <small>Wind</small>
                      <strong>
                        {city.wind_speed_10m != null
                          ? `${Math.round(city.wind_speed_10m)} km/h`
                          : "— km/h"}
                      </strong>
                    </span>
                    <span className="saved-place-detail">
                      <small>Humidity</small>
                      <strong>
                        {city.relative_humidity_2m != null
                          ? `${Math.round(city.relative_humidity_2m)}%`
                          : "—%"}
                      </strong>
                    </span>
                  </span>
                </button>
                <button
                  className="saved-place-remove"
                  onClick={() => onRemoveCity(city)}
                  aria-label={`Remove ${city.name} from saved places`}
                  title="Remove saved place"
                >
                  ×
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default Saved;