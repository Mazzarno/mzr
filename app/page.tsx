"use client";
import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import TextType from "../components/shared/TextType";
import BlurText from "../components/shared/BlurText";
import LogoLoop from "../components/shared/LogoLoop";
import { useAnimationContext } from "./ClientLayout";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  SiHtml5,
  SiNuxt,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiVuedotjs,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiThreedotjs,
  SiDaisyui,
  SiGreensock,
  SiGit,
  SiGithub,
  SiFigma,
  SiBlender,
  SiMysql,
  SiGraphql,
  SiAngular,
  SiStrapi,
  SiWordpress,
  SiOpenai,
  SiClaude,
  SiPostman,
} from "react-icons/si";
import { DiCss3, DiPhotoshop, } from "react-icons/di"
import CardSwap, { Card, CardSwapHandle } from "../components/shared/CardSwap";
import ProjectInfo, { Project } from "../components/shared/ProjectInfo";
import Contact from "../components/sections/Contact";

const easeOutCustom: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HomePage() {
  return (
    <main className="text-base-content relative">
      <HeroSection />
      <QuickAbout />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <Contact />
    </main>
  );
}


const fadeIn: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.7,
      ease: easeOutCustom,
    },
  }),
};

const listContainerVariants: Variants = {
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
  hidden: {},
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: easeOutCustom,
      duration: 0.7,
    },
  },
};

const HeroSection = () => {
  const t = useTranslations("home");
  const { shapesReady } = useAnimationContext();
  const [showTextType, setShowTextType] = useState(false);
  const [canShowHero, setCanShowHero] = useState(false);

  // Show hero when shapes are ready OR after fallback timeout
  useEffect(() => {
    if (shapesReady) {
      setCanShowHero(true);
      return;
    }
    // Fallback: show hero after 2.5s even if shapesReady isn't triggered
    const fallbackTimer = setTimeout(() => {
      setCanShowHero(true);
    }, 2500);
    return () => clearTimeout(fallbackTimer);
  }, [shapesReady]);

  const handleBlurTextComplete = () => {
    setShowTextType(true);
  };

  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div className="text-center z-10 relative">
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
          <span className="inline-block">
            <span className="relative inline-block">
              {canShowHero && (
                <BlurText
                  text={t("heroTitle")}
                  delay={150}
                  animateBy="words"
                  direction="top"
                  className="content-title"
                  onAnimationComplete={handleBlurTextComplete}
                />
              )}
            </span>
          </span>
        </h1>

        {showTextType && (
          <TextType
            translationKeys={[
              "home.phrases.0",
              "home.phrases.1",
              "home.phrases.2",
              "home.phrases.3",
              "home.phrases.4",
              "home.phrases.5",
              "home.phrases.6",
            ]}
            typingSpeed={50}
            pauseDuration={1000}
            showCursor={true}
            cursorCharacter="|"
          />
        )}
      </div>
    </section>
  );
};

