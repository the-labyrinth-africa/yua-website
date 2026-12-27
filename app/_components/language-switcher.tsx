"use client";

import { usePathname } from "next/navigation";
import { locales, type Locale } from "../_i18n/config";

const labels: Record<Locale, { short: string; name: string }> = {
  fr: { short: "FR", name: "Français" },
  en: { short: "EN", name: "English" },
};

/**
 * Sélecteur FR / EN : ouvre la même page dans l'autre langue, sans rien retenir — une adresse sans langue suit toujours la langue du
 * navigateur.
 */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.replace(/^\/(fr|en)(?=\/|$)/, "");

  return (
    <div role="group" aria-label={label} className="flex items-center rounded-full border border-line p-0.5 text-xs font-semibold">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <a
            key={locale}
            href={`/${locale}${rest}`}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "true" : undefined}
            title={labels[locale].name}
            className={`rounded-full px-2.5 py-1.5 transition-colors ${active ? "bg-ink text-white dark:bg-sun dark:text-ink" : "text-text/70 hover:text-strong"}`}
          >
            {labels[locale].short}
          </a>
        );
      })}
    </div>
  );
}
