"use client";
import React, {
  useEffect,
  useState,
  useRef,
  useMemo,
  useCallback,
  memo,
} from "react";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";
import { createGeometries, SHAPES, type Shape } from "./shapes";

interface ModelProps {
  mouse: {
    x: MotionValue<number>;
    y: MotionValue<number>;
  };
  currentTheme: string | undefined;
  scrollProgress: MotionValue<number>;
  isMobile: boolean;
  isReducedMotion?: boolean;
  onShapesReady?: () => void;
}

interface MeshProps {
  shape: Shape;
  geometry: THREE.BufferGeometry;
  mouse: ModelProps["mouse"];
  isActive: boolean;
  isReducedMotion: boolean;
  material: THREE.MeshStandardMaterial;
  delay: number;
  scrollProgress: MotionValue<number>;
  floatConfig: {
    speed: number;
    rotationIntensity: number;
    floatIntensity: number;
  };
  randomOffset: number;
}

const LIGHT_THEME_COLOR = "#FFFFFF";
const DARK_THEME_COLOR = "#212529";
const LIGHT_THEME_OPACITY = 1;
const DARK_THEME_OPACITY = 1;
const INTRO_DURATION_SECONDS = 1;
const GROUP_ROTATION_MAX = Math.PI * 0.5;
const GROUP_ROTATION_DAMPING = 7;
const COLOR_DAMPING = 6;
const POSITION_DAMPING = 10;
const ROTATION_DAMPING = 10;
const ACTIVE_ROTATION_DAMPING = 7;

function Model({
  mouse,
  currentTheme,
  scrollProgress,
  isMobile,
  isReducedMotion = false,
  onShapesReady,
}: ModelProps) {
  const reducedMotion = Boolean(isReducedMotion);
  const [scaleFactor, setScaleFactor] = useState(1);
  const groupRef = useRef<THREE.Group>(null);

  const computeScale = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (w < 768) {
      return Math.min(w, h) / 850;
    } else if (w < 1280) {
      return Math.min(w, h) / 1000;
    } else {
      return Math.min(w, h) / 900;
    }
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setScaleFactor(computeScale());
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [computeScale]);

  const [activeShape, setActiveShape] = useState(1);
  const isDarkTheme = currentTheme === "dark";
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    if (reducedMotion) {
      setActiveShape(1);
      return;
    }
    if (intervalRef.current) {
      clearTimeout(intervalRef.current);
    }

    intervalRef.current = setTimeout(() => {
      if (isVisibleRef.current) {
        setActiveShape((prev) => (prev === SHAPES.length ? 1 : prev + 1));
      }
    }, 3000);

    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [activeShape, reducedMotion]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      isVisibleRef.current = document.visibilityState === "visible";
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  const geometries = useMemo(createGeometries, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((geometry) => geometry.dispose());
    };
  }, [geometries]);

  // Appeler onShapesReady après la dernière animation (1.0s delay + 1s duration = 2s)
  useEffect(() => {
    if (onShapesReady) {
      const timer = setTimeout(onShapesReady, 2000);
      return () => clearTimeout(timer);
    }
  }, [onShapesReady]);

  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: isDarkTheme ? DARK_THEME_COLOR : LIGHT_THEME_COLOR,
      roughness: 0.6,
      metalness: 0.1,
      flatShading: true,
      transparent: true,
      opacity: isDarkTheme ? DARK_THEME_OPACITY : LIGHT_THEME_OPACITY,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Target color for smooth transition
  const targetColor = useMemo(
    () => new THREE.Color(isDarkTheme ? DARK_THEME_COLOR : LIGHT_THEME_COLOR),
    [isDarkTheme]
  );

  useEffect(() => {
    material.opacity = isDarkTheme ? DARK_THEME_OPACITY : LIGHT_THEME_OPACITY;
    material.transparent = true;
    material.needsUpdate = true;
  }, [isDarkTheme, material]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  const floatConfig = useMemo(() => {
    if (reducedMotion) {
      return { speed: 0, rotationIntensity: 0, floatIntensity: 0 };
    }
    if (isMobile) {
      return { speed: 0.4, rotationIntensity: 0.4, floatIntensity: 0.4 };
    }
    return { speed: 0.5, rotationIntensity: 0.5, floatIntensity: 0.5 };
  }, [isMobile, reducedMotion]);

  const randomOffsets = useMemo(
    () => SHAPES.map(() => Math.random() * Math.PI * 2),
    []
  );

  useFrame((_, delta) => {
    const colorAlpha = 1 - Math.exp(-COLOR_DAMPING * delta);
    material.color.lerp(targetColor, colorAlpha);

    if (groupRef.current) {
      const targetRotationY = reducedMotion
        ? 0
        : THREE.MathUtils.clamp(scrollProgress.get(), 0, 1) * GROUP_ROTATION_MAX;
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotationY,
        GROUP_ROTATION_DAMPING,
        delta
      );
    }
  });

  return (
    <group ref={groupRef} scale={[scaleFactor, scaleFactor, scaleFactor]}>
      {SHAPES.map((shape, index) => (
        <MemoizedMesh
          key={index}
          shape={shape}
          geometry={geometries[shape.geometry]}
          mouse={mouse}
          isActive={activeShape === index + 1}
          isReducedMotion={reducedMotion}
          material={material}
          delay={index * 0.1}
          scrollProgress={scrollProgress}
          floatConfig={floatConfig}
          randomOffset={randomOffsets[index]}
        />
      ))}
    </group>
  );
}

