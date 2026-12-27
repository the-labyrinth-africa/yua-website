import { Download, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { localizedHref } from "../_i18n/config";
import { getDictionary, getLocale } from "../_i18n/dictionaries";
import { LanguageSwitcher } from "./language-switcher";

/** En-tête commun : logo, navigation (menu repliable sur mobile, sans JavaScript), langue et « Télécharger l'app ». */
export async function SiteHeader() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.header;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link href={`/${locale}`} className="flex items-center gap-2" aria-label={t.home}>
          <Image src="/brand/yua-logo.svg" alt="" width={32} height={32} priority />
          <span className="font-display text-2xl font-black tracking-tight">Yua</span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden items-center gap-7 text-sm font-medium md:flex">
          {dict.nav.map((item) => (
            <Link key={item.href} href={localizedHref(locale, item.href)} className="text-text/80 transition-colors hover:text-strong">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher current={locale} label={t.language} />
          <Link
            href={localizedHref(locale, "/#telecharger")}
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/85 dark:bg-sun dark:text-ink dark:hover:bg-sun/85 lg:inline-flex"
          >
            <Download aria-hidden size={16} />
            {t.download}
          </Link>
          <details className="relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line" aria-label={t.openMenu}>
              <Menu aria-hidden size={20} />
            </summary>
            <nav aria-label={t.mobileNav} className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-card p-2 shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
              {dict.nav.map((item) => (
                <Link key={item.href} href={localizedHref(locale, item.href)} className="block rounded-xl px-4 py-3 text-sm font-medium hover:bg-canvas">
                  {item.label}
                </Link>
              ))}
              <Link href={localizedHref(locale, "/#telecharger")} className="mt-1 block rounded-xl bg-sun px-4 py-3 text-sm font-semibold text-ink">
                {t.download}
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
