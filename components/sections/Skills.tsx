"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import LogoLoop from "../shared/LogoLoop";
import { frameworkLogos, toolLogos } from "./skills-data";
import { listContainerVariants, listItemVariants } from "./variants";

export default function Skills() {
  const t = useTranslations("home.skills");
  const languagesObj = t.raw("languages.items") as Record<string, string>;
  const languages = Object.values(languagesObj);
  const frameworksObj = t.raw("frameworks.items") as Record<string, string>;
  const frameworks = Object.values(frameworksObj);

  return (
    <section id="competences" className="py-16 sm:py-20">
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
          logos={toolLogos}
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
          logos={frameworkLogos}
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
}
