import "./SoilReport.css";

interface SoilReportProps {
  report?: {
    ph?: number;
    nitrogen?: string;
    phosphorus?: string;
    potassium?: string;
    organicCarbon?: string;
    ec?: string;
  };
}

export default function SoilReport({
  report,
}: SoilReportProps) {

  const data = report ?? {
    ph: 6.8,
    nitrogen: "Low",
    phosphorus: "Medium",
    potassium: "High",
    organicCarbon: "Good",
    ec: "Normal",
  };

  const reportItems = [
    {
      icon: "🧪",
      title: "Soil pH",
      value: data.ph,
      status: "Ideal (6.5 - 7.5)",
    },
    {
      icon: "🌿",
      title: "Nitrogen",
      value: data.nitrogen,
      status: "Needs Improvement",
    },
    {
      icon: "🌾",
      title: "Phosphorus",
      value: data.phosphorus,
      status: "Average",
    },
    {
      icon: "🌱",
      title: "Potassium",
      value: data.potassium,
      status: "Excellent",
    },
    {
      icon: "🍂",
      title: "Organic Carbon",
      value: data.organicCarbon,
      status: "Healthy",
    },
    {
      icon: "⚡",
      title: "Electrical Conductivity",
      value: data.ec,
      status: "Normal",
    },
  ];

  return (

    <section className="soil-section">

      <div className="section-heading">

        <h2 className="section-title">

          📋 Soil Health Report

        </h2>

        <p className="section-subtitle">

          Latest laboratory analysis of your soil nutrients.

        </p>

      </div>

      <div className="soil-report-grid">

        {reportItems.map((item) => (

          <div
            key={item.title}
            className="soil-report-card"
          >

            <div className="report-icon">

              {item.icon}

            </div>

            <h3>

              {item.title}

            </h3>

            <h2>

              {item.value}

            </h2>

            <span>

              {item.status}

            </span>

          </div>

        ))}

      </div>

    </section>

  );

}