import type { Metadata } from "next";
import NotFoundMessage from "../components/sections/NotFoundMessage";

export const metadata: Metadata = {
  title: "Page introuvable | Alexis Germain",
};

export default function NotFound() {
  return <NotFoundMessage />;
}
