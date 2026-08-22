export interface ForecastDay {
  day: string;
  icon: string;
  temp: string;
}

export interface WeatherData {
  location: string;
  temperature: string;
  condition: string;
  humidity: string;
  wind: string;
  rain: string;
  uv: string;
  forecast: ForecastDay[];
}

export const weather: WeatherData = {
  location: "Indore, Madhya Pradesh",
  temperature: "28°C",
  condition: "Partly Cloudy",
  humidity: "72%",
  wind: "12 km/h",
  rain: "40%",
  uv: "5",

  forecast: [
    { day: "Mon", icon: "☀️", temp: "30°" },
    { day: "Tue", icon: "🌦️", temp: "29°" },
    { day: "Wed", icon: "🌧️", temp: "27°" },
    { day: "Thu", icon: "⛅", temp: "31°" },
    { day: "Fri", icon: "☀️", temp: "33°" },
  ],
};