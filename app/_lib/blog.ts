import type { Locale } from "../_i18n/config";
import type { ArticleText } from "../_i18n/blog/types";

/** Articles du blog, dans l'ordre d'affichage ; le premier est mis en avant. L'adresse est la même dans les deux langues. */
export const blogSlugs = [
  "yua-app-presentation",
  "comment-fonctionne-une-tontine",
  "application-tontine-en-ligne",
  "cotisations-association",
  "ordre-beneficiaires-tontine",
  "creer-mutuelle-entraide",
  "cotiser-mobile-money-wave",
  "regles-tontine-sans-dispute",
  "role-tresorier-association",
  "epargne-collective-projet",
] as const;
export type BlogSlug = (typeof blogSlugs)[number];

interface ArticleInfo {
  /** Dates réelles (AAAA-MM-JJ) : `updated` ne change que si le contenu change vraiment. */
  published: string;
  updated: string;
  related: [BlogSlug, BlogSlug, BlogSlug];
}

const firstEdition = { published: "2026-12-30", updated: "2026-12-30" };

export const blogInfo: Record<BlogSlug, ArticleInfo> = {
  "yua-app-presentation": { ...firstEdition, related: ["application-tontine-en-ligne", "cotisations-association", "cotiser-mobile-money-wave"] },
  "comment-fonctionne-une-tontine": { ...firstEdition, related: ["ordre-beneficiaires-tontine", "regles-tontine-sans-dispute", "application-tontine-en-ligne"] },
  "application-tontine-en-ligne": { ...firstEdition, related: ["comment-fonctionne-une-tontine", "yua-app-presentation", "cotiser-mobile-money-wave"] },
  "cotisations-association": { ...firstEdition, related: ["role-tresorier-association", "creer-mutuelle-entraide", "cotiser-mobile-money-wave"] },
  "ordre-beneficiaires-tontine": { ...firstEdition, related: ["comment-fonctionne-une-tontine", "regles-tontine-sans-dispute", "epargne-collective-projet"] },
  "creer-mutuelle-entraide": { ...firstEdition, related: ["cotisations-association", "role-tresorier-association", "epargne-collective-projet"] },
  "cotiser-mobile-money-wave": { ...firstEdition, related: ["yua-app-presentation", "application-tontine-en-ligne", "cotisations-association"] },
  "regles-tontine-sans-dispute": { ...firstEdition, related: ["ordre-beneficiaires-tontine", "comment-fonctionne-une-tontine", "application-tontine-en-ligne"] },
  "role-tresorier-association": { ...firstEdition, related: ["cotisations-association", "creer-mutuelle-entraide", "yua-app-presentation"] },
  "epargne-collective-projet": { ...firstEdition, related: ["comment-fonctionne-une-tontine", "creer-mutuelle-entraide", "ordre-beneficiaires-tontine"] },
};

/** Illustrations `public/blog/<adresse>.jpg`, sans texte (communes aux deux langues), au format des aperçus de partage. */
export const blogImageSize = { width: 1600, height: 840 };

export function blogImage(slug: BlogSlug): string {
  return `/blog/${slug}.jpg`;
}

export function isBlogSlug(value: string): value is BlogSlug {
  return (blogSlugs as readonly string[]).includes(value);
}

/** « 30 décembre 2026 » : date du calendrier, sans décalage de fuseau. */
export function formatDate(date: string, locale: Locale): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", { dateStyle: "long", timeZone: "UTC" });
}

/** Nombre de mots d'un article, pour la durée de lecture et les données structurées. */
export function wordCount(article: ArticleText): number {
  const { description, takeaways, sections, faq } = article;
  return JSON.stringify([description, takeaways, sections.map(({ title, blocks }) => [title, blocks]), faq])
    .replace(/\]\([^)]*\)/g, " ")
    .split(/[^\p{L}\p{N}'’-]+/u)
    .filter(Boolean).length;
}

export function readingMinutes(article: ArticleText): number {
  return Math.max(1, Math.round(wordCount(article) / 200));
}
