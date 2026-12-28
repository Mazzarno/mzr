"use client";

import { createContext, useContext } from "react";

// Context for animation orchestration
interface AnimationContextType {
  shapesReady: boolean;
}

export const AnimationContext = createContext<AnimationContextType>({ shapesReady: false });

export const useAnimationContext = () => useContext(AnimationContext);
