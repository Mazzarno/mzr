"use client";
import { useEffect, useState, useRef } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useHotkeys } from "react-hotkeys-hook";
import { useReducedMotion } from "framer-motion";
import { useIsOpen } from "../layout/OpeningContext";

export default function SmoothScroll() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const isOpen = useIsOpen();
  const wrapperRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  // Les raccourcis écoutent tout le document, même sous l'écran de chargement.
  const hotkeysEnabled = isOpen && !isMobile && !prefersReducedMotion;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useHotkeys(
    "arrowdown",
    (e) => {
      const wrapper = wrapperRef.current;
      const content = contentRef.current;
      const lenis = lenisRef.current;
      if (!wrapper || !content || !lenis) return;
      lenis.scrollTo(wrapper.scrollTop + 40, { immediate: true });
      e.preventDefault();
    },
    { enableOnFormTags: false, enabled: hotkeysEnabled }
  );

  useHotkeys(
    "arrowup",
    (e) => {
      const wrapper = wrapperRef.current;
      const content = contentRef.current;
      const lenis = lenisRef.current;
      if (!wrapper || !content || !lenis) return;
      lenis.scrollTo(wrapper.scrollTop - 40, { immediate: true });
      e.preventDefault();
    },
    { enableOnFormTags: false, enabled: hotkeysEnabled }
  );

  useHotkeys(
    "pagedown",
    (e) => {
      const wrapper = wrapperRef.current;
      const content = contentRef.current;
      const lenis = lenisRef.current;
      if (!wrapper || !content || !lenis) return;
      lenis.scrollTo(wrapper.scrollTop + wrapper.clientHeight, { immediate: true });
      e.preventDefault();
    },
    { enableOnFormTags: false, enabled: hotkeysEnabled }
  );

  useHotkeys(
    "pageup",
    (e) => {
      const wrapper = wrapperRef.current;
      const content = contentRef.current;
      const lenis = lenisRef.current;
      if (!wrapper || !content || !lenis) return;
      lenis.scrollTo(wrapper.scrollTop - wrapper.clientHeight, { immediate: true });
      e.preventDefault();
    },
    { enableOnFormTags: false, enabled: hotkeysEnabled }
  );

  useHotkeys(
    "home",
    (e) => {
      const wrapper = wrapperRef.current;
      const content = contentRef.current;
      const lenis = lenisRef.current;
      if (!wrapper || !content || !lenis) return;
      lenis.scrollTo(0, { immediate: true });
      e.preventDefault();
    },
    { enableOnFormTags: false, enabled: hotkeysEnabled }
  );

  useHotkeys(
    "end",
    (e) => {
      const wrapper = wrapperRef.current;
      const content = contentRef.current;
      const lenis = lenisRef.current;
      if (!wrapper || !content || !lenis) return;
      lenis.scrollTo(content.scrollHeight, { immediate: true });
      e.preventDefault();
    },
    { enableOnFormTags: false, enabled: hotkeysEnabled }
  );

  useEffect(() => {
    if (isMobile || prefersReducedMotion) {
      return;
    }
    const wrapper = document.getElementById("content");
    if (!wrapper) return;
    const content = wrapper.querySelector(".lenis-content") as HTMLElement | null;
    if (!content) return;
    wrapperRef.current = wrapper;
    contentRef.current = content;

    const lenis = new Lenis({
      wrapper,
      content,
      smoothWheel: true,
      lerp: 0.1,
      gestureOrientation: "vertical",
    });
    lenisRef.current = lenis;
    let animationId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationId = requestAnimationFrame(raf);
    }
    animationId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationId);
      lenis.destroy();
    };
  }, [pathname, isMobile, prefersReducedMotion]);

  return null;
}
