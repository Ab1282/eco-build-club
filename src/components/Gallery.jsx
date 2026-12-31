import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { useLockBody } from "../hooks/useLockBody";
import { gallery } from "../data/gallery";
import { stagger, fadeUp, viewportOnce, EASE } from "../lib/motion";

const spanClass = {
  tall: "row-span-2",
  wide: "col-span-2",
};

export default function Gallery() {
  const [broken, setBroken] = useState({});
  const [active, setActive] = useState(null);

  useLockBody(active !== null);

  const visible = gallery.filter((_, i) => !broken[i]);
  const allBroken = visible.length === 0;

  return (
    <section id="galerie" className="section relative bg-white">
      <div className="container-eco">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Galerie</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
            Le club <span className="gradient-text">en images</span>.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Retour en photos sur nos formations, conférences et sorties.
          </p>
        </Reveal>

        {allBroken ? (
          <Reveal className="mt-12">
            <div className="rounded-3xl border border-dashed border-eco-200 bg-eco-50/50 p-12 text-center">
              <p className="font-display text-lg font-semibold text-eco-800">
                Galerie bientôt disponible
              </p>
            </div>
          </Reveal>
        ) : (
          <motion.div
            variants={stagger(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4"
          >
            {gallery.map((item, i) =>
              broken[i] ? null : (
                <motion.button
                  key={item.src}
                  variants={fadeUp}
                  onClick={() => setActive(i)}
                  className={`group relative overflow-hidden rounded-2xl bg-eco-100 ${
                    spanClass[item.span] || ""
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    onError={() => setBroken((b) => ({ ...b, [i]: true }))}
                    className="h-full w-full object-cover transition-transform duration-500 ease-smooth group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-eco-950/0 transition group-hover:bg-eco-950/20" />
                </motion.button>
              )
            )}
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {active !== null && gallery[active] && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <div className="absolute inset-0 bg-eco-950/80 backdrop-blur-sm" />
            <motion.img
              key={gallery[active].src}
              src={gallery[active].src}
              alt={gallery[active].alt}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative z-10 max-h-[85vh] max-w-4xl rounded-2xl object-contain shadow-2xl"
            />
            <button
              className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink"
              onClick={() => setActive(null)}
              aria-label="Fermer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
