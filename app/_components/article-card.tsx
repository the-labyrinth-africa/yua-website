import Image from "next/image";
import Link from "next/link";
import type { ArticleText } from "../_i18n/blog/types";
import { localizedHref, type Locale } from "../_i18n/config";
import { blogImage, blogImageSize, type BlogSlug, readingMinutes } from "../_lib/blog";

export function TagList({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Carte d'un article, entièrement cliquable par le lien de son titre ; `featured` : en largeur, pour l'article mis en avant. */
export function ArticleCard({
  slug,
  article,
  locale,
  minutes,
  featured = false,
  heading: Heading = "h2",
}: {
  slug: BlogSlug;
  article: ArticleText;
  locale: Locale;
  minutes: string;
  featured?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors focus-within:border-strong hover:border-strong ${featured ? "lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center" : ""}`}
    >
      <Image
        src={blogImage(slug)}
        alt={article.imageAlt}
        {...blogImageSize}
        sizes={featured ? "(min-width: 1024px) 600px, 100vw" : "(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw"}
        preload={featured}
        className={`w-full object-cover ${featured ? "h-full" : "aspect-[40/21]"}`}
      />
      <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-10" : "p-6"}`}>
        <p className="text-xs text-muted">
          <span className="font-bold uppercase tracking-[0.08em] text-sun-ink">{article.category}</span> · {readingMinutes(article)} {minutes}
        </p>
        <Heading className={`mt-3 font-display font-bold leading-snug ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>
          <Link href={localizedHref(locale, `/blog/${slug}`)} className="outline-none after:absolute after:inset-0">
            {article.title}
          </Link>
        </Heading>
        <p className="mt-3 text-sm leading-relaxed text-muted">{article.description}</p>
        <TagList tags={featured ? article.tags : article.tags.slice(0, 3)} className="mt-auto pt-5" />
      </div>
    </article>
  );
}
