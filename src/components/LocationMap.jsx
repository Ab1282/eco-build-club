import Reveal from "./Reveal";
import { location } from "../data/social";

export default function LocationMap() {
  return (
    <section id="localisation" className="relative bg-white pb-24 pt-4 md:pb-32">
      <div className="container-eco">
        <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="eyebrow">Nous trouver</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              {location.name}
            </h2>
            <p className="mt-3 text-ink-muted">{location.address}</p>
            <a
              href={location.mapLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-6"
            >
              Ouvrir dans Google Maps
              <span aria-hidden>→</span>
            </a>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200/70 shadow-card">
            <iframe
              title="Localisation — FST Errachidia"
              src={location.mapEmbed}
              className="h-[320px] w-full md:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
