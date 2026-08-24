"use client";

import { useCallback, useEffect, useRef } from "react";
import type { ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  /** `id` du titre de la modale, pour que les lecteurs d'écran l'annoncent. */
  labelledBy: string;
  children: ReactNode;
};

/**
 * Fenêtre modale accessible, bâtie sur la balise HTML native `<dialog>`.
 *
 * Pourquoi `<dialog>` plutôt qu'un `<div>` maison : le navigateur fournit
 * gratuitement trois comportements qu'on implémente souvent mal à la main —
 *   1. le focus reste piégé dans la modale (impossible de tabuler derrière) ;
 *   2. la touche Échap ferme la fenêtre ;
 *   3. le focus revient tout seul sur le bouton d'origine à la fermeture.
 *
 * Il ne reste qu'à gérer le clic sur le fond et le blocage du défilement.
 */
export default function Modal({ open, onClose, labelledBy, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  /* Ouvre / ferme la balise en suivant la prop `open`. */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  /* L'événement natif `close` couvre la touche Échap comme la fermeture par code. */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  /* Empêche la page de défiler derrière la modale. */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  /* Un clic sur le fond sombre vise le `<dialog>` lui-même, jamais son contenu. */
  const handleBackdropClick = useCallback(
    (event: React.MouseEvent<HTMLDialogElement>) => {
      if (event.target === dialogRef.current) onClose();
    },
    [onClose],
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onClick={handleBackdropClick}
      /* `100vw-1.5rem` : sur un écran de 320 px, 2 rem de marge ne laissaient
         que 288 px pour le formulaire. La hauteur maximale, elle, est fixée
         en `dvh` dans `globals.css` (voir la règle `dialog`). */
      className="w-[min(560px,calc(100vw-1.5rem))] rounded-2xl border border-line bg-cream p-0 text-ink shadow-card open:animate-modal-in sm:rounded-3xl"
    >
      {children}
    </dialog>
  );
}
