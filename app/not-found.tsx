import type { Metadata } from "next";
import NotFoundMessage from "../components/sections/NotFoundMessage";

export const metadata: Metadata = {
  title: "Page introuvable | Alexis Germain",
  // Rien à partager : sinon Next.js publie l'adresse interne /_not-found.
  openGraph: null,
};

export default function NotFound() {
  return <NotFoundMessage />;
}
