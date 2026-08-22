import React from "react";
import { useNavigate } from "react-router-dom";
import "./FooterCTA.css";
import { actions } from "./ctaData";

const FooterCTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="footer-cta">

      <div className="cta-wrapper">

        <div className="cta-content">

          <span className="cta-badge">
            🌱 Need Help?
          </span>

          <h2>
            Your Farming Partner is Just One Click Away
          </h2>

          <p>
            Whether you need weather updates, mandi prices,
            crop disease detection, or government scheme
            guidance, KisaanSathi is always ready to help.
          </p>

          <div className="cta-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/assistant")}
            >
              🤖 Ask AI Assistant
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/contact")}
            >
              📞 Contact Us
            </button>

          </div>

        </div>

        <div className="cta-grid">

          {actions.map((item) => (

            <div
              key={item.id}
              className="cta-card"
              onClick={() => navigate(item.route)}
            >
              <div className="cta-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.subtitle}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default FooterCTA;