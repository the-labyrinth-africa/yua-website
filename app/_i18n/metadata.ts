import type { Metadata } from "next";
import { locales } from "./config";
import { getLocale } from "./dictionaries";

/**
 * Métadonnées d'une page : titre, description, adresse canonique dans la langue de la page et ses équivalents dans les autres
 * langues (`hreflang`), pour que les moteurs de recherche proposent la bonne langue.
 */
export async function pageMetadata(path: string, title: string | undefined, description: string): Promise<Metadata> {
  const locale = await getLocale();
  const suffix = path === "/" ? "" : path;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: `/${locale}${suffix}`,
      languages: Object.fromEntries([...locales.map((l) => [l, `/${l}${suffix}`]), ["x-default", `/fr${suffix}`]]),
    },
  };
}
