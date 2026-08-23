import { Routes, Route } from "react-router-dom";

import { FeedProvider } from "./context/FeedContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home/Home";
import About from "./pages/About";
import Weather from "./pages/Weather/Weather";
import Contact from "./pages/Contact";
import SoilHealth from "./pages/Soil/Soil";
import Mandi from "./pages/Mandi";
import Schemes from "./pages/Schemes";
import SchemeDetail from "./pages/SchemeDetail";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import Profile from "./pages/Profile";
import Social from "./pages/Social";
import Advisors from "./pages/Advisors";
import ChatAssistant from "./pages/ChatAssistant";
import NotFound from "./pages/NotFound";
import Crop from "./pages/Crop";
import ApiTest from "./pages/ApiTest";

import TermsOfUsePage from "./pages/footer/TermsOfUsePage";
import PrivacyPolicyPage from "./pages/footer/PrivacyPolicyPage";
import HyperlinkPolicyPage from "./pages/footer/HyperlinkPolicyPage";
import WebsitePoliciesPage from "./pages/footer/WebsitePoliciesPage";
import ContentPoliciesPage from "./pages/footer/ContentPoliciesPage";
import ContingencyPlanPage from "./pages/footer/ContingencyPlanPage";
import DataSharingPolicyPage from "./pages/footer/DataSharingPolicyPage";
import AboutUsPage from "./pages/footer/AboutUsPage";
import SitemapPage from "./pages/footer/SitemapPage";
import FeesPage from "./pages/footer/FeesPage";
import ActRulesPoliciesPage from "./pages/footer/ActRulesPoliciesPage";
import PermitFeesPage from "./pages/footer/PermitFeesPage";
import ManualPage from "./pages/footer/ManualPage";
import HomologationPage from "./pages/footer/HomologationPage";
import FaqPage from "./pages/footer/FaqPage";
import WebInformationManagerPage from "./pages/footer/WebInformationManagerPage";
import CalendarPage from "./pages/footer/CalendarPage";

function App() {
  return (
    <FeedProvider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/soilhealth" element={<SoilHealth />} />
        <Route path="/mandi" element={<Mandi />} />
        <Route path="/schemes" element={<Schemes />} />
        <Route path="/schemes/:id" element={<SchemeDetail />} />
        <Route path="/crop" element={<Crop />} />
        <Route path="/test" element={<ApiTest />} />
        <Route path="/terms" element={<TermsOfUsePage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/hyperlink-policy" element={<HyperlinkPolicyPage />} />
        <Route path="/website-policies" element={<WebsitePoliciesPage />} />
        <Route path="/content-policies" element={<ContentPoliciesPage />} />
        <Route path="/contingency-plan" element={<ContingencyPlanPage />} />
        <Route path="/data-sharing" element={<DataSharingPolicyPage />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/sitemap" element={<SitemapPage />} />
        <Route path="/fees" element={<FeesPage />} />
        <Route path="/act-rules-policies" element={<ActRulesPoliciesPage />} />
        <Route path="/permit-fees" element={<PermitFeesPage />} />
        <Route path="/manual" element={<ManualPage />} />
        <Route path="/homologation" element={<HomologationPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/web-info-manager" element={<WebInformationManagerPage />} />
        <Route path="/calendar" element={<CalendarPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/social"
          element={
            <ProtectedRoute>
              <Social />
            </ProtectedRoute>
          }
        />

        <Route
          path="/advisors"
          element={
            <ProtectedRoute>
              <Advisors />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <ChatAssistant />
    </FeedProvider>
  );
}

export default App;