import { motion } from "framer-motion";
import Icon from "./Icon";

/**
 * Carte d'option sélectionnable (case à cocher ou choix unique "stylisé").
 * `selected` contrôle l'état visuel — la logique single/multi reste au parent.
 */
export default function ChoiceCard({ icon, label, desc, selected, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      aria-pressed={selected}
      className={`group relative flex items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-200 ${
        selected
          ? "border-eco-500 bg-eco-50 shadow-sm ring-1 ring-eco-500"
          : "border-slate-200 bg-white hover:border-eco-200 hover:bg-eco-50/40"
      }`}
    >
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
          selected
            ? "bg-eco-600 text-white"
            : "bg-eco-50 text-eco-700 group-hover:bg-eco-100"
        }`}
      >
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span
          className={`block text-sm font-semibold ${
            selected ? "text-eco-900" : "text-ink"
          }`}
        >
          {label}
        </span>
        {desc && <span className="mt-0.5 block text-xs text-ink-muted">{desc}</span>}
      </span>

      {selected && (
        <motion.span
          layoutId={undefined}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-eco-600 text-white"
        >
          <Icon name="check" className="h-3 w-3" />
        </motion.span>
      )}
    </motion.button>
  );
}
