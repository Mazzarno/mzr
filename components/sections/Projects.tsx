"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import CardSwap, { Card, type CardSwapHandle } from "../shared/CardSwap";
import ProjectInfo, { type Project } from "../shared/ProjectInfo";
import { projectsData } from "./projects-data";
import { listContainerVariants, listItemVariants } from "./variants";

export default function Projects() {
  const t = useTranslations("work");
  const projects: Project[] = useMemo(
    () =>
      projectsData.map((project) => ({
        ...project,
        title: t(`projectsData.${project.id}.title`),
        description: t(`projectsData.${project.id}.description`),
        headerTitle: t(`projectsData.${project.id}.headerTitle`),
      })),
    [t]
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const cardSwapRef = useRef<CardSwapHandle>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isProjectsInView, setIsProjectsInView] = useState(false);
  const [cardLayout, setCardLayout] = useState({
    width: 450,
    height: 340,
    cardDistance: 60,
    verticalDistance: 50,
  });
  const totalProjects = projects.length;

  const handlePrev = useCallback(() => {
    const prevIndex = (activeIndex - 1 + totalProjects) % totalProjects;
    cardSwapRef.current?.bringToFront(prevIndex);
  }, [activeIndex, totalProjects]);

  const handleNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % totalProjects;
    cardSwapRef.current?.bringToFront(nextIndex);
  }, [activeIndex, totalProjects]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsProjectsInView(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isProjectsInView) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.closest("input, textarea, select") || target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowLeft") {
        handlePrev();
      }
      if (event.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isProjectsInView, handleNext, handlePrev]);

  useEffect(() => {
    const updateLayout = () => {
      if (typeof window === "undefined") return;
      const viewport = window.innerWidth;
      if (viewport < 360) {
        const width = Math.max(240, viewport - 64);
        const height = Math.round(width * 0.78);
        setCardLayout({
          width,
          height,
          cardDistance: 38,
          verticalDistance: 30,
        });
        return;
      }
      if (viewport < 480) {
        const width = Math.min(340, viewport - 64);
        const height = Math.round(width * 0.76);
        setCardLayout({
          width,
          height,
          cardDistance: 46,
          verticalDistance: 36,
        });
        return;
      }
      if (viewport < 768) {
        setCardLayout({
          width: 380,
          height: 300,
          cardDistance: 52,
          verticalDistance: 42,
        });
        return;
      }
      if (viewport < 1024) {
        setCardLayout({
          width: 420,
          height: 320,
          cardDistance: 56,
          verticalDistance: 46,
        });
        return;
      }
      setCardLayout({
        width: 450,
        height: 340,
        cardDistance: 60,
        verticalDistance: 50,
      });
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  return (
    <section
      id="projets"
      ref={sectionRef}
      className="py-16 md:py-20 overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={listContainerVariants}
          className="text-center mb-8 md:mb-12"
        >
          <motion.h2
            className="content-title mb-4 md:mb-6"
            variants={listItemVariants}
          >
            {t("selectedWorks")}
          </motion.h2>
          <motion.p className="content-text" variants={listItemVariants}>
            {t("discover")}
          </motion.p>
        </motion.div>

        {/* Layout: Mobile (cards top, text bottom) | Desktop (text left, cards right) */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Text Block - Left on desktop */}
          <div className="w-full md:w-1/2 text-center md:text-left px-4 md:px-0 order-2 md:order-1">
            <ProjectInfo project={projects[activeIndex]} />
            {/* Les autres projets, pour la page servie et la lecture sans JavaScript. */}
            <ul className="no-js-only hidden">
              {projects
                .filter((_, index) => index !== activeIndex)
                .map((project) => (
                  <li key={project.id} className="mt-8 space-y-3">
                    <h3 className="text-2xl md:text-3xl font-bold text-base-content">
                      {project.title}
                    </h3>
                    <p className="text-base md:text-lg text-base-content/70 leading-relaxed">
                      {project.description}
                    </p>
                  </li>
                ))}
            </ul>
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-base-content/70">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="btn btn-sm btn-ghost"
                  aria-label="Previous project"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-sm btn-ghost"
                  aria-label="Next project"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <span className="text-xs uppercase tracking-[0.3em]">
                {activeIndex + 1} / {totalProjects}
              </span>
              <span className="text-xs text-base-content/50 hidden sm:inline">
                {t("navigationHint")}
              </span>
            </div>
          </div>

          {/* Cards Block - Right on desktop */}
          <div
            className="w-full md:w-1/2 relative flex justify-center items-center order-1 md:order-2 h-[calc(max(240px,100vw-64px)*0.78+120px)] min-[360px]:h-[calc(min(340px,100vw-64px)*0.76+140px)] min-[480px]:h-[420px] md:h-[480px] lg:h-[550px]"
          >
            <CardSwap
              ref={cardSwapRef}
              width={cardLayout.width}
              height={cardLayout.height}
              placement="center"
              cardDistance={cardLayout.cardDistance}
              verticalDistance={cardLayout.verticalDistance}
              delay={5000}
              pauseOnHover={true}
              onActiveIndexChange={setActiveIndex}
            >
              {projects.map((p) => (
                <Card
                  key={p.id}
                  headerTitle={p.headerTitle}
                  headerLogoSrc={p.headerLogoSrc}
                  imageSrc={p.imageSrc}
                >
                  {!p.imageSrc && (
                    <div
                      aria-hidden
                      className="absolute inset-3 flex items-center justify-center rounded-xl bg-gradient-to-bl from-base-300 to-base-100 p-6"
                    >
                      <span className="content-title text-center">
                        {p.headerTitle}
                      </span>
                    </div>
                  )}
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}
