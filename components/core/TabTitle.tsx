"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useIsOpen } from "../layout/OpeningContext";
import { useIsNotFound } from "../layout/useIsNotFound";
import { useLanguage } from "./LanguageProvider";
import { usePageLabel } from "./usePageLabel";

// Sections de l'accueil, dans l'ordre, avec la clé de leur nom (locales).
const SECTIONS = [
  ["accueil", "tab.home"],
  ["a-propos", "home.about.title"],
  ["competences", "home.skills.title"],
  ["experience", "home.experience.title"],
  ["projets", "work.projects"],
  ["contact", "contact.title"],
];

const EMOJIS = {
  top: ["🚀", "🟢", "▶️"],
  end: ["🏁", "🎯", "💯"],
  down: ["⬇️", "👇", "🔽"],
  up: ["⬆️", "👆", "🔼"],
};

const GESTURES = ["pointermove", "pointerdown", "keydown", "wheel"];

// Tout en bas, c'est elle que l'on nomme, même courte.
const LAST_SECTION_KEY = SECTIONS[SECTIONS.length - 1][1];

const pickOne = (items: string[]) =>
  items[Math.floor(Math.random() * items.length)];

// Section la plus visible : celle dont on voit la plus grande part, ou qui
// remplit le mieux l'écran si elle est plus haute que lui.
function findVisibleSection(container: HTMLElement) {
  const view = container.getBoundingClientRect();
  let labelKey = SECTIONS[0][1];
  let bestShare = 0;
  for (const [id, key] of SECTIONS) {
    const section = document.getElementById(id)?.getBoundingClientRect();
    if (!section) continue;
    const visible =
      Math.min(section.bottom, view.bottom) - Math.max(section.top, view.top);
    const share = visible / Math.min(section.height, view.height);
    if (share > bestShare) [labelKey, bestShare] = [key, share];
  }
  return labelKey;
}

// Titre d'onglet : page ou section affichée, progression et emoji.
export default function TabTitle() {
  const pathname = usePathname();
  const isNotFound = useIsNotFound();
  const isOpen = useIsOpen();
  const { locale } = useLanguage();
  const t = useTranslations();
  const getPageLabel = usePageLabel();
  const [hasStarted, setHasStarted] = useState(false);
  const progressRef = useRef({ scrollTop: 0, step: "", emoji: "" });

  const isActive = isOpen && hasStarted;

  // Google lit le titre de la page servie, avec le métier : il reste jusqu'au
  // premier geste, ou jusqu'à la traduction s'il faut l'afficher en anglais.
  // Une fois lancé, le titre animé le reste, même si la langue change encore.
  useEffect(() => {
    if (hasStarted) return;
    const start = () => setHasStarted(true);
    if (locale !== "fr") {
      start();
      return;
    }
    const options = { capture: true, passive: true };
    GESTURES.forEach((name) => window.addEventListener(name, start, options));
    return () =>
      GESTURES.forEach((name) =>
        window.removeEventListener(name, start, options)
      );
  }, [hasStarted, locale]);

  useEffect(() => {
    const container = document.getElementById("content");
    if (!isActive || !container) return;

    const progress = progressRef.current;
    let title = "";
    let shownTitle = "";
    let frame = 0;

    // Relu après l'écriture : le navigateur retire des espaces, et comparer avec
    // le titre demandé ferait réécrire sans fin.
    const writeTitle = () => {
      document.title = title;
      shownTitle = document.title;
    };

    const updateTitle = () => {
      frame = 0;
      const { scrollTop, scrollHeight, clientHeight } = container;
      const maxScroll = scrollHeight - clientHeight;
      const ratio = maxScroll > 0 ? scrollTop / maxScroll : 0;
      const percent = Math.round(Math.min(Math.max(ratio, 0), 1) * 100);

      let step = progress.step;
      if (percent === 0) step = "top";
      else if (percent === 100) step = "end";
      else if (scrollTop < progress.scrollTop) step = "up";
      else if (scrollTop > progress.scrollTop || step !== "up") step = "down";
      if (step !== progress.step) {
        progress.emoji = pickOne(EMOJIS[step as keyof typeof EMOJIS]);
      }
      progress.step = step;
      progress.scrollTop = scrollTop;

      let label = getPageLabel(isNotFound ? "/404" : pathname);
      if (pathname === "/" && !isNotFound) {
        label = t(
          step === "end" ? LAST_SECTION_KEY : findVisibleSection(container)
        );
      }
      const isEdge = step === "top" || step === "end";
      const position = isEdge ? t(`tab.${step}`) : `${percent}%`;
      // Page sans nom dans usePageLabel : la progression seule.
      const place = (label ? `${label} ${position}` : position).toUpperCase();
      // Le nom à la fin : un onglet étroit ne montre que le début.
      const nextTitle = `${place} ${progress.emoji} | Alexis Germain`;
      if (nextTitle === title) return;
      title = nextTitle;
      writeTitle();
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateTitle);
    };

    // La page change de hauteur (images, langue, taille de la fenêtre) et le
    // navigateur décale le défilement : ce n'est pas un geste, la flèche reste.
    const ignoreShift = () => {
      progress.scrollTop = container.scrollTop;
    };

    ignoreShift();
    updateTitle();
    container.addEventListener("scroll", scheduleUpdate, { passive: true });

    const sizeObserver = new ResizeObserver(() => {
      ignoreShift();
      scheduleUpdate();
    });
    sizeObserver.observe(container);
    for (const child of container.children) sizeObserver.observe(child);

    // Next.js remet le titre de la page après le premier affichage et après
    // chaque changement de page.
    const titleObserver = new MutationObserver(() => {
      if (document.title !== shownTitle) writeTitle();
    });
    titleObserver.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      container.removeEventListener("scroll", scheduleUpdate);
      sizeObserver.disconnect();
      titleObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [isActive, isNotFound, pathname, t, getPageLabel]);

  return null;
}
