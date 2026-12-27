"use client";

import { ChevronDown, Play } from "lucide-react";
import { useState } from "react";
import type { Tutorial } from "../_lib/tutorials";
import { TutorialDetails } from "./tutorial-details";

export interface TutorialCardText {
  play: string;
  openInYouTube: string;
  hl: string;
  details: string;
  os: { android: string; ios: string };
}

/** Titre suivi du système filmé : « Créer un groupe (Android) ». */
export function displayTitle(tutorial: Tutorial, os: TutorialCardText["os"]): string {
  return tutorial.os ? `${tutorial.title} (${os[tutorial.os]})` : tutorial.title;
}

/**
 * Un tutoriel : miniature YouTube et bouton de lecture ; le lecteur (domaine youtube-nocookie.com, sans cookie de suivi avant la
 * lecture) ne se charge qu'au clic, puis lit la vidéo. Fin de vidéo : pas de vidéo d'une autre chaîne (`rel=0`).
 */
export function TutorialCard({ tutorial, t }: { tutorial: Tutorial; t: TutorialCardText }) {
  const [playing, setPlaying] = useState(false);
  const title = displayTitle(tutorial, t.os);
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className="relative aspect-video bg-ink">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${tutorial.youtubeId}?autoplay=1&rel=0&modestbranding=1&hl=${t.hl}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`${t.play} ${title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- miniature servie par YouTube, telle quelle */}
            <img
              src={`https://i.ytimg.com/vi/${tutorial.youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun text-ink shadow-lg transition-transform group-hover:scale-105">
              <Play aria-hidden size={24} className="translate-x-0.5" fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h2 className="font-display text-lg font-bold leading-snug">{title}</h2>
        {tutorial.description ? <p className="mt-2 text-sm text-muted">{tutorial.description}</p> : null}
        {tutorial.details ? (
          <details className="group mt-3">
            <summary className="flex cursor-pointer list-none items-center gap-1 text-xs font-semibold text-sun-ink hover:underline [&::-webkit-details-marker]:hidden">
              {t.details}
              <ChevronDown aria-hidden size={14} className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="mt-3">
              <TutorialDetails text={tutorial.details} />
            </div>
          </details>
        ) : null}
        <a
          href={`https://www.youtube.com/watch?v=${tutorial.youtubeId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-xs font-semibold text-sun-ink hover:underline"
        >
          {t.openInYouTube}
        </a>
      </div>
    </article>
  );
}
