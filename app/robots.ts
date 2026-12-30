import type { MetadataRoute } from "next";
import { site } from "./_lib/site";

/** Tout le site est ouvert aux moteurs de recherche, sauf `/app` : simple redirection vers la boutique du téléphone. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/app$" }, sitemap: `${site.url}/sitemap.xml` };
}
