import React from "react";
import { useNavigate } from "react-router-dom";
import "./FeatureCards.css";
import { features } from "./featureData";

const FeatureCards: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="feature-section">

      <div className="feature-header">
        <span className="feature-tag">
          Why Choose KisaanSathi?
        </span>

        <h2>
          Smart Agriculture Solutions
        </h2>

        <p>
          Everything a farmer needs in one place to improve productivity and income.
        </p>
      </div>

      <div className="feature-grid">
        {features.map((item) => (
          <div
            key={item.id}
            className="feature-card"
            onClick={() => navigate(item.route)}
          >
            <div className="feature-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <button>
              Explore →
            </button>
          </div>
        ))}
      </div>

    </section>
  );
};

export default FeatureCards;