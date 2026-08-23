export interface SearchSuggestion {
  id: number;
  city: string;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
}

export interface WeatherFilter {
  label: string;
  value: string;
}

export const forecastFilters: WeatherFilter[] = [
  {
    label: "Today",
    value: "today",
  },
  {
    label: "Hourly",
    value: "hourly",
  },
  {
    label: "7 Days",
    value: "weekly",
  },
  {
    label: "15 Days",
    value: "15days",
  },
];

export const defaultSuggestions: SearchSuggestion[] = [
  {
    id: 1,
    city: "Indore",
    district: "Indore",
    state: "Madhya Pradesh",
    latitude: 22.7196,
    longitude: 75.8577,
  },
  {
    id: 2,
    city: "Bhopal",
    district: "Bhopal",
    state: "Madhya Pradesh",
    latitude: 23.2599,
    longitude: 77.4126,
  },
  {
    id: 3,
    city: "Nagpur",
    district: "Nagpur",
    state: "Maharashtra",
    latitude: 21.1458,
    longitude: 79.0882,
  },
  {
    id: 4,
    city: "Jaipur",
    district: "Jaipur",
    state: "Rajasthan",
    latitude: 26.9124,
    longitude: 75.7873,
  },
  {
    id: 5,
    city: "Lucknow",
    district: "Lucknow",
    state: "Uttar Pradesh",
    latitude: 26.8467,
    longitude: 80.9462,
  },
];