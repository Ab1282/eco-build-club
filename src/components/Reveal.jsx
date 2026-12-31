import { motion } from "framer-motion";
import { EASE, viewportOnce } from "../lib/motion";

/**
 * Enveloppe un bloc pour le faire apparaître au scroll (fade + slide-up).
 * <Reveal delay={0.1}>...</Reveal>
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 40,
  as = "div",
  once = true,
}) {
  const MotionTag = motion[as] ?? motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={once ? viewportOnce : { margin: "-90px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}
