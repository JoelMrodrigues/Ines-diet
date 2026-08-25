"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitBooking } from "@/app/actions/booking";
import { BOOKING_INITIAL_STATE, LIMITS } from "@/lib/booking";
import { booking } from "@/lib/content";
import Field from "@/components/booking/Field";
import AvailabilityPicker from "@/components/booking/AvailabilityPicker";

const { fields } = booking;

export default function BookingForm({ onSuccess }: { onSuccess: () => void }) {
  /* `useActionState` relie le formulaire à l'action serveur et fournit
     `pending`, qui passe à `true` pendant tout l'envoi. */
  const [state, formAction, pending] = useActionState(submitBooking, BOOKING_INITIAL_STATE);

  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);

  /* Après un envoi, le bouton qui portait le focus disparaît ou reste en
     place sans lien avec ce qui a changé : le focus retomberait sur le corps
     de page, laissant un utilisateur au clavier perdu au milieu de la
     modale. On le déplace donc sur le message concerné, qui devient aussi le
     point de lecture des lecteurs d'écran. */
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    else if (state.status === "error") errorRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="text-center">
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mb-2 font-serif text-2xl outline-none"
        >
          {booking.success.title}
        </h3>
        <p className="mb-6 text-[15px] leading-[1.6] text-ink-soft">{booking.success.text}</p>
        <button
          type="button"
          onClick={onSuccess}
          className="btn-motion cursor-pointer rounded-full bg-forest px-7 py-3 text-[15px] font-bold text-white hover:bg-forest-hover hover:shadow-[0_8px_18px_-8px_rgba(63,92,58,0.75)] active:bg-forest-active"
        >
          {booking.success.close}
        </button>
      </div>
    );
  }

  const errors = state.errors ?? {};
  const values = state.values ?? {};

  return (
    <form action={formAction} className="space-y-4" noValidate>
      {/* Message général d'erreur, annoncé aux lecteurs d'écran */}
      {state.status === "error" && state.message && (
        <p
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl bg-error-soft px-4 py-3 text-[14px] text-error outline-none"
        >
          {state.message}
          {!state.errors && <span className="mt-1 block text-ink-soft">{booking.fallback}</span>}
        </p>
      )}

      {/* Champ piège anti-robot : hors écran et ignoré des lecteurs d'écran.
          Nommé « company-ref » et non « website » : ce dernier est un nom que
          les gestionnaires de mots de passe remplissent volontiers, ce qui
          ferait passer un vrai patient pour un robot — et perdre sa demande
          en silence. `new-password` décourage aussi l'autoremplissage. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
        <label htmlFor="company-ref">Ne pas remplir</label>
        <input
          id="company-ref"
          name="company-ref"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
        />
      </div>

      <Field id="name" label={fields.name.label} error={errors.name}>
        {(props) => (
          <input
            {...props}
            name="name"
            type="text"
            required
            autoComplete="name"
            maxLength={LIMITS.name}
            defaultValue={values.name}
            placeholder={fields.name.placeholder}
          />
        )}
      </Field>

      <Field id="email" label={fields.email.label} error={errors.email}>
        {(props) => (
          <input
            {...props}
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={LIMITS.email}
            defaultValue={values.email}
            placeholder={fields.email.placeholder}
          />
        )}
      </Field>

      <Field id="phone" label={fields.phone.label} optional error={errors.phone}>
        {(props) => (
          <input
            {...props}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            defaultValue={values.phone}
            placeholder={fields.phone.placeholder}
          />
        )}
      </Field>

      {/* Le créneau n'est plus saisi à la main : calendrier + horaires, qui
          alimentent un champ caché `availability`. */}
      <AvailabilityPicker defaultValue={values.availability} error={errors.availability} />

      <Field
        id="message"
        label={fields.message.label}
        optional
        hint={fields.message.hint}
        error={errors.message}
      >
        {(props) => (
          <textarea
            {...props}
            name="message"
            rows={3}
            maxLength={LIMITS.message}
            defaultValue={values.message}
            placeholder={fields.message.placeholder}
            className={`${props.className} resize-y`}
          />
        )}
      </Field>

      {/* Consentement RGPD */}
      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={[errors.consent ? "consent-error" : null, "consent-hint"]
              .filter(Boolean)
              .join(" ")}
            className="mt-[3px] h-[18px] w-[18px] shrink-0 accent-forest"
          />
          <label htmlFor="consent" className="text-[14px] leading-[1.5] text-ink-soft">
            {fields.consent.label}
          </label>
        </div>
        <p id="consent-hint" className="mt-2 text-[13px] leading-[1.5] text-ink-muted">
          {fields.consent.hint}{" "}
          {/* Un consentement RGPD doit être « éclairé » : la personne doit
              pouvoir consulter l'information avant d'accepter. */}
          <a
            href={fields.consent.linkHref}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            {fields.consent.linkLabel}
          </a>
        </p>
        {errors.consent && (
          <p id="consent-error" role="alert" className="mt-[6px] text-[13px] font-medium text-error">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="btn-motion w-full cursor-pointer rounded-full bg-forest py-4 text-[15px] font-bold text-white hover:bg-forest-hover hover:shadow-[0_8px_18px_-8px_rgba(63,92,58,0.75)] active:bg-forest-active disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
      >
        {pending ? booking.submit.pending : booking.submit.idle}
      </button>
    </form>
  );
}
