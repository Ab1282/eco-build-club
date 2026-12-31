import { useState } from "react";

/**
 * Logo officiel de l'Eco Build Club.
 * Place le fichier dans `public/logo.png` (fond transparent ou blanc de préférence).
 * En cas d'absence du fichier, un logo SVG de secours s'affiche automatiquement.
 *
 * @param {string} className  - hauteur du logo (ex: "h-10")
 * @param {boolean} boxed     - encadre le logo dans une pastille blanche (utile sur fond foncé / photo)
 */
export default function Logo({ className = "h-10", boxed = true }) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`inline-flex items-center justify-center ${
        boxed ? "rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5" : ""
      }`}
    >
      {failed ? (
        <FallbackMark className={className} />
      ) : (
        <img
          src="/logo.png"
          alt="Eco Build Club"
          onError={() => setFailed(true)}
          className={`${className} w-auto object-contain`}
        />
      )}
    </span>
  );
}

function FallbackMark({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Eco Build Club">
      <rect width="64" height="64" rx="16" fill="#14532d" />
      <path
        d="M32 12c-9 6-14 14-14 23a14 14 0 0 0 28 0c0-9-5-17-14-23Z"
        fill="#4ade80"
      />
      <path d="M32 20v26" stroke="#14532d" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M32 30l7-6M32 38l-7-6"
        stroke="#14532d"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
