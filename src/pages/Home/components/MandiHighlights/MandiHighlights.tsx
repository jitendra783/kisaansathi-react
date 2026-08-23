import React from "react";
import { useNavigate } from "react-router-dom";
import "./MandiHighlights.css";
import { mandiPrices } from "./mandiData";

const MandiHighlights: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="mandi-section">

      <div className="section-title">

        <span>🌾 Live Market Prices</span>

        <h2>Today's Mandi Highlights</h2>

        <p>
          Stay updated with the latest crop prices from major mandis.
        </p>

      </div>

      <div className="mandi-table">

        <div className="table-header">
          <span>Crop</span>
          <span>Market</span>
          <span>Price</span>
          <span>Status</span>
        </div>

        {mandiPrices.map((item) => (
          <div className="table-row" key={item.id}>

            <span>{item.crop}</span>

            <span>
              {item.market}
              <small>{item.state}</small>
            </span>

            <span>
              ₹ {item.price}
              <small>{item.unit}</small>
            </span>

            <span className={item.change}>
              {item.change === "up"
                ? "▲ Up"
                : item.change === "down"
                ? "▼ Down"
                : "▬ Stable"}
            </span>

          </div>
        ))}

      </div>

      <div className="mandi-footer">
        <button onClick={() => navigate("/mandi")}>
          View All Mandi Prices →
        </button>
      </div>

    </section>
  );
};

export default MandiHighlights;