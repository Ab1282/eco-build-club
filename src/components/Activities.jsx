import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import ActivityIcon from "./ActivityIcon";
import { activities } from "../data/activities";
import { stagger, fadeUp, viewportOnce } from "../lib/motion";

export default function Activities() {
  return (
    <section id="activites" className="section relative bg-eco-50/40">
      <div className="absolute inset-0 bg-radial-eco" />
      <div className="container-eco relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Nos activités</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
            Découvrez les activités organisées par{" "}
            <span className="gradient-text">l'Eco Build Club</span>
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Des formats variés pour enrichir votre parcours, de la salle de
            conférence au chantier.
          </p>
        </Reveal>

        <motion.div
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {activities.map((a) => (
            <motion.article
              key={a.slug}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="group flex flex-col rounded-3xl border border-slate-200/70 bg-white p-7 shadow-card"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-eco-400 to-eco-700 text-white">
                <ActivityIcon name={a.icon} />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{a.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                {a.excerpt}
              </p>
              <Link
                to={`/activites/${a.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-eco-700 transition-transform group-hover:translate-x-1"
              >
                En savoir plus <span aria-hidden>→</span>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
