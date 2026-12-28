"use client";

import { useTranslations } from "next-intl";
import { useIsOpen } from "../layout/OpeningContext";
import BlurText from "../shared/BlurText";
import TextType from "../shared/TextType";

const PHRASE_KEYS = [
  "home.phrases.0",
  "home.phrases.1",
  "home.phrases.2",
  "home.phrases.3",
];

export default function Hero() {
  const t = useTranslations("home");
  const isOpen = useIsOpen();

  return (
    <section
      id="accueil"
      className="min-h-[100dvh] flex flex-col justify-center items-center px-4 relative overflow-hidden"
    >
      <div className="text-center z-10 relative">
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="inline-block">
            <span className="relative inline-block">
              <BlurText
                text={t("heroTitle")}
                delay={150}
                className="content-title"
              />
            </span>
          </span>
        </h1>

        {/* Une ligne réservée au texte tapé : son arrivée ne pousse pas le
            titre. */}
        <div className="min-h-7 md:min-h-8 lg:min-h-9">
          {isOpen && (
            <TextType
              translationKeys={PHRASE_KEYS}
              typingSpeed={50}
              pauseDuration={1000}
              showCursor={true}
              cursorCharacter="|"
            />
          )}
        </div>
      </div>
    </section>
  );
}
