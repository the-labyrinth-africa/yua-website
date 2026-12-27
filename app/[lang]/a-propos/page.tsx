import { Eye, Globe, Mail, MessageCircle, Phone, Scale, ShieldCheck, Smartphone } from "lucide-react";
import type { Metadata } from "next";
import { Card, Eyebrow, IconBadge, PageHero, SectionTitle, Tag } from "../../_components/ui";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";
import { site } from "../../_lib/site";

const valueIcons = [
  { icon: Eye, tone: "sun" },
  { icon: Scale, tone: "bogolan" },
  { icon: ShieldCheck, tone: "verified" },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const { about } = await getDictionary();
  return pageMetadata("/a-propos", about.metaTitle, about.metaDescription);
}

export default async function AboutPage() {
  const { about: t } = await getDictionary();
  const channels = [
    { icon: MessageCircle, label: t.channels.whatsapp, value: site.supportPhoneLabel, href: site.whatsAppUrl, external: true, tone: "verified" },
    { icon: Phone, label: t.channels.phone, value: site.supportPhoneLabel, href: `tel:${site.supportPhone}`, external: false, tone: "soft" },
    { icon: Mail, label: t.channels.email, value: site.supportEmail, href: `mailto:${site.supportEmail}`, external: false, tone: "soft" },
    { icon: Globe, label: t.channels.website, value: "yua-app.io", href: site.url, external: false, tone: "soft" },
  ] as const;

  return (
    <>
      <PageHero tag={<Tag>{t.tag}</Tag>} title={t.title}>
        {t.intro}
      </PageHero>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow>{t.whyEyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{t.whyTitle}</SectionTitle>
          <p className="mt-5 leading-relaxed text-muted">{t.whyText1}</p>
          <p className="mt-4 leading-relaxed text-muted">{t.whyText2}</p>
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-card p-4 text-sm">
            <Smartphone aria-hidden size={18} className="mt-0.5 shrink-0 text-verified" />
            {t.whyNote}
          </p>
        </div>
        <div className="motif flex aspect-[4/3] flex-col justify-end rounded-3xl bg-sun p-8 text-ink">
          <p className="font-display text-5xl font-black leading-none">Yua</p>
          <p className="mt-3 max-w-sm text-ink/80">{t.madeBy}</p>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
          <Eyebrow>{t.valuesEyebrow}</Eyebrow>
          <SectionTitle className="mt-2">{t.valuesTitle}</SectionTitle>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {t.values.map((value, index) => (
              <Card key={value.title} className="bg-canvas/60">
                <IconBadge icon={valueIcons[index].icon} tone={valueIcons[index].tone} />
                <h3 className="mt-5 font-display text-xl font-bold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.text}</p>
                <p className="mt-5 text-xs font-semibold text-sun-ink">● {value.tag}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-8">
        <Eyebrow>{t.contactEyebrow}</Eyebrow>
        <SectionTitle className="mt-2">{t.contactTitle}</SectionTitle>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl bg-ink p-8 text-white dark:ring-1 dark:ring-white/10">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-sun">{t.inAppEyebrow}</p>
            <h3 className="mt-2 font-display text-2xl font-bold">{t.inAppTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {t.inAppItems.map((item) => (
                <li key={item.path}>
                  <strong className="text-white">{item.path}</strong>
                  {item.text ? `${t.colon}${item.text}` : null}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/60">{t.inAppNote}</p>
          </div>
          <ul className="space-y-3">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-card p-4 transition-colors hover:border-strong"
                >
                  <IconBadge icon={channel.icon} tone={channel.tone} />
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.08em] text-muted">{channel.label}</span>
                    <span className="block font-semibold">{channel.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
