import { articlesOf } from "../../../_i18n/blog/articles";
import { hasLocale, locales } from "../../../_i18n/config";
import { dictionaryOf } from "../../../_i18n/dictionaries";
import { blogInfo, blogSlugs } from "../../../_lib/blog";
import { site } from "../../../_lib/site";

const escapeXml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Flux RSS du blog, dans la langue de l'adresse : agrégateurs et moteurs y découvrent les nouveaux articles. */
export async function GET(_request: Request, { params }: RouteContext<"/[lang]/blog/rss.xml">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return new Response(null, { status: 404 });
  const [dict, articles] = await Promise.all([dictionaryOf(lang), articlesOf(lang)]);
  const blogUrl = `${site.url}/${dict.locale}/blog`;
  const items = blogSlugs.map((slug) => {
    const article = articles[slug];
    const url = `${blogUrl}/${slug}`;
    const date = new Date(`${blogInfo[slug].published}T00:00:00Z`).toUTCString();
    return `<item><title>${escapeXml(article.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${date}</pubDate><description>${escapeXml(article.description)}</description></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${escapeXml(dict.blog.metaTitle)}</title><link>${blogUrl}</link><atom:link href="${blogUrl}/rss.xml" rel="self" type="application/rss+xml"/><description>${escapeXml(dict.blog.metaDescription)}</description><language>${dict.locale}</language>${items.join("")}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
