import Link from "next/link";
import type { ReactNode } from "react";
import Container from "@/components/ui/Container";

/** Gabarit commun aux pages légales (mentions, confidentialité, CGV). */
export default function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main id="contenu">
      <Container className="py-16">
        <Link href="/" className="text-sm">
          ← Retour à l&apos;accueil
        </Link>
        <h1 className="mb-8 mt-6 font-serif text-4xl">{title}</h1>
        <div className="max-w-[65ch] space-y-6 text-base leading-[1.7] text-ink-soft">{children}</div>
      </Container>
    </main>
  );
}
