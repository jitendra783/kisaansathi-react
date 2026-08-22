import "./WeatherAlerts.css";
import { weatherAlerts } from "./alertsData";

import {
  WiRain,
  WiStrongWind,
  WiDaySunny,
} from "react-icons/wi";

const alertIcon = (title: string) => {
  if (title.includes("Rain")) return <WiRain />;
  if (title.includes("Wind")) return <WiStrongWind />;
  return <WiDaySunny />;
};

export default function WeatherAlerts() {
  return (
    <section className="alerts-section">

      <div className="alerts-header">

        <span className="alerts-tag">
          ⚠ Weather Alerts
        </span>

        <h2>
          Weather Warnings
        </h2>

        <p>
          Stay informed and protect your crops from changing weather.
        </p>

      </div>

      <div className="alerts-grid">

        {weatherAlerts.map((item) => (

          <div
            key={item.id}
            className="alert-card"
            style={{
              borderLeft: `6px solid ${item.color}`,
            }}
          >

            <div
              className="alert-icon"
              style={{ color: item.color }}
            >
              {alertIcon(item.title)}
            </div>

            <div className="alert-content">

              <span
                className="severity"
                style={{
                  background: item.color,
                }}
              >
                {item.severity}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}