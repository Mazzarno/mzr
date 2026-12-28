import { DiCss3 } from "react-icons/di";
import {
  SiFramer,
  SiGreensock,
  SiJavascript,
  SiNextdotjs,
  SiNuxt,
  SiReact,
  SiTailwindcss,
  SiThreedotjs,
  SiVuedotjs,
  SiWordpress,
} from "react-icons/si";
import type { Project } from "../shared/ProjectInfo";

// Projets affichés, dans l'ordre. Les textes de chacun sont dans locales/,
// sous work.projectsData.<id>.
export const projectsData: Omit<
  Project,
  "title" | "description" | "headerTitle"
>[] = [
  {
    id: "pba",
    technologies: [
      { icon: <SiReact />, name: "React" },
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
      { icon: <SiFramer />, name: "Framer Motion" },
    ],
    headerLogoSrc: "/favpba.png",
    imageSrc: "", // image retirée en attendant l'accord du client
  },
  {
    id: "maximecaro",
    technologies: [
      { icon: <SiVuedotjs />, name: "Vue.js" },
      { icon: <SiNuxt />, name: "Nuxt.js" },
      { icon: <SiGreensock />, name: "GSAP" },
      { icon: <SiTailwindcss />, name: "Tailwind" },
    ],
    headerLogoSrc: "/favmax.png",
    imageSrc: "", // image retirée en attendant l'accord du client
  },
  {
    id: "asuszen",
    technologies: [
      { icon: <SiReact />, name: "React" },
      { icon: <SiThreedotjs />, name: "Three.js" },
      { icon: <SiGreensock />, name: "GSAP" },
    ],
    headerLogoSrc: "/favasus.png",
    imageSrc: "/asuszen.png",
  },
  {
    id: "barbincps",
    technologies: [
      { icon: <SiWordpress />, name: "WordPress" },
      { icon: <DiCss3 />, name: "CSS3" },
      { icon: <SiJavascript />, name: "JavaScript" },
    ],
    headerLogoSrc: "/favcps.png",
    imageSrc: "/barbncps.png",
  },
  {
    id: "gamins",
    technologies: [
      { icon: <SiWordpress />, name: "WordPress" },
      { icon: <DiCss3 />, name: "CSS3" },
      { icon: <SiJavascript />, name: "JavaScript" },
    ],
    headerLogoSrc: "/favgamins.png",
    imageSrc: "/gamins.jpg",
  },
];
