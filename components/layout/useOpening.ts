"use client";

import { useCallback, useEffect, useState } from "react";

// « served » : page telle que servie. « loading » : écran de chargement.
// « open » : le site s'ouvre.
type Phase = "served" | "loading" | "open";

export function useOpening(hasLoadingScreen: boolean) {
  const [phase, setPhase] = useState<Phase>("served");

  const open = useCallback(() => {
    // Le CSS lance alors les animations d'ouverture (globals.css).
    delete document.documentElement.dataset.loading;
    setPhase("open");
  }, []);

  useEffect(() => {
    const { dataset } = document.documentElement;
    dataset.js = "ready";
    // Attribut posé à la première visite par le script de app/layout.tsx.
    if (hasLoadingScreen && "loading" in dataset) setPhase("loading");
    else open();
  }, [hasLoadingScreen, open]);

  // La visite n'est retenue qu'après un clic : rien n'est écrit sans action.
  useEffect(() => {
    if (phase !== "open") return;
    const rememberVisit = () => {
      try {
        window.localStorage.setItem("hasVisited", "true");
      } catch {
        // Stockage bloqué : l'écran de chargement reviendra.
      }
    };
    const options = { capture: true, once: true };
    window.addEventListener("click", rememberVisit, options);
    return () => window.removeEventListener("click", rememberVisit, options);
  }, [phase]);

  return { phase, open };
}
