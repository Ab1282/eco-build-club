import { Link } from "react-router-dom";
import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { social } from "../data/social";
import { activities } from "../data/activities";
import { useUI } from "../context/ui";

export default function Footer() {
  const { goToSection } = useUI();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-eco grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo className="h-16" boxed={false} />
          <p className="mt-3 max-w-xs text-sm text-ink-muted">
            Club étudiant du Master Bâtiments Durables, Efficacité Énergétique et
            Aménagement du Territoire — FST Errachidia, Université Moulay Ismaïl.
          </p>
          <SocialLinks className="mt-4" />
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">
            Navigation
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {[
              ["activites", "Nos activités"],
              ["formations", "Nos formations"],
              ["galerie", "Galerie"],
              ["equipe", "Équipe"],
              ["localisation", "Nous trouver"],
            ].map(([id, label]) => (
              <li key={id}>
                <button
                  onClick={() => goToSection(id)}
                  className="hover:text-eco-700"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">
            Activités
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {activities.map((a) => (
              <li key={a.slug}>
                <Link
                  to={`/activites/${a.slug}`}
                  className="hover:text-eco-700"
                >
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-ink">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            <li>
              <a
                href={`mailto:${social.email}`}
                className="hover:text-eco-700"
              >
                {social.email}
              </a>
            </li>
            <li>
              <button
                onClick={() => goToSection("contact")}
                className="hover:text-eco-700"
              >
                Poser une question
              </button>
            </li>
            <li>
              <Link to="/rejoindre" className="hover:text-eco-700">
                Rejoindre le club
              </Link>
            </li>
            <li>FST Errachidia, Maroc</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100">
        <div className="container-eco flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Eco Build Club. Tous droits réservés.
          </p>
          <p>Site conçu par Oussama Bounou.</p>
        </div>
      </div>
    </footer>
  );
}
