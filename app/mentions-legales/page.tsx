import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mentions légales — Inès Chaumet",
  robots: { index: false },
};

/** Page obligatoire pour un site professionnel. Textes à compléter avec Inès. */
export default function MentionsLegalesPage() {
  return (
    <main id="contenu">
      <Container className="py-16">
        <Link href="/" className="text-sm">
          ← Retour à l&apos;accueil
        </Link>
        <h1 className="mb-8 mt-6 font-serif text-4xl">Mentions légales</h1>

        <div className="max-w-[65ch] space-y-6 text-base leading-[1.7] text-ink-soft">
          <section>
            <h2 className="mb-2 font-serif text-2xl text-ink">Éditeur du site</h2>
            <p>
              {site.name}, diététicienne-nutritionniste diplômée d&apos;État.
              <br />
              {site.address} · {site.phone}
              <br />
              N° ADELI : à compléter · SIRET : à compléter
            </p>
          </section>
          <section>
            <h2 className="mb-2 font-serif text-2xl text-ink">Hébergement</h2>
            <p>À compléter (nom, adresse et téléphone de l&apos;hébergeur).</p>
          </section>
          <section>
            <h2 className="mb-2 font-serif text-2xl text-ink">Données personnelles</h2>
            <p>
              Ce site ne dépose aucun cookie de suivi et ne collecte aucune donnée personnelle sans
              votre consentement. À compléter lors de la mise en place des formulaires (RGPD).
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
