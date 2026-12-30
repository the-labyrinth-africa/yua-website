import type { BlogSlug } from "../../_lib/blog";
import type { Locale } from "../config";
import { getLocale } from "../dictionaries";
import type { ArticleText } from "./types";

/** Articles du blog dans la langue de la page en cours. */
export async function getArticles(): Promise<Record<BlogSlug, ArticleText>> {
  return articlesOf(await getLocale());
}

/** Articles d'une langue donnée, là où `next/root-params` n'est pas disponible (Route Handlers). */
export async function articlesOf(locale: Locale): Promise<Record<BlogSlug, ArticleText>> {
  return locale === "fr" ? (await import("./fr")).articlesFr : (await import("./en")).articlesEn;
}
