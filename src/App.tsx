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