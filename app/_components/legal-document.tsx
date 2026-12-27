import { FileText } from "lucide-react";
import type { ReactNode } from "react";
import type { LegalSection } from "../_i18n/types";
import type { Dictionary } from "../_i18n/fr";
import { PageHero, Tag } from "./ui";


/** Document légal : bandeau, sommaire collant sur grand écran, sections numérotées. */
export function LegalDocument({
  title,
  intro,
  sections,
  t,
}: {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  t: Dictionary["legal"];
}) {
  return (
    <>
      <PageHero tag={<Tag icon={FileText}>{t.tag}</Tag>} title={title}>
        <p>{intro}</p>
        <p className="mt-3 text-sm font-semibold">{t.updated}</p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[240px_1fr]">
        <nav aria-label={t.toc} className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-muted">{t.toc}</p>
          <ol className="mt-3 space-y-2 text-sm">
            {sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="flex gap-2 text-text/75 hover:text-strong">
                  <span className="w-6 shrink-0 font-display font-bold text-sun-ink">{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="space-y-10">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-24 rounded-2xl border border-line bg-card p-6 sm:p-8">
              <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold">
                <span className="text-sun-ink">{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              <div className="legal mt-4 space-y-3 text-[15px] leading-relaxed text-text/85">{section.body}</div>
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
