import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import QuestionForm from "./QuestionForm";
import Icon from "./Icon";
import { social } from "../data/social";
import SocialLinks from "./SocialLinks";

export default function Contact() {
  return (
    <section id="contact" className="section relative overflow-hidden bg-eco-950">
      <div className="absolute inset-0 bg-grid-eco [background-size:44px_44px] opacity-10" />
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-eco-500/20 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />

      <div className="container-eco relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal className="text-white">
            <p className="eyebrow !text-eco-300">Contact & inscription</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Parlons de votre{" "}
              <span className="bg-gradient-to-r from-eco-300 to-lime-200 bg-clip-text text-transparent">
                projet
              </span>
              .
            </h2>
            <p className="mt-5 max-w-md text-white/70">
              Une question sur nos formations&nbsp;? Écris-nous ci-contre —
              ton message nous parvient directement par e-mail.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-eco-400" />
                FST Errachidia — Université Moulay Ismaïl
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-eco-400" />
                <a href={`mailto:${social.email}`} className="hover:text-white">
                  {social.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-eco-400" />
                Réponse sous 48h ouvrées
              </li>
            </ul>

            <SocialLinks className="mt-6" variant="dark" />

            {/* Bandeau adhésion */}
            <Link
              to="/rejoindre"
              className="group mt-8 flex items-center gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md transition hover:bg-white/10"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-eco-500/20 text-eco-300">
                <Icon name="users" className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-white">
                  Envie de nous rejoindre ?
                </span>
                <span className="block text-xs text-white/60">
                  Remplis le formulaire d'adhésion complet
                </span>
              </span>
              <Icon
                name="chevronRight"
                className="h-4 w-4 text-white/50 transition-transform group-hover:translate-x-1"
              />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-6 shadow-glow sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">
                Poser une question
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                Nom, e-mail, sujet, message — c'est tout.
              </p>
              <div className="mt-6">
                <QuestionForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
