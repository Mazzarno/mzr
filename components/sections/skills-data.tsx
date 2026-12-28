import { DiCss3, DiPhotoshop } from "react-icons/di";
import {
  SiAngular,
  SiBlender,
  SiClaude,
  SiDaisyui,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGraphql,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNuxt,
  SiOpenai,
  SiPostman,
  SiReact,
  SiStrapi,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import type { LogoItem } from "../shared/LogoLoop";

export const toolLogos: LogoItem[] = [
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

export const frameworkLogos: LogoItem[] = [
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