const QuickAbout = () => {
  const t = useTranslations("home.about");
  return (
    <section className="py-16 sm:py-20 glass overflow-hidden flex justify-center items-center">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <motion.h2
            className="content-title mb-10"
            variants={fadeIn}
            custom={0}
          >
            {t("title")}
          </motion.h2>

          <motion.p
            className="content-text"
            variants={fadeIn}
            custom={1}
            dangerouslySetInnerHTML={{ __html: t.raw("text") as string }}
          ></motion.p>
        </motion.div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  const techLogo1 = [
    { node: <SiHtml5 />, title: "HTML5", href: "https://html.com" },
    {
      node: <DiCss3 />,
      title: "CSS3",
      href: "https://developer.mozilla.org/docs/Web/CSS",
    },
    {
      node: <SiJavascript />,
      title: "JavaScript",
      href: "https://javascript.com",
    },
    {
      node: <SiTypescript />,
      title: "TypeScript",
      href: "https://www.typescriptlang.org",
    },
    { node: <SiGraphql />, title: "GraphQL", href: "https://graphql.org" },
    {
      node: <SiMysql />,
      title: "MySQL",
      href: "https://www.mysql.com",
    },
    { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
    { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
    { node: <SiFigma />, title: "Figma", href: "https://figma.com" },
    { node: <SiBlender />, title: "Blender", href: "https://www.blender.org" },
    {
      node: <DiPhotoshop />,
      title: "Adobe Photoshop",
      href: "https://www.adobe.com/products/photoshop.html",
    },
    {
      node: <SiPostman />,
      title: "Postman",
      href: "https://www.postman.com/",
    },
    {
      node: <SiOpenai />,
      title: "Codex",
      href: "https://openai.com/codex/",
    },
    {
      node: <SiClaude />,
      title: "Claude Code",
      href: "https://claude.com/product/claude-code",
    },
  ];
  const techLogo2 = [
    {
      node: <SiTailwindcss />,
      title: "Tailwind CSS",
      href: "https://tailwindcss.com",
    },
    { node: <SiVuedotjs />, title: "Vue.js", href: "https://vuejs.org" },
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNuxt />, title: "Nuxt.js", href: "https://nuxtjs.org" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiAngular />, title: "Angular", href: "https://angular.io" },
    { node: <SiStrapi />, title: "Strapi", href: "https://strapi.io" },
    { node: <SiThreedotjs />, title: "Three.js", href: "https://threejs.org" },
    { node: <SiDaisyui />, title: "DaisyUI", href: "https://daisyui.com" },
    { node: <SiGreensock />, title: "GSAP", href: "https://greensock.com" },
    { node: <SiFramer />, title: "Framer Motion", href: "https://framer.com" },
  ];
  const t = useTranslations("home.skills");
  const languagesObj = t.raw("languages.items") as Record<string, string>;
  const languages = Object.values(languagesObj);
  const frameworksObj = t.raw("frameworks.items") as Record<string, string>;
  const frameworks = Object.values(frameworksObj);

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={listContainerVariants}
        >
          <motion.h2
            className="content-title mb-10"
            variants={listItemVariants}
          >
            {t("title")}
          </motion.h2>
          <motion.div
            className="grid md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto text-left pretty-text"
            variants={listContainerVariants}
          >
            <motion.div variants={listItemVariants}>
              <h3 className="content-text font-semibold mb-4">
                {t("languages.title")}
              </h3>
              <motion.ul
                className="list-disc list-inside space-y-2 text-pretty text-base sm:text-lg md:text-lg lg:text-xl leading-6 text-base-content/90"
                variants={listContainerVariants}
              >
                {languages.map((item, index) => (
                  <motion.li key={index} variants={listItemVariants}>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            <motion.div variants={listItemVariants}>
              <h3 className="content-text font-semibold mb-4">
                {t("frameworks.title")}
              </h3>
              <motion.ul
                className="list-disc list-inside space-y-2 text-pretty text-base sm:text-lg md:text-lg lg:text-xl leading-6 text-base-content/90"
                variants={listContainerVariants}
              >
                {frameworks.map((item, index) => (
                  <motion.li key={index} variants={listItemVariants}>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      <div className="mt-16 sm:mt-20">
        <LogoLoop
          className="gradient-text mb-4"
          logos={techLogo1}
          speed={50}
          direction="right"
          logoHeight={60}
          gap={120}
          pauseOnHover
          scaleOnHover
          ariaLabel="Skills Logo Loop"
        />

        <LogoLoop
          className="gradient-text"
          logos={techLogo2}
          speed={50}
          direction="left"
          logoHeight={60}
          gap={120}
          pauseOnHover
          scaleOnHover
          ariaLabel="Skills Logo Loop"
        />
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const t = useTranslations("home.experience");
  return (
    <section className="py-16 sm:py-20 glass overflow-hidden flex justify-center items-center">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={listContainerVariants}
        >
          <motion.h2
            className="content-title mb-10"
            variants={listItemVariants}
          >
            {t("title")}
          </motion.h2>
          <motion.div
            className="space-y-8 max-w-3xl mx-auto text-left pretty-text"
            variants={listContainerVariants}
          >
            <motion.div variants={listItemVariants}>
              <h3 className="content-text font-semibold mb-2">{t("freelance.title")}</h3>
              <p className="content-text text-base-content/70">
                {t("freelance.description")}
              </p>
            </motion.div>
            <motion.div variants={listItemVariants}>
              <h3 className="content-text font-semibold mb-2">{t("asus.title")}</h3>
              <p className="content-text text-base-content/70">{t("asus.description")}</p>
            </motion.div>
            <motion.div variants={listItemVariants}>
              <h3 className="content-text font-semibold mb-2">{t("mgs.title")}</h3>
              <p className="content-text text-base-content/70">{t("mgs.description")}</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
const ProjectsSection = () => {
  const t = useTranslations("work");
  const projects: Project[] = useMemo(
    () => [
      {
        id: "pba",
        title: t("projectsData.pba.title"),
        description: t("projectsData.pba.description"),
        technologies: [
          { icon: <SiReact />, name: "React" },
          { icon: <SiNextdotjs />, name: "Next.js" },
          { icon: <SiTailwindcss />, name: "Tailwind" },
          { icon: <SiFramer />, name: "Framer Motion" },
        ],
        headerTitle: t("projectsData.pba.headerTitle"),
        headerLogoSrc: "/favpba.png",
        imageSrc: "", // image retirée en attendant l'accord du client
      },
      {
        id: "maximecaro",
        title: t("projectsData.maximecaro.title"),
        description: t("projectsData.maximecaro.description"),
        technologies: [
          { icon: <SiVuedotjs />, name: "Vue.js" },
          { icon: <SiNuxt />, name: "Nuxt.js" },
          { icon: <SiGreensock />, name: "GSAP" },
          { icon: <SiTailwindcss />, name: "Tailwind" },
        ],
        headerTitle: t("projectsData.maximecaro.headerTitle"),
        headerLogoSrc: "/favmax.png",
        imageSrc: "", // image retirée en attendant l'accord du client
      },
      {
        id: "asuszen",
        title: t("projectsData.asuszen.title"),
        description: t("projectsData.asuszen.description"),
        technologies: [
          { icon: <SiReact />, name: "React" },
          { icon: <SiThreedotjs />, name: "Three.js" },
          { icon: <SiGreensock />, name: "GSAP" },
        ],
        headerTitle: t("projectsData.asuszen.headerTitle"),
        headerLogoSrc: "/favasus.png",
        imageSrc: "/asuszen.png",
      },
      {
        id: "barbincps",
        title: t("projectsData.barbincps.title"),
        description: t("projectsData.barbincps.description"),
        technologies: [
          { icon: <SiWordpress />, name: "WordPress" },
          { icon: <DiCss3 />, name: "CSS3" },
          { icon: <SiJavascript />, name: "JavaScript" },
        ],
        headerTitle: t("projectsData.barbincps.headerTitle"),
        headerLogoSrc: "/favcps.png",
        imageSrc: "/barbncps.png",
      },
      {
        id: "gamins",
        title: t("projectsData.gamins.title"),
        description: t("projectsData.gamins.description"),
        technologies: [
          { icon: <SiWordpress />, name: "WordPress" },
          { icon: <DiCss3 />, name: "CSS3" },
          { icon: <SiJavascript />, name: "JavaScript" },
        ],
        headerTitle: t("projectsData.gamins.headerTitle"),
        headerLogoSrc: "/favgamins.png",
        imageSrc: "/gamins.jpg",
      },
    ],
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
    containerHeight: 380,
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
          containerHeight: height + 120,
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
          containerHeight: height + 140,
        });
        return;
      }
      if (viewport < 768) {
        setCardLayout({
          width: 380,
          height: 300,
          cardDistance: 52,
          verticalDistance: 42,
          containerHeight: 420,
        });
        return;
      }
      if (viewport < 1024) {
        setCardLayout({
          width: 420,
          height: 320,
          cardDistance: 56,
          verticalDistance: 46,
          containerHeight: 480,
        });
        return;
      }
      setCardLayout({
        width: 450,
        height: 340,
        cardDistance: 60,
        verticalDistance: 50,
        containerHeight: 550,
      });
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 overflow-hidden">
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
            className="w-full md:w-1/2 relative flex justify-center items-center order-1 md:order-2"
            style={{ height: cardLayout.containerHeight }}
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
};
