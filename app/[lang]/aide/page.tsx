import { ArrowRight, Banknote, CircleQuestionMark, HandCoins, KeyRound, Mail, MessageCircle, Repeat, Rocket, Users } from "lucide-react";
import type { Metadata } from "next";
import { FaqBrowser } from "../../_components/faq-browser";
import { JsonLd } from "../../_components/json-ld";
import { IconBadge, PageHero, Tag } from "../../_components/ui";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";
import { site } from "../../_lib/site";
import { faqGraph } from "../../_lib/structured-data";

const categoryIcons = {
  demarrer: Rocket,
  cotisations: HandCoins,
  retraits: Banknote,
  tontines: Repeat,
  organisations: Users,
  compte: KeyRound,
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const { help } = await getDictionary();
  return pageMetadata("/aide", help.metaTitle, help.metaDescription);
}

export default async function HelpPage() {
  const { help: t } = await getDictionary();
  return (
    <>
      <JsonLd data={faqGraph(t.categories.flatMap((category) => category.entries))} />
      <PageHero tag={<Tag icon={CircleQuestionMark}>{t.tag}</Tag>} title={t.title} center>
        {t.intro}
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <h2 className="sr-only">{t.themes}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.categories.map((category) => (
            <a key={category.id} href={`#${category.id}`} className="group flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors hover:border-strong">
              <IconBadge icon={categoryIcons[category.id as keyof typeof categoryIcons] ?? Rocket} tone="soft" />
              <span className="mt-4 font-display text-lg font-bold">{category.title}</span>
              <span className="mt-1 text-sm text-muted">{category.summary}</span>
              <span className="mt-4 flex items-center justify-between text-xs font-semibold">
                {category.entries.length} {t.questions}
                <ArrowRight aria-hidden size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-canvas">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.08em] text-sun-ink">{t.faqEyebrow}</p>
          <h2 className="mb-8 mt-2 text-center font-display text-3xl font-bold">{t.faqTitle}</h2>
          <FaqBrowser
            categories={t.categories}
            t={{ searchLabel: t.searchLabel, searchPlaceholder: t.searchPlaceholder, searchEmpty: t.searchEmpty }}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-8">
        <div className="flex flex-col gap-8 rounded-3xl bg-ink p-8 text-white dark:ring-1 dark:ring-white/10 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="rounded-full bg-sun px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink">{t.supportBadge}</span>
            <h2 className="mt-4 font-display text-3xl font-black">{t.supportTitle}</h2>
            <p className="mt-2 max-w-xl text-white/75">{t.supportText}</p>
          </div>
          <div className="flex flex-col gap-3">
            {/* Vert du thème clair dans les deux thèmes : le `verified` sombre est trop pâle sous un texte blanc. */}
            <a
              href={site.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00a884] px-6 py-3 font-semibold text-white"
            >
              <MessageCircle aria-hidden size={18} /> {t.whatsapp}
            </a>
            <a href={`mailto:${site.supportEmail}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-ink">
              <Mail aria-hidden size={18} /> {site.supportEmail}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
