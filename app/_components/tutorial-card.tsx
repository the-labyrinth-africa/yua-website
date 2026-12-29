"use client";

import { Play, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { Tutorial } from "../_lib/tutorials";
import { TutorialDetails } from "./tutorial-details";
import { TutorialPlayer } from "./tutorial-player";

export interface TutorialCardText {
  play: string;
  openInYouTube: string;
  hl: string;
  details: string;
  close: string;
  replay: string;
  os: { android: string; ios: string };
}

/** Titre suivi du système filmé : « Créer un groupe (Android) ». */
export function displayTitle(tutorial: Tutorial, os: TutorialCardText["os"]): string {
  return tutorial.os ? `${tutorial.title} (${os[tutorial.os]})` : tutorial.title;
}

/**
 * Un tutoriel : toute la carte ouvre une fenêtre centrée, presque plein écran, où la vidéo se lit en grand, suivie de la description
 * et des détails. Le lecteur (domaine youtube-nocookie.com, sans cookie de suivi avant la lecture) ne se charge qu'à l'ouverture et
 * disparaît à la fermeture, ce qui arrête la vidéo. Fin de vidéo : écran Yua, sans suggestion de YouTube
 * (`TutorialPlayer`).
 */
export function TutorialCard({ tutorial, t }: { tutorial: Tutorial; t: TutorialCardText }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const title = displayTitle(tutorial, t.os);

  function show() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  return (
    <>
      <article className="group relative overflow-hidden rounded-2xl border border-line bg-card transition-colors focus-within:border-strong hover:border-strong">
        <div className="relative aspect-video bg-ink">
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
        </div>
        <div className="p-5">
          <h2 className="font-display text-lg font-bold leading-snug">
            {/* `after:inset-0` étend la zone cliquable du bouton à toute la carte. */}
            <button
              type="button"
              onClick={show}
              aria-haspopup="dialog"
              aria-label={`${t.play} ${title}`}
              className="cursor-pointer text-left after:absolute after:inset-0 after:content-['']"
            >
              {title}
            </button>
          </h2>
          {tutorial.description ? <p className="mt-2 text-sm text-muted">{tutorial.description}</p> : null}
          {tutorial.details ? (
            <p aria-hidden className="mt-3 text-xs font-semibold text-sun-ink group-hover:underline">
              {t.details}
            </p>
          ) : null}
        </div>
      </article>

      {/* Largeur bornée par la hauteur de l'écran : la vidéo 16:9 reste entière, sans défilement. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="m-auto h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-card text-text backdrop:bg-black/80 sm:h-fit sm:max-h-[96dvh] sm:w-[min(96vw,calc((100dvh-7rem)*16/9))] sm:rounded-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-card px-4 py-2 sm:px-6">
          <h2 id={titleId} className="line-clamp-2 font-display text-base font-bold leading-snug sm:text-lg">
            {title}
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t.close}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-strong transition-colors hover:border-strong"
          >
            <X aria-hidden size={20} />
          </button>
        </div>
        <div className="aspect-video w-full bg-ink">
          {open ? <TutorialPlayer youtubeId={tutorial.youtubeId} title={title} t={t} onClose={() => dialogRef.current?.close()} /> : null}
        </div>
        <div className="mx-auto max-w-3xl space-y-4 px-4 py-6 sm:px-6">
          {tutorial.description ? <p>{tutorial.description}</p> : null}
          {tutorial.details ? <TutorialDetails text={tutorial.details} /> : null}
          <a
            href={`https://www.youtube.com/watch?v=${tutorial.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-semibold text-sun-ink hover:underline"
          >
            {t.openInYouTube}
          </a>
        </div>
      </dialog>
    </>
  );
}
