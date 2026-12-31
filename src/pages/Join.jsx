import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import ChoiceCard from "../components/ChoiceCard";
import Field from "../components/Field";
import { useWeb3Forms } from "../hooks/useWeb3Forms";
import { EASE } from "../lib/motion";
import { LEVELS, MOTIVATIONS, SKILLS, DIVISIONS } from "../data/joinForm";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  filiere: "",
  level: "",
  motivations: [],
  motivationOther: "",
  skills: [],
  skillOther: "",
  division: "",
  project: "",
  expectations: "",
};

function toggle(list, value) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function Section({ icon, title, subtitle, children }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-eco-100 text-eco-700">
          <Icon name={icon} className="h-5 w-5" />
        </span>
        <div>
          <h3 className="font-display text-base font-bold text-ink">{title}</h3>
          {subtitle && <p className="text-xs text-ink-muted">{subtitle}</p>}
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default function Join() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(EMPTY);
  const { status, error, submit, reset } = useWeb3Forms(
    import.meta.env.VITE_WEB3FORMS_JOIN_KEY
  );

  const onField = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const canProceed =
    form.name.trim() && form.email.trim() && form.filiere.trim() && form.level;

  const handleSubmit = () => {
    const motivations = [
      ...form.motivations,
      form.motivationOther.trim() && `Autre : ${form.motivationOther.trim()}`,
    ].filter(Boolean);
    const skills = [
      ...form.skills,
      form.skillOther.trim() && `Autre : ${form.skillOther.trim()}`,
    ].filter(Boolean);

    submit({
      subject: `[Adhésion] ${form.name}`,
      from_name: form.name,
      "Nom et prénom": form.name,
      Email: form.email,
      Téléphone: form.phone || "—",
      "Filière / Formation": form.filiere,
      "Niveau d'études": form.level,
      "Pourquoi rejoindre": motivations.join(", ") || "—",
      Compétences: skills.join(", ") || "—",
      "Division souhaitée": form.division || "—",
      "Projet envisagé": form.project || "—",
      Attentes: form.expectations || "—",
    });
  };

  const restart = () => {
    setForm(EMPTY);
    setStep(0);
    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-eco-50/40 pb-24 pt-32"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-radial-eco" />

      <div className="container-eco max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-eco-700 hover:text-eco-800"
        >
          <Icon name="chevronLeft" className="h-4 w-4" /> Retour à l'accueil
        </Link>

        <div className="mt-4">
          <p className="eyebrow">Formulaire d'adhésion</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Rejoindre le <span className="gradient-text">Club Eco Build</span>
          </h1>
          <p className="mt-3 max-w-xl text-ink-muted">
            Deux minutes suffisent. Dis-nous qui tu es, ce qui te motive, et
            comment tu veux contribuer au club.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-card">
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-3 px-8 py-20 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
                className="grid h-16 w-16 place-items-center rounded-full bg-eco-600 text-white"
              >
                <Icon name="check" className="h-7 w-7" />
              </motion.div>
              <h2 className="font-display text-2xl font-bold text-ink">
                Bienvenue dans l'aventure !
              </h2>
              <p className="max-w-sm text-sm text-ink-muted">
                Ta candidature a bien été envoyée. Un membre du bureau te
                recontactera très vite.
              </p>
              <div className="mt-4 flex gap-3">
                <Link to="/" className="btn btn-primary">
                  Retour à l'accueil
                </Link>
                <button className="btn btn-ghost" onClick={restart}>
                  Envoyer une autre candidature
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Progression */}
              <div className="border-b border-slate-100 px-6 pb-5 pt-6 sm:px-8">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <span>Étape {step + 1} / 2</span>
                  <span>{step === 0 ? "Vos informations" : "Vos motivations & vous"}</span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-eco-500 to-lime-400"
                    animate={{ width: step === 0 ? "50%" : "100%" }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {step === 0 ? (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="space-y-9 px-6 py-8 sm:px-8"
                  >
                    <Section icon="user" title="Vos informations">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                          label="Nom et prénom"
                          name="name"
                          value={form.name}
                          onChange={onField}
                          placeholder="Ton nom complet"
                          autoComplete="name"
                        />
                        <Field
                          label="Adresse e-mail"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={onField}
                          placeholder="toi@exemple.com"
                          autoComplete="email"
                        />
                        <Field
                          label="Numéro de téléphone"
                          name="phone"
                          type="tel"
                          required={false}
                          value={form.phone}
                          onChange={onField}
                          placeholder="06 12 34 56 78"
                          autoComplete="tel"
                        />
                        <Field
                          label="Filière / Formation"
                          name="filiere"
                          value={form.filiere}
                          onChange={onField}
                          placeholder="Ex. Master BDEEAT"
                        />
                      </div>
                    </Section>

                    <Section icon="graduation" title="Niveau d'études">
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                        {LEVELS.map((l) => (
                          <ChoiceCard
                            key={l.value}
                            icon={l.icon}
                            label={l.value}
                            selected={form.level === l.value}
                            onClick={() => setForm((f) => ({ ...f, level: l.value }))}
                          />
                        ))}
                      </div>
                    </Section>

                    <Section
                      icon="heart"
                      title="Pourquoi rejoindre le Club Eco Build ?"
                      subtitle="Plusieurs choix possibles"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        {MOTIVATIONS.map((m) => (
                          <ChoiceCard
                            key={m.value}
                            icon={m.icon}
                            label={m.value}
                            selected={form.motivations.includes(m.value)}
                            onClick={() =>
                              setForm((f) => ({
                                ...f,
                                motivations: toggle(f.motivations, m.value),
                              }))
                            }
                          />
                        ))}
                        <ChoiceCard
                          icon="plus"
                          label="Autre"
                          selected={form.motivationOther.length > 0}
                          onClick={() => {}}
                        />
                      </div>
                      <input
                        type="text"
                        name="motivationOther"
                        value={form.motivationOther}
                        onChange={onField}
                        placeholder="Précise ici si « Autre »…"
                        className="field-input mt-3"
                      />
                    </Section>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="space-y-9 px-6 py-8 sm:px-8"
                  >
                    <Section
                      icon="sparkles"
                      title="Quelles compétences peux-tu apporter ?"
                      subtitle="Plusieurs choix possibles"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        {SKILLS.map((s) => (
                          <ChoiceCard
                            key={s.value}
                            icon={s.icon}
                            label={s.value}
                            selected={form.skills.includes(s.value)}
                            onClick={() =>
                              setForm((f) => ({ ...f, skills: toggle(f.skills, s.value) }))
                            }
                          />
                        ))}
                      </div>
                      <input
                        type="text"
                        name="skillOther"
                        value={form.skillOther}
                        onChange={onField}
                        placeholder="Une autre compétence à préciser…"
                        className="field-input mt-3"
                      />
                    </Section>

                    <Section icon="layers" title="Dans quelle division veux-tu t'investir ?">
                      <div className="grid gap-3 sm:grid-cols-2">
                        {DIVISIONS.map((d) => (
                          <ChoiceCard
                            key={d.value}
                            icon={d.icon}
                            label={d.value}
                            desc={d.desc}
                            selected={form.division === d.value}
                            onClick={() => setForm((f) => ({ ...f, division: d.value }))}
                          />
                        ))}
                      </div>
                    </Section>

                    <Section icon="lightbulb" title="Quel projet aimerais-tu réaliser avec Eco Build ?">
                      <Field
                        label="Ton idée de projet"
                        name="project"
                        as="textarea"
                        required={false}
                        rows={3}
                        value={form.project}
                        onChange={onField}
                        placeholder="Partage une idée, même brute…"
                      />
                    </Section>

                    <Section icon="chat" title="Qu'attends-tu du Club Eco Build ?">
                      <Field
                        label="Tes attentes"
                        name="expectations"
                        as="textarea"
                        required={false}
                        rows={3}
                        value={form.expectations}
                        onChange={onField}
                        placeholder="Ce que tu espères y trouver…"
                      />
                    </Section>

                    {status === "error" && (
                      <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {error}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between border-t border-slate-100 px-6 py-5 sm:px-8">
                {step === 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="btn btn-ghost"
                  >
                    <Icon name="chevronLeft" className="h-4 w-4" /> Précédent
                  </button>
                ) : (
                  <span />
                )}

                {step === 0 ? (
                  <div className="text-right">
                    <button
                      type="button"
                      disabled={!canProceed}
                      onClick={() => setStep(1)}
                      className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Suivant <Icon name="chevronRight" className="h-4 w-4" />
                    </button>
                    {!canProceed && (
                      <p className="mt-2 text-xs text-ink-muted">
                        Nom, e-mail, filière et niveau sont requis.
                      </p>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={status === "submitting"}
                    onClick={handleSubmit}
                    className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "submitting" ? "Envoi…" : "Envoyer ma candidature"}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
