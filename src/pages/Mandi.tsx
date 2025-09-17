import { useState } from "react";
import "./mandi.css";

const mandis = [
  "Delhi",
  "Mumbai",
  "Jaipur",
  "Lucknow",
  "Indore",
  "Nagpur",
  "Ahmedabad",
  "Hyderabad",
];

const crops = [
  "Wheat",
  "Rice",
  "Soybean",
  "Cotton",
  "Maize",
  "Sugarcane",
];

// Sample mandi prices by mandi -> crop with price + unit
const mandiPrices: Record<
  string,
  { crop: string; price: number; unit: string }[]
> = {
  Delhi: [
    { crop: "Wheat", price: 2100, unit: "₹/quintal" },
    { crop: "Rice", price: 2200, unit: "₹/quintal" },
    { crop: "Sugarcane", price: 2800, unit: "₹/ton" },
  ],
  Mumbai: [
    { crop: "Cotton", price: 3500, unit: "₹/quintal" },
    { crop: "Maize", price: 1950, unit: "₹/quintal" },
  ],
  Jaipur: [
    { crop: "Wheat", price: 2050, unit: "₹/quintal" },
    { crop: "Soybean", price: 2800, unit: "₹/quintal" },
  ],
  Lucknow: [
    { crop: "Rice", price: 2150, unit: "₹/quintal" },
    { crop: "Sugarcane", price: 2750, unit: "₹/ton" },
  ],
  Indore: [
    { crop: "Soybean", price: 2900, unit: "₹/quintal" },
    { crop: "Cotton", price: 3600, unit: "₹/quintal" },
  ],
  Nagpur: [
    { crop: "Maize", price: 2000, unit: "₹/quintal" },
    { crop: "Wheat", price: 2080, unit: "₹/quintal" },
  ],
  Ahmedabad: [
    { crop: "Cotton", price: 3400, unit: "₹/quintal" },
    { crop: "Sugarcane", price: 2700, unit: "₹/ton" },
  ],
  Hyderabad: [
    { crop: "Rice", price: 2250, unit: "₹/quintal" },
    { crop: "Soybean", price: 2850, unit: "₹/quintal" },
  ],
};

const cropPrices: Record<
  string,
  { mandi: string; price: number; unit: string }[]
> = {};

for (const mandi of Object.keys(mandiPrices)) {
  for (const priceEntry of mandiPrices[mandi]) {
    const crop = priceEntry.crop;
    if (!cropPrices[crop]) {
      cropPrices[crop] = [];
    }
    cropPrices[crop].push({
      mandi,
      price: priceEntry.price,
      unit: priceEntry.unit,
    });
  }
}

export default function Mandi() {
  const [view, setView] = useState<"mandi" | "crop">("mandi");
  const [selected, setSelected] = useState<string | null>(null);

  const list = view === "mandi" ? mandis : crops;

  return (
    <div className="mandi-container">
      <h1>🌾 Mandi Bhav</h1>
      <div className="mandi-intro">
        <p style={{ fontWeight: "bold", fontSize: "1.1em" }}>
          जाने क्या है आज के मण्डी भाव
        </p>
        <p>
          आज के मंडी भाव- दैनिक मंडी भाव जानने के लिए नीचे अलग अलग शहरों की मंडियों के लिए लिंक दिए गए हैं
        </p>
        <p>
          You can see here today's market price and the fluctuations in the
          prices of crops, through the report graph of the fast market.
        </p>
        <p>
          KisaanSathi market price website and app is a very reliable source to
          know market price, through this website, we try our best to give you
          absolutely accurate price information.
        </p>
      </div>
      <div className="mandi-toggle">
        <button
          className={view === "mandi" ? "active" : ""}
          onClick={() => {
            setView("mandi");
            setSelected(null);
          }}
        >
          Mandi Wise
        </button>
        <button
          className={view === "crop" ? "active" : ""}
          onClick={() => {
            setView("crop");
            setSelected(null);
          }}
        >
          Crop Wise
        </button>
      </div>
      <div className="mandi-cards">
        {list.map((item) => (
          <div
            key={item}
            className={`mandi-card${selected === item ? " selected" : ""}`}
            onClick={() => setSelected(item)}
          >
            {item}
          </div>
        ))}
      </div>
      {selected && (
        <div className="mandi-details">
          <h3>
            {view === "mandi"
              ? `Prices for ${selected} Mandi`
              : `Prices for ${selected} Crop`}
          </h3>

          {view === "mandi" ? (
            <>
              {mandiPrices[selected]?.length ? (
                <table>
                  <thead>
                    <tr>
                      <th>Crop</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mandiPrices[selected].map(({ crop, price, unit }) => (
                      <tr key={crop}>
                        <td data-label="Crop">{crop}</td>
                        <td data-label="Price">
                          {price} {unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No price data available.</p>
              )}
            </>
          ) : (
            <>
              {cropPrices[selected]?.length ? (
                <table>
                  <thead>
                    <tr>
                      <th>Mandi</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cropPrices[selected].map(({ mandi, price, unit }) => (
                      <tr key={mandi}>
                        <td data-label="Mandi">{mandi}</td>
                        <td data-label="Price">
                          {price} {unit}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p>No price data available.</p>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
