import { cacheLife } from "next/cache";
import Link from "next/link";
import { localizedHref } from "../_i18n/config";
import { getDictionary, getLocale } from "../_i18n/dictionaries";
import { site } from "../_lib/site";

/** Année du copyright, lue au rendu mis en cache (jamais `new Date()` directement : Cache Components l'interdit au prérendu). */
async function copyrightYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const [locale, dict, year] = await Promise.all([getLocale(), getDictionary(), copyrightYear()]);
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3 sm:px-8">
        {dict.footer.columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={localizedHref(locale, link.href)} className="text-text/80 transition-colors hover:text-strong">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-line px-4 py-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {year} {site.publisher}. {dict.footer.rights}
        </p>
        <p>{dict.footer.tagline}</p>
      </div>
    </footer>
  );
}
