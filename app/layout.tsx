import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ThemeProvider } from "../components/core/ThemeProvider";
import { LanguageProvider } from "../components/core/LanguageProvider";
import { SITE_URL } from "../utils/site";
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

// Les pages reprennent l'image et ces réglages de partage, avec leur propre
// titre et leur propre description.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Alexis Germain, développeur web : interfaces animées et 3D",
  description:
    "Site personnel d’Alexis Germain, développeur web : projets, compétences et parcours. Interfaces animées et scènes 3D avec Vue, Nuxt, React et Three.js.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Alexis Germain",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Sans JavaScript seulement. Sinon le script crée la seule icône : React
            en ajouterait une autre s'il retrouvait la sienne modifiée. */}
        <noscript>
          <link rel="icon" href="/icon-light.png" type="image/png" sizes="192x192" />
        </noscript>
        {/* Avant le premier affichage : thème, icône, première visite, ancre et langue. */}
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
                // Icône de l'onglet et barre du navigateur : elles suivent le thème du
                // site, quel que soit ce qui le change.
                var icon = document.createElement('link');
                icon.rel = 'icon';
                icon.type = 'image/png';
                icon.sizes = '192x192';
                var bar = document.createElement('meta');
                bar.name = 'theme-color';
                function followTheme() {
                  var isDark = root.dataset.theme === 'dark';
                  var href = isDark ? '/icon-dark.png' : '/icon-light.png';
                  if (icon.getAttribute('href') !== href) {
                    icon.href = href;
                    // Couleur du cadre : --color-neutral, globals.css.
                    bar.content = isDark ? '#3d3d3d' : '#ffffff';
                  }
                  // React vide l'en-tête s'il redessine la page après une erreur.
                  if (!icon.isConnected) document.head.append(icon, bar);
                }
                followTheme();
                var themeObserver = new MutationObserver(followTheme);
                themeObserver.observe(root, { attributeFilter: ['data-theme'] });
                themeObserver.observe(document.head, { childList: true });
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
