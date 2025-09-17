import { useState } from "react";
import "./Weather.css";

const cities = [
  "Delhi",
  "Mumbai",
  "Jaipur",
  "Lucknow",
  "Indore",
  "Nagpur",
  "Ahmedabad",
  "Hyderabad",
];

export default function Weather() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="weather-container">
      <h1>⛅ Weather Updates</h1>
      <div className="weather-intro">
        <p style={{ fontWeight: "bold", fontSize: "1.1em" }}>
          जानिए अपने शहर का मौसम
        </p>
        <p>
          नीचे दिए गए शहरों में से किसी एक को चुनें और जानें आज का मौसम, तापमान, और पूर्वानुमान।
        </p>
      </div>
      <div className="weather-cards">
        {cities.map((city) => (
          <div
            key={city}
            className={`weather-card${selected === city ? " selected" : ""}`}
            onClick={() => setSelected(city)}
          >
            {city}
          </div>
        ))}
      </div>
      {selected && (
        <div className="weather-details">
          <h3>Weather for {selected}</h3>
          <p>
            {/* Placeholder for weather data */}
            (Show today's weather, temperature, and forecast here...)
          </p>
        </div>
      )}
    </div>
  );
}