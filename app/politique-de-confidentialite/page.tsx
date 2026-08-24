import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Politique de confidentialité — ${site.name}`,
  robots: { index: false },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <p>
        Ce site ne dépose aucun cookie de suivi et ne collecte aucune donnée personnelle sans votre
        consentement.
      </p>
      <p>
        Cette page sera complétée lors de la mise en place des formulaires de contact et de prise de
        rendez-vous (données collectées, durée de conservation, droits RGPD).
      </p>
    </LegalPage>
  );
}
