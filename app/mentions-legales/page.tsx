import type { Metadata } from "next";
import LegalNotice from "../../components/legal/LegalNotice";

export const metadata: Metadata = {
  title: "Mentions légales | Alexis Germain",
  description:
    "Éditeur et hébergeur du site personnel d’Alexis Germain, développeur web.",
  alternates: { canonical: "https://alexis-germain.fr/mentions-legales" },
};

export default function LegalNoticePage() {
  return <LegalNotice />;
}
