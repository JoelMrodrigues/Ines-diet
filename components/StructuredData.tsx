import { faq, services, site } from "@/lib/content";
import { siteUrl } from "@/lib/site-config";

/**
 * Sérialise un bloc JSON-LD.
 *
 * `JSON.stringify` échappe déjà les guillemets ; on neutralise en plus la
 * séquence `</` qui pourrait fermer la balise script prématurément.
 */
function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

/**
 * Données structurées schema.org, au format JSON-LD.
 *
 * Ce bloc invisible décrit l'activité dans un langage que Google comprend :
 * de quel type de professionnel il s'agit, quelles prestations et à quels
 * prix. C'est ce qui permet d'apparaître avec des informations enrichies dans
 * les résultats de recherche.
 *
 * Les questions fréquentes sont décrites à part, par `FaqStructuredData` :
 * un bloc `FAQPage` doit être posé sur la page qui affiche réellement les
 * questions — depuis qu'elles ont leur page, ce n'est plus l'accueil.
 */
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dietitian",
        "@id": `${siteUrl}/#cabinet`,
        name: site.name,
        description:
          "Diététicienne-nutritionniste diplômée d'État. Accompagnement nutritionnel personnalisé en téléconsultation.",
        url: siteUrl,
        image: `${siteUrl}/opengraph-image`,
        priceRange: "35 € – 125 €",
        /* Activité exercée à distance, sans adresse d'accueil du public. */
        areaServed: { "@type": "Country", name: "France" },
        availableService: services.items.map((item) => ({
          "@type": "MedicalTherapy",
          name: item.title,
          description: item.text,
        })),
        makesOffer: services.items.map((item) => ({
          "@type": "Offer",
          name: item.title,
          description: item.text,
          price: item.price.replace(/[^\d]/g, ""),
          priceCurrency: "EUR",
        })),
      },
    ],
  };

  return <JsonLd data={data} />;
}

/**
 * Questions fréquentes, pour la page `/faq` uniquement.
 *
 * C'est ce bloc qui permet à Google d'afficher les questions directement dans
 * ses résultats. `about` le rattache à la fiche du cabinet décrite sur
 * l'accueil, pour que les deux pages soient comprises comme un même site.
 */
export function FaqStructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/faq`,
    url: `${siteUrl}/faq`,
    name: faq.metaTitle,
    about: { "@id": `${siteUrl}/#cabinet` },
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return <JsonLd data={data} />;
}
