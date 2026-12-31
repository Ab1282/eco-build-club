/** Petite bibliothèque d'icônes ligne, cohérentes, pour le formulaire d'adhésion. */
export default function Icon({ name, className = "h-5 w-5" }) {
  const p = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (name) {
    case "user":
      return (
        <svg {...p}>
          <circle cx="12" cy="8" r="3.4" />
          <path d="M5 20c1.2-3.8 4-5.6 7-5.6s5.8 1.8 7 5.6" />
        </svg>
      );
    case "mail":
      return (
        <svg {...p}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 6.5 8 6 8-6" />
        </svg>
      );
    case "phone":
      return (
        <svg {...p}>
          <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />
        </svg>
      );
    case "book":
      return (
        <svg {...p}>
          <path d="M4 5.5A2 2 0 0 1 6 4h6v16H6a2 2 0 0 0-2 2Z" />
          <path d="M20 5.5A2 2 0 0 0 18 4h-6v16h6a2 2 0 0 1 2 2Z" />
        </svg>
      );
    case "sprout":
      return (
        <svg {...p}>
          <path d="M12 21v-8" />
          <path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6Z" />
          <path d="M12 11c0-3.5 2.5-5.5 6-5.5 0 3.5-2.5 5.5-6 5.5Z" />
        </svg>
      );
    case "graduation":
      return (
        <svg {...p}>
          <path d="M2 9.5 12 5l10 4.5-10 4.5-10-4.5Z" />
          <path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" />
        </svg>
      );
    case "crown":
      return (
        <svg {...p}>
          <path d="m3 8 3.5 3L12 5l5.5 6L21 8l-1.7 9H4.7L3 8Z" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...p}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
          <path d="m6 6 2.2 2.2M15.8 15.8 18 18M18 6l-2.2 2.2M8.2 15.8 6 18" />
        </svg>
      );
    case "trending":
      return (
        <svg {...p}>
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "compass":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="m15 9-2 6-6 2 2-6Z" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...p}>
          <path d="M12 2c3 1 5.5 4 5.5 8.5C17.5 15 14 19 12 22c-2-3-5.5-7-5.5-11.5C6.5 6 9 3 12 2Z" />
          <circle cx="12" cy="10" r="1.8" />
          <path d="M7 15c-2 .5-3 2-3 4 2 0 3.5-1 4-3M17 15c2 .5 3 2 3 4-2 0-3.5-1-4-3" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...p}>
          <path d="M20 4c.6 8-3 15-14 16C5.4 11 12 4.6 20 4Z" />
          <path d="M7 17c3-3 6-6 11-11" />
        </svg>
      );
    case "users":
      return (
        <svg {...p}>
          <circle cx="9" cy="8" r="3" />
          <path d="M2.5 19c1-3.2 3.3-4.8 6.5-4.8s5.5 1.6 6.5 4.8" />
          <circle cx="17.5" cy="8.5" r="2.4" />
          <path d="M15.5 14.5c2.6.2 4.3 1.8 5 4.5" />
        </svg>
      );
    case "chat":
      return (
        <svg {...p}>
          <path d="M4 5h16v11H8l-4 4Z" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...p}>
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M3.5 9.5h17M8 3v4M16 3v4" />
        </svg>
      );
    case "pen":
      return (
        <svg {...p}>
          <path d="M4 20 5 15.5 15.5 5 19 8.5 8.5 19Z" />
          <path d="m13 7 4 4" />
        </svg>
      );
    case "palette":
      return (
        <svg {...p}>
          <path d="M12 3a9 8 0 1 0 0 16c1.2 0 2-1 2-2s-.5-1.4-.5-2.2c0-1.1.9-1.8 2-1.8H17a4 4 0 0 0 4-4c0-3.3-4-6-9-6Z" />
          <circle cx="7.5" cy="11" r="1" fill="currentColor" stroke="none" />
          <circle cx="9.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "film":
      return (
        <svg {...p}>
          <rect x="3" y="4.5" width="18" height="15" rx="2" />
          <path d="M3 9h18M3 15h18M8 4.5v15M16 4.5v15" />
        </svg>
      );
    case "camera":
      return (
        <svg {...p}>
          <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
          <circle cx="12" cy="13.5" r="3.3" />
        </svg>
      );
    case "music":
      return (
        <svg {...p}>
          <path d="M9 18V5.5L20 4v12.5" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="17.5" cy="16.5" r="2.5" />
        </svg>
      );
    case "play":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M10 8.5v7l6-3.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "clipboard":
      return (
        <svg {...p}>
          <rect x="5" y="4.5" width="14" height="16" rx="2" />
          <path d="M9 4.5V3h6v1.5" />
          <path d="M8.5 11h7M8.5 14.5h7M8.5 8h4" />
        </svg>
      );
    case "share":
      return (
        <svg {...p}>
          <circle cx="18" cy="5.5" r="2.3" />
          <circle cx="6" cy="12" r="2.3" />
          <circle cx="18" cy="18.5" r="2.3" />
          <path d="m8 10.8 8-4.4M8 13.2l8 4.4" />
        </svg>
      );
    case "megaphone":
      return (
        <svg {...p}>
          <path d="M3 11v2a1 1 0 0 0 1 1h1.5l1.7 5.2a1.2 1.2 0 0 0 2.3-.4V14" />
          <path d="M6.5 11 17 6.5v11L6.5 13Z" />
          <path d="M17 8.5c2 .5 3.5 2 3.5 3.5S19 15.5 17 16" />
        </svg>
      );
    case "flask":
      return (
        <svg {...p}>
          <path d="M9 3h6M10 3v6l-5.5 9.5A1.5 1.5 0 0 0 5.8 21h12.4a1.5 1.5 0 0 0 1.3-2.5L14 9V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case "drafting":
      return (
        <svg {...p}>
          <circle cx="12" cy="6" r="2" />
          <path d="M12 8v3l-6.5 9M12 11l6.5 9" />
          <path d="M4 20h5M15 20h5" />
        </svg>
      );
    case "layers":
      return (
        <svg {...p}>
          <path d="m12 3 9 5-9 5-9-5Z" />
          <path d="m3 13 9 5 9-5" />
        </svg>
      );
    case "trophy":
      return (
        <svg {...p}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0Z" />
          <path d="M7 6H4.5A2.5 2.5 0 0 0 7 10M17 6h2.5A2.5 2.5 0 0 1 17 10" />
          <path d="M12 14v3M9 21h6M9.5 17h5l.5 4h-6Z" />
        </svg>
      );
    case "lightbulb":
      return (
        <svg {...p}>
          <path d="M9 18h6M10 21h4" />
          <path d="M12 3a6.5 6.5 0 0 0-3.8 11.8c.6.5 1 1.2 1 2.2h5.6c0-1 .4-1.7 1-2.2A6.5 6.5 0 0 0 12 3Z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...p}>
          <path d="M12 20s-7.5-4.6-9.5-9.3C1.2 6.8 3 4 6.2 4c1.9 0 3.4 1 4.8 2.8C12.4 5 13.9 4 15.8 4 19 4 20.8 6.8 19.5 10.7 17.5 15.4 12 20 12 20Z" />
        </svg>
      );
    case "plus":
      return (
        <svg {...p}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );
    case "check":
      return (
        <svg {...p}>
          <path d="m4 12 5 5 11-11" />
        </svg>
      );
    case "chevronLeft":
      return (
        <svg {...p}>
          <path d="m15 5-7 7 7 7" />
        </svg>
      );
    case "chevronRight":
      return (
        <svg {...p}>
          <path d="m9 5 7 7-7 7" />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
