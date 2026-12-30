import { type NextRequest, NextResponse } from "next/server";
import { locales, negotiateLocale } from "./app/_i18n/config";
import { isBlogSlug } from "./app/_lib/blog";
import { deviceOsOf, shareLinkTarget } from "./app/_lib/deviceOs";

/**
 * Toute adresse sans langue (`/`, `/aide`, et `/terms` ou `/privacy` ouverts par l'application) est redirigée vers sa version dans la
 * langue du navigateur (`Accept-Language`) : français ou anglais, français si le navigateur ne demande ni l'un ni l'autre.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Lien de partage `/app` : boutique du téléphone, sinon page de téléchargement ; jamais mis en cache (dépend de l'appareil et de la langue).
  if (pathname === "/app" || pathname === "/app/") {
    const locale = negotiateLocale(request.headers.get("accept-language"));
    const target = shareLinkTarget(deviceOsOf(request.headers.get("user-agent")), locale);
    const response = NextResponse.redirect(new URL(target, request.url), 302);
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("Vary", "User-Agent, Accept-Language");
    return response;
  }
  const hasPrefix = locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (hasPrefix) {
    // Article inconnu : la page prérendue répondrait 200 avant de le savoir. On sert la page introuvable de la langue, en vrai 404.
    const article = /^\/(fr|en)\/blog\/([^/]+)\/?$/.exec(pathname);
    if (article && !isBlogSlug(article[2])) return NextResponse.rewrite(new URL(`/${article[1]}/introuvable`, request.url));
    return;
  }

  const locale = negotiateLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url);
  // La réponse dépend de la langue du navigateur : un cache partagé ne doit pas la servir à tout le monde.
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: [
    // Ni les fichiers internes de Next.js, ni les fichiers statiques (`/brand/…`, icône, polices…).
    "/((?!_next/static|_next/image|brand/|icon\\.svg|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)",
  ],
};
