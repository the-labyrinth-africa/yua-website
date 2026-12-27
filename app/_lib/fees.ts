/**
 * Frais d'un dépôt, calculés comme l'application et le serveur (`FIN-SPEC-01`, `RM-45`, `RM-49`, `RM-53`) : deux parts — provision de
 * retrait (1 % par défaut) et réserve de Yua (0,5 % par défaut) —, chacune arrondie au franc supérieur, payées en plus du montant ; le
 * groupe est crédité du montant intégral. Les taux en vigueur sont configurables : l'application affiche toujours ceux du jour avant
 * la confirmation.
 */
export const DEPOSIT_MIN = 100;
export const DEPOSIT_MAX = 2_000_000;
export const WITHDRAWAL_MIN = 500;
/** Taux par défaut, en dix-millièmes pour un calcul entier (100 = 1 %). */
export const PROVISION_RATE_BP = 100;
export const RESERVE_RATE_BP = 50;

export type DepositCheck =
  | { ok: true; amount: number; provision: number; reserve: number; fee: number; totalPaid: number }
  | { ok: false; reason: "EMPTY" | "NOT_INTEGER" | "TOO_LOW" | "TOO_HIGH" | "NOT_MULTIPLE_OF_5" };

function partOf(amount: number, basisPoints: number): number {
  return Math.ceil((amount * basisPoints) / 10_000);
}

export function checkDeposit(input: string): DepositCheck {
  const compact = input.replace(/[\s\u00a0\u202f]/g, "");
  // « 50,000 » (séparateur de milliers anglais) vaut 50000 ; une virgule décimale (« 50,5 ») reste refusée.
  const digits = /^\d{1,3}(,\d{3})+$/.test(compact) ? compact.replaceAll(",", "") : compact;
  if (digits === "") return { ok: false, reason: "EMPTY" };
  if (!/^\d+$/.test(digits)) return { ok: false, reason: "NOT_INTEGER" };
  const amount = Number(digits);
  if (amount < DEPOSIT_MIN) return { ok: false, reason: "TOO_LOW" };
  if (amount > DEPOSIT_MAX) return { ok: false, reason: "TOO_HIGH" };
  if (amount % 5 !== 0) return { ok: false, reason: "NOT_MULTIPLE_OF_5" };
  const provision = partOf(amount, PROVISION_RATE_BP);
  const reserve = partOf(amount, RESERVE_RATE_BP);
  return { ok: true, amount, provision, reserve, fee: provision + reserve, totalPaid: amount + provision + reserve };
}

/** « 1 450 000 FCFA » en français, « 1,450,000 FCFA » en anglais, espaces insécables, comme `formatFcfa` de l'application. */
export function formatFcfa(amount: number, numberLocale: string): string {
  return `${amount.toLocaleString(numberLocale).replace(/[\s\u202f]/g, "\u00a0")}\u00a0FCFA`;
}
