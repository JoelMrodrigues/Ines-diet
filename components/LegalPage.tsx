import Link from "next/link";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";

/** Gabarit commun aux pages légales (mentions, confidentialité, CGV). */
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="contenu">
      <Container className="py-12 sm:py-16">
        <Link href="/" className="inline-block py-1 text-sm">
          ← Retour à l&apos;accueil
        </Link>
        {/* Titre fluide : « Politique de confidentialité » ne tenait pas en
            36 px sur un écran de 320 px. */}
        <h1 className="mb-8 mt-6 font-serif text-[clamp(1.75rem,6vw,2.25rem)]">{title}</h1>
        <div className="max-w-[65ch] space-y-6 text-base leading-[1.7] text-ink-soft">{children}</div>
      </Container>
    </main>
  );
}
