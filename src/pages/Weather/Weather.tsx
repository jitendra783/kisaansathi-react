
import CurrentWeather from "./components/CurrentWeather/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast/HourlyForecast";
import WeeklyForecast from "./components/WeeklyForecast/WeeklyForecast";
import WeatherAlerts from "./components/WeatherAlerts/WeatherAlerts";
import FarmingAdvisory from "./components/FarmingAdvisory/FarmingAdvisory";
import AirQuality from "./components/AirQuality/AirQuality";
import SearchBar from "./components/SearchBar/SearchBar";
import { useState } from "react";


export default function Weather() {
  const [search, setSearch] = useState("");
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        console.log("Latitude:", latitude);
        console.log("Longitude:", longitude);

        // TODO: Call your weather API
        fetchWeather(latitude, longitude);
      },
      (error) => {
        console.error(error);
        alert("Unable to fetch your location.");
      }
    );
  };

  const fetchWeather = (
    latitude?: number,
    longitude?: number
  ) => {
    console.log("Fetch weather for:", latitude, longitude);

    // Example:
    // GET /v1/forecast?lat=latitude&lon=longitude
  };
  return (
    <main className="weather-page">
      <SearchBar
        search={search}
        setSearch={setSearch}
        onCurrentLocation={getCurrentLocation}
        onRefresh={fetchWeather}
      />
      <CurrentWeather />
      <HourlyForecast />
      <WeeklyForecast />
      <WeatherAlerts />
      <FarmingAdvisory />
      <AirQuality/>
    </main>
  );
}