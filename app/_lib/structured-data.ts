import type { Dictionary } from "../_i18n/fr";
import type { ArticleText } from "../_i18n/blog/types";
import type { FaqEntry } from "../_i18n/types";
import { blogImage, blogImageSize, blogInfo, type BlogSlug, wordCount } from "./blog";
import { site } from "./site";

/*
 * Données structurées schema.org (JSON-LD), lues par les moteurs de recherche : elles décrivent seulement ce que la page montre déjà,
 * jamais de note, d'avis ni de chiffre inventé.
 */
const organizationId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;
const appId = `${site.url}/#app`;

export const brandNames = ["Yua app", "Application Yua", "Yua App"];

/** Marque, site et application : le socle qui relie « Yua » et « Yua app » à ce site, sur la page d'accueil. */
export function siteGraph(dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: site.name,
        alternateName: brandNames,
        legalName: site.company.name,
        url: site.url,
        logo: `${site.url}/brand/yua-logo.png`,
        email: site.supportEmail,
        telephone: site.supportPhone,
        contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail, telephone: site.supportPhone, availableLanguage: ["fr", "en"] },
        sameAs: [site.appStoreUrl, site.googlePlayUrl],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: site.name,
        alternateName: brandNames,
        url: site.url,
        inLanguage: ["fr", "en"],
        publisher: { "@id": organizationId },
      },
      {
        "@type": "MobileApplication",
        "@id": appId,
        name: site.name,
        alternateName: brandNames,
        description: dict.meta.description,
        url: `${site.url}/${dict.locale}`,
        image: `${site.url}${blogImage("yua-app-presentation")}`,
        operatingSystem: "iOS, Android",
        applicationCategory: "FinanceApplication",
        inLanguage: ["fr", "en"],
        installUrl: [site.appStoreUrl, site.googlePlayUrl],
        offers: { "@type": "Offer", price: "0", priceCurrency: "XOF" },
        publisher: { "@id": organizationId },
      },
    ],
  };
}

function faqPage(entries: FaqEntry[]) {
  return {
    "@type": "FAQPage",
    mainEntity: entries.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
}

export function faqGraph(entries: FaqEntry[]) {
  return { "@context": "https://schema.org", ...faqPage(entries) };
}

const publisher = { "@type": "Organization", "@id": organizationId, name: site.name, url: site.url, logo: `${site.url}/brand/yua-logo.png` };

function breadcrumb(items: { name: string; url: string }[]) {
  return { "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })) };
}

export function blogGraph(dict: Dictionary, articles: { slug: BlogSlug; article: ArticleText }[]) {
  const home = `${site.url}/${dict.locale}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${home}/blog#blog`,
        name: dict.blog.metaTitle,
        description: dict.blog.metaDescription,
        url: `${home}/blog`,
        inLanguage: dict.locale,
        publisher,
        blogPost: articles.map(({ slug, article }) => ({
          "@type": "BlogPosting",
          headline: article.title,
          url: `${home}/blog/${slug}`,
          image: `${site.url}${blogImage(slug)}`,
          datePublished: blogInfo[slug].published,
          dateModified: blogInfo[slug].updated,
          author: publisher,
        })),
      },
      breadcrumb([
        { name: dict.blog.home, url: home },
        { name: dict.blog.title, url: `${home}/blog` },
      ]),
    ],
  };
}

export function articleGraph(dict: Dictionary, slug: BlogSlug, article: ArticleText) {
  const home = `${site.url}/${dict.locale}`;
  const url = `${home}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: article.title,
        description: article.description,
        image: { "@type": "ImageObject", url: `${site.url}${blogImage(slug)}`, ...blogImageSize },
        datePublished: blogInfo[slug].published,
        dateModified: blogInfo[slug].updated,
        inLanguage: dict.locale,
        articleSection: article.category,
        keywords: [...new Set([...article.tags, ...article.keywords])].join(", "),
        wordCount: wordCount(article),
        author: publisher,
        publisher,
        isPartOf: { "@id": `${home}/blog#blog` },
        about: { "@type": "MobileApplication", "@id": appId, name: site.name },
      },
      breadcrumb([
        { name: dict.blog.home, url: home },
        { name: dict.blog.title, url: `${home}/blog` },
        { name: article.title, url },
      ]),
      faqPage(article.faq),
    ],
  };
}
