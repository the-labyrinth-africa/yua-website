import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./fr";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  fr: () => import("./fr").then((module) => module.fr),
  en: () => import("./en").then((module) => module.en),
};

/** Langue de la page en cours, lue sur le segment `[lang]` (`next/root-params`) ; langue inconnue → page introuvable. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Dictionnaire de la langue de la page en cours. */
export async function getDictionary(): Promise<Dictionary> {
  return dictionaryOf(await getLocale());
}

/** Dictionnaire d'une langue donnée, là où `next/root-params` n'est pas disponible (Route Handlers). */
export function dictionaryOf(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
