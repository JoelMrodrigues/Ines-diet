import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `Politique de confidentialité · ${site.name}` },
  alternates: { canonical: "/politique-de-confidentialite" },
  robots: { index: false },
};

/**
 * ⚠️ À FAIRE RELIRE PAR INÈS AVANT LA MISE EN LIGNE.
 *
 * Cette page doit décrire exactement ce que le formulaire collecte. Les
 * mentions « à compléter » sont les seules informations manquantes : elles
 * dépendent d'Inès (identité, adresse, e-mail de contact, hébergeur).
 */
export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <p>
        Cette page explique quelles informations sont collectées sur ce site, pourquoi, et comment
        exercer vos droits.
      </p>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Responsable du traitement</h2>
        <p>
          {site.name}, diététicienne-nutritionniste. Adresse professionnelle et adresse e-mail de
          contact : à compléter.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Données collectées</h2>
        <p>
          Le formulaire de demande de rendez-vous collecte uniquement : votre nom, votre adresse
          e-mail, et, si vous les renseignez, votre numéro de téléphone, vos disponibilités et un
          message libre.
        </p>
        <p>
          Aucune donnée relative à votre santé n&apos;est demandée ni collectée par ce site. Le
          formulaire sert exclusivement à convenir d&apos;un rendez-vous ; votre situation médicale
          est abordée uniquement pendant la consultation.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Finalité et base légale</h2>
        <p>
          Ces informations servent à vous recontacter pour organiser la consultation demandée. La
          base légale est votre consentement, recueilli par la case à cocher du formulaire. Vous
          pouvez le retirer à tout moment.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Destinataires</h2>
        <p>
          Vos informations sont transmises à {site.name} uniquement. Elles ne sont ni vendues, ni
          cédées, ni utilisées à des fins publicitaires.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Durée de conservation</h2>
        <p>
          Les demandes sans suite sont conservées douze mois au maximum. Si un suivi est engagé, vos
          coordonnées sont conservées selon les obligations applicables au dossier de suivi
          diététique.
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Vos droits</h2>
        <p>
          Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de
          limitation et d&apos;opposition sur vos données. Pour l&apos;exercer, écrivez à
          l&apos;adresse e-mail indiquée ci-dessus. Vous pouvez également introduire une réclamation
          auprès de la CNIL (
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
            cnil.fr
          </a>
          ).
        </p>
      </section>

      <section>
        <h2 className="mb-2 font-serif text-2xl text-ink">Cookies et mesure d&apos;audience</h2>
        <p>
          Ce site ne dépose aucun cookie de suivi et n&apos;utilise aucun outil de mesure
          d&apos;audience. Les polices de caractères sont hébergées sur le site lui-même : aucune
          requête n&apos;est adressée à un service tiers lors de votre visite.
        </p>
      </section>
    </LegalPage>
  );
}
