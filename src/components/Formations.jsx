import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import FormationCard from "./FormationCard";
import FormationModal from "./FormationModal";
import { formations } from "../data/formations";
import { stagger, viewportOnce } from "../lib/motion";

export default function Formations({ onJoin }) {
  const [active, setActive] = useState(null);

  return (
    <section id="formations" className="section relative">
      <div className="container-eco">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Nos formations</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
            Des ateliers concrets, animés par des{" "}
            <span className="gradient-text">experts</span>.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Retour sur les formations organisées par l'Eco Build Club. Cliquez
            sur une carte pour découvrir le programme détaillé.
          </p>
        </Reveal>

        <motion.div
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {formations.map((f, i) => (
            <FormationCard
              key={f.slug}
              formation={f}
              index={i}
              onOpen={() => setActive(f)}
            />
          ))}
        </motion.div>
      </div>

      <FormationModal
        formation={active}
        onClose={() => setActive(null)}
        onJoin={onJoin}
      />
    </section>
  );
}
