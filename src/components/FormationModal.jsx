import { motion, AnimatePresence } from "framer-motion";
import { useLockBody } from "../hooks/useLockBody";
import { EASE } from "../lib/motion";

export default function FormationModal({ formation, onClose, onJoin }) {
  useLockBody(Boolean(formation));

  return (
    <AnimatePresence>
      {formation && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.button
            aria-label="Fermer"
            onClick={onClose}
            className="absolute inset-0 bg-eco-950/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Panneau */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Formation ${formation.title}`}
            initial={{ y: 60, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl"
          >
            <div className="relative h-52 overflow-hidden sm:h-64">
              <img
                src={formation.image}
                alt={formation.title}
                className="h-full w-full object-cover"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t ${formation.accent}`}
              />
              <button
                onClick={onClose}
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-white"
                aria-label="Fermer"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest">
                  {formation.format} · {formation.date}
                </p>
                <h3 className="font-display text-3xl font-bold text-shadow-lg">
                  {formation.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <p className="text-base italic text-eco-700">
                « {formation.tagline} »
              </p>
              <p className="text-sm leading-relaxed text-ink-soft">
                {formation.summary}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoRow label="Intervenant">
                  {formation.speaker}
                  <span className="block text-xs font-normal text-ink-muted">
                    {formation.speakerRole}
                  </span>
                </InfoRow>
                <InfoRow label="Date & lieu">
                  {formation.date} — {formation.location}
                </InfoRow>
                <InfoRow label="Organisateur" className="sm:col-span-2">
                  {formation.organizer}
                </InfoRow>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-ink">
                  Objectifs de la formation
                </h4>
                <ul className="mt-3 space-y-2">
                  {formation.objectives.map((o, i) => (
                    <motion.li
                      key={o}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.08 }}
                      className="flex gap-3 text-sm text-ink-soft"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-eco-500" />
                      {o}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {formation.poster && (
                <figure className="overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50">
                  <img
                    src={formation.poster}
                    alt={`Affiche officielle — ${formation.title}`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.closest("figure").style.display = "none";
                    }}
                    className="mx-auto w-full max-w-md"
                  />
                  <figcaption className="px-4 py-2 text-center text-xs text-ink-muted">
                    Affiche officielle de la formation
                  </figcaption>
                </figure>
              )}

              <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-6">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    onClose();
                    onJoin?.();
                  }}
                >
                  Être informé des prochaines sessions
                </button>
                <button className="btn btn-ghost" onClick={onClose}>
                  Fermer
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InfoRow({ label, children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4 ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-eco-600">
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-ink">{children}</p>
    </div>
  );
}
