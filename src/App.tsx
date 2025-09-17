import { Routes, Route } from "react-router-dom";
import { FeedProvider } from "./context/FeedContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Contact from "./pages/Contact";
import Mandi from "./pages/Mandi";
import Schemes from "./pages/Schemes";
import Social from "./pages/Social";
import Advisors from "./pages/Advisors";
import Login from "./pages/Login";
import ChatAssistant from "./pages/ChatAssistant";
import Signup from "./pages/SignUp";
import Profile from "./pages/Profile";
import Feeds from "./pages/Home";
import About from "./pages/About";
import ProtectedRoute from "./components/ProtectedRoute";
import SoilHealthBanner from "./pages/SoilHealth";
import Weather from "./pages/Weather";

function App() {
  return (
    <FeedProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Feeds />} />
        <Route path="/about" element={<About />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/soilhealth" element={<SoilHealthBanner />} />
        <Route path="/mandi" element={<Mandi />} />
        <Route path="/schemes" element={<Schemes />} />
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
      </Routes>
      <Footer />
      <ChatAssistant />
    </FeedProvider>
  );
}

export default App;
