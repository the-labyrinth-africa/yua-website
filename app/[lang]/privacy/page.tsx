import type { Metadata } from "next";
import { LegalDocument } from "../../_components/legal-document";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { privacy } = await getDictionary();
  return pageMetadata("/privacy", privacy.metaTitle, privacy.metaDescription);
}

/** Texte de `app/_i18n/fr.tsx` et `en.tsx` ; adresse ouverte par l'application (`/privacy`, redirigée selon la langue). */
export default async function PrivacyPage() {
  const dict = await getDictionary();
  return <LegalDocument title={dict.privacy.title} intro={dict.privacy.intro} sections={dict.privacy.sections} t={dict.legal} />;
}
