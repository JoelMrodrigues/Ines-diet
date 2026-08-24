import { faq, services, site } from "@/lib/content";
import { siteUrl } from "@/lib/site-config";

/**
 * Données structurées schema.org, au format JSON-LD.
 *
 * Ce bloc invisible décrit l'activité dans un langage que Google comprend :
 * de quel type de professionnel il s'agit, quelles prestations, à quels prix,
 * et les réponses aux questions fréquentes. C'est ce qui permet d'apparaître
 * avec des informations enrichies dans les résultats de recherche.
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
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  /* `JSON.stringify` échappe déjà les guillemets ; on neutralise en plus la
     séquence `</` qui pourrait fermer la balise script prématurément. */
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
  );
}
