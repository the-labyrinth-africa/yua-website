import { PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TutorialCard } from "../../_components/tutorial-card";
import { PageHero, Tag } from "../../_components/ui";
import { localizedHref } from "../../_i18n/config";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";
import { getTutorials } from "../../_lib/tutorials";

export async function generateMetadata(): Promise<Metadata> {
  const { tutorials } = await getDictionary();
  return pageMetadata("/tutoriels", tutorials.metaTitle, tutorials.metaDescription);
}

/**
 * Tutoriels vidéo (US-INFRA-17) : la même liste que l'entrée « Tutoriels » du menu de l'application, lue sur la route publique du
 * serveur dans la langue de la page ; modifier le fichier `tutorials.json` du serveur met à jour l'application et cette page, sans
 * nouvelle version.
 */
export default async function TutorialsPage() {
  const [dict, tutorials] = await Promise.all([getDictionary(), getTutorials()]);
  const t = dict.tutorials;
  const cardText = { play: t.play, openInYouTube: t.openInYouTube, hl: dict.locale, details: t.details, close: t.close, replay: t.replay, os: t.os };
  return (
    <>
      <PageHero tag={<Tag icon={PlayCircle}>{t.tag}</Tag>} title={t.title}>
        {t.intro}
      </PageHero>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        {tutorials.length === 0 ? (
          <div className="rounded-2xl border border-line bg-card p-10 text-center">
            <p className="font-display text-xl font-bold">{t.emptyTitle}</p>
            <p className="mt-2 text-sm text-muted">
              {t.emptyPrefix}{" "}
              <Link href={localizedHref(dict.locale, "/aide")} className="font-semibold text-sun-ink hover:underline">
                {t.emptyLink}
              </Link>
              .
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tutorials.map((tutorial) => (
              <TutorialCard key={tutorial.id} tutorial={tutorial} t={cardText} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
