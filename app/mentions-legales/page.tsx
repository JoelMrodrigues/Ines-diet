import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `Mentions légales · ${site.name}` },
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false },
};

/** Page obligatoire pour un site professionnel. Textes à compléter avec Inès. */
export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales">
      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Éditeur du site</h2>
        <p>
          {site.name}, diététicienne-nutritionniste diplômée d&apos;État.
          <br />
          Adresse, téléphone, n° ADELI et SIRET : à compléter.
        </p>
      </section>
      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Hébergement</h2>
        <p>À compléter (nom, adresse et téléphone de l&apos;hébergeur).</p>
      </section>
    </LegalPage>
  );
}
