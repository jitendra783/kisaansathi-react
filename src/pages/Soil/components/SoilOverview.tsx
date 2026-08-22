import "./SoilOverview.css";

interface Props {
  report?: {
    healthScore?: number;
    soilType?: string;
    crop?: string;
    lastTest?: string;
    status?: string;
  };
}

export default function SoilOverview({ report }: Props) {
  const overview = {
    healthScore: report?.healthScore ?? 92,
    soilType: report?.soilType ?? "Black Cotton Soil",
    crop: report?.crop ?? "Soybean",
    lastTest: report?.lastTest ?? "12 Jul 2026",
    status: report?.status ?? "Excellent",
  };

  return (
    <section className="soil-section">

      <div className="section-heading">
        <h2 className="section-title">📊 Soil Overview</h2>
        <p className="section-subtitle">
          Quick summary of your latest soil health report.
        </p>
      </div>

      <div className="soil-overview-grid">

        <div className="overview-card">
          <div className="overview-icon">🌱</div>

          <span className="overview-label">
            Soil Health Score
          </span>

          <h3>{overview.healthScore}%</h3>

          <div className="overview-badge excellent">
            {overview.status}
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">🧪</div>

          <span className="overview-label">
            Soil Type
          </span>

          <h3>{overview.soilType}</h3>

          <p>Rich in Organic Matter</p>
        </div>

        <div className="overview-card">
          <div className="overview-icon">🌾</div>

          <span className="overview-label">
            Recommended Crop
          </span>

          <h3>{overview.crop}</h3>

          <p>Best suited for current soil</p>
        </div>

        <div className="overview-card">
          <div className="overview-icon">📅</div>

          <span className="overview-label">
            Last Soil Test
          </span>

          <h3>{overview.lastTest}</h3>

          <p>Next due in 6 months</p>
        </div>

      </div>

    </section>
  );
}