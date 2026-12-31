import { motion } from "framer-motion";
import Hero from "../components/Hero";
import Activities from "../components/Activities";
import Formations from "../components/Formations";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Team from "../components/Team";
import Contact from "../components/Contact";
import LocationMap from "../components/LocationMap";
import { useUI } from "../context/ui";

export default function Home() {
  const { openContact, goToJoin } = useUI();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero onJoin={goToJoin} onAsk={openContact} />
      <Activities />
      <Formations onJoin={goToJoin} />
      <About />
      <Gallery />
      <Team />
      <Contact />
      <LocationMap />
    </motion.div>
  );
}
