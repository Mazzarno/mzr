"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { NextIntlClientProvider } from "next-intl";
import frMessages from "@/locales/fr.json";
import enMessages from "@/locales/en.json";

type Locale = "fr" | "en";

type LanguageContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const STORAGE_KEY = "locale";

const isLocale = (value: string | null): value is Locale =>
  value === "fr" || value === "en";

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage doit être utilisé dans un LanguageProvider");
  }
  return context;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setDisplayedLocale] = useState<Locale>("fr");

  useEffect(() => {
    try {
      const storedLocale = localStorage.getItem(STORAGE_KEY);
      if (isLocale(storedLocale)) setDisplayedLocale(storedLocale);
    } catch {
      // Stockage bloqué par le navigateur : la page reste en français.
    }

    // Langue changée dans un autre onglet.
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isLocale(event.newValue)) {
        setDisplayedLocale(event.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    // La page servie est traduite : son texte peut s'afficher.
    if (root.dataset.pendingLocale === locale) delete root.dataset.pendingLocale;
  }, [locale]);

  // Seul endroit qui enregistre la langue : après un choix du visiteur.
  const setLocale = useCallback((nextLocale: Locale) => {
    setDisplayedLocale(nextLocale);
    try {
      localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // Stockage bloqué ou plein : le choix vaut pour cette page seulement.
    }
  }, []);

  const messages = useMemo(
    () => (locale === "fr" ? frMessages : enMessages),
    [locale]
  );

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="Europe/Paris"
      >
        {children}
      </NextIntlClientProvider>
    </LanguageContext.Provider>
  );
}
