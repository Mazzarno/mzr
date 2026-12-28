"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  animate,
  motion,
  useDragControls,
  useMotionValue,
} from "framer-motion";
import Background from "../components/background";
import Loading from "../components/core/Loading";
import SmoothScroll from "../components/core/SmoothScroll";
import Transition from "../components/core/Transition";
import { AnimationContext } from "../components/layout/AnimationContext";
import DraggableBorders from "../components/layout/DraggableBorders";
import Footer from "../components/layout/Footer";
import FrameCorners from "../components/layout/FrameCorners";
import Grid from "../components/layout/Grid";
import Navigation from "../components/layout/Navigation";
import Toolbar from "../components/layout/Toolbar";
import Cursor from "../components/shared/Cursor";
import Noise from "../components/shared/Noise";
import ScrollProgress from "../components/shared/ScrollProgress";

interface ClientLayoutProps {
  children: React.ReactNode;
}

const FaviconUpdater = dynamic(() => import("../components/core/FaviconUpdater"), {
  ssr: false,
});

const easeOutCustom: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [showLoader, setShowLoader] = useState(true);
  const isInitialRender = useRef(true);
  const [isMobile, setIsMobile] = useState(false);
  const [shapesReady, setShapesReady] = useState(false);

  const handleShapesReady = () => {
    setShapesReady(true);
  };

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [isReduced, setIsReduced] = useState(false);
  const onToggleResize = () => setIsReduced((v) => !v);

  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isInitialRender.current) {
      // Check if the user has already visited the site; if so, skip the loader
      try {
        const hasVisited = typeof window !== "undefined" &&
          window.localStorage.getItem("hasVisited") === "true";
        setShowLoader(!hasVisited);
      } catch {
        // Fallback: show loader if localStorage is not accessible
        setShowLoader(true);
      }
      isInitialRender.current = false;
    }

    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkIfMobile();

    const handleResize = () => {
      checkIfMobile();
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // La visite n'est retenue qu'après un clic : rien n'est écrit sans action.
  useEffect(() => {
    if (showLoader) return;
    const rememberVisit = () => {
      try {
        window.localStorage.setItem("hasVisited", "true");
      } catch {
        // Stockage bloqué : l'écran de chargement reviendra.
      }
    };
    const options = { capture: true, once: true };
    window.addEventListener("click", rememberVisit, options);
    return () => window.removeEventListener("click", rememberVisit, options);
  }, [showLoader]);

  const dragControls = useDragControls();

  if (showLoader) {
    return (
      <Loading
        duration={2}
        onLoadComplete={() => setShowLoader(false)}
      />
    );
  }
  return (
    <>
      <FaviconUpdater />
      <Cursor />
      <div
        className="flex items-center justify-center min-h-[100dvh] bg-gradient-to-bl from-content-200 to-content-100"
        ref={constraintsRef}
      >
        <div className="absolute h-full w-full pointer-events-none z-0">
          <Background onShapesReady={handleShapesReady} />
        </div>
        <Grid />
        <motion.main
          className={
            "relative overflow-hidden z-20 bg-neutral/10 backdrop-blur-xs scrollbar-hide shadow-[0px_0px_10px_6px_rgba(0,_0,_0,_0.1)] shadowz will-change-transform will-change-opacity"
          }
          initial={{ opacity: 0.5, width: "0vw", height: "0vh" }}
          animate={{
            transition: { duration: 0.5, ease: easeOutCustom },
            opacity: 1,
            width: isReduced ? "90vw" : "100vw",
            height: isReduced ? "90dvh" : "100dvh",
            borderRadius: isReduced ? "1rem" : "0rem",
            boxShadow: isReduced ? "0px 0px 10px 6px rgba(0, 0, 0, 0.1)" : "",
          }}
          transition={{
            type: "spring",
            stiffness: 160,
            damping: 22,
            mass: 0.9,
            opacity: { duration: 0.5, ease: "easeOut" },
            borderRadius: { duration: 0.5, ease: "easeOut" },
          }}
          drag={!isReduced ? false : true}
          dragListener={false}
          dragControls={dragControls}
          dragElastic={0.7}
          whileDrag={{ scale: 1 }}
          style={{ x, y, transformOrigin: "50% 40%" }}
          dragConstraints={constraintsRef}
          dragMomentum={false}
          onDragEnd={() => {
            animate(x, 0, { type: "spring", stiffness: 100, damping: 15 });
            animate(y, 0, { type: "spring", stiffness: 100, damping: 15 });
          }}
        >
          {/* Subtle vignette sweep on open */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.18, 0.08] }}
            transition={{ duration: 1.2, times: [0, 0.6, 1], ease: "easeOut" }}
            style={{
              background:
                "radial-gradient(120% 120% at 50% 50%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 60%)",
            }}
            aria-hidden
          />
          <DraggableBorders dragControls={dragControls} />
          <FrameCorners />
          <motion.div className="w-full h-full overflow-auto scrollbar-hide">
            <Transition>
              <>
                <div className="absolute top-0 left-0 w-auto h-[47px] flex items-center justify-between  text-neutral-content bg-neutral pr-4 pl-2 rounded-br-[20px] z-70 cursor-grab">
                  <Navigation />
                </div>

                <Toolbar isReduced={isReduced} onToggleSize={onToggleResize} />

                <motion.div
                  className="w-full h-full overflow-y-auto overflow-x-hidden z-0"
                  id="content"
                  ref={contentRef}
                  tabIndex={0}
                >
                  <SmoothScroll />
                  <div className="lenis-content">
                    <Noise />
                    <ScrollProgress />
                    <AnimationContext.Provider value={{ shapesReady }}>
                      <div>{children}</div>
                    </AnimationContext.Provider>
                  </div>
                </motion.div>
              </>
            </Transition>
            <Footer isMobile={isMobile} />
          </motion.div>
        </motion.main>
      </div>
    </>
  );
}
