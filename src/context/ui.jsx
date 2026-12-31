import { createContext, useCallback, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const UIContext = createContext(null);

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI doit être utilisé dans <UIProvider>");
  return ctx;
}

export function UIProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Scrolle vers une section de la page d'accueil (revient à l'accueil si besoin).
  const goToSection = useCallback(
    (id) => {
      if (location.pathname !== "/") {
        // ScrollManager se charge du scroll une fois l'accueil monté.
        navigate(`/#${id}`);
        return;
      }
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [navigate, location.pathname]
  );

  // Ouvre la section contact (formulaire "poser une question").
  const openContact = useCallback(() => goToSection("contact"), [goToSection]);

  // Ouvre la page dédiée au formulaire d'adhésion.
  const goToJoin = useCallback(() => navigate("/rejoindre"), [navigate]);

  return (
    <UIContext.Provider value={{ openContact, goToSection, goToJoin }}>
      {children}
    </UIContext.Provider>
  );
}
