import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiFileText,
  FiUsers,
  FiGift,
  FiGlobe,
} from "react-icons/fi";
import "./SchemeDetails.css";

interface Scheme {
  id: number;
  name: string;
  description: string;
  eligibility: string;
  benefits: string;
  category: string;
  state: string;
  applicationMode: string;
  status: string;
  officialWebsite: string;
}

const schemes: Scheme[] = [
  {
    id: 10,
    name: "Farmer Welfare Scheme 10",
    description: "Agricultural assistance scheme number 10.",
    eligibility: "Eligible farmers",
    benefits: "Financial assistance and subsidies",
    category: "Organic Farming",
    state: "Punjab",
    applicationMode: "Online",
    status: "ACTIVE",
    officialWebsite: "https://agricoop.gov.in",
  },
];

const SchemeDetails: React.FC = () => {
  const { id } = useParams();

  const scheme = schemes.find((s) => s.id === Number(id));

  if (!scheme) {
    return (
      <div className="scheme-details-page">
        <h2>Scheme not found</h2>
      </div>
    );
  }

  return (
    <div className="scheme-details-page">
      <Link to="/schemes" className="back-btn">
        <FiArrowLeft />
        Back to Schemes
      </Link>

      <h1 className="scheme-title">{scheme.name}</h1>

      <div className="scheme-card">
        {/* Description */}
        <div className="section">
          <h3>
            <FiFileText />
            Description
          </h3>
          <p>{scheme.description}</p>
        </div>

        {/* Eligibility */}
        <div className="section">
          <h3>
            <FiUsers />
            Eligibility
          </h3>
          <p>{scheme.eligibility}</p>
        </div>

        {/* Benefits */}
        <div className="section">
          <h3>
            <FiGift />
            Benefits
          </h3>
          <p>{scheme.benefits}</p>
        </div>

        {/* Information Grid */}
        <div className="info-grid">
          <div className="info-item">
            <div className="info-label">Category</div>
            <div className="info-value">{scheme.category}</div>
          </div>

          <div className="info-item">
            <div className="info-label">State</div>
            <div className="info-value">{scheme.state}</div>
          </div>

          <div className="info-item">
            <div className="info-label">Application Mode</div>
            <div className="info-value">{scheme.applicationMode}</div>
          </div>

          <div className="info-item">
            <div className="info-label">Status</div>

            <span
              className={`status ${
                scheme.status === "ACTIVE" ? "active" : "inactive"
              }`}
            >
              {scheme.status}
            </span>
          </div>
        </div>

        {/* Official Website */}
        <div className="scheme-link">
          <a
            href={scheme.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGlobe />
            Visit Official Website
          </a>
        </div>
      </div>
    </div>
  );
};

export default SchemeDetails;