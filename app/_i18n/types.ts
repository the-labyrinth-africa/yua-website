import type { ReactNode } from "react";

export interface LinkItem {
  href: string;
  label: string;
}

export interface TextItem {
  title: string;
  text: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  summary: string;
  entries: FaqEntry[];
}

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

/** Textes du simulateur de dépôt, passés au composant client (chaînes seulement). */
export interface SimulatorText {
  title: string;
  badge: string;
  servicesLabel: string;
  soon: string;
  amountLabel: string;
  hint: string;
  errors: { EMPTY: string; NOT_INTEGER: string; TOO_LOW: string; TOO_HIGH: string; NOT_MULTIPLE_OF_5: string };
  credited: string;
  provision: string;
  reserve: string;
  total: string;
}
