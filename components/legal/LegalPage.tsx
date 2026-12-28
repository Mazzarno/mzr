"use client";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import TransitionLink from "../core/TransitionLink";

const CONTACT_EMAIL = "contact@alexis-germain.fr";

const linkClass =
  "underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2";

export const PageLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <TransitionLink href={href} className={linkClass}>
    {children}
  </TransitionLink>
);

export const ExternalLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={linkClass}
  >
    {children}
  </a>
);

export const EmailLink = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
    {CONTACT_EMAIL}
  </a>
);

export const LegalSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <section className="space-y-3">
    <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
    {children}
  </section>
);

export default function LegalPage({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const t = useTranslations("legal");
  return (
    <article className="bg-base-100/85 min-h-screen text-base-content">
      <div className="container mx-auto px-6 pt-24 pb-20">
        <div className="max-w-3xl mx-auto space-y-10 text-base sm:text-lg leading-relaxed text-pretty break-words">
          <header>
            <h1 className="content-title pb-2 mb-2">{title}</h1>
            <p>{t("updated")}</p>
          </header>
          {children}
          <p>
            <PageLink href="/">{t("home")}</PageLink>
          </p>
        </div>
      </div>
    </article>
  );
}
