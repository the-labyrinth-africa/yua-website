import { notFound } from "next/navigation";

/** Toute adresse inconnue sous une langue (`/fr/xyz`) affiche la page introuvable de cette langue, dans la mise en page du site. */
export default function UnknownPage() {
  notFound();
}
