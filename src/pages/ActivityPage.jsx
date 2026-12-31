import { useState } from "react";
import { motion } from "framer-motion";
import { Link, Navigate, useParams } from "react-router-dom";
import Reveal from "../components/Reveal";
import ActivityIcon from "../components/ActivityIcon";
import { activities, getActivity } from "../data/activities";
import { useUI } from "../context/ui";
import { EASE } from "../lib/motion";

export default function ActivityPage() {
  const { slug } = useParams();
  const activity = getActivity(slug);
  const { openContact } = useUI();
  const [heroBroken, setHeroBroken] = useState(false);

  if (!activity) return <Navigate to="/" replace />;

  const others = activities.filter((a) => a.slug !== slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      {/* En-tête */}
      <header className="relative flex min-h-[60vh] items-end overflow-hidden pt-24">
        {!heroBroken && (
          <img
            src={activity.hero}
            alt=""
            onError={() => setHeroBroken(true)}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-eco-950 via-eco-950/70 to-eco-900/60" />

        <div className="container-eco pb-14">
          <Reveal>
            <Link
              to="/#activites"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 hover:text-white"
            >
              <span aria-hidden>←</span> Nos activités
            </Link>
            <div className="mt-4 flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-white ring-1 ring-white/20 backdrop-blur">
                <ActivityIcon name={activity.icon} />
              </span>
              <h1 className="text-3xl font-bold text-white text-shadow-lg sm:text-5xl">
                {activity.title}
              </h1>
            </div>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              {activity.excerpt}
            </p>
          </Reveal>
        </div>
      </header>

      {/* Corps */}
      <section className="section">
        <div className="container-eco max-w-3xl">
          <Reveal>
            <p className="text-lg leading-relaxed text-ink-soft">
              {activity.intro}
            </p>
          </Reveal>

          {activity.sections?.length > 0 ? (
            <div className="mt-10 space-y-10">
              {activity.sections.map((s, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <h2 className="font-display text-xl font-bold">{s.title}</h2>
                  <p className="mt-2 text-ink-muted">{s.body}</p>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="mt-10">
              <div className="rounded-3xl border border-dashed border-eco-200 bg-eco-50/50 p-10 text-center">
                <p className="font-display text-lg font-semibold text-eco-800">
                  Contenu bientôt disponible
                </p>
                <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                  Cette rubrique sera enrichie prochainement avec le programme,
                  les intervenants et les comptes-rendus. Restez connectés&nbsp;!
                </p>
              </div>
            </Reveal>
          )}

          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-3">
              {activity.link && (
                <Link to={activity.link.to} className="btn btn-ghost">
                  {activity.link.label}
                </Link>
              )}
              <button className="btn btn-primary" onClick={openContact}>
                Nous contacter
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Autres activités */}
      <section className="border-t border-slate-200 bg-eco-50/40 py-16">
        <div className="container-eco">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-eco-700">
            Autres activités
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((a) => (
              <Link
                key={a.slug}
                to={`/activites/${a.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-card transition hover:-translate-y-1"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-eco-100 text-eco-700">
                  <ActivityIcon name={a.icon} className="h-5 w-5" />
                </span>
                <span className="font-display font-semibold text-ink">
                  {a.title}
                </span>
                <span className="ml-auto text-eco-700 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
