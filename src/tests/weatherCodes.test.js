import { describe, it, expect } from "vitest";
import { getWeatherInfo } from "../src/utils/weatherCodes";

describe("getWeatherInfo", () => {
  it("returns Clear sky for weather code 0", () => {
    const result = getWeatherInfo(0);

    expect(result.label).toBe("Clear sky");
    expect(result.icon).toBe("sun");
    expect(result.background).toBeTruthy();
  });

  it("returns Partly cloudy for weather code 2", () => {
    const result = getWeatherInfo(2);

    expect(result.label).toBe("Partly cloudy");
    expect(result.icon).toBe("cloud");
    expect(result.background).toBeTruthy();
  });

  it("returns Rain for weather code 63", () => {
    const result = getWeatherInfo(63);

    expect(result.label).toBe("Rain");
    expect(result.icon).toBe("rain");
    expect(result.background).toBeTruthy();
  });

  it("returns Snow for weather code 73", () => {
    const result = getWeatherInfo(73);

    expect(result.label).toBe("Snow");
    expect(result.icon).toBe("snow");
    expect(result.background).toBeTruthy();
  });

  it("returns Thunderstorm for weather code 95", () => {
    const result = getWeatherInfo(95);

    expect(result.label).toBe("Thunderstorm");
    expect(result.icon).toBe("storm");
    expect(result.background).toBeTruthy();
  });

  it("returns the fallback information for an unknown code", () => {
    const result = getWeatherInfo(999);

    expect(result.label).toBe("Unknown");
    expect(result.icon).toBe("cloud");
    expect(result.background).toBeTruthy();
  });
});