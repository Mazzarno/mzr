"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useAnimationContext } from "../layout/AnimationContext";
import BlurText from "../shared/BlurText";
import TextType from "../shared/TextType";

export default function Hero() {
  const t = useTranslations("home");
  const { shapesReady } = useAnimationContext();
  const [showTextType, setShowTextType] = useState(false);
  const [canShowHero, setCanShowHero] = useState(false);

  // Show hero when shapes are ready OR after fallback timeout
  useEffect(() => {
    if (shapesReady) {
      setCanShowHero(true);
      return;
    }
    // Fallback: show hero after 2.5s even if shapesReady isn't triggered
    const fallbackTimer = setTimeout(() => {
      setCanShowHero(true);
    }, 2500);
    return () => clearTimeout(fallbackTimer);
  }, [shapesReady]);

  const handleBlurTextComplete = () => {
    setShowTextType(true);
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div className="text-center z-10 relative">
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="inline-block">
            <span className="relative inline-block">
              {canShowHero && (
                <BlurText
                  text={t("heroTitle")}
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="content-title"
                  onAnimationComplete={handleBlurTextComplete}
                />
              )}
            </span>
          </span>
        </h1>

        {showTextType && (
          <TextType
            translationKeys={[
              "home.phrases.0",
              "home.phrases.1",
              "home.phrases.2",
              "home.phrases.3",
            ]}
            typingSpeed={50}
            pauseDuration={1000}
            showCursor={true}
            cursorCharacter="|"
          />
        )}
      </div>
    </section>
  );
}
