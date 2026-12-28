"use client";

import { useEffect, useRef } from "react";

const CLICKABLE = "a, button, img, label[for], input, select, textarea, .link, .cursor-grab";

// Cercle décoratif autour du pointeur du système, qui reste visible.
export default function Cursor() {
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // `matches` suit les réglages en direct : pas d'écouteur de plus.
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    const followPointer = (event: PointerEvent) => {
      const circle = circleRef.current;
      if (!circle) return;
      const isShown = allowed.matches && event.pointerType === "mouse";
      circle.hidden = !isShown;
      if (!isShown) return;
      const isClickable =
        event.target instanceof Element && event.target.closest(CLICKABLE);
      circle.style.transform = `translate(${event.clientX}px, ${event.clientY}px) scale(${isClickable ? 1.5 : 1})`;
    };

    window.addEventListener("pointermove", followPointer, { passive: true });
    return () => window.removeEventListener("pointermove", followPointer);
  }, []);

  return (
    <div
      ref={circleRef}
      hidden
      aria-hidden
      className="cursor -top-[15px] -left-[15px] size-[30px] rounded-full border border-base-content [html:not(:hover)_&]:invisible"
    />
  );
}
