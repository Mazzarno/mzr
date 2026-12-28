import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProvider } from "../components/core/ThemeProvider";
import { LanguageProvider } from "../components/core/LanguageProvider";
import ClientLayout from "./ClientLayout";

const dmSans = localFont({
  src: [
    {
      path: "../public/fonts/DMSans/DMSans_Light.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/DMSans/DMSans_Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/DMSans/DMSans_Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/DMSans/DMSans_Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-dm-sans",
  preload: true,
});

const despairs = localFont({
  src: "../public/fonts/Despairs.ttf",
  display: "swap",
  variable: "--font-despairs",
  preload: true,
});

const figTree = localFont({
  src: [
    {
      path: "../public/fonts/Figtree/Figtree_Light.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../public/fonts/Figtree/Figtree_Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Figtree/Figtree_Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Figtree/Figtree_Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-figtree",
  preload: true,
});

export const metadata: Metadata = {
  title: "Alexis Germain",
  description: "Alexis Germain - Web Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Avant le premier affichage : thème, première visite, ancre et langue. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var root = document.documentElement;
                var hasVisited = false;
                root.dataset.js = '';
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || theme === 'light') {
                    root.setAttribute('data-theme', theme);
                  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    root.setAttribute('data-theme', 'dark');
                  } else {
                    root.setAttribute('data-theme', 'light');
                  }
                  hasVisited = localStorage.getItem('hasVisited') === 'true';
                  if (localStorage.getItem('locale') === 'en') root.dataset.pendingLocale = 'en';
                } catch (e) {}
                if (!hasVisited) root.dataset.loading = '';
                if (location.hash) root.dataset.anchor = '';
                // JavaScript perdu, en erreur ou trop lent : la page se lit sans lui.
                function showServedPage() {
                  if (root.dataset.js === 'ready') return;
                  delete root.dataset.js;
                  delete root.dataset.loading;
                  delete root.dataset.pendingLocale;
                }
                addEventListener('error', function(event) {
                  if (event.target.tagName === 'SCRIPT') showServedPage();
                }, true);
                // Une 3G rapide est prête en 4 s.
                setTimeout(showServedPage, 5000);
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${dmSans.variable} ${despairs.variable} ${figTree.variable} font-figtree font-normal antialiased select-none [&_#content]:select-text`}
      >
        <NextThemesProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          themes={["light", "dark"]}
        >
          <ThemeProvider>
            <LanguageProvider>
              <ClientLayout>{children}</ClientLayout>
            </LanguageProvider>
          </ThemeProvider>
        </NextThemesProvider>
      </body>
    </html>
  );
}
