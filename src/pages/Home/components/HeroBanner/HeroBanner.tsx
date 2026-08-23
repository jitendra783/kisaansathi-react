import React, { useEffect, useState } from "react";
import "./HeroBanner.css";
import { heroSlides } from "./heroData";

const HeroBanner: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % heroSlides.length);

  const prevSlide = () =>
    setCurrent((prev) =>
      prev === 0 ? heroSlides.length - 1 : prev - 1
    );

  const slide = heroSlides[current];

  return (
    <section className="hero-banner">
      <img
        src={slide.image}
        alt={slide.title}
        className="hero-banner-image"
      />

      <div className="hero-overlay">
        <div className="hero-content">

          <span className="hero-badge">
            🌾 किसानसाथी में आपका स्वागत है
          </span>

          <h1>{slide.title}</h1>

          <h2>{slide.subtitle}</h2>

          <p>{slide.description}</p>

          <div className="hero-buttons">
            <button className="primary-btn">
              सेवाएं देखें
            </button>

            <button className="secondary-btn">
              ऐप डाउनलोड करें
            </button>
          </div>

        </div>
      </div>

      <button
        className="hero-arrow left"
        onClick={prevSlide}
      >
        ❮
      </button>

      <button
        className="hero-arrow right"
        onClick={nextSlide}
      >
        ❯
      </button>

      <div className="hero-dots">
        {heroSlides.map((_, index) => (
          <span
            key={index}
            className={
              current === index ? "dot active" : "dot"
            }
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;