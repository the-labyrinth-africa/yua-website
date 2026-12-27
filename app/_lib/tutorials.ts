import { cacheLife } from "next/cache";
import { getLocale } from "../_i18n/dictionaries";

/** Système filmé par une vidéo (décision du 2026-12-21) ; `null` : vaut pour tous. */
export type TutorialOs = "android" | "ios";

/**
 * Un tutoriel vidéo (US-INFRA-17), tel que la route publique du serveur le renvoie : vidéo, titre, description et détails dans la
 * langue de la page, et le système filmé. Le site montre toutes les vidéos, chaque titre suivi de « (Android) » ou « (iOS) ».
 */
export interface Tutorial {
  id: string;
  youtubeId: string;
  title: string;
  description: string | null;
  details: string | null;
  os: TutorialOs | null;
}

function optionalText(value: unknown): string | null {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : null;
}

const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

/** URL de base de l'API Yua (`YUA_API_BASE_URL`) ; en local, le backend conteneurisé sur le port 3000. */
function apiBaseUrl(): string {
  return (process.env.YUA_API_BASE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
}

/** Lecture tolérante, comme l'application : une entrée sans identifiant YouTube valide ou sans titre est écartée. */
export function parseTutorials(body: unknown): Tutorial[] {
  const list = (body as { tutorials?: unknown })?.tutorials;
  if (!Array.isArray(list)) return [];
  const seen = new Set<string>();
  const tutorials: Tutorial[] = [];
  for (const entry of list) {
    if (typeof entry !== "object" || entry === null) continue;
    const { id, youtube_id: youtubeId, title, description, details, os } = entry as Record<string, unknown>;
    if (typeof youtubeId !== "string" || !YOUTUBE_ID.test(youtubeId)) continue;
    if (typeof title !== "string" || title.trim() === "") continue;
    const key = typeof id === "string" && id.trim() !== "" ? id : youtubeId;
    if (seen.has(key)) continue;
    seen.add(key);
    tutorials.push({
      id: key,
      youtubeId,
      title: title.trim(),
      description: optionalText(description),
      details: optionalText(details),
      os: os === "android" || os === "ios" ? os : null,
    });
  }
  return tutorials;
}

/**
 * Liste des tutoriels, la même que celle de l'application : `GET /api/v1/content/tutorials` (route publique, fichier
 * `apps/backend/public/tutorials.json` du serveur), dans la langue de la page (`Accept-Language`), mise en cache par langue (la
 * langue lue par `next/root-params` fait partie de la clé). Une liste lue est gardée une heure ; serveur injoignable, refus ou liste
 * vide → liste vide gardée une minute seulement (profil `minutes`), pour qu'une panne au build ou passagère ne vide pas la page une heure.
 */
export async function getTutorials(): Promise<Tutorial[]> {
  "use cache";
  const locale = await getLocale();
  const tutorials = await fetchTutorials(locale);
  // Un seul cacheLife par exécution (recommandation de Next.js).
  if (tutorials.length > 0) cacheLife("hours");
  else cacheLife("minutes");
  return tutorials;
}

async function fetchTutorials(locale: string): Promise<Tutorial[]> {
  try {
    const response = await fetch(`${apiBaseUrl()}/api/v1/content/tutorials`, {
      headers: { "accept-language": locale },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) return [];
    return parseTutorials(await response.json());
  } catch {
    return [];
  }
}
