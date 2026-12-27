/**
 * Langues du site : français et anglais, comme les tutoriels du serveur (`languageOf` de `src/shared/kernel/tutorials.ts`). Par
 * défaut, la langue du navigateur (`Accept-Language`), français si le navigateur ne demande ni l'un ni l'autre.
 */
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export function hasLocale(value: string | undefined | null): value is Locale {
  return value === "fr" || value === "en";
}

/** Première langue prise en charge dans l'ordre de préférence d'`Accept-Language` (`fr-CI`, `en-US`… comptent), français à défaut. */
export function negotiateLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale;
  const ranges = acceptLanguage
    .split(",")
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return { primary: tag.trim().toLowerCase().split("-")[0], weight: Number.isFinite(weight) ? weight : 0, index };
    })
    .filter((range) => range.weight > 0)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);
  const match = ranges.find((range) => hasLocale(range.primary));
  return match && hasLocale(match.primary) ? match.primary : defaultLocale;
}

/** Adresse d'une page dans une langue : `/` → `/fr`, `/aide` → `/fr/aide`, `/#tarifs` → `/fr#tarifs`. */
export function localizedHref(locale: Locale, href: string): string {
  if (href === "/") return `/${locale}`;
  if (href.startsWith("/#")) return `/${locale}${href.slice(1)}`;
  return `/${locale}${href}`;
}
