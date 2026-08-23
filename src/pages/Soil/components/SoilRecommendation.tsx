import "./SoilRecommendation.css";

interface Recommendation {
  fertilizers: string[];
  crops: string[];
  irrigation: string;
  tips: string[];
}

interface Props {
  recommendation?: Recommendation;
}

export default function SoilRecommendation({
  recommendation,
}: Props) {

  const data =
    recommendation ?? {
      fertilizers: [
        "Urea",
        "DAP",
        "Organic Compost",
      ],
      crops: [
        "Soybean",
        "Cotton",
        "Gram",
      ],
      irrigation: "Medium Irrigation Required",
      tips: [
        "Use organic manure.",
        "Avoid excessive nitrogen fertilizer.",
        "Apply Zinc Sulphate once.",
      ],
    };

  return (

    <section className="soil-section">

      <div className="section-heading">

        <h2 className="section-title">
          🌾 Smart Soil Recommendations
        </h2>

        <p className="section-subtitle">
          Personalized recommendations generated using your soil health report.
        </p>

      </div>

      <div className="recommendation-grid">

        <div className="recommendation-card">

          <div className="recommendation-header">
            <span className="recommendation-icon">🧪</span>
            <h3>Recommended Fertilizers</h3>
          </div>

          <ul>

            {data.fertilizers.map((item) => (

              <li key={item}>

                ✅ {item}

              </li>

            ))}

          </ul>

        </div>

        <div className="recommendation-card">

          <div className="recommendation-header">

            <span className="recommendation-icon">🌱</span>

            <h3>Suitable Crops</h3>

          </div>

          <ul>

            {data.crops.map((item) => (

              <li key={item}>

                🌾 {item}

              </li>

            ))}

          </ul>

        </div>

        <div className="recommendation-card">

          <div className="recommendation-header">

            <span className="recommendation-icon">💧</span>

            <h3>Irrigation Plan</h3>

          </div>

          <div className="irrigation-box">

            {data.irrigation}

          </div>

        </div>

        <div className="recommendation-card">

          <div className="recommendation-header">

            <span className="recommendation-icon">🤖</span>

            <h3>AI Farming Tips</h3>

          </div>

          <ul>

            {data.tips.map((tip) => (

              <li key={tip}>

                ✔ {tip}

              </li>

            ))}

          </ul>

        </div>

      </div>

    </section>

  );

}