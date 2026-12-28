"use client";

import { useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Loading from "../components/core/Loading";
import SmoothScroll from "../components/core/SmoothScroll";
import Transition from "../components/core/Transition";
import Footer from "../components/layout/Footer";
import Frame from "../components/layout/Frame";
import Navigation from "../components/layout/Navigation";
import { OpeningContext } from "../components/layout/OpeningContext";
import Scene from "../components/layout/Scene";
import Toolbar from "../components/layout/Toolbar";
import { useIsNotFound } from "../components/layout/useIsNotFound";
import { useOpening } from "../components/layout/useOpening";
import Cursor from "../components/shared/Cursor";
import Noise from "../components/shared/Noise";
import ScrollProgress from "../components/shared/ScrollProgress";

const FaviconUpdater = dynamic(() => import("../components/core/FaviconUpdater"), {
  ssr: false,
});

export default function ClientLayout({ children }: { children: ReactNode }) {
  // La page 404 s'affiche sans écran de chargement ni 3D.
  const isNotFound = useIsNotFound();
  const { phase, open } = useOpening(!isNotFound);
  const isOpen = phase === "open";
  const [isReduced, setIsReduced] = useState(false);

  return (
    <OpeningContext.Provider value={isOpen}>
      {isOpen && (
        <>
          <FaviconUpdater />
          <Cursor />
        </>
      )}
      {/* Avant le cadre dans la page : le CSS s'appuie sur cet ordre. */}
      {!isOpen && !isNotFound && (
        <Loading isRunning={phase === "loading"} onLoadComplete={open} />
      )}
      <Frame
        isReduced={isReduced}
        isInert={phase === "loading"}
        background={!isNotFound && <Scene />}
      >
        <div className="w-full h-full overflow-auto scrollbar-hide">
          <Transition>
            <Navigation />
            <Toolbar
              isReduced={isReduced}
              onToggleSize={() => setIsReduced((value) => !value)}
            />
            <div
              className="localized w-full h-full overflow-y-auto overflow-x-hidden z-0"
              id="content"
              tabIndex={0}
            >
              <SmoothScroll />
              <div className="lenis-content">
                <Noise />
                <ScrollProgress />
                <div>{children}</div>
              </div>
            </div>
          </Transition>
          <Footer />
        </div>
      </Frame>
    </OpeningContext.Provider>
  );
}
