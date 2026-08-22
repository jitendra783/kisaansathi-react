import { KisaanAPI } from "../api/kisanService";
import type { ApiResponse } from "../api/fetcher";

export interface Location {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  location: Location;
  temperature: number;
  feels_like: number;
  humidity: number;
  pressure: number;
  wind_speed: number;
  visibility: number;
  clouds: number;
  condition: string;
  description: string;
  icon: string;
  sunrise: number;
  sunset: number;
}

export interface ForecastDay {
  date: string;
  day: string;
  min_temp: number;
  max_temp: number;
  rain: number;
  condition: string;
  icon: string;
}

export interface HourlyWeather {
  time: string;
  temperature: number;
  rain: number;
  wind_speed: number;
  condition: string;
  icon: string;
}

export interface WeeklyForecast {
  date: string;
  min_temp: number;
  max_temp: number;
  rain: number;
  condition: string;
  icon: string;
}

export interface RainfallForecast {
  time: string;
  rain_probability: number;
  expected_rainfall_mm: number;
}

export interface WeatherAlert {
  title: string;
  description: string;
  severity: string;
  start: number;
  end: number;
  source: string;
}

export interface AirQuality {
  aqi: number;
  quality: string;
  co: number;
  no: number;
  no2: number;
  o3: number;
  so2: number;
  pm2_5: number;
  pm10: number;
  nh3: number;
}

export const getCurrentWeather = (
  lat: number,
  lng: number
): Promise<ApiResponse<CurrentWeather>> =>
  KisaanAPI.getCurrentWeather(lat, lng);

export const getForecast = (
  lat: number,
  lng: number
): Promise<ApiResponse<{ days: ForecastDay[] }>> =>
  KisaanAPI.getForecast(lat, lng);

export const getHourlyForecast = (
  lat: number,
  lng: number
): Promise<ApiResponse<{ hours: HourlyWeather[] }>> =>
  KisaanAPI.getHourlyForecast(lat, lng);

export const getWeeklyForecast = (
  lat: number,
  lng: number
): Promise<ApiResponse<{ days: WeeklyForecast[] }>> =>
  KisaanAPI.getWeeklyForecast(lat, lng);

export const getRainfall = (
  lat: number,
  lng: number
): Promise<ApiResponse<{ forecast: RainfallForecast[] }>> =>
  KisaanAPI.getRainfall(lat, lng);

export const getWeatherAlerts = (
  lat: number,
  lng: number
): Promise<ApiResponse<{ alerts: WeatherAlert[] }>> =>
  KisaanAPI.getWeatherAlerts(lat, lng);

export const getAirQuality = (
  lat: number,
  lng: number
): Promise<ApiResponse<AirQuality>> =>
  KisaanAPI.getAirQuality(lat, lng);