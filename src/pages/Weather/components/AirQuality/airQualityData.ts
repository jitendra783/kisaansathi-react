export interface AirQuality {
  aqi: number;
  category: string;
  color: string;
  description: string;
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
}

export const airQuality: AirQuality = {
  aqi: 58,
  category: "Good",
  color: "#43A047",
  description:
    "Air quality is satisfactory and suitable for most farming activities.",

  pm25: 18,
  pm10: 42,
  no2: 12,
  o3: 28,
};