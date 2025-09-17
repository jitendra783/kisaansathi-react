import React from "react";
import "./SoilHelth.css";

export default function SoilHealthBanner() {
  return (
    <section className="soil-banner">
      <div className="soil-banner-content">
        <h2 className="soil-banner-title">मिट्टी जांच कराएँ</h2>
        <h3 className="soil-banner-subtitle">फ़ोन पर रिपोर्ट पाएँ</h3>
        <p className="soil-banner-desc">
          अपने खेत की मिट्टी का स्वास्थ्य जानें और तुरंत रिपोर्ट मोबाइल पर प्राप्त करें। किसानों के लिए आसान, सुलभ और भरोसेमंद सेवा।
        </p>
        <a
          href="tel:18001036110"
          className="soil-banner-cta"
          aria-label="Call for Soil Health Report"
        >
          कॉल करें: 1800-1036-110
        </a>
      </div>
      <div className="soil-banner-image">
      </div>
    </section>
  );
}
