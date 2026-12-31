import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { useLockBody } from "../hooks/useLockBody";
import { useUI } from "../context/ui";

const LINKS = [
  { id: "activites", label: "Activités" },
  { id: "formations", label: "Formations" },
  { id: "galerie", label: "Galerie" },
  { id: "equipe", label: "Équipe" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { goToSection, goToJoin } = useUI();

  useLockBody(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id) => {
    setOpen(false);
    goToSection(id);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/70 bg-white/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container-eco flex h-20 items-center justify-between">
        <Link to="/" className="shrink-0" aria-label="Accueil">
          <Logo className="h-14" />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => handleNav(l.id)}
              className="group relative text-sm font-medium text-ink-soft transition-colors hover:text-eco-700"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-eco-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button className="btn btn-primary" onClick={goToJoin}>
            Rejoindre le club
          </button>
        </div>

        <button
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-ink transition-all ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-ink transition-all ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-ink transition-all ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-eco flex flex-col gap-1 py-4">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.id}
                  onClick={() => handleNav(l.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="rounded-xl px-3 py-3 text-left text-base font-medium text-ink-soft hover:bg-eco-50 hover:text-eco-700"
                >
                  {l.label}
                </motion.button>
              ))}
              <button
                className="btn btn-primary mt-2"
                onClick={() => {
                  setOpen(false);
                  goToJoin();
                }}
              >
                Rejoindre le club
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
