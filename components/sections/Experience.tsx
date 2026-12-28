"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { listContainerVariants, listItemVariants } from "./variants";

export default function Experience() {
  const t = useTranslations("home.experience");
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 glass overflow-hidden flex justify-center items-center"
    >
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
}
