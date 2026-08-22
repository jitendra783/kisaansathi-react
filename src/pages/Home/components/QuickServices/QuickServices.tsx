import React from "react";
import { useNavigate } from "react-router-dom";
import "./QuickServices.css";
import { services } from "./servicesData";

const QuickServices: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="quick-services">
      <div className="container">
        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card"
              style={{ background: service.color }}
            >
              <div className="service-content">
                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <button
                  onClick={() => navigate(service.route)}
                >
                  {service.button} →
                </button>
              </div>

              <img
                src={service.image}
                alt={service.title}
                className="service-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickServices;