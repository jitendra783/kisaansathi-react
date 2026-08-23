export interface WeeklyForecastData {
  id: number;
  day: string;
  date: string;
  weather: "sunny" | "cloudy" | "rain" | "storm";
  high: number;
  low: number;
  rain: number;
}

export const weeklyForecast: WeeklyForecastData[] = [
  {
    id: 1,
    day: "Mon",
    date: "21 Jul",
    weather: "sunny",
    high: 32,
    low: 24,
    rain: 5,
  },
  {
    id: 2,
    day: "Tue",
    date: "22 Jul",
    weather: "cloudy",
    high: 30,
    low: 23,
    rain: 20,
  },
  {
    id: 3,
    day: "Wed",
    date: "23 Jul",
    weather: "rain",
    high: 28,
    low: 22,
    rain: 70,
  },
  {
    id: 4,
    day: "Thu",
    date: "24 Jul",
    weather: "storm",
    high: 27,
    low: 21,
    rain: 90,
  },
  {
    id: 5,
    day: "Fri",
    date: "25 Jul",
    weather: "cloudy",
    high: 29,
    low: 22,
    rain: 25,
  },
  {
    id: 6,
    day: "Sat",
    date: "26 Jul",
    weather: "sunny",
    high: 33,
    low: 24,
    rain: 0,
  },
  {
    id: 7,
    day: "Sun",
    date: "27 Jul",
    weather: "rain",
    high: 29,
    low: 23,
    rain: 60,
  },
];