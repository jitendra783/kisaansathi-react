import React from "react";
import { useNavigate } from "react-router-dom";
import "./MandiHighlights.css";
import { mandiPrices } from "./mandiData";

const MandiHighlights: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="mandi-section">

      <div className="section-title">

        <span>🌾 लाइव मार्केट भाव</span>

        <h2>आज की मंडी हाइलाइट्स</h2>

        <p>
          प्रमुख मंडियों के नवीनतम फसल भाव से अपडेट रहें।
        </p>

      </div>

      <div className="mandi-table">

        <div className="table-header">
          <span>फसल</span>
          <span>मंडी</span>
          <span>कीमत</span>
          <span>स्थिति</span>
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
                ? "▲ ऊपर"
                : item.change === "down"
                ? "▼ नीचे"
                : "▬ स्थिर"}
            </span>

          </div>
        ))}

      </div>

      <div className="mandi-footer">
        <button onClick={() => navigate("/mandi")}>
          सभी मंडी भाव देखें →
        </button>
      </div>

    </section>
  );
};

export default MandiHighlights;