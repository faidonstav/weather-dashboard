import cloudyBg from "../assets/cloudy.jpg";
import partlyCloudyBg from "../assets/partly-cloudy.jpg";
import foggyBg from "../assets/foggy.jpg";
import rainyBg from "../assets/rainy.jpg";
import snowyBg from "../assets/snowy.jpg";
import stormyBg from "../assets/stormy.jpg";
import sunnyBg from "../assets/sunny.jpg";

export function getWeatherInfo(code) {
  const weatherMap = {
    0: { label: "Clear sky", icon: "sun", background: sunnyBg },
    1: { label: "Mainly clear", icon: "sun", background: sunnyBg },
    2: { label: "Partly cloudy", icon: "cloud", background: partlyCloudyBg },
    3: { label: "Overcast", icon: "cloud", background: cloudyBg },
    45: { label: "Fog", icon: "cloud", background: foggyBg },
    48: { label: "Rime fog", icon: "cloud", background: foggyBg },
    51: { label: "Light drizzle", icon: "rain", background: rainyBg },
    53: { label: "Drizzle", icon: "rain", background: rainyBg },
    55: { label: "Dense drizzle", icon: "rain", background: rainyBg },
    61: { label: "Light rain", icon: "rain", background: rainyBg },
    63: { label: "Rain", icon: "rain", background: rainyBg },
    65: { label: "Heavy rain", icon: "rain", background: rainyBg },
    71: { label: "Light snow", icon: "snow", background: snowyBg },
    73: { label: "Snow", icon: "snow", background: snowyBg },
    75: { label: "Heavy snow", icon: "snow", background: snowyBg },
    80: { label: "Rain showers", icon: "rain", background: rainyBg },
    81: { label: "Rain showers", icon: "rain", background: rainyBg },
    82: { label: "Heavy showers", icon: "rain", background: rainyBg },
    95: { label: "Thunderstorm", icon: "storm", background: stormyBg },
    96: { label: "Thunderstorm with hail", icon: "storm", background: stormyBg },
    99: { label: "Heavy thunderstorm", icon: "storm", background: stormyBg },
  };

  return weatherMap[code] ?? {
    label: "Unknown",
    icon: "cloud",
    background: sunnyBg,
  };
}
