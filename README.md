# Weather Dashboard

A responsive React weather dashboard. Search any city in the world, see current conditions, an hourly and 7-day forecast and "today's highlights", explore live temperatures for ~240 capitals and major cities on an interactive world map, and save your favourite places.

Weather data comes from [Open-Meteo](https://open-meteo.com/). The world map's temperatures are fetched and cached by a small Node/Express backend, so the browser never has to request hundreds of locations itself.

**Live Demo:** (https://weather-dashboard-lyart-gamma.vercel.app/) 

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [1. Installation and setup](#1-installation-and-setup)
- [2. Implementation choices](#2-implementation-choices)
- [3. Incomplete requirements](#3-incomplete-requirements)
- [4. Next steps](#4-next-steps)
- [5. Additional notes](#5-additional-notes)

## Features

- **Dashboard:** city search (Open-Meteo geocoding), current conditions with a weather-matched background image, 7-day forecast with temperature ranges, hourly forecast, and a "Today Highlight" section (temperature curve, wind compass, humidity, UV gauge, sunrise/sunset arc, rain chart).
- **Explore (world map):** a Leaflet map with temperature pins for capitals and major cities. Pins appear progressively as you zoom in. Hover a pin for a quick card, click it to open that city on the dashboard.
- **Saved places:** save the current location, return to it later, remove it. Persisted in `localStorage`.
- **Light / dark theme:** toggle in the sidebar, persisted in `localStorage`.
- **Other cities:** quick-look cards for a few hard-coded cities.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 19, JavaScript (JSX), plain CSS with CSS variables |
| Build tool | Vite 6 with `@vitejs/plugin-react` |
| Maps | Leaflet 1.9 and react-leaflet 5, CARTO Voyager tiles (OpenStreetMap data) |
| Icons | lucide-react |
| Backend | Node.js with Express 5 (ES modules) |
| Data source | Open-Meteo Forecast and Geocoding APIs (no API key) |
| Persistence | Browser `localStorage` (saved places, theme); JSON file cache on the server |
| Testing | Vitest (unit tests with a mocked `fetch`) |
| Code quality | ESLint |
| CI | GitHub Actions (install, test, build) |
| Dev tooling | `concurrently` to run front end and backend together |

## Architecture

The app is a single-page React front end plus a small Express backend. The front end calls Open-Meteo directly for single-city data (search and forecast). For the world map, which needs ~240 locations at once, it calls its own backend, which batches the requests to Open-Meteo and caches the result.

```mermaid
flowchart LR
    subgraph Browser["Browser (React + Vite)"]
        UI["App.jsx<br/>state + page switching"]
        Pages["Dashboard / Explore / Saved"]
        API["api/weather.js"]
        LS[("localStorage<br/>saved places, theme")]
        UI --> Pages --> API
        UI <--> LS
    end

    subgraph Server["Express server :3001"]
        Routes["index.js<br/>/api/health<br/>/api/capitals-weather"]
        Service["weatherService.js<br/>batch fetch, hourly refresh"]
        Cache[("cache.json")]
        Routes --> Service
        Service <--> Cache
    end

    OM["Open-Meteo<br/>Forecast + Geocoding"]
    Tiles["CARTO map tiles"]

    API -- "city search, forecast" --> OM
    API -- "/api/capitals-weather<br/>(Vite proxy in dev)" --> Routes
    Service -- "100 locations per request" --> OM
    Pages -- "Explore map" --> Tiles
```

### Data flows

1. **Search and dashboard:** `SearchBox` calls `searchCities()` (geocoding), `App.jsx` stores the selected city, then `getForecast(lat, lon)` loads current, hourly and daily data. The `Dashboard` page passes this one forecast object to `MainWeather`, `ForecastPanel`, `HourlyForecast` and `Highlights`.
2. **World map:** `GlobalMap` calls `getCapitalsWeather()`, which requests `/api/capitals-weather` from the Express server. The server returns its latest snapshot (cities plus temperature), so the browser never queries Open-Meteo for the whole list. The map renders only the pins whose `minZoom` is reached by the current zoom level.
3. **Server refresh:** on start, `weatherService` loads `cache.json`. If it is older than one hour, or the city list changed, it fetches fresh temperatures in batches of 100 coordinates, then repeats every hour. Until the first snapshot exists the endpoint answers `503`.
4. **Selecting a city from the map or Saved places:** `handleSelectCity` in `App.jsx` sets the selected city and switches back to the Dashboard page, which triggers a new forecast request.

### State and navigation

There is no router and no state library. `App.jsx` owns the app state (selected city, forecast, loading and error flags, saved cities, theme, active page) and passes it down as props. Saved cities and the theme are mirrored to `localStorage` with `useEffect`.

## Project structure

```
weather-dashboard/
├── .github/
│   └── workflows/
│       └── ci.yml                 # CI: npm ci, npm test, npm run build
├── server/                        # Express backend for the world map
│   ├── data/
│   │   └── capitals.js            # ~240 capitals and major cities (coords, minZoom)
│   ├── index.js                   # Express app and API routes
│   ├── weatherService.js          # Batched Open-Meteo fetch, hourly refresh, disk cache
│   ├── cache.json                 # Last temperature snapshot (generated)
│   └── package.json
├── src/
│   ├── api/
│   │   └── weather.js             # searchCities, getForecast, getCapitalsWeather
│   ├── assets/                    # Weather background photos (sunny, rainy, ...)
│   ├── components/
│   │   ├── Sidebar.jsx            # Navigation and theme toggle
│   │   └── Sidebar.css
│   ├── features/
│   │   ├── forecast/              # ForecastPanel, HourlyForecast, TempRange
│   │   ├── highlights/            # Highlights, WindCompass, UvGauge, SunArc,
│   │   │                          # DayCurve, HumidityCard, RainChart, HighlightCard
│   │   ├── otherCities/           # OtherCities, CityCard
│   │   ├── search/                # SearchBox
│   │   └── weather/               # MainWeather, WeatherIcon
│   ├── pages/
│   │   ├── Dashboard.jsx          # Main weather view
│   │   ├── GlobalMap.jsx          # Explore page (Leaflet map with temperature pins)
│   │   └── Saved.jsx              # Saved places
│   ├── tests/
│   │   ├── weather.test.js        # API helper tests
│   │   └── weatherCodes.test.js   # Weather-code mapping tests
│   ├── utils/
│   │   ├── weatherCodes.js        # WMO code -> label, icon, background
│   │   └── uvStatus.js            # UV index -> level
│   ├── App.jsx                    # Root component: state and page switching
│   ├── main.jsx                   # React entry point
│   └── styles.css                 # Global styles and theme variables
├── index.html
├── vite.config.js                 # React plugin and /api proxy to :3001
├── package.json                   # Front-end scripts and dependencies
└── README.md
```

## 1. Installation and setup

### Prerequisites
- Node.js 22 (the version used in CI; Vite 6, Vitest and ESLint in this project need a recent Node)
- npm (bundled with Node.js)
- An internet connection (Open-Meteo, map tiles and Google Fonts are loaded at runtime)

### Installation
```bash
git clone https://github.com/faidonstav/weather-dashboard.git
cd weather-dashboard
npm install                 # front end
npm --prefix server install # backend
```

### Environment variables
Create a `.env` file in the project root:
```
VITE_CARTO_API_KEY=your_carto_key
```
It is used for the CARTO basemap tiles on the Explore page. Open-Meteo needs no API key.

### Run locally
```bash
npm run dev:all
```
This starts both the Vite dev server (default http://localhost:5173) and the Express backend (http://localhost:3001) with `concurrently`. Vite proxies every `/api` request to the backend.

You can also run them separately: `npm run dev` (front end) and `npm --prefix server run dev` (backend, restarts on change).

> The dashboard, search and saved places work with the front end alone. The **Explore** map needs the backend running, because it reads its temperatures from `/api/capitals-weather`.

### Other scripts
```bash
npm test          # run the Vitest suite once
npm run lint      # ESLint
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## 2. Implementation choices

- **Framework and tooling:** React 19 with functional components and hooks, built with Vite 6 (JavaScript/JSX).
- **Structure:** feature-based folders under `src/` (`features/forecast`, `features/highlights`, `features/search`, `features/weather`, `features/otherCities`), three pages (`pages/Dashboard`, `pages/GlobalMap`, `pages/Saved`), shared `components/Sidebar`, `api/weather.js` for all front-end API calls and `utils/` for weather-code and UV helpers. Each feature has its own CSS file; global styles and theme variables live in `src/styles.css`. No CSS framework.
- **Navigation and state:** no router. `App.jsx` holds the selected city, forecast, saved cities and theme, and switches between the three pages. This is simple and enough for the current size.
- **Data:** the Open-Meteo Geocoding API for city search and the Forecast API (current, hourly and 7 daily values, `timezone=auto` so times are local to the searched city).
- **Visualisations:** the wind compass, UV gauge, sun arc, day curve and rain chart are small custom SVG/CSS components rather than a charting library, to keep the bundle small. Icons come from `lucide-react`.
- **Maps:** `react-leaflet` with CARTO Voyager tiles and custom `divIcon` temperature pins. A `MapController` tracks the zoom level and only renders cities whose `minZoom` is reached, which keeps the map readable and limits the number of markers.
- **Backend for the world map (`server/`):**
  - The problem: requesting ~240 locations from the browser on every visit hit Open-Meteo's rate limits.
  - The solution: an Express 5 server keeps the city list (`server/data/capitals.js`), fetches temperatures in batches of 100 coordinates per request, refreshes them every hour and stores the last snapshot in `server/cache.json`, so a restart does not trigger a new fetch if the data is still fresh.
  - Endpoints: `GET /api/health` and `GET /api/capitals-weather` (returns `503` until the first snapshot exists, otherwise sets `Cache-Control: public, max-age=300`).
  - The front end refreshes the snapshot every 15 minutes, which only hits the backend, not Open-Meteo.
- **Race conditions and errors:** effects use a `cancelled` flag so a slow response for a previous city cannot overwrite a newer one. Loading and error states are shown for the forecast, search and map, and "Other cities" still renders if some requests fail. Searching a name with no match shows "No city found".
- **Testing and CI:** Vitest unit tests for the API helpers (`searchCities`, `getForecast`, `getCapitalsWeather`) and the weather-code mapping, mocking `fetch`. A GitHub Actions workflow runs `npm ci`, `npm test` and `npm run build` on pushes and pull requests to `main` and `develop`.

## 3. Incomplete requirements

- **Units:** temperatures are in °C and wind in km/h only. There is no unit switch.
- **Search:** only the single best geocoding match is used. There is no suggestion dropdown to pick between cities with the same name, and the query is not URL-encoded before it is sent.
- **Saved places store a snapshot:** the weather shown on a saved card is what it was when the place was saved. It is not refreshed.
- **"Other cities" is hard-coded:** the list (Islamabad, Dubai, Chengdu) lives in `OtherCities.jsx` and is fetched directly from the browser.
- **Weather codes:** only the most common WMO codes are mapped. Others (for example freezing drizzle/rain, snow grains, snow showers) fall back to "Unknown" with a cloud icon and the sunny background.
- **Map list is curated by hand:** the capitals and cities list is a static file, and there is no marker clustering, so all pins that pass the zoom filter are rendered individually.
- **Backend:** no automated tests, no rate limiting or CORS configuration of its own, and the cache is a local file, which suits a single instance only.
- **Tests cover the API layer only:** there are no component or end-to-end tests yet.
- **Accessibility:** buttons have labels and the error messages use `role="alert"`, but a full keyboard and screen-reader pass has not been done.
- **No country globe:** choosing a country from a 3D globe was considered, but the flat Leaflet world map covers exploration instead.

## 4. Next steps

- Add a °C/°F (and km/h / mph) toggle, stored with the theme preference.
- Show a list of geocoding matches (with debounce) and encode the query; add a "use my location" button with the browser geolocation API.
- Complete the WMO weather-code mapping.
- Refresh saved places' weather on load, and make "Other cities" configurable or based on the saved list.
- Add marker clustering on the map, and serve the capitals list through the backend as the single source of truth.
- Add component tests (React Testing Library), backend tests, and a Prettier config; run lint in CI.
- Deploy the front end and backend (for example static hosting plus a small Node host) and add a `.env.example`.
- Use a shared data-fetching layer (for example TanStack Query) for caching and retries.
- Do a full accessibility pass and add weather alerts and air-quality data.

## 5. Additional notes

- The default city on first load is Thessaloniki.
- The app needs a recent browser (ES modules, CSS grid, `localStorage`).
- Weather data is provided by [Open-Meteo.com](https://open-meteo.com/) under CC BY 4.0. The free tier is intended for non-commercial use.
- Map tiles: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, © [CARTO](https://carto.com/attributions/).
- Weather background photos are in `src/assets/`.


## Author

**Faidon Stavridis**

- LinkedIn: [Faidon Staviridis](https://www.linkedin.com/in/faidon-stavridis-39b605368/)

## License
 
This project is licensed under the [MIT License](LICENSE).