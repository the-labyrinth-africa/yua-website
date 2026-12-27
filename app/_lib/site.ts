/**
 * Coordonnées et liens du site, les mêmes que l'application (`app-contacts.xcconfig`, décision du 2026-12-07) : site `yua-app.io`, CGU
 * `/terms`, politique de confidentialité `/privacy`, courriel du support, numéro WhatsApp et d'appel du support.
 */
export const site = {
  name: "Yua",
  url: "https://yua-app.io",
  /** Marque d'édition d'applications sous laquelle Yua est publié. */
  publisher: "The Labyrinth",
  /** Entreprise propriétaire de la marque : éditeur et exploitant de Yua, responsable du traitement des données (décision du 2026-12-27). */
  company: { name: "WISE INNOVATIONS", rccm: "CI-ABJ-03-2022-A10-03586" },
  supportEmail: "support@yua-app.io",
  supportPhone: "+2250507861339",
  supportPhoneLabel: "+225 05 07 86 13 39",
  whatsAppUrl: "https://wa.me/2250507861339",
  /** Fiche de l'application iPhone sur l'App Store (identifiant Apple `6848147918`). */
  appStoreUrl: "https://apps.apple.com/app/id6848147918",
  /** Fiche de l'application Android sur Google Play (paquet `africa.thelabyrinth.yua`). */
  googlePlayUrl: "https://play.google.com/store/apps/details?id=africa.thelabyrinth.yua",
} as const;
