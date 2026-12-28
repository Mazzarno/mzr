import type { Metadata } from "next";
import About from "../components/sections/About";
import Contact from "../components/sections/Contact";
import Experience from "../components/sections/Experience";
import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import Skills from "../components/sections/Skills";
import { SITE_URL } from "../utils/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Pour les moteurs de recherche. Rien qui ne soit déjà écrit sur le site.
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Alexis Germain",
      url: `${SITE_URL}/`,
      inLanguage: "fr",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Alexis Germain",
      jobTitle: "Développeur web",
      url: `${SITE_URL}/`,
      email: "contact@alexis-germain.fr",
      sameAs: [
        "https://github.com/Mazzarno",
        "https://www.linkedin.com/in/alexis-germain/",
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <main className="text-base-content relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
