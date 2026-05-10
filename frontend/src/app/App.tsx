import { Routes, Route, useLocation } from "react-router";
import Desktop from "../imports/Desktop/Desktop";
import FeaturesPage from "./pages/FeaturesPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import PricingPage from "./pages/PricingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function App() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isDashboardPage = location.pathname === '/dashboard';
  const hideLayout = isAuthPage || isDashboardPage;

  return (
    <div className="min-h-screen w-full bg-[#f8f9fa] overflow-x-hidden flex flex-col font-sans">
      {!hideLayout && <Navbar />}
      <div className="flex-1 flex flex-col w-full">
        <Routes>
          <Route path="/" element={<Desktop />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
        </Routes>
      </div>
      {!hideLayout && <Footer />}
    </div>
  );
}
