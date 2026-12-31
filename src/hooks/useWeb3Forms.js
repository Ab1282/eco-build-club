import { useState } from "react";

const ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Envoi d'un formulaire vers Web3Forms (site 100% statique, 250 soumissions/mois gratuites).
 * @param {string} accessKey - clé d'accès Web3Forms (web3forms.com → Create Access Key).
 * @returns {{status: "idle"|"submitting"|"success"|"error", error: string|null, submit: (data:object)=>Promise<void>, reset: ()=>void}}
 */
export function useWeb3Forms(accessKey) {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  async function submit(data) {
    if (!accessKey || accessKey === "xxxxxxxx") {
      setStatus("error");
      setError(
        "Formulaire non configuré. Renseigne VITE_WEB3FORMS_* dans .env.local."
      );
      return;
    }

    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ access_key: accessKey, ...data }),
      });

      const body = await res.json().catch(() => ({}));

      if (res.ok && body.success) {
        setStatus("success");
        return;
      }

      throw new Error(body?.message || "L'envoi a échoué. Réessaie plus tard.");
    } catch (e) {
      setStatus("error");
      setError(e.message || "Erreur réseau.");
    }
  }

  function reset() {
    setStatus("idle");
    setError(null);
  }

  return { status, error, submit, reset };
}
