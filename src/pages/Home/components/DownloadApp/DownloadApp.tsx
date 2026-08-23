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
            📱 Mobile Application
          </span>

          <h2>
            Take KisaanSathi
            <br />
            Everywhere You Go
          </h2>

          <p>
            Download the KisaanSathi mobile app to get live weather,
            mandi prices, AI farming assistance, government schemes,
            and expert guidance anytime, anywhere.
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

            <h4>Scan QR</h4>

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