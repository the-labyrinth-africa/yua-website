/**
 * Coordonnées et liens du site, les mêmes que l'application (`app-contacts.xcconfig`, décision du 2026-12-07) : site `yua-app.io`, CGU
 * `/terms`, politique de confidentialité `/privacy`, courriel du support, numéro WhatsApp et d'appel du support.
 */
export const site = {
  name: "Yua",
  /** Adresse officielle, avec `www` : `yua-app.io` y redirige, les adresses canoniques doivent donc la porter. */
  url: "https://www.yua-app.io",
  /** Marque d'édition d'applications sous laquelle Yua est publié. */
  publisher: "The Labyrinth",
  /** Entreprise propriétaire de la marque : éditeur et exploitant de Yua, responsable du traitement des données (décision du 2026-12-28). */
  company: {
    name: "Kwesi SARL",
    /** Capital social, espaces insécables. */
    capital: { fr: "1\u00a0000\u00a0000\u00a0F\u00a0CFA", en: "1,000,000\u00a0F\u00a0CFA" },
    rccm: "CI-GRDBSM-2023-B-10335",
  },
  supportEmail: "support@yua-app.io",
  supportPhone: "+2250507861339",
  supportPhoneLabel: "+225 05 07 86 13 39",
  whatsAppUrl: "https://wa.me/2250507861339",
  appStoreId: "6848147918",
  /** Fiche de l'application iPhone sur l'App Store (identifiant Apple `6848147918`). */
  appStoreUrl: "https://apps.apple.com/app/id6848147918",
  /** Fiche de l'application Android sur Google Play (paquet `africa.thelabyrinth.yua`). */
  googlePlayUrl: "https://play.google.com/store/apps/details?id=africa.thelabyrinth.yua",
} as const;
