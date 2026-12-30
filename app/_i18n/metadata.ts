import type { Metadata } from "next";
import { blogImage, blogImageSize } from "../_lib/blog";
import { locales, type Locale } from "./config";
import { getDictionary } from "./dictionaries";

/** Image de partage des pages qui n'en ont pas : l'illustration de présentation de Yua. */
const defaultImage = blogImage("yua-app-presentation");

/** Adresses d'une page dans chaque langue (`hreflang`), le français par défaut ; `base` pour des adresses complètes (plan du site). */
export function languageAlternates(path: string, base = ""): Record<Locale | "x-default", string> {
  const suffix = path === "/" ? "" : path;
  const [fr, en] = locales.map((locale) => `${base}/${locale}${suffix}`);
  return { fr, en, "x-default": fr };
}

interface PageExtras {
  image?: { url: string; alt: string };
  keywords?: string[];
  article?: { published: string; updated: string; section: string; tags: string[] };
}

/**
 * Métadonnées d'une page : titre, description, adresse canonique dans la langue de la page et ses équivalents dans les autres
 * langues (`hreflang`), pour que les moteurs de recherche proposent la bonne langue, et aperçu de partage (WhatsApp, Facebook, X…).
 * Next.js remplace `openGraph` en bloc d'un niveau à l'autre : il est donc toujours complet ici.
 */
export async function pageMetadata(path: string, title: string | undefined, description: string, extras: PageExtras = {}): Promise<Metadata> {
  const dict = await getDictionary();
  const { image, keywords, article } = extras;
  const languages = languageAlternates(path);
  const canonical = languages[dict.locale];
  const shareTitle = title ?? dict.meta.title;
  const images = [{ url: image?.url ?? defaultImage, alt: image?.alt ?? dict.meta.imageAlt, ...blogImageSize }];
  const shared = { title: shareTitle, description, url: canonical, siteName: "Yua", locale: dict.meta.ogLocale, alternateLocale: dict.meta.ogAlternateLocale, images };
  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical, languages, types: { "application/rss+xml": [{ url: `/${dict.locale}/blog/rss.xml`, title: dict.blog.metaTitle }] } },
    openGraph: article
      ? { ...shared, type: "article", publishedTime: article.published, modifiedTime: article.updated, section: article.section, tags: article.tags }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}
