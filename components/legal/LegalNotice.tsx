"use client";
import { useTranslations } from "next-intl";
import LegalPage, {
  EmailLink,
  ExternalLink,
  LegalSection,
  PageLink,
} from "./LegalPage";

// Adresse : conditions d'utilisation, partie 15, version du 14 octobre 2026.
const NETLIFY_TERMS = "https://www.netlify.com/legal/terms-of-use/";
// Téléphone : contrat d'abonnement, partie 15.1, version du 11 décembre 2026.
const NETLIFY_AGREEMENT =
  "https://www.netlify.com/pdf/self-serve-subscription-agreement.pdf";

export default function LegalNotice() {
  const t = useTranslations("legal.notice");
  return (
    <LegalPage title={t("title")}>
      <LegalSection title={t("editor.title")}>
        <p>{t("editor.text")}</p>
        <p>{t.rich("editor.email", { email: () => <EmailLink /> })}</p>
      </LegalSection>

      <LegalSection title={t("host.title")}>
        <address className="not-italic">
          Netlify, Inc.
          <br />
          {t("host.address")}
          <br />
          {t("host.phone")}
        </address>
        <p>
          {t.rich("host.source", {
            terms: (label) => (
              <ExternalLink href={NETLIFY_TERMS}>{label}</ExternalLink>
            ),
            agreement: (label) => (
              <ExternalLink href={NETLIFY_AGREEMENT}>{label}</ExternalLink>
            ),
          })}
        </p>
      </LegalSection>

      <LegalSection title={t("data.title")}>
        <p>
          {t.rich("data.text", {
            privacy: (label) => (
              <PageLink href="/confidentialite">{label}</PageLink>
            ),
          })}
        </p>
      </LegalSection>
    </LegalPage>
  );
}
