"use client";

import { ChevronDown, Search } from "lucide-react";
import { useId, useState } from "react";
import type { FaqCategory } from "../_i18n/types";

function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Questions fréquentes par thème, avec une recherche sans accents sur les questions et les réponses. */
export function FaqBrowser({
  categories,
  t,
}: {
  categories: FaqCategory[];
  t: { searchLabel: string; searchPlaceholder: string; searchEmpty: string };
}) {
  const [query, setQuery] = useState("");
  const searchId = useId();
  const needle = normalize(query.trim());
  const visible = categories
    .map((category) => ({
      ...category,
      entries: needle === "" ? category.entries : category.entries.filter((entry) => normalize(`${entry.question} ${entry.answer}`).includes(needle)),
    }))
    .filter((category) => category.entries.length > 0);

  return (
    <div>
      <label htmlFor={searchId} className="sr-only">
        {t.searchLabel}
      </label>
      <div className="mx-auto flex max-w-2xl items-center gap-3 rounded-full border border-line bg-card px-5 py-3.5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] focus-within:border-strong">
        <Search aria-hidden size={20} className="text-muted" />
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.searchPlaceholder}
          className="w-full bg-transparent outline-none placeholder:text-muted"
        />
      </div>

      <div className="mt-12 space-y-12" aria-live="polite">
        {visible.length === 0 ? (
          <p className="text-center text-muted">{t.searchEmpty}</p>
        ) : (
          visible.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-24">
              <h2 className="font-display text-2xl font-bold">{category.title}</h2>
              <div className="mt-4 space-y-3">
                {category.entries.map((entry) => (
                  <details key={entry.question} className="group rounded-2xl border border-line bg-card" open={needle !== ""}>
                    <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 font-semibold">
                      {entry.question}
                      <ChevronDown aria-hidden size={18} className="chevron shrink-0 transition-transform" />
                    </summary>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{entry.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
