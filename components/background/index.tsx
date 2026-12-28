"use client";
import React, {
  Component,
  useEffect,
  useLayoutEffect,
  useMemo,
  Suspense,
  useState,
  useRef,
} from "react";
import { Canvas } from "@react-three/fiber";
import Effects from "./Effects";
import ModelShapes from "./ModelShapes";
import { Environment } from "@react-three/drei";
import { useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";

// Éclairage « Potsdamer Platz » (Poly Haven, CC0) réduit à 128 × 64 pixels.
// Changer de nom à chaque nouvelle version du fichier.
const LIGHTING_FILE = "/3d/potsdamer-platz-128x64-v1.hdr";

interface BackgroundProps {
  onShapesReady?: () => void;
}

// Le fond est un décor : s'il échoue, il disparaît et la page reste.
class BackgroundBoundary extends Component<
  { children: React.ReactNode },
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

function hasWebGL() {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return context !== null;
  } catch {
    return false;
  }
}

export default function Background(props: BackgroundProps) {
  return (
    <BackgroundBoundary>
      <Scene {...props} />
    </BackgroundBoundary>
  );
}

function Scene({ onShapesReady }: BackgroundProps) {
  const { theme, resolvedTheme } = useTheme();
  const currentTheme = theme === "system" ? resolvedTheme : theme;
  const [isMobile, setIsMobile] = useState(false);
  const [canRender, setCanRender] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const frameCount = useRef(0);

  const scrollProgress = useMotionValue(0);

  // La page défile dans #content, pas dans la fenêtre.
  useEffect(() => {
    const content = document.getElementById("content");
    if (!content) return;
    const updateProgress = () => {
      const maxScroll = content.scrollHeight - content.clientHeight;
      scrollProgress.set(maxScroll > 0 ? content.scrollTop / maxScroll : 0);
    };
    updateProgress();
    content.addEventListener("scroll", updateProgress, { passive: true });
    return () => content.removeEventListener("scroll", updateProgress);
  }, [scrollProgress]);

  // Avant la première image affichée, pour monter la scène avec le contenu.
  useLayoutEffect(() => {
    const checkMobile = () => {
      const isMobileDevice =
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
        window.innerWidth < 768;
      setIsMobile(isMobileDevice);
    };
    checkMobile();
    setCanRender(hasWebGL());
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const springConfig = useMemo(
    () => ({
      stiffness: 100,
      damping: 35,
      mass: 0.8,
      restDelta: 0.002,
    }),
    []
  );

  const mouse = {
    x: useMotionValue(0.5),
    y: useMotionValue(0.5),
  };

  const smoothMouse = {
    x: useSpring(mouse.x, springConfig),
    y: useSpring(mouse.y, springConfig),
  };

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = e.clientX / innerWidth;
      const y = e.clientY / innerHeight;
      mouse.x.set(x);
      mouse.y.set(y);
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;

      frameCount.current++;
      if (frameCount.current % 2 !== 0) return;

      const clamp = (val: number, min: number, max: number) =>
        Math.max(Math.min(val, max), min);
      const beta = clamp(e.beta, -45, 45);
      const gamma = clamp(e.gamma, -45, 45);

      const x = (gamma + 45) / 90;
      const y = (beta + 45) / 90;

      mouse.x.set(x);
      mouse.y.set(y);
    };

    if (isMobile) {
      // iOS impose une demande d'accès aux capteurs : le fond s'en passe.
      if (
        !("DeviceOrientationEvent" in window) ||
        "requestPermission" in DeviceOrientationEvent
      ) {
        return;
      }

      const startOrientation = () =>
        window.addEventListener("deviceorientation", handleOrientation);
      document.body.addEventListener("touchend", startOrientation, { once: true });

      return () => {
        window.removeEventListener("deviceorientation", handleOrientation);
        document.body.removeEventListener("touchend", startOrientation);
      };
    } else {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
      };
    }
  }, [isMobile, mouse.x, mouse.y, prefersReducedMotion]);

  const enableEffects = !prefersReducedMotion && !isMobile;
  // Suit la densité de l'écran, sans dépasser 1,5.
  const dpr: [number, number] = enableEffects ? [1, 1.5] : [1, 1];

  if (!canRender) return null;

  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 200], zoom: 10 }}
      frameloop={prefersReducedMotion ? "demand" : "always"}
      dpr={dpr}
      gl={{
        antialias: !prefersReducedMotion,
        powerPreference: prefersReducedMotion || isMobile ? "low-power" : "high-performance",
        stencil: false,
        depth: true,
        alpha: true,
      }}
    >
      <Suspense fallback={null}>
        {enableEffects && <Effects />}
        <ModelShapes
          mouse={smoothMouse}
          currentTheme={currentTheme}
          scrollProgress={scrollProgress}
          isMobile={isMobile}
          isReducedMotion={Boolean(prefersReducedMotion)}
          onShapesReady={onShapesReady}
        />
        <Environment files={LIGHTING_FILE} background={false} environmentIntensity={0.25} />
      </Suspense>
    </Canvas>
  );
}
