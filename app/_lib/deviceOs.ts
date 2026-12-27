import { type Locale } from "../_i18n/config";
import { site } from "./site";

export type DeviceOs = "android" | "ios" | "other";

/** Adresse unique à partager ; les applications la partagent aussi. */
export const shareLink = `https://www.yua-app.io/app`;

/** Système du téléphone d'après `User-Agent`, même règle que le backend (`deviceOs.ts`) ; tout autre agent, ou aucun, vaut « other ». */
export function deviceOsOf(userAgent: string | null): DeviceOs {
  if (!userAgent) return "other";
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  return "other";
}

/** Destination du lien de partage : boutique du système, sinon la page de téléchargement dans la langue du navigateur. */
export function shareLinkTarget(os: DeviceOs, locale: Locale): string {
  if (os === "android") return `${site.googlePlayUrl}&referrer=utm_source%3Dyua_share`;
  if (os === "ios") return site.appStoreUrl;
  return `/${locale}/telecharger`;
}
