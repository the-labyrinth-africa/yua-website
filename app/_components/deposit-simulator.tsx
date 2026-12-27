"use client";

import { useId, useState } from "react";
import type { SimulatorText } from "../_i18n/types";
import { checkDeposit, formatFcfa } from "../_lib/fees";

const services = [
  { code: "WAVE", name: "Wave", open: true },
  { code: "ORANGE_MONEY", name: "Orange Money", open: false },
  { code: "MTN_MONEY", name: "MTN MoMo", open: false },
  { code: "MOOV_MONEY", name: "Moov Money", open: false },
] as const;

/**
 * Simulateur d'un dépôt, au calcul de l'application (frais aux taux par défaut, chaque part arrondie au franc supérieur). Wave est
 * ouvert ; Orange Money, MTN MoMo et Moov Money sont annoncés « Bientôt » comme dans l'application.
 */
export function DepositSimulator({ t, numberLocale }: { t: SimulatorText; numberLocale: string }) {
  const [input, setInput] = useState("50000");
  const inputId = useId();
  const result = checkDeposit(input);

  return (
    <div className="rounded-2xl border border-line bg-card p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-display text-xl font-bold">{t.title}</h3>
        <span className="rounded-full bg-sun-soft px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-sun-ink">{t.badge}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="list" aria-label={t.servicesLabel}>
        {services.map((service) => (
          <span
            key={service.code}
            role="listitem"
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${service.open ? "bg-ink text-white dark:bg-sun dark:text-ink" : "border border-line text-muted"}`}
          >
            {service.name}
            {service.open ? "" : ` · ${t.soon}`}
          </span>
        ))}
      </div>

      <label htmlFor={inputId} className="mt-5 block text-xs font-medium text-muted">
        {t.amountLabel}
      </label>
      <div className="mt-1 flex items-center rounded-xl border border-line bg-canvas px-4 focus-within:border-strong">
        <input
          id={inputId}
          inputMode="numeric"
          autoComplete="off"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          aria-invalid={!result.ok}
          aria-describedby={`${inputId}-hint`}
          className="w-full bg-transparent py-3 font-display text-2xl font-bold outline-none"
        />
        <span className="font-semibold text-muted">FCFA</span>
      </div>
      <p id={`${inputId}-hint`} className={`mt-1 text-xs ${result.ok ? "text-muted" : "text-failed"}`} aria-live="polite">
        {result.ok ? t.hint : t.errors[result.reason]}
      </p>

      <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.credited}</dt>
          <dd className="font-bold">{result.ok ? formatFcfa(result.amount, numberLocale) : "—"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.provision}</dt>
          <dd className="font-semibold">{result.ok ? formatFcfa(result.provision, numberLocale) : "—"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">{t.reserve}</dt>
          <dd className="font-semibold">{result.ok ? formatFcfa(result.reserve, numberLocale) : "—"}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 rounded-xl bg-canvas px-4 py-3">
          <dt className="font-semibold">{t.total}</dt>
          <dd className="font-display text-2xl font-black">{result.ok ? formatFcfa(result.totalPaid, numberLocale) : "—"}</dd>
        </div>
      </dl>
    </div>
  );
}
