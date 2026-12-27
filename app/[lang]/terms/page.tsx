import type { Metadata } from "next";
import { LegalDocument } from "../../_components/legal-document";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { terms } = await getDictionary();
  return pageMetadata("/terms", terms.metaTitle, terms.metaDescription);
}

/** Texte de `app/_i18n/fr.tsx` et `en.tsx` ; adresse ouverte par l'application (`/terms`, redirigée selon la langue). */
export default async function TermsPage() {
  const dict = await getDictionary();
  return <LegalDocument title={dict.terms.title} intro={dict.terms.intro} sections={dict.terms.sections} t={dict.legal} />;
}
