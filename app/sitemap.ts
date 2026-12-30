import type { MetadataRoute } from "next";
import { locales } from "./_i18n/config";
import { languageAlternates } from "./_i18n/metadata";
import { blogImage, blogInfo, blogSlugs } from "./_lib/blog";
import { site } from "./_lib/site";

const pages = ["/", "/blog", "/securite", "/tutoriels", "/aide", "/a-propos", "/telecharger", "/terms", "/privacy", "/mentions-legales"];

/** Plan du site : chaque page et chaque article dans les deux langues. `lastModified` seulement quand la date est réellement connue. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = [
    ...pages.map((path) => ({ path, extra: {} })),
    ...blogSlugs.map((slug) => ({
      path: `/blog/${slug}`,
      extra: { lastModified: blogInfo[slug].updated, images: [`${site.url}${blogImage(slug)}`] },
    })),
  ];
  return entries.flatMap(({ path, extra }) => {
    const languages = languageAlternates(path, site.url);
    return locales.map((locale) => ({ url: languages[locale], alternates: { languages }, ...extra }));
  });
}
