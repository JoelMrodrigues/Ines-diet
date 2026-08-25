"use client";

import Container from "@/components/ui/Container";
import { booking } from "@/lib/content";

/**
 * Filet de sécurité affiché si une erreur inattendue survient.
 *
 * Le message reste volontairement générique : afficher un détail technique
 * renseignerait un attaquant sur le fonctionnement interne du site.
 */
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    /* `svh` : hauteur d'écran barres du navigateur comprises, pour que le
       bloc reste centré sans jamais dépasser sur mobile. */
    <main id="contenu" className="flex min-h-[70svh] items-center py-16">
      <Container className="text-center">
        <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.14em] text-forest">
          Une erreur est survenue
        </p>
        <h1 className="mb-4 font-serif text-[clamp(1.875rem,6vw,2.75rem)]">
          Quelque chose a coincé.
        </h1>
        <p className="mx-auto mb-8 max-w-[48ch] text-base leading-[1.7] text-ink-soft">
          {/* `booking.fallback` commence déjà par « Si le problème persiste » :
              enchaîner sur la même amorce afficherait la phrase en double. */}
          Désolé pour la gêne. Vous pouvez réessayer. {booking.fallback}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center justify-center rounded-full bg-forest px-7 py-4 text-[15px] font-bold text-white transition-colors hover:bg-forest-hover"
        >
          Réessayer
        </button>
      </Container>
    </main>
  );
}
