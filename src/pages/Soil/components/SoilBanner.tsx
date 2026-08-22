import { useNavigate } from "react-router-dom";
import "./SoilBanner.css";

export default function SoilBanner() {
  const navigate = useNavigate();

  return (
    <section className="soil-hero">

      <div className="hero-overlay"></div>

      <div className="soil-hero-content">

        <span className="hero-badge">
          🌱 Government Soil Health Card
        </span>

        <h1>मिट्टी जांच कराएँ</h1>

        <h2>स्वस्थ मिट्टी, बेहतर फसल</h2>

        <p>
          अपनी मिट्टी की गुणवत्ता जानें और प्राप्त करें
          व्यक्तिगत उर्वरक सुझाव, उपयुक्त फसल की जानकारी,
          सिंचाई सलाह और डिजिटल Soil Health Report।
        </p>

        <div className="hero-buttons">

          <button
            className="hero-btn hero-btn-primary"
            onClick={() => navigate("/soil/book")}
          >
            🧪 Book Soil Test
          </button>

          <button className="hero-btn hero-btn-secondary">
            📄 Sample Report
          </button>

        </div>

        <div className="hero-stats">

          <div className="hero-stat">
            <h3>10L+</h3>
            <span>Tests Completed</span>
          </div>

          <div className="hero-stat">
            <h3>95%</h3>
            <span>Accuracy</span>
          </div>

          <div className="hero-stat">
            <h3>500+</h3>
            <span>Govt Labs</span>
          </div>

          <div className="hero-stat">
            <h3>24 Hr</h3>
            <span>Digital Report</span>
          </div>

        </div>

      </div>

    </section>
  );
}