"use client";

import { RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PLAYER_ORIGIN = "https://www.youtube-nocookie.com";
/** Le lecteur est retiré juste avant la dernière image : YouTube n'a pas le temps d'afficher ses suggestions. */
const END_MARGIN_SECONDS = 0.5;
const ENDED = 0;

interface PlayerInfo {
  playerState?: number;
  currentTime?: number;
  duration?: number;
}

/** État envoyé par le lecteur (`infoDelivery`, `initialDelivery`) ; tout autre message est ignoré. */
function playerInfo(data: unknown): PlayerInfo | null {
  if (typeof data !== "string") return null;
  try {
    const info = (JSON.parse(data) as { info?: unknown } | null)?.info;
    return typeof info === "object" && info !== null ? info : null;
  } catch {
    return null;
  }
}

/**
 * Lecteur YouTube d'un tutoriel, lancé dès l'affichage. YouTube n'a pas de réglage pour supprimer les vidéos proposées à la fin
 * (`rel=0` les limite à la même chaîne) : le site suit donc l'avancement (messages du lecteur, `enablejsapi=1`) et remplace le
 * lecteur par un écran de fin Yua. Sans ces messages, la vidéo se lit normalement, avec la fin de YouTube.
 */
export function TutorialPlayer({
  youtubeId,
  title,
  t,
  onClose,
}: {
  youtubeId: string;
  title: string;
  t: { hl: string; replay: string; close: string };
  onClose: () => void;
}) {
  const [ended, setEnded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (ended) return;
    let duration = 0;
    // Le lecteur n'envoie son état qu'après cette demande, répétée jusqu'à sa première réponse.
    const subscription = setInterval(() => {
      iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: youtubeId, channel: "widget" }), PLAYER_ORIGIN);
    }, 250);

    function onMessage(event: MessageEvent) {
      if (event.origin !== PLAYER_ORIGIN || event.source !== iframeRef.current?.contentWindow) return;
      const info = playerInfo(event.data);
      if (!info) return;
      clearInterval(subscription);
      if (typeof info.duration === "number") duration = info.duration;
      const atEnd = duration > 0 && typeof info.currentTime === "number" && info.currentTime >= duration - END_MARGIN_SECONDS;
      if (info.playerState === ENDED || atEnd) setEnded(true);
    }

    window.addEventListener("message", onMessage);
    return () => {
      clearInterval(subscription);
      window.removeEventListener("message", onMessage);
    };
  }, [ended, youtubeId]);

  if (ended) {
    return (
      <div className="flex h-full w-full flex-wrap content-center items-center justify-center gap-3 p-4">
        <button
          type="button"
          autoFocus
          onClick={() => setEnded(false)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-sun px-6 py-3 font-semibold text-ink"
        >
          <RotateCcw aria-hidden size={18} /> {t.replay}
        </button>
        <button type="button" onClick={onClose} className="cursor-pointer rounded-full border border-white/40 px-6 py-3 font-semibold text-white">
          {t.close}
        </button>
      </div>
    );
  }

  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    hl: t.hl,
    enablejsapi: "1",
    origin: window.location.origin,
  });
  return (
    <iframe
      ref={iframeRef}
      className="h-full w-full"
      src={`${PLAYER_ORIGIN}/embed/${youtubeId}?${params}`}
      title={title}
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
