import "./FarmingAdvisory.css";
import { advisoryData } from "./advisoryData";

import {
  FaTint,
  FaLeaf,
  FaSeedling,
  FaTractor,
} from "react-icons/fa";

const getIcon = (title: string) => {
  switch (title) {
    case "Irrigation":
      return <FaTint />;

    case "Crop Spraying":
      return <FaLeaf />;

    case "Fertilizer":
      return <FaSeedling />;

    default:
      return <FaTractor />;
  }
};

export default function FarmingAdvisory() {
  return (
    <section className="advisory-section">

      <div className="advisory-header">

        <span className="advisory-tag">
          🌱 Smart Farming Advisory
        </span>

        <h2>
          AI Recommendations for Today
        </h2>

        <p>
          Personalized recommendations based on weather conditions to help you
          make better farming decisions.
        </p>

      </div>

      <div className="advisory-grid">

        {advisoryData.map((item) => (

          <div
            key={item.id}
            className="advisory-card"
          >

            <div className="advisory-icon">

              {getIcon(item.title)}

            </div>

            <div className="advisory-content">

              <div className={`priority ${item.priority.toLowerCase()}`}>
                {item.priority}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}