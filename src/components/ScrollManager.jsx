import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * - Remonte en haut à chaque changement de page.
 * - Si l'URL contient un hash (#formations), scrolle vers la section
 *   correspondante — en réessayant tant qu'elle n'est pas encore montée.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.slice(1);
    let tries = 0;
    let timer;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (tries++ < 20) timer = setTimeout(tryScroll, 60);
    };

    tryScroll();
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
