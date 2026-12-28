"use client";
import { useTranslations } from "next-intl";
import LegalPage, { EmailLink, ExternalLink, LegalSection } from "./LegalPage";

// Données, durées et certification : version du 4 décembre 2026.
const NETLIFY_DPA = "https://www.netlify.com/pdf/netlify-dpa.pdf";
const CNIL_COMPLAINT = "https://www.cnil.fr/fr/adresser-une-plainte";

const DETAILS = ["data", "purpose", "recipient", "duration"] as const;

// Clés écrites par LanguageProvider, next-themes et ClientLayout.
const STORAGE_KEYS = ["locale", "theme", "hasVisited"] as const;

const Details = ({ topic }: { topic: "emails" | "logs" }) => {
  const t = useTranslations("legal.privacy");
  return (
    <dl className="space-y-3">
      {DETAILS.map((detail) => (
        <div key={detail}>
          <dt className="font-semibold">{t(`details.${detail}`)}</dt>
          <dd>{t(`${topic}.${detail}`)}</dd>
        </div>
      ))}
    </dl>
  );
};

export default function PrivacyPolicy() {
  const t = useTranslations("legal.privacy");
  return (
    <LegalPage title={t("title")}>
      <p>{t("intro")}</p>

      <LegalSection title={t("emails.title")}>
        <Details topic="emails" />
      </LegalSection>

      <LegalSection title={t("logs.title")}>
        <Details topic="logs" />
        <p>
          {t.rich("logs.source", {
            dpa: (label) => (
              <ExternalLink href={NETLIFY_DPA}>{label}</ExternalLink>
            ),
          })}
        </p>
      </LegalSection>

      <LegalSection title={t("storage.title")}>
        <p>{t("storage.text")}</p>
        <ul className="list-disc pl-6 space-y-2">
          {STORAGE_KEYS.map((key) => (
            <li key={key}>{t(`storage.items.${key}`)}</li>
          ))}
        </ul>
        <p>{t("storage.duration")}</p>
      </LegalSection>

      <LegalSection title={t("rights.title")}>
        <p>{t("rights.text")}</p>
        <p>
          {t.rich("rights.contact", {
            email: () => <EmailLink />,
            cnil: (label) => (
              <ExternalLink href={CNIL_COMPLAINT}>{label}</ExternalLink>
            ),
          })}
        </p>
      </LegalSection>
    </LegalPage>
  );
}
