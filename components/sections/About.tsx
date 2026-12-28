"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { fadeIn } from "./variants";

export default function About() {
  const t = useTranslations("home.about");
  return (
    <section
      id="a-propos"
      className="py-16 sm:py-20 glass overflow-hidden flex justify-center items-center"
    >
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
          >
            {t.rich("text", {
              strong: (chunks) => <strong>{chunks}</strong>,
            })}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
