"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, Copy, Mail } from "lucide-react";
import AnimatedText from "../core/AnimatedText";
import TransitionLink from "../core/TransitionLink";

const CONTACT_EMAIL = "contact@alexis-germain.fr";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

const CopyEmailButton = () => {
  const t = useTranslations("contact");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle"
  );
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  );

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleCopy = useCallback(async () => {
    clearTimeout(resetTimer.current);
    // Vide la zone d'annonce : un second échec est ainsi annoncé lui aussi.
    setCopyState("idle");
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyState("copied");
      resetTimer.current = setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("error");
    }
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        className="btn btn-outline btn-xs gap-2"
      >
        {copyState === "copied" ? <Check size={14} /> : <Copy size={14} />}
        {copyState === "copied" ? t("copied") : t("copy")}
      </button>
      <span
        role="status"
        className={copyState === "error" ? "basis-full" : "sr-only"}
      >
        {copyState === "copied" && t("copied")}
        {copyState === "error" && (
          <span className="inline-block rounded-lg bg-base-100 px-3 py-1 text-sm">
            {t("copyError")}
          </span>
        )}
      </span>
    </>
  );
};

const LegalLinks = () => {
  const t = useTranslations("legal");
  return (
    <nav
      aria-label={t("links")}
      className="mt-10 mx-auto w-fit rounded-lg bg-base-100 px-4 flex flex-wrap justify-center gap-x-6 text-sm"
    >
      <TransitionLink
        href="/mentions-legales"
        className="py-2 underline underline-offset-4 hover:no-underline"
      >
        {t("notice.title")}
      </TransitionLink>
      <TransitionLink
        href="/confidentialite"
        className="py-2 underline underline-offset-4 hover:no-underline"
      >
        {t("privacy.title")}
      </TransitionLink>
    </nav>
  );
};

const Contact = () => (
  <section id="contact" className="py-16 sm:py-20">
    <div className="container mx-auto px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="max-w-2xl mx-auto"
      >
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6 text-center"
          variants={fadeIn}
          custom={0}
        >
          <AnimatedText translationKey="contact.title" animated={true} />
        </motion.h2>
        <motion.p
          className="text-base sm:text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto mt-4 mb-8 text-center"
          variants={fadeIn}
          custom={1}
        >
          <AnimatedText translationKey="contact.text" animated={false} />
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-4 text-center">
          <div className="basis-full">
            <motion.a
              href={`mailto:${CONTACT_EMAIL}`}
              className="btn btn-primary btn-lg px-6 rounded-full shadow-lg text-base sm:text-lg select-text"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={20} aria-hidden />
              {CONTACT_EMAIL}
            </motion.a>
          </div>
          <CopyEmailButton />
        </div>
        <LegalLinks />
      </motion.div>
    </div>
  </section>
);

export default Contact;
