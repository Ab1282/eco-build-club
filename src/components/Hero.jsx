import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Logo from "./Logo";
import { EASE } from "../lib/motion";

const HERO_IMG =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80";

export default function Hero({ onJoin, onAsk }) {
  const ref = useRef(null);

  // Effet parallax : la couche de fond se déplace plus lentement que le contenu.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.28]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Couche parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 -z-20"
      >
        <img
          src={HERO_IMG}
          alt="Chantier de construction durable"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
      </motion.div>

      {/* Voiles de lisibilité */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-eco-950/80 via-eco-950/55 to-eco-950/90" />
      <div className="absolute inset-0 -z-10 bg-grid-eco [background-size:44px_44px] opacity-[0.15]" />

      <motion.div
        style={{ y: contentY, opacity }}
        className="container-eco relative py-32 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mx-auto mb-8 flex w-fit items-center rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md"
        >
          <Logo className="h-24" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          className="eyebrow justify-center !text-eco-300"
        >
          FST Errachidia · Université Moulay Ismaïl
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          className="mx-auto mt-4 max-w-4xl text-4xl font-bold leading-[1.08] text-white text-shadow-lg sm:text-6xl md:text-7xl"
        >
          Construire l'avenir,{" "}
          <span className="bg-gradient-to-r from-eco-300 to-lime-200 bg-clip-text text-transparent">
            durablement.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/80"
        >
          Le club étudiant du Master <em>Bâtiments Durables, Efficacité
          Énergétique et Aménagement du Territoire</em> — ateliers, logiciels
          métier et rencontres avec des experts, au service de l'excellence
          technique et de la construction responsable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button className="btn btn-primary text-base" onClick={onJoin}>
            Rejoindre le club
            <span aria-hidden>→</span>
          </button>
          <a href="#formations" className="btn btn-ghost !text-white text-base">
            Voir nos formations
          </a>
          <button
            className="text-sm font-medium text-white/70 underline-offset-4 hover:text-white hover:underline"
            onClick={onAsk}
          >
            Poser une question
          </button>
        </motion.div>
      </motion.div>

      {/* Indicateur de scroll */}
      <motion.a
        href="#formations"
        aria-label="Défiler"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute inset-x-0 bottom-8 mx-auto flex w-fit flex-col items-center gap-2 text-white/60"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/30 p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-white"
          />
        </span>
      </motion.a>
    </section>
  );
}
