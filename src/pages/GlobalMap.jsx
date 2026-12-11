import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import { useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getCapitalsWeather } from "../api/weather";


function MapController({ setZoom }) {
  const map = useMap();

  useMapEvents({
    zoomend: () => {
      setZoom(map.getZoom());
    }
  });

  return null;
}

function createTemperatureIcon(temperature) {
  const label =
    temperature !== null && temperature !== undefined
      ? `${Math.round(temperature)}°`
      : "--";

  return L.divIcon({
    className: "weather-marker-icon",
    html: `
      <div class="weather-temp-pin">
        <span>${label}</span>
      </div>
    `,
    iconSize: [58, 38],
    iconAnchor: [29, 38],
    popupAnchor: [0, -38],
  });
}


function CityMarker({ city, onCitySelect }) {
  const markerRef = useRef(null);
  const closeTimer = useRef(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();

    closeTimer.current = setTimeout(() => {
      markerRef.current?.closePopup();
    }, 350);
  };

  useEffect(() => {
    return () => cancelClose();
  }, []);

  return (
    <Marker
      ref={markerRef}
      position={[city.lat, city.lon]}
      icon={createTemperatureIcon(city.temperature)}
      riseOnHover
      eventHandlers={{
        mouseover: (event) => {
          cancelClose();
          event.target.openPopup();
        },
        mouseout: scheduleClose,
        click: () => onCitySelect(city),
      }}
    >
      <Popup
        closeButton={false}
        autoClose={false}
        closeOnClick={true}
        className="weather-city-popup"
      >
        <button
          type="button"
          className="weather-city-card"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          onClick={() => onCitySelect(city)}
        >
          <span className="weather-card-location">
            {city.name}, {city.country}
          </span>

          <span className="weather-card-temperature">
            {city.temperature !== null &&
            city.temperature !== undefined
              ? `${Math.round(city.temperature)}°C`
              : "--"}
          </span>

          <span className="weather-card-action">
            View dashboard →
          </span>
        </button>
      </Popup>
    </Marker>
  );
}


function GlobalMap({ onCitySelect }) {

    const [citiesWeather, setCitiesWeather] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const defaultCenter = [37.9838, 23.7275]; // Athens

    const [zoom, setZoom] = useState(5);

    useEffect(() => {

        let cancelled = false;

        async function fetchWeather() {
            try {
                const data = await getCapitalsWeather();

                if(!cancelled) {
                    setCitiesWeather(data.cities);
                    setLoading(false);
                }
            } catch (err) {
                if(!cancelled) {
                    setError("Unable to load weather data.");
                    setLoading(false);
                    console.error(err);
                }
            }
            finally {
                if(!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchWeather();

        const interval = setInterval(fetchWeather, 5 * 60 * 1000); // 

        return () => {
            cancelled = true;
            clearInterval(interval);
        };

    }, []);

      const handleCityClick = (city) => {
    onCitySelect(city);
  };

    return (
        <div className="global-map" aria-busy={loading}>

        
        <div className="saved-places-heading">
            <h1>Global Map</h1>
            <p>Explore the world and view weather information for different locations.</p>
        </div>
        <div className="map-container" style={{height: "90%"}}>
        <MapContainer center={defaultCenter} zoom={5} minZoom={2} maxZoom={10} scrollWheelZoom={true} style={{ height: "100%", width: "100%", borderRadius: "8px" }}>
            <TileLayer
            url={`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${import.meta.env.VITE_CARTO_API_KEY}`}
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions/">CARTO</a>'
            maxZoom={20}
            />
            <MapController
                setZoom={setZoom}
            />


            {citiesWeather.filter( city => zoom >= city.minZoom )
                .map((city)  => (
                <CityMarker
                key={city.id}
                city={city}
                onCitySelect={onCitySelect}
                />
                
            ))}
        </MapContainer>
        </div>
        </div>
    );  
}

export default GlobalMap;