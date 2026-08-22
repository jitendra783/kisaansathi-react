import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HeroBanner.css';

type Banner = {
  imgSrc: string;
  alt: string;
  onClick?: () => void;
};

export default function HeroBanner({ className }: { className?: string }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const banners: Banner[] = [
    {
      imgSrc: 'images/banner_1.png',
      alt: 'Banner 1',
    },
    {
      imgSrc: 'images/banner_2.png',
      alt: 'Banner 2',
    },
    {
      imgSrc: 'images/banner_3.png',
      alt: 'Banner 3',
    },
    {
      imgSrc: 'images/banner_4.png',
      alt: 'Banner 4',
    },
    {
      imgSrc: 'images/kp_logo.png',
      alt: 'KisaanSathi Logo',
    },
    {
      imgSrc: 'images/KisaanSathi_UI_Screens.png',
      alt: 'KisaanSathi UI Screens',
    },
    {
      imgSrc: 'images/Soil_Testing_Google_Form_Banner_2x.png',
      alt: 'Soil Health Banner',
      onClick: () => navigate('/soilhealth'),
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <section
      className={`banner-slider ${className ?? ''}`}
      aria-label="Promotional banners"
    >
      <button
        onClick={prevSlide}
        aria-label="Previous Slide"
        className="slider-btn prev-btn"
        type="button"
      >
        &#10094;
      </button>

      {banners.map((banner, index) => {
        const isActive = index === currentIndex;
        return (
          <div
            key={index}
            className={`banner-slide ${isActive ? 'active' : 'inactive'}`}
            onClick={banner.onClick ?? undefined}
            style={{ cursor: banner.onClick ? 'pointer' : 'default' }}
            role={banner.onClick ? 'button' : undefined}
            tabIndex={banner.onClick ? 0 : undefined}
            onKeyDown={(e) => {
              if (banner.onClick && (e.key === 'Enter' || e.key === ' ')) banner.onClick();
            }}
            aria-hidden={isActive ? 'false' : 'true'}
          >
            <img src={banner.imgSrc} alt={banner.alt} className="banner-bg-img" />
          </div>
        );
      })}

      <button
        onClick={nextSlide}
        aria-label="Next Slide"
        className="slider-btn next-btn"
        type="button"
      >
        &#10095;
      </button>
    </section>
  );
}

