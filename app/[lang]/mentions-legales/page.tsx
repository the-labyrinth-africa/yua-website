import type { Metadata } from "next";
import { LegalDocument } from "../../_components/legal-document";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { legalNotice } = await getDictionary();
  return pageMetadata("/mentions-legales", legalNotice.metaTitle, legalNotice.metaDescription);
}

/** Texte de `app/_i18n/fr.tsx` et `en.tsx` : éditeur, contact et propriété intellectuelle. */
export default async function LegalNoticePage() {
  const dict = await getDictionary();
  return <LegalDocument title={dict.legalNotice.title} intro={dict.legalNotice.intro} sections={dict.legalNotice.sections} t={dict.legal} />;
}
