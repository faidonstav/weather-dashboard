import { describe, it, expect, vi, afterEach } from "vitest";
import {
  searchCities,
  getForecast,
  getCapitalsWeather,
} from "../src/api/weather";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("searchCities", () => {
  it("returns an empty array when the city name has fewer than 2 characters", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await searchCities("A");

    expect(result).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns the first matching city", async () => {
    const city = {
      name: "Paris",
      latitude: 48.85,
      longitude: 2.35,
      country: "France",
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ results: [city] }),
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await searchCities("Paris");

    expect(result).toEqual(city);
    expect(fetchMock).toHaveBeenCalledOnce();
    expect(fetchMock.mock.calls[0][0]).toContain("name=Paris");
  });

  it("returns an empty array when no city is found", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ results: [] }),
      }),
    );

    const result = await searchCities("Unknown");

    expect(result).toEqual([]);
  });

  it("throws an error when the API request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false }),
    );

    await expect(searchCities("Paris")).rejects.toThrow("Geocoding failed");
  });
});

describe("getForecast", () => {
  it("requests forecast data for the given coordinates", async () => {
    const forecast = {
      current: { temperature_2m: 20 },
      daily: { temperature_2m_max: [23] },
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => forecast,
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await getForecast(48.85, 2.35);

    expect(result).toEqual(forecast);
    expect(fetchMock).toHaveBeenCalledOnce();

    const requestedUrl = new URL(fetchMock.mock.calls[0][0]);

    expect(requestedUrl.searchParams.get("latitude")).toBe("48.85");
    expect(requestedUrl.searchParams.get("longitude")).toBe("2.35");
    expect(requestedUrl.searchParams.get("forecast_days")).toBe("7");
  });

  it("throws an error when the forecast request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false }),
    );

    await expect(getForecast(48.85, 2.35)).rejects.toThrow("Forecast failed");
  });
});

describe("getCapitalsWeather", () => {
  it("returns capitals weather data", async () => {
    const capitals = [{ name: "Athens", temperature: 18 }];

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => capitals,
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await getCapitalsWeather();

    expect(result).toEqual(capitals);
    expect(fetchMock).toHaveBeenCalledWith("/api/capitals-weather");
  });

  it("throws an error when the capitals request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false }),
    );

    await expect(getCapitalsWeather()).rejects.toThrow(
      "Unable to fetch capitals weather",
    );
  });
});