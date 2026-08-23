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
          किसानसाथी क्यों चुनें?
        </span>

        <h2>
          स्मार्ट कृषि समाधान
        </h2>

        <p>
          किसान के लिए सब कुछ एक ही जगह, ताकि उत्पादकता और आय दोनों बढ़ें।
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
              देखें →
            </button>
          </div>
        ))}
      </div>

    </section>
  );
};

export default FeatureCards;