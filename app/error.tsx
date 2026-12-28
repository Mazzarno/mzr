"use client";

import { useLanguage } from "../components/core/LanguageProvider";

const EMAIL = "contact@alexis-germain.fr";

const texts = {
  fr: {
    title: "Un problème est survenu",
    message: "Cette page n'a pas pu s'afficher. Réessayez, ou écrivez-moi à",
    retry: "Réessayer",
  },
  en: {
    title: "Something went wrong",
    message: "This page could not be displayed. Try again, or email me at",
    retry: "Try again",
  },
};

export function ErrorMessage({ locale }: { locale: keyof typeof texts }) {
  const { title, message, retry } = texts[locale];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 px-6 text-center text-base-content">
      <h1 className="text-4xl md:text-5xl font-bold">{title}</h1>
      <p className="max-w-xl text-lg">
        {message}{" "}
        <a href={`mailto:${EMAIL}`} className="underline">
          {EMAIL}
        </a>
      </p>
      {/* Recharge tout : un fichier perdu en route est demandé de nouveau. */}
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="btn btn-primary btn-lg rounded-full px-8"
      >
        {retry}
      </button>
    </div>
  );
}

// Erreur dans une page : le cadre du site reste affiché.
export default function ErrorPage() {
  const { locale } = useLanguage();
  return <ErrorMessage locale={locale} />;
}
