import React from "react";
import "./WeatherWidget.css";
import { weather } from "./weatherData";
import { useLanguage } from "../../../../context/LanguageContext";

const WeatherWidget: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="weather-section">

      <div className="weather-container">

        <div className="weather-left">

          <span className="weather-tag">
            🌦 {t("home.liveWeather")}
          </span>

          <h2>{t("home.todaysWeather")}</h2>

          <p className="location">
            📍 {weather.location}
          </p>

          <div className="temperature">

            <div className="weather-icon">
              ☀️
            </div>

            <div>
              <h1>{weather.temperature}</h1>
              <span>{weather.condition}</span>
            </div>

          </div>

        </div>

        <div className="weather-right">

          <div className="weather-stats">

            <div className="stat-card">
              💧
              <h3>{weather.humidity}</h3>
              <p>{t("home.humidity")}</p>
            </div>

            <div className="stat-card">
              🌬
              <h3>{weather.wind}</h3>
              <p>{t("home.wind")}</p>
            </div>

            <div className="stat-card">
              🌧
              <h3>{weather.rain}</h3>
              <p>{t("home.rain")}</p>
            </div>

            <div className="stat-card">
              ☀
              <h3>{weather.uv}</h3>
              <p>{t("home.uvIndex")}</p>
            </div>

          </div>

          <div className="forecast">

            {weather.forecast.map((item) => (

              <div key={item.day} className="forecast-card">

                <p>{item.day}</p>

                <span>{item.icon}</span>

                <h4>{item.temp}</h4>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default WeatherWidget;