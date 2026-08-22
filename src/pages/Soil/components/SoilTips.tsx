import "./SoilTips.css";

interface Tip {
  id: number;
  icon: string;
  title: string;
  description: string;
}

interface Props {
  tips?: Tip[];
}

export default function SoilTips({ tips }: Props) {
  const soilTips: Tip[] =
    tips ?? [
      {
        id: 1,
        icon: "🌱",
        title: "Test Soil Regularly",
        description:
          "Test your soil every 6–12 months to maintain optimum fertility and nutrient balance.",
      },
      {
        id: 2,
        icon: "💧",
        title: "Efficient Irrigation",
        description:
          "Avoid over-irrigation. Drip irrigation helps conserve water and protects soil structure.",
      },
      {
        id: 3,
        icon: "🌾",
        title: "Crop Rotation",
        description:
          "Rotate crops every season to improve soil fertility and reduce pests and diseases.",
      },
      {
        id: 4,
        icon: "🍂",
        title: "Increase Organic Matter",
        description:
          "Apply compost, farmyard manure and crop residues to increase soil organic carbon.",
      },
      {
        id: 5,
        icon: "🧪",
        title: "Balanced Fertilizer",
        description:
          "Use fertilizers according to the Soil Health Card instead of applying excess nitrogen.",
      },
      {
        id: 6,
        icon: "🌦️",
        title: "Weather-based Farming",
        description:
          "Avoid fertilizer or pesticide application before heavy rainfall.",
      },
      {
        id: 7,
        icon: "🚜",
        title: "Avoid Soil Compaction",
        description:
          "Limit heavy machinery movement on wet fields to preserve soil porosity.",
      },
      {
        id: 8,
        icon: "♻️",
        title: "Green Manure",
        description:
          "Grow green manure crops to naturally improve soil fertility and microbial activity.",
      },
    ];

  return (
    <section className="soil-section">

      <div className="section-heading">

        <h2 className="section-title">
          🌱 Soil Health Tips
        </h2>

        <p className="section-subtitle">
          Follow these recommended agricultural practices for healthier soil
          and better crop yield.
        </p>

      </div>

      <div className="soil-tips-grid">

        {soilTips.map((tip) => (

          <div
            key={tip.id}
            className="soil-tip-card"
          >

            <div className="tip-icon">

              {tip.icon}

            </div>

            <div className="tip-content">

              <h3>{tip.title}</h3>

              <p>{tip.description}</p>

              <div className="tip-footer">

                <span>🌿 Recommended Practice</span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}