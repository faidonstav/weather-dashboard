import React from 'react';
import './HourlyForecast.css';
import WeatherIcon from '../weather/WeatherIcon';
import { getWeatherInfo } from '../../utils/weatherCodes';

function HourlyForecast({ weather }) {
    if (!weather) return null;

    const hourly = weather.hourly;
    const currentTime = weather.current?.time;
    const upcomingForecast = (hourly?.time ?? [])
        .map((time, index) => ({
            time,
            temperature: hourly.temperature_2m?.[index],
            weatherCode: hourly.weather_code?.[index],
        }))
        .filter(({ time, temperature }) =>
            currentTime &&
            time >= currentTime &&
            Number.isFinite(temperature)
        )
        .slice(0, 24)
        .filter((_, index) => index % 3 === 0); 
        
    return(
        <div className="hourly-forecast-panel">
            <h2>Hourly Forecast</h2>
            {upcomingForecast.length > 0 ? (
                <div className="hourly-forecast-list">
                {upcomingForecast.map((hour) => (
                    <div key={hour.time} className="hourly-item">
                        <p>{hour.time.slice(11, 16)}</p>
                        <WeatherIcon type={getWeatherInfo(hour.weatherCode).icon} size={24} />
                        <p>{hour.temperature}°C</p>
                    </div>
                ))}
                </div>
            ) : (
                <p>No hourly forecast data available.</p>
            )}
        </div>
    );
}

export default HourlyForecast;