import React from "react";
import "./Home.css";

import HeroBanner from "./components/HeroBanner/HeroBanner";
import QuickServices from "./components/QuickServices/QuickServices";
import FeatureCards from "./components/FeatureCards/FeatureCards";
import WeatherWidget from "./components/WeatherWidget/WeatherWidget";
import MandiHighlights from "./components/MandiHighlights/MandiHighlights";
import GovernmentSchemes from "./components/GovernmentSchemes/GovernmentSchemes";
import LatestUpdates from "./components/LatestUpdates/LatestUpdates";
import Testimonials from "./components/Testimonials/Testimonials";
import DownloadApp from "./components/DownloadApp/DownloadApp";
import FooterCTA from "./components/FooterCTA/FooterCTA";

const Home: React.FC = () => {
  return (
    <main className="home-page">
      {/* Hero Banner */}
      <HeroBanner />

      {/* Quick Navigation */}
      <QuickServices />

      {/* Feature Cards */}
      <FeatureCards />

      {/* Live Weather */}
      <WeatherWidget />

      {/* Today's Mandi Prices */}
      <MandiHighlights />

      {/* Government Schemes */}
      <GovernmentSchemes />

      {/* Latest Blogs, Videos & News */}
      <LatestUpdates />

      {/* Farmer Testimonials */}
      <Testimonials />

      {/* Download Mobile App */}
      <DownloadApp />

      {/* Call to Action */}
      <FooterCTA />
    </main>
  );
};

export default Home;