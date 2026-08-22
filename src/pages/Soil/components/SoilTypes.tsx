import "./SoilTypes.css";

interface SoilType {
  id: number;
  name: string;
  description: string;
  crops: string[];
}

interface Props {
  soilTypes?: SoilType[];
}

export default function SoilTypes({
  soilTypes,
}: Props) {

  const data: SoilType[] =
    soilTypes ?? [
      {
        id: 1,
        name: "Black Soil",
        description:
          "Rich in clay, retains moisture and highly suitable for cotton cultivation.",
        crops: [
          "Cotton",
          "Soybean",
          "Sugarcane",
          "Sunflower",
        ],
      },
      {
        id: 2,
        name: "Alluvial Soil",
        description:
          "Highly fertile soil deposited by rivers. Excellent for food grain cultivation.",
        crops: [
          "Rice",
          "Wheat",
          "Maize",
          "Sugarcane",
        ],
      },
      {
        id: 3,
        name: "Red Soil",
        description:
          "Rich in iron but low in nitrogen and phosphorus.",
        crops: [
          "Groundnut",
          "Millets",
          "Pulses",
          "Potato",
        ],
      },
      {
        id: 4,
        name: "Laterite Soil",
        description:
          "Suitable for plantation crops with proper irrigation and fertilizers.",
        crops: [
          "Tea",
          "Coffee",
          "Rubber",
          "Cashew",
        ],
      },
    ];

  return (

    <section className="soil-section">

      <div className="section-heading">

        <h2 className="section-title">
          🌍 Soil Types
        </h2>

        <p className="section-subtitle">
          Explore different soil types and the crops best suited for them.
        </p>

      </div>

      <div className="soil-type-grid">

        {data.map((soil) => (

          <div
            key={soil.id}
            className="soil-type-card"
          >

            <div className="soil-type-icon">

              🌱

            </div>

            <h3>

              {soil.name}

            </h3>

            <p>

              {soil.description}

            </p>

            <h4>

              Suitable Crops

            </h4>

            <div className="crop-tags">

              {soil.crops.map((crop) => (

                <span
                  key={crop}
                  className="crop-tag"
                >

                  🌾 {crop}

                </span>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}