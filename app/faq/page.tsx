import type { Metadata } from "next";

import BookingProvider from "@/components/booking/BookingProvider";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { FaqStructuredData } from "@/components/StructuredData";
import { faq } from "@/lib/content";

/**
 * Page « Besoin d'aide » — les questions fréquentes, sorties de l'accueil.
 *
 * Contrairement aux pages légales (`LegalPage`), elle reprend l'en-tête et le
 * pied de page complets : c'est une page de contenu, pas une annexe. Le
 * visiteur qui y arrive doit pouvoir prendre rendez-vous sans repasser par
 * l'accueil — d'où le `BookingProvider`, qui alimente le bouton de l'en-tête.
 *
 * L'URL reste `/faq` alors que le lien s'appelle « Besoin d'aide » : c'est ce
 * que les gens tapent et ce que Google comprend, et le libellé pourra changer
 * sans casser l'adresse.
 */
/* ⚠️ Un objet `openGraph` déclaré ici **remplace intégralement** celui de
   `app/layout.tsx` — Next ne fusionne pas les deux champ par champ. Tout ce
   qui n'est pas répété ci-dessous disparaît : sans `images`, le lien partagé
   sur WhatsApp ou LinkedIn s'affiche en texte nu, alors que l'accueil montre
   sa vignette. Même raison pour le bloc `twitter` : sans lui, la page hérite
   du titre de l'accueil et annonce « Diététicienne-Nutritionniste en
   téléconsultation » sur une page de questions fréquentes. */
export const metadata: Metadata = {
  title: faq.metaTitle,
  description: faq.metaDescription,
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Inès Basrour",
    url: "/faq",
    title: faq.metaTitle,
    description: faq.metaDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Inès Basrour — Diététicienne-Nutritionniste en téléconsultation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: faq.metaTitle,
    description: faq.metaDescription,
  },
};

export default function FaqPage() {
  return (
    <BookingProvider>
      <FaqStructuredData />
      <Header />
      {/* `tabIndex={-1}` : sans lui, Safari ignore le lien d'évitement et le
          focus ne se déplace pas sur le contenu. */}
      <main id="contenu" tabIndex={-1} className="scroll-anchor outline-none">
        <Faq />
      </main>
      <Footer />
    </BookingProvider>
  );
}
