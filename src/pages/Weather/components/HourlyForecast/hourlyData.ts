export interface HourlyWeather {
  id: number;
  time: string;
  weather: "sunny" | "cloudy" | "rain" | "partly";
  temperature: number;
  rain: number;
  wind: number;
}

export const hourlyForecast: HourlyWeather[] = [
  {
    id: 1,
    time: "Now",
    weather: "cloudy",
    temperature: 27,
    rain: 15,
    wind: 11,
  },
  {
    id: 2,
    time: "10 AM",
    weather: "partly",
    temperature: 28,
    rain: 10,
    wind: 12,
  },
  {
    id: 3,
    time: "11 AM",
    weather: "sunny",
    temperature: 30,
    rain: 5,
    wind: 14,
  },
  {
    id: 4,
    time: "12 PM",
    weather: "sunny",
    temperature: 31,
    rain: 2,
    wind: 15,
  },
  {
    id: 5,
    time: "1 PM",
    weather: "partly",
    temperature: 32,
    rain: 5,
    wind: 16,
  },
  {
    id: 6,
    time: "2 PM",
    weather: "rain",
    temperature: 30,
    rain: 35,
    wind: 18,
  },
  {
    id: 7,
    time: "3 PM",
    weather: "rain",
    temperature: 28,
    rain: 70,
    wind: 20,
  }
];