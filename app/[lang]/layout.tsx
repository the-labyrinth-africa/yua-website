import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "../_components/site-footer";
import { SiteHeader } from "../_components/site-header";
import { locales } from "../_i18n/config";
import { getDictionary } from "../_i18n/dictionaries";
import { site } from "../_lib/site";
import "../globals.css";

// Polices de la charte Yua, les mêmes fichiers que l'application : MD Nichrome pour les titres, Poppins pour le texte. La version
// « Test » de MD Nichrome n'a que les lettres sans accent, les chiffres et quelques signes : les caractères absents (é, à, ç, ?, !…)
// sont dessinés en Poppins, de même graisse (`--font-display` de globals.css), jamais dans une police système.
const nichrome = localFont({
  variable: "--font-nichrome",
  display: "swap",
  adjustFontFallback: false,
  src: [
    { path: "../fonts/md_nichrome_test_regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/md_nichrome_test_dark.otf", weight: "500", style: "normal" },
    { path: "../fonts/md_nichrome_test_bold.otf", weight: "700", style: "normal" },
    { path: "../fonts/md_nichrome_test_black.otf", weight: "800", style: "normal" },
    { path: "../fonts/md_nichrome_test_ultra.otf", weight: "900", style: "normal" },
  ],
});

const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../fonts/poppins_regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/poppins_italic.ttf", weight: "400", style: "italic" },
    { path: "../fonts/poppins_medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/poppins_semi_bold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/poppins_bold.ttf", weight: "700", style: "normal" },
    { path: "../fonts/poppins_extra_bold.ttf", weight: "800", style: "normal" },
    { path: "../fonts/poppins_black.ttf", weight: "900", style: "normal" },
  ],
});

/** Les deux langues sont prérendues ; une autre valeur de `[lang]` mène à la page introuvable. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.title, template: dict.meta.template },
    description: dict.meta.description,
    applicationName: "Yua",
    keywords: dict.meta.keywords,
    // Bannière de l'App Store en haut des pages, dans Safari sur iPhone.
    itunes: { appId: site.appStoreId },
    // Code fourni par Google Search Console, pour prouver que le site est à nous ; aucune balise tant qu'il n'est pas défini.
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const dict = await getDictionary();
  return (
    // `suppressHydrationWarning` (un seul niveau : les attributs de ces deux balises, pas leur contenu) : des extensions du navigateur
    // y ajoutent des attributs avant React (ColorZilla `cz-shortcut-listen` sur `<body>`, traduction, mode sombre…).
    <html lang={dict.locale} className={`${nichrome.variable} ${poppins.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col font-sans" suppressHydrationWarning>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          {dict.skipLink}
        </a>
        <SiteHeader />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
