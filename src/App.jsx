import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { UIProvider } from "./context/ui";
import Intro from "./components/Intro";
import ScrollProgress from "./components/ScrollProgress";
import ScrollManager from "./components/ScrollManager";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ActivityPage from "./pages/ActivityPage";
import Join from "./pages/Join";

export default function App() {
  const location = useLocation();

  return (
    <UIProvider>
      <Intro />
      <ScrollProgress />
      <ScrollManager />
      <Navbar />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/rejoindre" element={<Join />} />
            <Route path="/activites/:slug" element={<ActivityPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </UIProvider>
  );
}
