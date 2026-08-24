import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: `Conditions générales · ${site.name}` },
  alternates: { canonical: "/cgv" },
  robots: { index: false },
};

export default function CgvPage() {
  return (
    <LegalPage title="Conditions générales de vente">
      <p>À compléter avec Inès : tarifs, modalités de réservation, annulation, paiement.</p>
    </LegalPage>
  );
}
