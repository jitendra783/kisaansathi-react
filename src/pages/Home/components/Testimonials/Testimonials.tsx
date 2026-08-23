import React from "react";
import "./Testimonials.css";
import { testimonials } from "./testimonialData";

const Testimonials: React.FC = () => {
  return (
    <section className="testimonials-section">

      <div className="testimonials-header">
        <span className="section-tag">
          ⭐ Testimonials
        </span>

        <h2>What Farmers Say About KisaanSathi</h2>

        <p>
          Thousands of farmers trust KisaanSathi to make informed farming decisions.
        </p>
      </div>

      <div className="testimonial-grid">

        {testimonials.map((item) => (

          <div className="testimonial-card" key={item.id}>

            <div className="testimonial-top">

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <h3>{item.name}</h3>

                <span>
                  {item.crop}
                </span>

                <p>
                  📍 {item.village}, {item.state}
                </p>

              </div>

            </div>

            <div className="rating">
              {"⭐".repeat(item.rating)}
            </div>

            <p className="review">
              "{item.review}"
            </p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Testimonials;