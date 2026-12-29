import { Fragment, type ReactNode } from "react";

/**
 * Détails d'un tutoriel (décision du 2026-12-21), écrits dans `tutorials.json` du serveur : paragraphes séparés par une ligne vide,
 * gras en `**…**`, listes « 1. » et « • ». Mêmes règles que `parseTutorialDetails` des applications ; rien d'autre n'est interprété
 * (aucun HTML : le texte reste du texte).
 */
type Block =
  | { kind: "line"; text: string }
  | { kind: "list"; numbered: boolean; items: { marker: string; text: string }[] }
  | { kind: "break" };
type ListBlock = Extract<Block, { kind: "list" }>;

const NUMBERED = /^(\d{1,2})[.)]\s+(.*)$/;
const BULLET = /^[•\-*]\s+(.*)$/;

export function parseDetails(text: string): Block[] {
  const blocks: Block[] = [];
  const state: { list: ListBlock | null } = { list: null };
  const flush = () => {
    if (state.list) blocks.push(state.list);
    state.list = null;
  };
  for (const raw of text.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trim();
    if (line === "") {
      flush();
      if (blocks.length > 0 && blocks[blocks.length - 1].kind !== "break") blocks.push({ kind: "break" });
      continue;
    }
    const numbered = NUMBERED.exec(line);
    const bullet = numbered ? null : BULLET.exec(line);
    if (numbered || bullet) {
      const isNumbered = numbered !== null;
      const item = isNumbered ? { marker: `${numbered[1]}.`, text: numbered[2] } : { marker: "•", text: bullet![1] };
      if (state.list && state.list.numbered === isNumbered) state.list.items.push(item);
      else {
        flush();
        state.list = { kind: "list", numbered: isNumbered, items: [item] };
      }
      continue;
    }
    flush();
    blocks.push({ kind: "line", text: line });
  }
  flush();
  while (blocks.length > 0 && blocks[blocks.length - 1].kind === "break") blocks.pop();
  return blocks;
}

/** Gras `**…**` ; un `**` sans fermeture reste tel quel. */
function inline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const bold = /\*\*(.+?)\*\*/g;
  let start = 0;
  for (let match = bold.exec(text); match; match = bold.exec(text)) {
    if (match.index > start) parts.push(text.slice(start, match.index));
    parts.push(<strong key={match.index} className="font-semibold text-strong">{match[1]}</strong>);
    start = match.index + match[0].length;
  }
  if (start < text.length) parts.push(text.slice(start));
  return parts;
}

/** Paragraphes : les lignes d'un même paragraphe vont à la ligne ; les listes gardent leur numéro écrit. */
export function TutorialDetails({ text }: { text: string }) {
  const paragraphs: Block[][] = [[]];
  for (const block of parseDetails(text)) {
    if (block.kind === "break") paragraphs.push([]);
    else paragraphs[paragraphs.length - 1].push(block);
  }
  return (
    <div className="space-y-3 text-sm leading-relaxed text-muted">
      {paragraphs.map((blocks, index) => (
        <div key={index} className="space-y-1">
          {blocks.map((block, blockIndex) =>
            block.kind === "line" ? (
              <p key={blockIndex}>{inline(block.text)}</p>
            ) : block.kind === "list" ? (
              <ul key={blockIndex} className="space-y-1 pl-1">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-2">
                    <span aria-hidden={!block.numbered} className="min-w-4 shrink-0 font-semibold text-strong">{item.marker}</span>
                    <span>{inline(item.text)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <Fragment key={blockIndex} />
            ),
          )}
        </div>
      ))}
    </div>
  );
}
