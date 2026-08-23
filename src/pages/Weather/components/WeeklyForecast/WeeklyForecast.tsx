import "./WeeklyForecast.css";

import { weeklyForecast } from "./weeklyData";

import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiThunderstorm,
  WiRaindrop,
} from "react-icons/wi";

const iconMap = {
  sunny: <WiDaySunny />,
  cloudy: <WiCloud />,
  rain: <WiRain />,
  storm: <WiThunderstorm />,
};

export default function WeeklyForecast() {
  return (
    <section className="weekly-section">

      <div className="weekly-header">

        <span className="weekly-tag">
          📅 Weekly Forecast
        </span>

        <h2>
          7 Day Weather Forecast
        </h2>

        <p>
          Plan your farming activities with confidence.
        </p>

      </div>

      <div className="weekly-grid">

        {weeklyForecast.map((day) => (

          <div
            className="weekly-card"
            key={day.id}
          >

            <h3>{day.day}</h3>

            <small>{day.date}</small>

            <div className="weekly-icon">
              {iconMap[day.weather]}
            </div>

            <div className="temp">

              <span className="high">
                {day.high}°
              </span>

              <span className="low">
                {day.low}°
              </span>

            </div>

            <div className="rain">

              <WiRaindrop />

              {day.rain}%

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}