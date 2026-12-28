"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import BlurText from "../shared/BlurText";
import type { Variants, Transition } from "framer-motion";

// Le contenu s'affiche moins de 4 s après l'apparition de cet écran, même si
// une animation prend du retard ou si une ressource n'arrive jamais.
const MAX_DISPLAY_MS = 3500;

interface LoadingProps {
  /** Durée de remplissage de la barre, en secondes. */
  duration?: number;
  onLoadComplete?: () => void;
}
const Loading: React.FC<LoadingProps> = ({
  duration = 0.8,
  onLoadComplete,
}) => {
  const [isComplete, setIsComplete] = useState(false);
  const [isTitleAnimationComplete, setIsTitleAnimationComplete] =
    useState(false);
  const onLoadCompleteRef = useRef(onLoadComplete);

  const handleAnimationComplete = () => {
    setIsTitleAnimationComplete(true);
  };

  useEffect(() => {
    onLoadCompleteRef.current = onLoadComplete;
  }, [onLoadComplete]);

  useEffect(() => {
    const timer = setTimeout(() => setIsComplete(true), MAX_DISPLAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isComplete) return;
    const timer = setTimeout(() => onLoadCompleteRef.current?.(), 200);
    return () => clearTimeout(timer);
  }, [isComplete]);

  const easeOutCustom = [0.22, 1, 0.36, 1] as const;

  const commonTransition: Transition = {
    duration: 0.5,
    ease: easeOutCustom,
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: commonTransition },
    exit: {
      opacity: 0,
      transition: { ...commonTransition, duration: 0.6 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: commonTransition },
    exit: { opacity: 0, y: -10, transition: commonTransition },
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
      transition: { duration, ease: "easeInOut" },
    },
    exit: {
      width: "100%",
      opacity: 0,
      transition: commonTransition,
    },
  };

  return (
    <AnimatePresence mode="wait">
      {!isComplete && (
        <motion.div
          key="loading"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex flex-col items-center justify-center min-h-screen min-w-screen max-h-screen max-w-screen bg-gradient-to-bl from-base-200/50 to-base-100 px-2 sm:px-0 z-[9999]"
        >
          <motion.div
            className="flex flex-col items-center space-y-10"
            variants={itemVariants}
          >
            <BlurText
              text="Alexis Germain"
              delay={90}
              animateBy="letters"
              direction="top"
              onAnimationComplete={handleAnimationComplete}
              className="content-title tracking-wider"
            />
            <motion.div
              className="w-full flex flex-col items-center space-y-3"
              variants={barContainerVariants}
              initial="hidden"
              animate={isTitleAnimationComplete ? "visible" : "hidden"}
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
  );
};

export default Loading;
