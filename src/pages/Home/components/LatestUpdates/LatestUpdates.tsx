import React, { useState } from "react";
import "./LatestUpdates.css";
import { updates } from "./updatesData";

const tabs = ["all", "news", "blog", "video"];

const LatestUpdates: React.FC = () => {
  const [activeTab, setActiveTab] = useState("all");

  const filtered =
    activeTab === "all"
      ? updates
      : updates.filter((item) => item.type === activeTab);

  return (
    <section className="updates-section">

      <div className="updates-header">
        <span className="section-tag">
          📰 Latest Updates
        </span>

        <h2>News, Blogs & Videos</h2>

        <p>
          Stay informed with the latest agricultural updates and expert advice.
        </p>
      </div>

      <div className="updates-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="updates-grid">

        {filtered.map((item) => (

          <div className="update-card" key={item.id}>

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="update-content">

              <span className="update-type">
                {item.type}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="update-footer">

                <small>{item.date}</small>

                <button>
                  Read More →
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default LatestUpdates;