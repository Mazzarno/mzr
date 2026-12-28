"use client";

import { Component, useEffect, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useIsOpen } from "./OpeningContext";

// À part du reste : la page s'affiche sans attendre la 3D.
const Background = dynamic(() => import("../background"), { ssr: false });

// La scène est un décor : si elle échoue, elle disparaît et la page reste.
class SceneBoundary extends Component<
  { children: ReactNode },
  { hasFailed: boolean }
> {
  state = { hasFailed: false };

  static getDerivedStateFromError() {
    return { hasFailed: true };
  }

  render() {
    return this.state.hasFailed ? null : this.props.children;
  }
}

function isSavingData() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  return connection?.saveData === true;
}

export default function Scene() {
  const isOpen = useIsOpen();
  const [isAllowed, setIsAllowed] = useState(false);

  useEffect(() => {
    if (isSavingData()) return;
    setIsAllowed(true);
    // Le code arrive pendant l'écran de chargement ; un échec est repris au
    // montage, puis retiré par SceneBoundary.
    import("../background").catch(() => {});
  }, []);

  if (!isOpen || !isAllowed) return null;

  return (
    <SceneBoundary>
      <Background />
    </SceneBoundary>
  );
}
