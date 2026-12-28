"use client";

import { useState } from "react";
import { ErrorMessage } from "./error";
import "./globals.css";

function readLocale(): "fr" | "en" {
  try {
    const stored = localStorage.getItem("locale");
    if (stored === "fr" || stored === "en") return stored;
  } catch {
    // Stockage bloqué : la langue affichée avant l'erreur suffit.
  }
  return document.documentElement.lang === "en" ? "en" : "fr";
}

// Erreur dans la mise en page elle-même : ce document la remplace en entier,
// sans fournisseur de langue ni de thème. Affiché dans le navigateur seulement.
export default function GlobalError() {
  const [{ locale, theme }] = useState(() => ({
    locale: readLocale(),
    theme: document.documentElement.dataset.theme,
  }));

  return (
    <html lang={locale} data-theme={theme}>
      <body>
        <title>Alexis Germain</title>
        <main>
          <ErrorMessage locale={locale} />
        </main>
      </body>
    </html>
  );
}
