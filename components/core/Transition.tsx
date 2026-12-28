"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { TransitionContext } from "./TransitionLink";
import { usePageLabel } from "./usePageLabel";

const TRANSITION_DURATION_MS = 800;
const PIXEL_ANIMATION_SECONDS = 0.3;

interface Pixel {
  id: number;
  delay: number;
  gridX: number;
  gridY: number;
}

interface PageTransition {
  from: string;
  to: string;
  cols: number;
  rows: number;
  pixels: Pixel[];
}

// La police Despairs laisse un vide à la place des lettres accentuées.
const withoutAccents = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "");

function getGridConfig() {
  if (window.innerWidth < 640) return { cols: 6, rows: 12 };
  if (window.innerWidth < 1024) return { cols: 10, rows: 10 };
  return { cols: 12, rows: 8 };
}

// Les carrés apparaissent dans un ordre tiré au hasard.
function generatePixels(cols: number, rows: number): Pixel[] {
  const indices = Array.from({ length: cols * rows }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices.map((index, i) => ({
    id: index,
    delay: i * 0.003 + Math.random() * 0.001,
    gridX: index % cols,
    gridY: Math.floor(index / cols),
  }));
}

export default function Transition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const getPageLabel = usePageLabel();
  const [transition, setTransition] = useState<PageTransition | null>(null);
  const isTransitioning = transition !== null;

  const startTransition = useCallback(
    (to: string) => {
      if (isTransitioning || to === pathname) return;
      const { cols, rows } = getGridConfig();
      const pixels = generatePixels(cols, rows);
      setTransition({ from: pathname, to, cols, rows, pixels });
    },
    [isTransitioning, pathname]
  );

  // Les carrés couvrent la page, l'adresse change, puis ils se retirent.
  useEffect(() => {
    if (!transition) return;
    const hasArrived = pathname !== transition.from;
    const timer = setTimeout(
      () => {
        if (hasArrived) setTransition(null);
        else router.push(transition.to);
      },
      TRANSITION_DURATION_MS * (hasArrived ? 0.7 : 0.75)
    );
    return () => clearTimeout(timer);
  }, [transition, pathname, router]);

  const context = useMemo(
    () => ({ startTransition, isTransitioning }),
    [startTransition, isTransitioning]
  );

  return (
    <TransitionContext.Provider value={context}>
      <AnimatePresence>
        {transition && (
          <div className="fixed inset-0 z-40 pointer-events-none">
            <div
              className="w-full h-full overflow-hidden"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${transition.cols}, 1fr)`,
                gridTemplateRows: `repeat(${transition.rows}, 1fr)`,
              }}
            >
              {transition.pixels.map((pixel) => (
                <motion.div
                  key={`pixel-${pixel.id}`}
                  className="w-full h-full bg-base-300"
                  style={{
                    gridColumn: pixel.gridX + 1,
                    gridRow: pixel.gridY + 1,
                    originX: 0.5,
                    originY: 0.5,
                  }}
                  initial={{ y: "100vh", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{
                    y: "100vh",
                    opacity: 0,
                    transition: {
                      type: "tween",
                      ease: "easeIn",
                      delay: pixel.delay * 0.3,
                      duration: PIXEL_ANIMATION_SECONDS,
                    },
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                    duration: PIXEL_ANIMATION_SECONDS,
                    delay: pixel.delay,
                  }}
                />
              ))}
            </div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.2,
                delay: 0.1,
              }}
            >
              <motion.span
                initial={{ scale: 0.8, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{
                  scale: 1.2,
                  opacity: 0,
                  y: -20,
                  transition: {
                    delay: 0.1,
                    duration: 0.3,
                  },
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                  delay: 0.1,
                }}
                className="text-2xl sm:text-4xl md:text-5xl font-bold text-base-content drop-shadow-lg pointer-events-none text-center px-4 py-2 rounded-lg"
                style={{
                  fontFamily: "var(--font-despairs)",
                  textShadow: "0 0 10px rgba(0,0,0,0.15)",
                }}
              >
                {withoutAccents(getPageLabel(transition.to).toUpperCase())}
              </motion.span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {children}
    </TransitionContext.Provider>
  );
}
