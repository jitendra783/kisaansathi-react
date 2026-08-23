import React from "react";
import "./DownloadApp.css";
import { appFeatures } from "./appData";

const DownloadApp: React.FC = () => {
  return (
    <section className="download-section">

      <div className="download-container">

        {/* Left */}

        <div className="download-content">

          <span className="download-tag">
            📱 मोबाइल ऐप
          </span>

          <h2>
            किसानसाथी को
            <br />
            अपने साथ रखें
          </h2>

          <p>
            किसानसाथी मोबाइल ऐप डाउनलोड करें और कहीं भी, कभी भी
            लाइव मौसम, मंडी भाव, एआई खेती सहायता, सरकारी योजनाएं
            और विशेषज्ञ मार्गदर्शन प्राप्त करें।
          </p>

          <div className="feature-list">

            {appFeatures.map((item) => (

              <div
                key={item.id}
                className="feature-item"
              >
                ✅ {item.title}
              </div>

            ))}

          </div>

          <div className="store-buttons">

            <button className="play-store">
              ▶ Google Play
            </button>

            <button className="app-store">
               App Store
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="mobile-preview">

          <img
            src="/images/mobile-app.png"
            alt="KisaanSathi App"
          />

          <div className="qr-card">

            <h4>क्यूआर स्कैन करें</h4>

            <img
              src="/images/qr-code.png"
              alt="QR Code"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default DownloadApp;