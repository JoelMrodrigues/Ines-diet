"use client";

import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { useBooking, type BookingVariant } from "@/components/booking/BookingProvider";

type BookingButtonProps = {
  variant?: BookingVariant;
  style?: "primary" | "secondary";
  size?: "sm" | "md";
  className?: string;
  /** Action complémentaire au clic (refermer le menu mobile, par exemple). */
  onOpen?: () => void;
  children: ReactNode;
};

/**
 * Bouton qui ouvre la modale de rendez-vous.
 *
 * Reprend exactement l'apparence de `Button`, mais rend un vrai `<button>`
 * plutôt qu'un lien : l'action déclenche une fenêtre, elle ne mène pas
 * vers une autre page.
 */
export default function BookingButton({
  variant = "book",
  style = "primary",
  size = "md",
  className,
  onOpen,
  children,
}: BookingButtonProps) {
  const { open } = useBooking();

  return (
    <Button
      variant={style}
      size={size}
      className={className}
      /* Annonce aux lecteurs d'écran qu'une fenêtre va s'ouvrir. */
      ariaHasPopup="dialog"
      onClick={() => {
        onOpen?.();
        open(variant);
      }}
    >
      {children}
    </Button>
  );
}
