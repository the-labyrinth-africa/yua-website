import {
  ArrowRight,
  Banknote,
  BellRing,
  Building,
  HandCoins,
  KeyRound,
  MessagesSquare,
  Repeat,
  Search,
  ShieldCheck,
  Smartphone,
  UserPlus,
  Users,
  Vote,
  WifiOff,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "../_components/article-card";
import { DepositSimulator } from "../_components/deposit-simulator";
import { JsonLd } from "../_components/json-ld";
import { PhonePreview } from "../_components/phone-preview";
import { Card, Eyebrow, IconBadge, SectionTitle, StatusBadge, StoreBadges, Tag } from "../_components/ui";
import { getArticles } from "../_i18n/blog/articles";
import { localizedHref } from "../_i18n/config";
import { getDictionary } from "../_i18n/dictionaries";
import { pageMetadata } from "../_i18n/metadata";
import { blogSlugs } from "../_lib/blog";
import { siteGraph } from "../_lib/structured-data";

// Icônes et teintes des cartes, dans l'ordre des textes du dictionnaire.
const featureIcons = [
  { icon: MessagesSquare, tone: "sun" },
  { icon: Repeat, tone: "verified" },
  { icon: Building, tone: "ink" },
  { icon: Vote, tone: "bogolan" },
  { icon: KeyRound, tone: "sun" },
  { icon: UserPlus, tone: "soft" },
] as const;
const extraIcons = [Search, BellRing, WifiOff] as const;
const caseIcons = [Repeat, HandCoins, Users] as const;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return pageMetadata("/", undefined, dict.meta.description);
}

export default async function Home() {
  const [dict, articles] = await Promise.all([getDictionary(), getArticles()]);
  const t = dict.home;
  const href = (path: string) => localizedHref(dict.locale, path);

  return (
    <>
      <JsonLd data={siteGraph(dict)} />
      {/* Accueil */}
      <section className="motif overflow-hidden bg-sun text-ink">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:py-8">
          <div>
            <Tag>{t.hero.tag}</Tag>
            <h1 className="mt-5 font-display text-5xl font-black uppercase leading-[0.98] tracking-tight sm:text-6xl">{t.hero.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-ink/80">{t.hero.text}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#telecharger" className="press inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white">
                {t.hero.download}
                <ArrowRight aria-hidden size={18} />
              </Link>
              <Link href="#fonctionnalites" className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white px-6 py-3.5 font-semibold">
                {t.hero.discover}
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink/75">
              <li className="flex items-center gap-2">
                <Smartphone aria-hidden size={16} /> {t.hero.sms}
              </li>
              <li className="flex items-center gap-2">
                <Banknote aria-hidden size={16} /> {t.hero.mobileMoney}
              </li>
            </ul>
          </div>
          <PhonePreview t={t.phone} validated={dict.status.success} />
        </div>
      </section>

      {/* Fonctionnalités */}
      <section id="fonctionnalites" className="scroll-mt-20 border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <Eyebrow>{t.features.eyebrow}</Eyebrow>
          <SectionTitle className="mt-2 max-w-3xl">{t.features.title}</SectionTitle>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.features.items.map((feature, index) => (
              <Card key={feature.title} className="bg-canvas/60">
                <IconBadge icon={featureIcons[index].icon} tone={featureIcons[index].tone} />
                <h3 className="mt-5 font-display text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.text}</p>
              </Card>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {t.features.extras.map((text, index) => {
              const Icon = extraIcons[index];
              return (
                <li key={text} className="flex items-start gap-3 rounded-2xl border border-line px-4 py-3 text-sm">
                  <Icon aria-hidden size={18} className="mt-0.5 shrink-0 text-sun-ink" />
                  {text}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Cas d'usage */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <Eyebrow>{t.cases.eyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{t.cases.title}</SectionTitle>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {t.cases.items.map((collective, index) => (
              <Card key={collective.title}>
                <div className="flex items-center gap-3">
                  <IconBadge icon={caseIcons[index]} />
                  <h3 className="font-display text-xl font-bold">{collective.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{collective.text}</p>
              </Card>
            ))}
          </div>
          <Link href={href("/securite")} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sun-ink hover:underline">
            <ShieldCheck aria-hidden size={18} /> {t.cases.securityLink}
          </Link>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="bg-bogolan text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-sun">{t.steps.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">{t.steps.title}</h2>
          <ol className="mt-10 grid gap-5 lg:grid-cols-3">
            {t.steps.items.map((step, index) => (
              <li key={step.title} className="rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sun font-display text-lg font-black text-ink">{index + 1}</span>
                <h3 className="mt-5 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-white/75">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-white/75">
            {t.steps.helpPrefix}{" "}
            <Link href={href("/tutoriels")} className="font-semibold text-sun underline-offset-4 hover:underline">
              {t.steps.helpLink}
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Tarifs */}
      <section id="tarifs" className="scroll-mt-20 bg-canvas">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <Eyebrow>{t.fees.eyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{t.fees.title}</SectionTitle>
          <p className="mt-3 max-w-2xl text-muted">{t.fees.text}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            <DepositSimulator t={t.simulator} numberLocale={dict.numberLocale} />
            <div className="grid gap-6">
              <Card>
                <Eyebrow>{t.fees.withdrawalsEyebrow}</Eyebrow>
                <h3 className="mt-2 font-display text-xl font-bold">{t.fees.withdrawalsTitle}</h3>
                <p className="mt-2 text-sm text-muted">{t.fees.withdrawalsText}</p>
              </Card>
              <Card>
                <Eyebrow>{t.fees.statusesEyebrow}</Eyebrow>
                <h3 className="mt-2 font-display text-xl font-bold">{t.fees.statusesTitle}</h3>
                <p className="mt-2 text-sm text-muted">{t.fees.statusesText}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <StatusBadge status="SUCCESS" label={dict.status.success} />
                  <StatusBadge status="PENDING" label={dict.status.pending} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <Eyebrow>{dict.blog.homeEyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{dict.blog.homeTitle}</SectionTitle>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogSlugs.slice(0, 3).map((slug) => (
              <ArticleCard key={slug} slug={slug} article={articles[slug]} locale={dict.locale} minutes={dict.blog.minutes} heading="h3" />
            ))}
          </div>
          <Link href={href("/blog")} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sun-ink hover:underline">
            {dict.blog.homeLink} <ArrowRight aria-hidden size={16} />
          </Link>
        </div>
      </section>

      {/* Téléchargement */}
      <section id="telecharger" className="scroll-mt-20 bg-ink text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-4xl font-black sm:text-5xl">{t.download.title}</h2>
            <p className="mt-4 max-w-xl text-white/75">{t.download.text}</p>
            <div className="mt-8">
              <StoreBadges text={dict.stores} dark />
            </div>
          </div>
          <div className="motif rounded-3xl bg-sun p-8 text-ink">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em]">{t.download.questionEyebrow}</p>
            <p className="mt-2 font-display text-2xl font-bold">{t.download.questionTitle}</p>
            <Link href={href("/a-propos#contact")} className="press mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white">
              {t.download.contact} <ArrowRight aria-hidden size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
