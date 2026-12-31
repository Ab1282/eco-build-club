import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

export default function FormationCard({ formation, index, onOpen }) {
  const [src, setSrc] = useState(formation.poster || formation.image);
  return (
    <motion.article
      variants={fadeUp}
      onClick={onOpen}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-card"
    >
      {/* Visuel */}
      <div className="relative h-56 overflow-hidden">
        <motion.img
          src={src}
          alt={`Affiche de la formation ${formation.title}`}
          onError={() => formation.image && setSrc(formation.image)}
          className="h-full w-full object-cover object-top"
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t ${formation.accent}`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-eco-800 backdrop-blur">
          {formation.format}
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-eco-600/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {formation.date}
        </span>
      </div>

      {/* Contenu */}
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-eco-600">
          Formation {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold">
          {formation.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-eco-700">
          « {formation.tagline} »
        </p>
        <p className="mt-3 line-clamp-2 text-sm text-ink-muted">
          {formation.summary}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <div className="text-xs text-ink-muted">
            <span className="block font-semibold text-ink-soft">
              {formation.speaker}
            </span>
            {formation.speakerRole}
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-eco-700 transition-transform group-hover:translate-x-1">
            Détails <span aria-hidden>→</span>
          </span>
        </div>
      </div>

      {/* Liseré animé au survol */}
      <span className="pointer-events-none absolute inset-0 rounded-3xl ring-2 ring-eco-400/0 transition group-hover:ring-eco-400/60" />
    </motion.article>
  );
}
