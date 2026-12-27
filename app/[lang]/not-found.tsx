import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getDictionary } from "../_i18n/dictionaries";

/** Page introuvable, dans la langue de l'adresse demandée. */
export default async function NotFound() {
  const dict = await getDictionary();
  return (
    <section className="motif bg-sun text-ink">
      <div className="mx-auto max-w-6xl px-4 py-24 text-center sm:px-8">
        <p className="font-display text-7xl font-black">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">{dict.notFound.title}</h1>
        <p className="mt-2 text-ink/75">{dict.notFound.text}</p>
        <Link href={`/${dict.locale}`} className="press mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-white">
          {dict.notFound.home} <ArrowRight aria-hidden size={18} />
        </Link>
      </div>
    </section>
  );
}