function Mesh({
  shape,
  geometry,
  mouse,
  isActive,
  isReducedMotion,
  material,
  delay,
  scrollProgress,
  floatConfig,
  randomOffset,
}: MeshProps) {
  const { position, rotation, scale, multiplier, initialPosition } = shape;
  const entryGroupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const introElapsedRef = useRef(0);
  const introDoneRef = useRef(Boolean(isReducedMotion));
  const rotationSpread = multiplier / 4;
  const scrollAmplitude = multiplier * 2 * Math.sin(randomOffset);
  const initialGroupPosition: [number, number, number] = isReducedMotion
    ? [0, 0, 0]
    : initialPosition;
  const initialGroupScale = isReducedMotion ? 1 : 0;

  const cachedRandomMultiplier = useMemo(() => {
    return Math.floor(Math.random() * 1.5) * (Math.round(Math.random()) ? 1 : -1);
  }, []);

  useEffect(() => {
    const group = entryGroupRef.current;
    if (!group) {
      return;
    }

    introElapsedRef.current = 0;
    introDoneRef.current = Boolean(isReducedMotion);

    if (isReducedMotion) {
      group.position.set(0, 0, 0);
      group.scale.setScalar(1);
      return;
    }

    group.position.set(...initialPosition);
    group.scale.setScalar(0);
  }, [initialPosition, isReducedMotion]);

  useFrame((_, delta) => {
    const group = entryGroupRef.current;
    const mesh = meshRef.current;

    if (!group || !mesh) {
      return;
    }

    if (!introDoneRef.current) {
      introElapsedRef.current += delta;
      const introProgress = THREE.MathUtils.clamp(
        (introElapsedRef.current - delay) / INTRO_DURATION_SECONDS,
        0,
        1
      );
      const easedProgress = THREE.MathUtils.smootherstep(introProgress, 0, 1);

      group.position
        .set(...initialPosition)
        .multiplyScalar(1 - easedProgress);
      group.scale.setScalar(easedProgress);

      if (introProgress >= 1) {
        introDoneRef.current = true;
      }
    }

    const mouseX = THREE.MathUtils.clamp(mouse.x.get(), 0, 1);
    const mouseY = THREE.MathUtils.clamp(mouse.y.get(), 0, 1);
    const scroll = THREE.MathUtils.clamp(scrollProgress.get(), 0, 1);

    const targetPositionX = THREE.MathUtils.lerp(
      position[0] - multiplier,
      position[0] + multiplier,
      mouseX
    );
    const targetPositionY = THREE.MathUtils.lerp(
      position[1] + multiplier,
      position[1] - multiplier,
      mouseY
    );
    const targetPositionZ = position[2] + (isReducedMotion ? 0 : scroll * scrollAmplitude);

    mesh.position.x = THREE.MathUtils.damp(
      mesh.position.x,
      targetPositionX,
      POSITION_DAMPING,
      delta
    );
    mesh.position.y = THREE.MathUtils.damp(
      mesh.position.y,
      targetPositionY,
      POSITION_DAMPING,
      delta
    );
    mesh.position.z = THREE.MathUtils.damp(
      mesh.position.z,
      targetPositionZ,
      POSITION_DAMPING,
      delta
    );

    // Preserve the original axis mapping from the previous implementation.
    const targetRotationY = THREE.MathUtils.lerp(
      rotation[0] - rotationSpread,
      rotation[0] + rotationSpread,
      mouseX
    );
    const targetRotationX = THREE.MathUtils.lerp(
      rotation[1] - rotationSpread,
      rotation[1] + rotationSpread,
      mouseY
    );

    mesh.rotation.x = THREE.MathUtils.damp(
      mesh.rotation.x,
      targetRotationX,
      ROTATION_DAMPING,
      delta
    );
    mesh.rotation.y = THREE.MathUtils.damp(
      mesh.rotation.y,
      targetRotationY,
      ROTATION_DAMPING,
      delta
    );

    const targetRotationZ = isReducedMotion
      ? rotation[2]
      : isActive
        ? rotation[2] + cachedRandomMultiplier
        : rotation[2];

    mesh.rotation.z = THREE.MathUtils.damp(
      mesh.rotation.z,
      targetRotationZ,
      ACTIVE_ROTATION_DAMPING,
      delta
    );
  });

  return (
    <group ref={entryGroupRef} position={initialGroupPosition} scale={initialGroupScale}>
      <Float
        speed={floatConfig.speed}
        rotationIntensity={floatConfig.rotationIntensity}
        floatIntensity={floatConfig.floatIntensity}
      >
        <mesh
          ref={meshRef}
          castShadow={false}
          receiveShadow={false}
          geometry={geometry}
          position={position}
          rotation={rotation}
          scale={scale}
          material={material}
        />
      </Float>
    </group>
  );
}

const MemoizedMesh = memo(Mesh, (prevProps, nextProps) => {
  return (
    prevProps.isActive === nextProps.isActive &&
    prevProps.isReducedMotion === nextProps.isReducedMotion &&
    prevProps.material === nextProps.material &&
    prevProps.floatConfig === nextProps.floatConfig
  );
});

export default memo(Model);
