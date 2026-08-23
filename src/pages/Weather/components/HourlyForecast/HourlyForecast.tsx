import "./HourlyForecast.css";
import { hourlyForecast } from "./hourlyData";

import {
  WiDaySunny,
  WiCloud,
  WiRain,
  WiDayCloudy,
  WiRaindrop,
  WiStrongWind,
} from "react-icons/wi";

const weatherIcon = (type: string) => {
  switch (type) {
    case "sunny":
      return <WiDaySunny />;

    case "cloudy":
      return <WiCloud />;

    case "rain":
      return <WiRain />;

    default:
      return <WiDayCloudy />;
  }
};

export default function HourlyForecast() {
  return (
    <section className="hourly-section">

      <div className="hourly-header">

        <span className="hourly-tag">
          Hourly Forecast
        </span>

        <h2>
          Today's Weather Timeline
        </h2>

        <p>
          Hour-by-hour forecast for your location.
        </p>

      </div>

      <div className="hourly-scroll">

        {hourlyForecast.map((item) => (

          <div
            key={item.id}
            className="hour-card"
          >

            <span className="hour-time">
              {item.time}
            </span>

            <div className="hour-icon">
              {weatherIcon(item.weather)}
            </div>

            <h3>
              {item.temperature}°
            </h3>

            <div className="hour-meta">

              <span>
                <WiRaindrop />

                {item.rain}%
              </span>

              <span>
                <WiStrongWind />

                {item.wind} km/h
              </span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}