import { useState } from "react";
import "./Scheme.css";

const schemes = [
  {
    name: "PM-KISAN",
    details:
      "Direct income support to farmers. Eligibility: All small and marginal farmers. Benefit: ₹6000/year in 3 installments. Apply via local authorities or online portal.",
  },
  {
    name: "Crop Insurance",
    details:
      "Protects against crop loss due to natural calamities. Eligibility: All farmers. Benefit: Compensation for crop loss. Apply via banks or online.",
  },
  {
    name: "Soil Health Card",
    details:
      "Provides information on soil health and recommendations for fertilizers. Eligibility: All farmers. Benefit: Improved crop yield. Apply through agriculture department.",
  },
  {
    name: "KCC",
    details:
      "Kisan Credit Card for easy access to credit. Eligibility: All farmers. Benefit: Short-term loans at low interest. Apply via banks.",
  },
  {
    name: "Irrigation Subsidy",
    details:
      "Subsidy for micro-irrigation systems. Eligibility: Farmers installing drip/sprinkler systems. Benefit: Reduced cost of irrigation. Apply through local agriculture office.",
  },
];

export default function Schemes() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="schemes-container">
      <h1>📜 Government Schemes</h1>
      <div className="schemes-intro">
        <p style={{ fontWeight: "bold", fontSize: "1.1em" }}>
          जानिए सरकार की योजनाएं
        </p>
        <p>
          नीचे दी गई योजनाओं में से किसी एक को चुनें और जानें पात्रता, लाभ और आवेदन प्रक्रिया।
        </p>
      </div>
      <div className="schemes-cards">
        {schemes.map((scheme) => (
          <div
            key={scheme.name}
            className={`schemes-card${selected === scheme.name ? " selected" : ""}`}
            onClick={() => setSelected(scheme.name)}
          >
            {scheme.name}
          </div>
        ))}
      </div>
      {selected && (
        <div className="schemes-details">
          <h3>Details for {selected}</h3>
          <p>
            {schemes.find((s) => s.name === selected)?.details}
          </p>
        </div>
          )}
      
    </div>
  );
}