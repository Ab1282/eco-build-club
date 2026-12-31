import { motion, AnimatePresence } from "framer-motion";

/** Retour visuel animé partagé par les deux formulaires. */
export default function FormStatus({ status, error, onReset, successText }) {
  return (
    <AnimatePresence mode="wait">
      {status === "success" && (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="rounded-2xl border border-eco-200 bg-eco-50 p-6 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-eco-600 text-xl text-white"
          >
            ✓
          </motion.div>
          <p className="font-display font-semibold text-eco-900">Message envoyé !</p>
          <p className="mt-1 text-sm text-eco-800">{successText}</p>
          <button
            type="button"
            onClick={onReset}
            className="mt-4 text-sm font-semibold text-eco-700 underline underline-offset-4"
          >
            Envoyer un autre message
          </button>
        </motion.div>
      )}

      {status === "error" && (
        <motion.p
          key="error"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {error || "Une erreur est survenue."}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
