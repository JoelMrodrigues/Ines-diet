"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { booking } from "@/lib/content";
import Modal from "@/components/ui/Modal";
import BookingForm from "@/components/booking/BookingForm";

/** Les deux portes d'entrée du formulaire, avec une accroche différente. */
export type BookingVariant = "book" | "profile";

type BookingContextValue = {
  open: (variant: BookingVariant) => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking doit être utilisé à l'intérieur de <BookingProvider>.");
  }
  return context;
}

/**
 * Rend la modale de rendez-vous accessible depuis n'importe quel bouton
 * de la page, sans dupliquer le formulaire à chaque endroit.
 *
 * Une seule instance de la modale existe dans la page ; les boutons se
 * contentent de l'ouvrir avec la variante voulue.
 */
export default function BookingProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<BookingVariant | null>(null);

  const open = useCallback((next: BookingVariant) => setVariant(next), []);
  const close = useCallback(() => setVariant(null), []);

  const value = useMemo(() => ({ open }), [open]);

  /* `variant` sert aussi de clé au formulaire : rouvrir la modale repart
     d'un formulaire vierge plutôt que du dernier état affiché. */
  const intro = variant ? booking.intro[variant] : null;

  return (
    <BookingContext.Provider value={value}>
      {children}

      <Modal open={variant !== null} onClose={close} labelledBy="booking-title">
        {intro && (
          /* `85vh` mesurait la hauteur d'écran *sans* les barres du navigateur
             mobile : le formulaire dépassait donc en bas. `dvh` mesure la
             hauteur réellement visible ; `overscroll-contain` empêche le
             défilement de « déborder » sur la page derrière. La marge de
             1,5 rem correspond à celle posée sur la balise dialog, et les
             2 px retranchés à la bordure de la modale : sans eux, ce bloc
             serait plus haut que son cadre et le bas se retrouverait rogné. */
          <div className="max-h-[calc(100dvh-1.5rem-2px)] overflow-y-auto overscroll-contain p-5 sm:p-8">
            <div className="mb-6 flex items-start justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                <h2
                  id="booking-title"
                  className="font-serif text-[clamp(1.375rem,5vw,1.625rem)] leading-tight"
                >
                  {intro.title}
                </h2>
                <p className="mt-2 text-[15px] leading-[1.6] text-ink-soft">{intro.text}</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={booking.closeLabel}
                /* `p-3` : zone tactile de 44 px, confortable au doigt. */
                className="btn-motion -mr-2 -mt-2 shrink-0 cursor-pointer rounded-full p-3 text-ink-muted hover:bg-sage-soft hover:text-forest active:bg-sage-soft-deep"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 4l10 10M14 4L4 14" />
                </svg>
              </button>
            </div>

            <BookingForm key={variant} onSuccess={close} />
          </div>
        )}
      </Modal>
    </BookingContext.Provider>
  );
}
