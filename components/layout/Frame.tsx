"use client";

import { useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useDragControls,
  useMotionValue,
} from "framer-motion";
import DraggableBorders from "./DraggableBorders";
import FrameCorners from "./FrameCorners";
import Grid from "./Grid";

const easeOutCustom: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FrameProps {
  isReduced: boolean;
  isInert: boolean;
  background: ReactNode;
  children: ReactNode;
}

export default function Frame({
  isReduced,
  isInert,
  background,
  children,
}: FrameProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();

  return (
    <div
      className="site flex items-center justify-center min-h-[100dvh] bg-gradient-to-bl from-content-200 to-content-100"
      ref={constraintsRef}
      inert={isInert}
    >
      <div className="absolute h-full w-full pointer-events-none z-0">
        {background}
      </div>
      <Grid />
      {/* Taille finale dès le départ : l'ouverture est une mise à l'échelle en
          CSS (frame-open), qui ne déplace pas le contenu. */}
      <motion.main
        className="frame-open relative overflow-hidden z-20 bg-neutral/10 backdrop-blur-xs scrollbar-hide shadow-[0px_0px_10px_6px_rgba(0,_0,_0,_0.1)] shadowz will-change-transform will-change-opacity"
        initial={false}
        animate={{
          width: isReduced ? "90vw" : "100vw",
          height: isReduced ? "90dvh" : "100dvh",
          borderRadius: isReduced ? "1rem" : "0rem",
          boxShadow: isReduced ? "0px 0px 10px 6px rgba(0, 0, 0, 0.1)" : "",
        }}
        transition={{ duration: 0.5, ease: easeOutCustom }}
        drag={isReduced}
        dragListener={false}
        dragControls={dragControls}
        dragElastic={0.7}
        style={{ x, y }}
        dragConstraints={constraintsRef}
        dragMomentum={false}
        onDragEnd={() => {
          animate(x, 0, { type: "spring", stiffness: 100, damping: 15 });
          animate(y, 0, { type: "spring", stiffness: 100, damping: 15 });
        }}
      >
        {/* Voile clair qui passe à l'ouverture. */}
        <div
          className="vignette-sweep absolute inset-0 pointer-events-none"
          aria-hidden
        />
        <DraggableBorders dragControls={dragControls} />
        <FrameCorners />
        {children}
      </motion.main>
    </div>
  );
}
