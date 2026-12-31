import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { stagger, fadeUp, viewportOnce } from "../lib/motion";

const STATS = [
  { value: "2", label: "Formations animées" },
  { value: "+25", label: "Étudiants formés" },
  { value: "10", label: "Membres du bureau" },
  { value: "1", label: "Communauté d'excellence" },
];

const VALUES = [
  {
    title: "Excellence technique",
    text: "Des contenus exigeants, portés par des ingénieurs et enseignants-chercheurs du domaine.",
    icon: "◆",
  },
  {
    title: "Éco-construction",
    text: "Penser le bâtiment de demain : sobriété, matériaux responsables et performance énergétique.",
    icon: "❋",
  },
  {
    title: "Pratique avant tout",
    text: "Manipuler les vrais outils — topographie, DIALux, BIM — sur des cas concrets.",
    icon: "▲",
  },
];

export default function About() {
  return (
    <section id="about" className="section relative bg-eco-50/40">
      <div className="absolute inset-0 bg-radial-eco" />
      <div className="container-eco relative">
        <div className="grid items-start gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">Le club</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
                Une communauté étudiante tournée vers{" "}
                <span className="gradient-text">l'excellence</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                L'Eco Build Club rassemble à la Faculté des Sciences et
                Techniques d'Errachidia (Université Moulay Ismaïl) les
                étudiants du Master{" "}
                <strong className="font-semibold text-ink">
                  Bâtiments Durables, Efficacité Énergétique et Aménagement du
                  Territoire
                </strong>
                . Nous organisons formations, ateliers logiciels et rencontres
                avec des professionnels pour transformer les connaissances
                théoriques en compétences concrètes.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Université Moulay Ismaïl",
                  "FST Errachidia",
                  "Master BDEEAT",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-eco-200 bg-white px-3 py-1 text-xs font-semibold text-eco-800"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>

            <motion.ul
              variants={stagger(0.12)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-8 space-y-4"
            >
              {VALUES.map((v) => (
                <motion.li
                  key={v.title}
                  variants={fadeUp}
                  className="flex gap-4 rounded-2xl border border-slate-200/70 bg-white p-5 shadow-card"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-eco-100 text-eco-700">
                    {v.icon}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold">
                      {v.title}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{v.text}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-4 lg:sticky lg:top-28"
          >
            {STATS.map((s) => (
              <motion.div
                key={s.label}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="card flex flex-col justify-between gap-6 p-6"
              >
                <span className="font-display text-4xl font-bold gradient-text">
                  {s.value}
                </span>
                <span className="text-sm font-medium text-ink-muted">
                  {s.label}
                </span>
              </motion.div>
            ))}
            <div className="col-span-2 overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80"
                alt="Étudiants en atelier"
                className="h-48 w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
