import { Menu, Bookmark } from "lucide-react";
import SearchBox from "../features/search/SearchBox";
import MainWeather from "../features/weather/MainWeather";
import ForecastPanel from "../features/forecast/ForecastPanel";
import Highlights from "../features/highlights/Highlights";
import OtherCities from "../features/otherCities/OtherCities";
import HourlyForecast from "../features/forecast/HourlyForecast";

function Dashboard({
  onOpenMenu,
  search,
  onSearchChange,
  onSearch,
  searchLoading,
  error,
  isSelectedCitySaved,
  onSaveCity,
  selectedCity,
  weather,
  loading,
  onSelectCity,
}) {
  return (
    <div className="dashboard-view">
      <header className="topbar">
        <button className="mobile-menu" aria-label="Open navigation" onClick={onOpenMenu}>
          <Menu size={20} />
        </button>
        <SearchBox
          value={search}
          onChange={onSearchChange}
          onSearch={onSearch}
          loading={searchLoading}
        />
        {error && <p className="dashboard-error" role="alert">{error}</p>}
        <button
          className="save-Btn"
          onClick={onSaveCity}
          disabled={isSelectedCitySaved}
          aria-label={isSelectedCitySaved ? "Location saved" : "Save current location"}
          title={isSelectedCitySaved ? "Location saved" : "Save current location"}
        >
          <Bookmark size={17} fill={isSelectedCitySaved ? "currentColor" : "none"} />
          <span>{isSelectedCitySaved ? "Saved" : "Save"}</span>
        </button>
      </header>
      <div className="dashboard-grid">
        <div className="left-column">
          <MainWeather city={selectedCity} weather={weather} />
          <ForecastPanel weather={weather} loading={loading} />
        </div>
        <div className="right-column">
          <HourlyForecast weather={weather} />
          <Highlights weather={weather} />
          <OtherCities query={search} onSelectCity={onSelectCity} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;