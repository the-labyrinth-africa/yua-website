import type { Metadata } from "next";
import QRCode from "qrcode";
import { PageHero, StoreBadges, Tag } from "../../_components/ui";
import { getDictionary } from "../../_i18n/dictionaries";
import { pageMetadata } from "../../_i18n/metadata";
import { shareLink } from "../../_lib/deviceOs";

export async function generateMetadata(): Promise<Metadata> {
  const { download } = await getDictionary();
  return pageMetadata("/telecharger", download.metaTitle, download.metaDescription);
}

export default async function DownloadPage() {
  const { download: t, stores } = await getDictionary();
  // Code QR du lien de partage, modules noirs sur fond blanc pour rester lisible ; le SVG vient de la seule bibliothèque.
  const qr = await QRCode.toString(shareLink, { type: "svg", margin: 1 });

  return (
    <>
      <PageHero tag={<Tag>{t.tag}</Tag>} title={t.title}>
        {t.intro}
      </PageHero>
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-20 sm:px-8">
        <div
          role="img"
          aria-label={t.qrLabel}
          className="size-56 rounded-3xl border border-line bg-white p-3 sm:size-64 [&>svg]:size-full"
          dangerouslySetInnerHTML={{ __html: qr }}
        />
        <StoreBadges text={stores} />
      </section>
    </>
  );
}
