import { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

function initials(name) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function TeamCard({ member }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-eco-500 to-eco-800">
        {member.photo && !imgError ? (
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-contain object-bottom transition-transform duration-500 ease-smooth group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-eco-500 to-eco-800">
            <span className="font-display text-4xl font-bold text-white/90">
              {initials(member.name)}
            </span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-eco-950/70 to-transparent" />
        <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold text-eco-800 backdrop-blur">
          {member.role}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-bold text-ink">{member.name}</h3>
        <p className="mt-0.5 text-xs text-ink-muted">{member.group}</p>
      </div>
    </motion.article>
  );
}
