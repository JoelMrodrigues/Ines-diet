"use client";

import type { ReactNode } from "react";
import { booking } from "@/lib/content";

type FieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
    className: string;
  }) => ReactNode;
};

/* Le texte indicatif reste opaque : les placeholders portent ici de
   l'information utile (format du téléphone, exemple de disponibilités) et
   doivent donc respecter le contraste minimum de 4,5:1. */
/* `text-[16px]` sur mobile, et pas 15 : dès qu'un champ affiche un texte de
   moins de 16 px, iOS zoome tout seul sur le formulaire au moment où on
   clique dedans — la page part de travers et le visiteur doit dézoomer à la
   main. Un pixel de plus suffit à supprimer ce comportement. On revient à
   15 px sur grand écran, où le problème n'existe pas. */
const inputStyles =
  "w-full rounded-xl border bg-white px-4 py-3 text-[16px] sm:text-[15px] text-ink placeholder:text-ink-muted transition-colors focus:border-forest";

/**
 * Enveloppe un champ de formulaire : étiquette, aide, message d'erreur.
 *
 * Le champ est passé en fonction (`children`) pour recevoir les attributs
 * d'accessibilité déjà calculés — `aria-describedby` doit pointer à la fois
 * vers l'aide et vers l'erreur quand les deux sont présentes.
 */
export default function Field({ id, label, optional, hint, error, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-[6px] block text-[14px] font-semibold">
        {label}
        {optional && (
          <span className="ml-2 font-normal text-ink-muted">({booking.optionalMark})</span>
        )}
      </label>

      {hint && (
        <p id={hintId} className="mb-2 text-[13px] leading-[1.5] text-ink-muted">
          {hint}
        </p>
      )}

      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
        className: `${inputStyles} ${error ? "border-error" : "border-line-strong"}`,
      })}

      {error && (
        <p id={errorId} role="alert" className="mt-[6px] text-[13px] font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}
