import { useEffect } from "react";

/** Bloque le scroll de la page tant que `locked` est vrai (modales, menu mobile). */
export function useLockBody(locked) {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
