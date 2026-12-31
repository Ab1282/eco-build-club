import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "./Logo";

/** Rideau d'ouverture affiché au premier chargement. */
export default function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-eco-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ scale: 1.1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo className="h-28" />
          </motion.div>
          <motion.span
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="absolute bottom-[42%] h-0.5 bg-gradient-to-r from-eco-400 to-lime-300"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
