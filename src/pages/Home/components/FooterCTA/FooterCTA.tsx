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
            🌱 मदद चाहिए?
          </span>

          <h2>
            आपका कृषि सहयोगी सिर्फ एक क्लिक दूर है
          </h2>

          <p>
            चाहे आपको मौसम अपडेट, मंडी भाव, फसल रोग पहचान या
            सरकारी योजना सलाह चाहिए, किसानसाथी हमेशा मदद के लिए तैयार है।
          </p>

          <div className="cta-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/assistant")}
            >
              🤖 एआई सहायक पूछें
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/contact")}
            >
              📞 संपर्क करें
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