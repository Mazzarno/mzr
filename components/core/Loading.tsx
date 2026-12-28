"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import BlurText from "../shared/BlurText";
import type { Variants, Transition } from "framer-motion";

// Le site s'ouvre moins de 4 s après le départ de la barre, même si une
// animation prend du retard ou si une ressource n'arrive jamais.
const MAX_DISPLAY_MS = 3500;
const FILL_DURATION_SECONDS = 2;

const commonTransition: Transition = {
  duration: 0.5,
  ease: [0.22, 1, 0.36, 1],
};

const barContainerVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { ...commonTransition, duration: 0.8, delay: 0.2 },
  },
};

const progressVariants: Variants = {
  hidden: { width: "0%" },
  visible: {
    width: "100%",
    transition: { duration: FILL_DURATION_SECONDS, ease: "easeInOut" },
  },
};

interface LoadingProps {
  /** Faux tant que la page n'a pas vérifié s'il s'agit d'une première visite. */
  isRunning: boolean;
  onLoadComplete: () => void;
}

// Posé par-dessus la page, qui est déjà entière dessous. Le CSS ne l'affiche
// qu'à la première visite (loading-screen, globals.css).
export default function Loading({ isRunning, onLoadComplete }: LoadingProps) {
  const t = useTranslations();
  const [isComplete, setIsComplete] = useState(false);
  const onLoadCompleteRef = useRef(onLoadComplete);

  useEffect(() => {
    onLoadCompleteRef.current = onLoadComplete;
  }, [onLoadComplete]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setTimeout(() => setIsComplete(true), MAX_DISPLAY_MS);
    return () => clearTimeout(timer);
  }, [isRunning]);

  useEffect(() => {
    if (!isComplete) return;
    const timer = setTimeout(() => onLoadCompleteRef.current(), 200);
    return () => clearTimeout(timer);
  }, [isComplete]);

  return (
    <div className="loading-screen fixed inset-0 z-[9999] bg-base-100">
      <p role="status" className="sr-only">
        Alexis Germain. {t("loading")}
      </p>
      <AnimatePresence>
        {!isComplete && (
          <motion.div
            key="loading"
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { ...commonTransition, duration: 0.6 } }}
            className="flex flex-col items-center justify-center h-full bg-gradient-to-bl from-base-200/50 to-base-100 px-2 sm:px-0"
            aria-hidden
          >
            <motion.div
              className="flex flex-col items-center space-y-10"
              exit={{ opacity: 0, y: -10, transition: commonTransition }}
            >
              <BlurText
                text="Alexis Germain"
                delay={90}
                animateBy="letters"
                className="content-title tracking-wider"
              />
              <motion.div
                className="w-full flex flex-col items-center space-y-3"
                variants={barContainerVariants}
                initial="hidden"
                animate={isRunning ? "visible" : "hidden"}
              >
                <div className="w-full max-w-[90vw] sm:max-w-sm h-[2.5px] bg-base-300/30 rounded-full overflow-hidden">
                  <motion.div
                    variants={progressVariants}
                    onAnimationComplete={(variant) => {
                      if (variant === "visible") setIsComplete(true);
                    }}
                    className="h-full bg-gradient-to-r from-base-content/10 to-base-content/100 rounded-full"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
