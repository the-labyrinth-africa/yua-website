import { Newspaper } from "lucide-react";
import type { Metadata } from "next";
import { ArticleCard } from "../../_components/article-card";
import { JsonLd } from "../../_components/json-ld";
import { PageHero, StoreBadges, Tag } from "../../_components/ui";
import { getArticles } from "../../_i18n/blog/articles";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";
import { blogSlugs } from "../../_lib/blog";
import { blogGraph } from "../../_lib/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  const { blog } = await getDictionary();
  return pageMetadata("/blog", blog.metaTitle, blog.metaDescription, { keywords: blog.keywords });
}

/** Liste des articles : le premier en largeur, les autres en grille. */
export default async function BlogPage() {
  const [dict, articles] = await Promise.all([getDictionary(), getArticles()]);
  const t = dict.blog;
  return (
    <>
      <JsonLd data={blogGraph(dict, blogSlugs.map((slug) => ({ slug, article: articles[slug] })))} />
      <PageHero tag={<Tag icon={Newspaper}>{t.tag}</Tag>} title={t.heading}>
        {t.intro}
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogSlugs.map((slug, index) => (
            <div key={slug} className={index === 0 ? "sm:col-span-2 lg:col-span-3" : "grid"}>
              <ArticleCard slug={slug} article={articles[slug]} locale={dict.locale} minutes={t.minutes} featured={index === 0} />
            </div>
          ))}
        </div>
      </section>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 className="font-display text-3xl font-black sm:text-4xl">{t.ctaTitle}</h2>
          <p className="mb-8 mt-3 max-w-xl text-white/75">{t.ctaText}</p>
          <StoreBadges text={dict.stores} dark />
        </div>
      </section>
    </>
  );
}
