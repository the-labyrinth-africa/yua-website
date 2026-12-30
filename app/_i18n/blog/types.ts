import type { FaqEntry } from "../types";

/**
 * Un bloc du corps d'un article. Dans tous les textes, `**…**` met en gras et `[libellé](/page)` fait un lien interne, dont l'adresse
 * est écrite sans langue (`/blog/…`, `/#tarifs`) : la langue de la page est ajoutée à l'affichage.
 */
export type ArticleBlock =
  | string
  | { list: string[] }
  | { steps: string[] }
  | { tip: string }
  | { table: { head: string[]; rows: string[][] } };

export interface ArticleSection {
  id: string;
  title: string;
  blocks: ArticleBlock[];
}

/** Textes d'un article dans une langue ; dates, image et articles liés sont communs aux deux langues (`app/_lib/blog.ts`). */
export interface ArticleText {
  /** Titre affiché en tête de l'article (`h1`). */
  title: string;
  /** Titre pour les moteurs de recherche, 55 caractères environ (« · Yua » est ajouté). */
  metaTitle: string;
  /** Résumé : description pour les moteurs de recherche (155 caractères environ), chapeau de l'article et texte de sa carte. */
  description: string;
  category: string;
  /** Tags affichés sur la carte et dans l'article (3 ou 4, courts). */
  tags: string[];
  /** Expressions recherchées que l'article vise (métadonnées et données structurées). */
  keywords: string[];
  imageAlt: string;
  /** Accroche percutante, en grand au début de l'article : une situation vécue, puis la promesse. */
  hook: string;
  takeaways: string[];
  sections: ArticleSection[];
  faq: FaqEntry[];
  /** Appel à l'action de fin d'article, propre au sujet. */
  cta: { title: string; text: string };
}
