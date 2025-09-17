import React, { useState, useEffect } from "react";
import Rect from '../components/Rect';
import { useNavigate } from 'react-router-dom';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Banner images only, no text here
  const banners = [
    {
      imgSrc: "images/kp_logo.png",
      alt: "KisaanSathi Logo",
    },
    {
      imgSrc: "images/KisaanSathi_UI_Screens.png",
      alt: "KisaanSathi UI Screens",
    },
    {
      imgSrc: "images/Soil_Testing_Google_Form_Banner_2x.png",
      alt: "Soil Health Banner",
      onClick: () => navigate("/soilhealth"),
    },
  ];

  // Cards data below slider
  const cards = [
    {
      img: "images/kp_logo.png",
      title: "All-in-One Farming App",
      desc: "Get mandi prices, weather, schemes, and expert advice in one place.",
    },
    {
      img: "images/mandi.jpg",
      title: "Soil Health Check",
      desc: "Check the Fertily of the Soil on fingerTips.",
    },
    {
      img: "images/weather.jpg",
      title: "Weather Updates",
      desc: "Get real-time weather updates and forecasts for your region.",
    },
    {
      img: "images/schemes.jpg",
      title: "Govt. Schemes",
      desc: "Explore latest government schemes and benefits for farmers.",
    },
    {
      img: "images/community.jpg",
      title: "Community",
      desc: "Connect with other farmers, share experiences, and grow together.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="home-container">
      {/* Banner Slider */}
      <section className="banner-slider" aria-label="Promotional banners">
        <button onClick={prevSlide} aria-label="Previous Slide" className="slider-btn prev-btn">&#10094;</button>

        {banners.map((banner, index) => (
          <div
            key={index}
            className={`banner-slide ${index === currentIndex ? "active" : "inactive"}`}
            onClick={banner.onClick ?? undefined}
            style={{ cursor: banner.onClick ? "pointer" : "default" }}
            role={banner.onClick ? "button" : undefined}
            tabIndex={banner.onClick ? 0 : undefined}
            onKeyDown={(e) => {
              if (banner.onClick && (e.key === "Enter" || e.key === " ")) banner.onClick();
            }}
            aria-hidden={index === currentIndex ? "false" : "true"}
          >
            <img src={banner.imgSrc} alt={banner.alt} className="banner-bg-img" />
          </div>
        ))}

        <button onClick={nextSlide} aria-label="Next Slide" className="slider-btn next-btn">&#10095;</button>
      </section>

      {/* Cards below slider */}
     <section className="app-slider" aria-label="App feature cards">
  {cards.map((card, idx) => {
    // Define the target route based on card title or create a mapping
    let targetRoute = "/";
    switch (card.title) {
      case "All-in-One Farming App":
        targetRoute = "/about";
        break;
      case "Soil Health Check":
        targetRoute = "/soilhealth";
        break;
      case "Weather Updates":
        targetRoute = "/weather";
        break;
      case "Govt. Schemes":
        targetRoute = "/schemes";
        break;
      case "Community":
        targetRoute = "/social";
        break;
      default:
        targetRoute = "/";
    }

    return (
      <div
        key={idx}
        className="app-slide-card"
        onClick={() => navigate(targetRoute)}
        style={{ cursor: "pointer" }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") navigate(targetRoute);
        }}
        aria-label={`Go to ${card.title} page`}
      >
        <img src={card.img} alt={card.title} />
        <h4>{card.title}</h4>
        <p>{card.desc}</p>
      </div>
    );
  })}
</section>


      {/* Features section remains unchanged */}
      <section className="features">
        <Rect color="lightblue" onClick={() => navigate('/mandi')}>🌾 Mandi Bhav</Rect>
        <Rect color="lightyellow" onClick={() => navigate('/weather')}>⛅ Weather</Rect>
        <Rect color="lightpink" onClick={() => navigate('/schemes')}>📜 Schemes</Rect>
        <Rect color="lightgreen" onClick={() => navigate('/advisors')}>👨‍⚕️ Advisors</Rect>
        <Rect color="lightcoral" onClick={() => navigate('/social')}>💬 Social</Rect>
      </section>
    </div>
  );
}
