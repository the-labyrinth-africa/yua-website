import { Lightbulb } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ArticleBlock } from "../_i18n/blog/types";
import { localizedHref, type Locale } from "../_i18n/config";

/** Texte d'un article : `**…**` en gras, `[libellé](/page)` en lien interne dans la langue de la page. */
export function RichText({ text, locale }: { text: string; locale: Locale }): ReactNode {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\(\/[^)]*\))/).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-strong">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const link = /^\[([^\]]+)\]\((\/[^)]*)\)$/.exec(part);
    if (!link) return part;
    return (
      <Link key={index} href={localizedHref(locale, link[2])} className="font-semibold text-sun-ink underline underline-offset-4 hover:no-underline">
        {link[1]}
      </Link>
    );
  });
}

export function ArticleBlockView({ block, locale }: { block: ArticleBlock; locale: Locale }) {
  if (typeof block === "string") {
    return (
      <p>
        <RichText text={block} locale={locale} />
      </p>
    );
  }
  if ("list" in block) {
    return (
      <ul className="space-y-3">
        {block.list.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full bg-sun" />
            <span>
              <RichText text={item} locale={locale} />
            </span>
          </li>
        ))}
      </ul>
    );
  }
  if ("steps" in block) {
    return (
      <ol className="space-y-4">
        {block.steps.map((item, index) => (
          <li key={item} className="flex gap-4">
            <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun font-display text-sm font-black text-ink">
              {index + 1}
            </span>
            <span className="pt-0.5">
              <RichText text={item} locale={locale} />
            </span>
          </li>
        ))}
      </ol>
    );
  }
  if ("tip" in block) {
    return (
      <div className="flex gap-3 rounded-2xl bg-sun-soft p-5 text-[15px]">
        <Lightbulb aria-hidden size={20} className="mt-0.5 shrink-0 text-sun-ink" />
        <p>
          <RichText text={block.tip} locale={locale} />
        </p>
      </div>
    );
  }
  const { head, rows } = block.table;
  return (
    // Le tableau défile seul sur petit écran, atteignable au clavier.
    <div tabIndex={0} role="group" aria-label={head.filter(Boolean).join(", ")} className="overflow-x-auto rounded-2xl border border-line bg-card">
      <table className="w-full min-w-max text-left text-sm sm:min-w-0">
        <thead className="border-b border-line">
          <tr>
            {head.map((cell, index) =>
              cell ? (
                <th key={index} scope="col" className="px-4 py-3 font-semibold text-strong">
                  {cell}
                </th>
              ) : (
                <td key={index} />
              ),
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="px-4 py-3 font-semibold text-strong">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
