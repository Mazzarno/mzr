"use client";

import { useState, type ReactNode } from "react";
import Loading from "../components/core/Loading";
import SmoothScroll from "../components/core/SmoothScroll";
import TabTitle from "../components/core/TabTitle";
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

// À garder entre la balise et {children}. Tant que le fichier d'app/error.tsx
// n'est pas arrivé, la page est en attente ; directement dans une balise, React
// reprend alors au mauvais endroit, lève l'erreur 418 et redessine tout le site.
function PageContent({ children }: { children: ReactNode }) {
  return children;
}

export default function ClientLayout({ children }: { children: ReactNode }) {
  // La page 404 s'affiche sans écran de chargement ni 3D.
  const isNotFound = useIsNotFound();
  const { phase, open } = useOpening(!isNotFound);
  const isOpen = phase === "open";
  const [isReduced, setIsReduced] = useState(false);

  return (
    <OpeningContext.Provider value={isOpen}>
      {isOpen && <Cursor />}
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
              <TabTitle />
              <div className="lenis-content">
                <Noise />
                <ScrollProgress />
                <div>
                  <PageContent>{children}</PageContent>
                </div>
              </div>
            </div>
          </Transition>
          <Footer />
        </div>
      </Frame>
    </OpeningContext.Provider>
  );
}
