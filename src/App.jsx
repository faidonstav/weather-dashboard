import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import {searchCities, getForecast} from "./api/weather";
import GlobalMap from "./pages/GlobalMap";
import Dashboard from "./pages/Dashboard";
import Saved from "./pages/Saved";

export default function App() {

  const [active, setActive] = useState("overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("weatherTheme") === "light" ? "light" : "dark"
  );
  const [selectedCity, setSelectedCity] = useState({
    name: "Thessaloniki",
    country: "Greece",
    latitude: 40.6401,
    longitude: 22.9444,
  });

  const [weather, setWeather] = useState(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);
  
  const [savedCities, setSavedCities] = useState(() => {
    const saved = localStorage.getItem("savedCities");

    return saved ? JSON.parse(saved) : [];
  });



  useEffect(() => {
    localStorage.setItem("savedCities", JSON.stringify(savedCities));
  }, [savedCities]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("weatherTheme", theme);
  }, [theme]);

  useEffect(() => {
    if (!selectedCity) return;

    let cancelled = false;

    async function fetchWeather() {

      setLoading(true);
      setError(null);
      setWeather(null);

      try {

        const data = await getForecast(
          selectedCity.latitude,
          selectedCity.longitude
        );

        if (!cancelled) {
          setWeather(data);
        }

      } catch (err) {

        if (!cancelled) {
          setError("Unable to load weather data.");
          console.error(err);
        }

      } finally {

        if (!cancelled) {
          setLoading(false);
        }

      }
    }

    fetchWeather();

    return () => {
      cancelled = true;
    };

  }, [selectedCity]);



  const handleSearch = async (name) => {
    const query = name.trim();
    if (!query) return;

    setSearch(query);
    setSearchLoading(true);
    setError(null);

    try {
      const city = await searchCities(query);

      if (!city || Array.isArray(city)) {
        setError(`No city found for "${query}".`);
        return;
      }

      setSelectedCity({
        name: city.name,
        country: city.country,
        latitude: city.latitude,
        longitude: city.longitude,
      });
    } catch (err) {
      setError("Unable to find that city. Please try again.");
      console.error(err);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSelectCity = (city) => {
    setSelectedCity({
      name: city.name,
      country: city.country,
      latitude: city.latitude ?? city.lat,
      longitude: city.longitude ?? city.lon,
    });
    setSearch("");
    setError(null);
    setActive("overview");
  };

  const isSelectedCitySaved = savedCities.some(
    (city) =>
      city.latitude === selectedCity.latitude &&
      city.longitude === selectedCity.longitude
  );

  const handleSaveCity = () => {
    if (isSelectedCitySaved) return;

    const currentWeather = weather.current;
    setSavedCities((cities) => [
      ...cities,
      {
        ...selectedCity,
        weather_code: currentWeather.weather_code,
        temperature_2m: currentWeather.temperature_2m,
        wind_speed_10m: currentWeather.wind_speed_10m,
        relative_humidity_2m: currentWeather.relative_humidity_2m,
      },
    ]);
  };

  const handleRemoveSavedCity = (cityToRemove) => {
    setSavedCities((cities) =>
      cities.filter(
        (city) =>
          city.latitude !== cityToRemove.latitude ||
          city.longitude !== cityToRemove.longitude
      )
    );
  };


  return (
    <main className="app-shell">
      <Sidebar
        active={active}
        setActive={setActive}
        open={menuOpen}
        close={() => setMenuOpen(false)}
        theme={theme}
        onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
      />
      <div className="workspace">


        <div key={active} className="workspace-view">

          {active === "overview" && (
            <Dashboard
              onOpenMenu={() => setMenuOpen(true)}
              search={search}
              onSearchChange={setSearch}
              onSearch={handleSearch}
              searchLoading={searchLoading}
              error={error}
              isSelectedCitySaved={isSelectedCitySaved}
              onSaveCity={handleSaveCity}
              selectedCity={selectedCity}
              weather={weather}
              loading={loading}
              onSelectCity={handleSelectCity}
            />
          )}
          
          {active === "explore" && (
            <GlobalMap onCitySelect={handleSelectCity} />
          )}

          
          {active === "saved" && (
            <Saved
              savedCities={savedCities}
              onSelectCity={handleSelectCity}
              onRemoveCity={handleRemoveSavedCity}
            />
          )}

          <footer className="dashboard-footer"><span>WEATHER APP</span><span>Weather data preview · Local time</span></footer>
        </div>
      </div>
    </main>
  );
}