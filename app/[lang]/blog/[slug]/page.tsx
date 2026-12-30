import { Check, ChevronDown, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBlockView } from "../../../_components/article-body";
import { ArticleCard, TagList } from "../../../_components/article-card";
import { JsonLd } from "../../../_components/json-ld";
import { StoreBadges } from "../../../_components/ui";
import { getArticles } from "../../../_i18n/blog/articles";
import { localizedHref } from "../../../_i18n/config";
import { getDictionary } from "../../../_i18n/dictionaries";
import { pageMetadata } from "../../../_i18n/metadata";
import { blogImage, blogImageSize, blogInfo, blogSlugs, formatDate, isBlogSlug, readingMinutes } from "../../../_lib/blog";
import { articleGraph } from "../../../_lib/structured-data";

/** Tous les articles sont prérendus, dans les deux langues ; une autre adresse mène à la page introuvable. */
export function generateStaticParams() {
  return blogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isBlogSlug(slug)) notFound();
  const article = (await getArticles())[slug];
  return pageMetadata(`/blog/${slug}`, article.metaTitle, article.description, {
    keywords: article.keywords,
    image: { url: blogImage(slug), alt: article.imageAlt },
    article: { published: blogInfo[slug].published, updated: blogInfo[slug].updated, section: article.category, tags: article.tags },
  });
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { slug } = await params;
  if (!isBlogSlug(slug)) notFound();
  const [dict, articles] = await Promise.all([getDictionary(), getArticles()]);
  const t = dict.blog;
  const { locale } = dict;
  const article = articles[slug];
  const info = blogInfo[slug];

  return (
    <>
      <JsonLd data={articleGraph(dict, slug, article)} />
      <article>
        <header className="motif bg-sun text-ink">
          <div className="mx-auto max-w-4xl px-4 pb-36 pt-10 sm:px-8 sm:pb-56 sm:pt-14">
            <nav aria-label={t.breadcrumb}>
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                <li>
                  <Link href={`/${locale}`} className="underline-offset-4 hover:underline">
                    {t.home}
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight aria-hidden size={14} />
                  <Link href={localizedHref(locale, "/blog")} className="underline-offset-4 hover:underline">
                    {t.title}
                  </Link>
                </li>
                <li className="flex items-center gap-1.5 text-ink/70">
                  <ChevronRight aria-hidden size={14} />
                  {article.category}
                </li>
              </ol>
            </nav>
            <h1 className="mt-6 font-display text-3xl font-black leading-[1.1] tracking-tight sm:text-5xl">{article.title}</h1>
            <p className="mt-6 text-sm font-medium text-ink/75">
              {t.author} · <time dateTime={info.published}>{formatDate(info.published, locale)}</time>
              {info.updated !== info.published ? (
                <>
                  {" "}
                  · {t.updated} <time dateTime={info.updated}>{formatDate(info.updated, locale)}</time>
                </>
              ) : null}{" "}
              · {readingMinutes(article)} {t.minutes}
            </p>
          </div>
        </header>

        <div className="mx-auto -mt-28 max-w-4xl px-4 sm:-mt-44 sm:px-8">
          <Image
            src={blogImage(slug)}
            alt={article.imageAlt}
            {...blogImageSize}
            preload
            sizes="(min-width: 896px) 832px, 100vw"
            className="relative w-full rounded-3xl border-4 border-card bg-card shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
          />
        </div>

        <div className="mx-auto max-w-3xl px-4 py-14 text-[17px] leading-relaxed text-text/85 sm:px-8">
          <p className="font-display text-2xl font-bold leading-snug text-strong sm:text-3xl">{article.hook}</p>
          <TagList tags={article.tags} className="mt-8" />

          <div className="mt-10 rounded-2xl border border-line bg-card p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-strong">{t.takeaways}</h2>
            <ul className="mt-4 space-y-3 text-base">
              {article.takeaways.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-sun-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <details className="mt-4 rounded-2xl border border-line bg-card text-base">
            <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 font-semibold text-strong sm:px-8">
              {t.toc}
              <ChevronDown aria-hidden size={20} className="chevron shrink-0 transition-transform" />
            </summary>
            <nav aria-label={t.toc}>
              <ol className="space-y-2.5 px-6 pb-6 sm:px-8">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="underline-offset-4 hover:underline">
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>

          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-14 scroll-mt-24 space-y-5">
              <h2 className="font-display text-2xl font-bold leading-tight text-strong sm:text-3xl">{section.title}</h2>
              {section.blocks.map((block, index) => (
                <ArticleBlockView key={index} block={block} locale={locale} />
              ))}
            </section>
          ))}

          <section id="faq" className="mt-14 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold text-strong sm:text-3xl">{t.faq}</h2>
            <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card px-6 sm:px-8">
              {article.faq.map((entry) => (
                <div key={entry.question} className="py-6">
                  <dt className="font-semibold text-strong">{entry.question}</dt>
                  <dd className="mt-2 text-base">{entry.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <aside className="mt-14 rounded-3xl bg-ink p-8 text-white dark:ring-1 dark:ring-white/10 sm:p-10">
            <h2 className="font-display text-3xl font-black leading-tight">{article.cta.title}</h2>
            <p className="mb-7 mt-3 text-base text-white/75">{article.cta.text}</p>
            <StoreBadges text={dict.stores} dark />
          </aside>
        </div>
      </article>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 className="font-display text-3xl font-bold">{t.related}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {info.related.map((related) => (
              <ArticleCard key={related} slug={related} article={articles[related]} locale={locale} minutes={t.minutes} heading="h3" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
