"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";

// Clé du nom de chaque page (locales).
const PAGE_KEYS: Record<string, string> = {
  "/": "tab.home",
  "/mentions-legales": "legal.notice.title",
  "/confidentialite": "legal.privacy.title",
  "/404": "tab.notFound",
};

// Nom d'une page dans la langue affichée : titre d'onglet et transition.
export function usePageLabel() {
  const t = useTranslations();
  return useCallback(
    (path: string) => (path in PAGE_KEYS ? t(PAGE_KEYS[path]) : ""),
    [t]
  );
}
