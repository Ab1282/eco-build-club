import { motion } from "framer-motion";
import Reveal from "./Reveal";
import TeamCard from "./TeamCard";
import { team, teamGroups } from "../data/team";
import { stagger, viewportOnce } from "../lib/motion";

export default function Team() {
  return (
    <section id="equipe" className="section relative bg-white">
      <div className="container-eco">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Notre équipe</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">
            Les visages derrière{" "}
            <span className="gradient-text">l'Eco Build Club</span>.
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Un bureau d'étudiants engagés de la FST Errachidia, qui donnent de
            leur temps pour faire vivre le club.
          </p>
        </Reveal>

        {teamGroups.map((group) => (
          <div key={group} className="mt-16 first:mt-14">
            <Reveal>
              <h3 className="mb-6 flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-eco-700">
                <span className="h-px w-8 bg-eco-300" />
                {group}
              </h3>
            </Reveal>
            <motion.div
              variants={stagger(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
            >
              {team
                .filter((m) => m.group === group)
                .map((m) => (
                  <TeamCard key={m.name} member={m} />
                ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
