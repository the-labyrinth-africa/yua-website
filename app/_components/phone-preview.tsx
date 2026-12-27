import { Check, Send } from "lucide-react";
import type { Dictionary } from "../_i18n/fr";

type PhoneText = Dictionary["home"]["phone"];

/** Bulle du journal : celles des autres à gauche sur fond blanc, les miennes à droite sur fond jaune, comme dans l'application. */
function Bubble({ author, amount, details, validated, mine = false }: { author: string; amount: string; details: string; validated: string; mine?: boolean }) {
  return (
    <div className={mine ? "ml-auto max-w-[80%] rounded-2xl rounded-br-[4px] bg-sun px-3 py-2 text-ink" : "max-w-[80%] rounded-2xl rounded-bl-[4px] border border-line bg-card px-3 py-2"}>
      <p className={`text-[10px] font-semibold ${mine ? "" : "text-bogolan-text"}`}>{author}</p>
      <p className="font-display text-base font-bold leading-tight">{amount}</p>
      <p className={`mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[9px] ${mine ? "text-ink/70" : "text-muted"}`}>
        {details}
        <span className={`inline-flex items-center gap-0.5 font-semibold ${mine ? "text-ink" : "text-verified"}`}>
          <Check size={10} strokeWidth={3} /> {validated}
        </span>
      </p>
    </div>
  );
}

/**
 * Aperçu de l'application dans un téléphone, en HTML : le journal d'une mutuelle façon messagerie, comme dans l'application (solde
 * du groupe en direct, cotisations des membres, dépense retirée par le trésorier, champ « Payer ma cotisation »). Décoratif : le
 * texte qui l'accompagne dit déjà tout, il est caché aux lecteurs d'écran.
 */
export function PhonePreview({ t, validated }: { t: PhoneText; validated: string }) {
  return (
    <div aria-hidden className="mx-auto w-[270px] rounded-[2.4rem] border-[9px] border-ink bg-ink shadow-[0_24px_60px_rgba(0,0,0,0.25)] dark:border-[#2c2f34] dark:bg-[#2c2f34]">
      <div className="overflow-hidden rounded-[1.9rem] bg-canvas text-text">
        <div className="flex items-center gap-2.5 border-b border-line bg-card px-3.5 pb-2.5 pt-4">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sun font-display text-xs font-black text-ink">{t.initials}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{t.group}</p>
            <p className="text-[11px] text-muted">{t.kind}</p>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-verified">
            <span className="h-1.5 w-1.5 rounded-full bg-verified" /> {t.live}
          </span>
        </div>

        <div className="space-y-2 px-3 py-3">
          <div className="rounded-2xl bg-bogolan px-3 py-2.5 text-white">
            <p className="text-[9px] font-bold uppercase tracking-[0.08em] text-sun">{t.balanceLabel}</p>
            <p className="font-display text-xl font-bold leading-tight">{t.balance}</p>
            <p className="text-[9px] text-white/70">{t.balanceNote}</p>
          </div>

          <p className="mx-auto w-fit rounded-full bg-card px-3 py-0.5 text-[9px] text-muted shadow-sm">{t.today}</p>

          <Bubble author={t.member} amount={t.contribution} details={t.memberDetails} validated={validated} />
          <Bubble author={t.treasurer} amount={t.expense} details={t.expenseDetails} validated={validated} />
          <Bubble author={t.you} amount={t.contribution} details={t.myDetails} validated={validated} mine />
        </div>

        <div className="flex items-center gap-2 border-t border-line bg-card px-3 py-2.5">
          <span className="flex-1 rounded-full bg-canvas px-4 py-2 text-[11px] font-semibold">{t.pay}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sun text-ink">
            <Send size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
