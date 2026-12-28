import type { Metadata } from "next";
import PrivacyPolicy from "../../components/legal/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Confidentialité | Alexis Germain",
  description:
    "E-mails reçus, journaux de l’hébergeur, informations gardées dans le navigateur et droits des visiteurs du site d’Alexis Germain.",
  alternates: { canonical: "https://alexis-germain.fr/confidentialite" },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}
