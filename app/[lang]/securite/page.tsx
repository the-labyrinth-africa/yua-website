import { ArrowRight, BadgeCheck, Eye, FingerprintPattern, KeyRound, Lock, MessageCircle, ReceiptText, ShieldCheck, Smartphone, Users, Vote } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Card, Eyebrow, IconBadge, PageHero, SectionTitle, StatusBadge, Tag } from "../../_components/ui";
import { localizedHref } from "../../_i18n/config";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";

const protectionIcons = [Smartphone, KeyRound, FingerprintPattern] as const;

export async function generateMetadata(): Promise<Metadata> {
  const { security } = await getDictionary();
  return pageMetadata("/securite", security.metaTitle, security.metaDescription);
}

export default async function SecurityPage() {
  const dict = await getDictionary();
  const t = dict.security;
  return (
    <>
      <PageHero tag={<Tag icon={ShieldCheck}>{t.tag}</Tag>} title={t.title}>
        {t.intro}
      </PageHero>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
        <Eyebrow>{t.traceEyebrow}</Eyebrow>
        <SectionTitle className="mt-2">{t.traceTitle}</SectionTitle>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Card>
            <IconBadge icon={ReceiptText} />
            <h3 className="mt-5 font-display text-xl font-bold">{t.journalTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.journalText}</p>
          </Card>
          <div className="rounded-2xl bg-ink p-6 text-white dark:ring-1 dark:ring-white/10">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sun text-ink">
              <Vote aria-hidden size={22} />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold">{t.withdrawalsTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{t.withdrawalsText}</p>
            <div className="mt-5 space-y-2 rounded-xl bg-white/[0.06] p-4 text-sm ring-1 ring-white/10">
              <p className="flex items-center justify-between gap-4">
                <span>{t.requestLabel}</span>
                <span className="text-xs font-semibold text-pending">{t.requestStatus}</span>
              </p>
              <p className="flex items-center justify-between gap-4">
                <span>{t.approvalLabel}</span>
                <span className="text-xs font-semibold text-verified">{t.approvalStatus}</span>
              </p>
            </div>
          </div>
          <Card>
            <IconBadge icon={Users} tone="bogolan" />
            <h3 className="mt-5 font-display text-xl font-bold">{t.rightsTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.rightsText}</p>
          </Card>
          <Card>
            <IconBadge icon={Eye} tone="soft" />
            <h3 className="mt-5 font-display text-xl font-bold">{t.statusesTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t.statusesText}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <StatusBadge status="SUCCESS" label={dict.status.success} />
              <StatusBadge status="PENDING" label={dict.status.pending} />
            </div>
          </Card>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>{t.accountEyebrow}</Eyebrow>
            <SectionTitle className="mt-2">{t.accountTitle}</SectionTitle>
            <p className="mt-4 text-muted">{t.accountText}</p>
            <p className="mt-4 flex items-start gap-3 rounded-2xl bg-canvas p-4 text-sm">
              <Lock aria-hidden size={18} className="mt-0.5 shrink-0 text-sun-ink" />
              {t.pinNote}
            </p>
          </div>
          <div className="space-y-4">
            {t.protections.map((item, index) => (
              <div key={item.title} className="flex gap-4 rounded-2xl border border-line p-5">
                <IconBadge icon={protectionIcons[index]} />
                <div>
                  <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
        <div className="flex flex-col gap-8 rounded-3xl bg-ink p-8 text-white dark:ring-1 dark:ring-white/10 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-sun">{t.alertEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-black sm:text-4xl">{t.alertTitle}</h2>
            <p className="mt-3 max-w-xl text-white/75">{t.alertText}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href={localizedHref(dict.locale, "/a-propos#contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-ink"
            >
              <MessageCircle aria-hidden size={18} /> {t.contactSupport}
            </Link>
            <Link
              href={localizedHref(dict.locale, "/privacy")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold"
            >
              <BadgeCheck aria-hidden size={18} /> {t.dataCommitments} <ArrowRight aria-hidden size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
