/** Petites icônes des activités (trait, héritent de la couleur du parent). */
export default function ActivityIcon({ name, className = "h-6 w-6" }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (name === "conference") {
    return (
      <svg {...common}>
        <rect x="2.5" y="4" width="19" height="12" rx="2" />
        <path d="M8 20h8M12 16v4M9.5 10l3 2-3 2z" />
      </svg>
    );
  }
  if (name === "training") {
    return (
      <svg {...common}>
        <path d="M12 3 2 8l10 5 10-5-10-5Z" />
        <path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 8v6" />
      </svg>
    );
  }
  // visit
  return (
    <svg {...common}>
      <path d="M12 21s-7-5.2-7-11a7 7 0 0 1 14 0c0 5.8-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
