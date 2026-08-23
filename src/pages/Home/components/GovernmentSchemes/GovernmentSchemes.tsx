import React from "react";
import { useNavigate } from "react-router-dom";
import "./GovernmentSchemes.css";
import { schemes } from "./schemesData";

const GovernmentSchemes: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="schemes-section">

      <div className="schemes-header">
        <span className="section-tag">
          📜 Government Schemes
        </span>

        <h2>Benefits for Every Farmer</h2>

        <p>
          Explore the latest government schemes, subsidies and financial support.
        </p>
      </div>

      <div className="schemes-grid">

        {schemes.map((scheme) => (
          <div
            key={scheme.id}
            className="scheme-card"
            style={{ background: scheme.color }}
          >

            <div className="scheme-icon">
              {scheme.icon}
            </div>

            <h3>{scheme.title}</h3>

            <p>{scheme.description}</p>

            <div className="scheme-benefit">
              {scheme.benefit}
            </div>

            <button
              onClick={() => navigate(scheme.route)}
            >
              Learn More →
            </button>

          </div>
        ))}

      </div>

    </section>
  );
};

export default GovernmentSchemes;