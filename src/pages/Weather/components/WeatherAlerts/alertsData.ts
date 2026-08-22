export interface WeatherAlert {
  id: number;
  severity: "High" | "Medium" | "Low";
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const weatherAlerts: WeatherAlert[] = [
  {
    id: 1,
    severity: "High",
    title: "Heavy Rain Warning",
    description:
      "Heavy rainfall expected in the next 24 hours. Avoid irrigation and harvesting.",
    icon: "🌧️",
    color: "#F44336",
  },
  {
    id: 2,
    severity: "Medium",
    title: "Strong Wind Alert",
    description:
      "Wind speed may reach 35 km/h. Secure loose farming equipment.",
    icon: "🌪️",
    color: "#FB8C00",
  },
  {
    id: 3,
    severity: "Low",
    title: "Sunny Weather",
    description:
      "Good conditions for spraying and fertilizer application.",
    icon: "☀️",
    color: "#43A047",
  },
];