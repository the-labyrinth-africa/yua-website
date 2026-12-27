import type { LucideIcon } from "lucide-react";
import { Apple, Check, Play, X } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "../_lib/site";

/** Libellé en capitales espacées, au-dessus d'un titre de section. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`text-[11px] font-bold uppercase tracking-[0.08em] text-sun-ink ${className}`}>{children}</p>;
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${className}`}>{children}</h2>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-line bg-card p-6 ${className}`}>{children}</div>;
}

const iconTones = {
  sun: "bg-sun text-ink",
  ink: "bg-ink text-sun",
  verified: "bg-verified text-white",
  bogolan: "bg-bogolan text-white",
  soft: "bg-canvas text-strong border border-line",
} as const;

export function IconBadge({ icon: Icon, tone = "sun" }: { icon: LucideIcon; tone?: keyof typeof iconTones }) {
  return (
    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${iconTones[tone]}`}>
      <Icon aria-hidden size={22} />
    </span>
  );
}

/** Pastille noire du haut des bandeaux (« Centre d'aide », « Document légal »…). */
export function Tag({ children, icon: Icon }: { children: ReactNode; icon?: LucideIcon }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-sun">
      {Icon ? <Icon aria-hidden size={13} /> : <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-sun" />}
      {children}
    </span>
  );
}

/**
 * Statuts lisibles sans la couleur, comme dans l'application : cercle vert (validé), triangle ambre (en cours), carré rouge (échec).
 */
export function StatusBadge({ status, label }: { status: "SUCCESS" | "PENDING" | "FAILED"; label: string }) {
  if (status === "SUCCESS") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-verified/10 px-2.5 py-1 text-xs font-semibold text-verified">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-verified text-white">
          <Check aria-hidden size={11} strokeWidth={3} />
        </span>
        {label}
      </span>
    );
  }
  if (status === "PENDING") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-pending/15 px-2.5 py-1 text-xs font-semibold text-[#8a6100] dark:text-pending">
        <svg aria-hidden width="14" height="13" viewBox="0 0 14 13">
          <path d="M7 0.5 13.5 12.5H0.5Z" fill="#FFB800" />
        </svg>
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-failed/10 px-2.5 py-1 text-xs font-semibold text-failed">
      <span className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-failed text-white">
        <X aria-hidden size={11} strokeWidth={3} />
      </span>
      {label}
    </span>
  );
}

/** Boutons des boutiques : liens vers les fiches de l'application sur l'App Store et Google Play, ouverts dans un nouvel onglet. */
export function StoreBadges({ text, dark = false }: { text: { appStore: string; googlePlay: string }; dark?: boolean }) {
  const tone = dark ? "border-white/25 bg-white/10 text-white hover:bg-white/20" : "border-line bg-card text-strong hover:border-strong";
  return (
    <div className="flex flex-wrap gap-3">
      {[
        { icon: Apple, store: "App Store", label: text.appStore, href: site.appStoreUrl },
        { icon: Play, store: "Google Play", label: text.googlePlay, href: site.googlePlayUrl },
      ].map(({ icon: Icon, store, label, href }) => (
        <a
          key={store}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-3 rounded-full border px-5 py-3 transition-colors ${tone}`}
          aria-label={`${label} ${store}`}
        >
          <Icon aria-hidden size={20} />
          <span className="leading-tight">
            <span className="block text-[10px] uppercase tracking-[0.08em] opacity-70">{label}</span>
            <span className="block text-sm font-semibold">{store}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

/** Bandeau jaune Soleil à motif africain, en tête des pages intérieures. */
export function PageHero({ tag, title, children, center = false }: { tag: ReactNode; title: ReactNode; children?: ReactNode; center?: boolean }) {
  return (
    <section className="motif bg-sun text-ink">
      <div className={`mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 ${center ? "text-center" : ""}`}>
        {tag}
        <h1 className={`mt-5 font-display text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl ${center ? "mx-auto" : ""} max-w-3xl`}>
          {title}
        </h1>
        {children ? <div className={`mt-5 max-w-2xl text-base text-ink/80 sm:text-lg ${center ? "mx-auto" : ""}`}>{children}</div> : null}
      </div>
    </section>
  );
}
