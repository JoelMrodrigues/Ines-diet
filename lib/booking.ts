/**
 * Règles de validation d'une demande de rendez-vous.
 *
 * Ce fichier est partagé par le navigateur et le serveur : les mêmes règles
 * s'appliquent des deux côtés. Le contrôle côté navigateur est un confort
 * (retour immédiat) ; celui du serveur est la vraie sécurité, car on ne peut
 * jamais faire confiance à ce qui arrive dans une requête, même depuis son
 * propre formulaire.
 */

export type BookingField = "name" | "email" | "phone" | "availability" | "message" | "consent";

export type BookingValues = Record<BookingField, string>;

/** Erreurs par champ : `{ email: "L'adresse e-mail semble incomplète." }` */
export type BookingErrors = Partial<Record<BookingField, string>>;

export type BookingState = {
  status: "idle" | "success" | "error";
  /** Message général, affiché en haut du formulaire. */
  message?: string;
  errors?: BookingErrors;
  /** Valeurs ressaisies, pour ne pas vider le formulaire après une erreur. */
  values?: Partial<BookingValues>;
};

export const BOOKING_INITIAL_STATE: BookingState = { status: "idle" };

/** Longueurs maximales : bornent la taille des données acceptées. */
export const LIMITS = {
  name: 80,
  email: 160,
  phone: 30,
  availability: 200,
  message: 1500,
} as const;

/**
 * Contrôle d'e-mail volontairement permissif : un motif trop strict rejette
 * des adresses valides (apostrophes, nouveaux domaines…). La seule preuve
 * qu'une adresse existe reste l'envoi d'un message.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Un numéro français, avec ou sans espaces, points ou indicatif +33. */
const PHONE_PATTERN = /^(?:\+33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;

/**
 * Retire les retours à la ligne d'une valeur.
 *
 * Indispensable avant que `name` et `email` ne soient réinjectés dans les
 * en-têtes d'un e-mail : un retour à la ligne y permettrait d'ajouter des
 * destinataires cachés (injection d'en-tête). On assainit dès la validation,
 * pour ne pas dépendre du souvenir de le faire plus tard.
 */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function validateBooking(values: Partial<BookingValues>): BookingErrors {
  const errors: BookingErrors = {};
  const name = singleLine(values.name ?? "");
  const email = singleLine(values.email ?? "");
  const phone = singleLine(values.phone ?? "");
  const availability = singleLine(values.availability ?? "");
  const message = values.message?.trim() ?? "";

  if (name.length < 2) {
    errors.name = "Merci d'indiquer votre nom.";
  } else if (name.length > LIMITS.name) {
    errors.name = `Nom trop long (${LIMITS.name} caractères maximum).`;
  }

  if (!email) {
    errors.email = "Merci d'indiquer votre adresse e-mail.";
  } else if (email.length > LIMITS.email || !EMAIL_PATTERN.test(email)) {
    errors.email = "Cette adresse e-mail semble incomplète.";
  }

  /* Le téléphone est facultatif : on ne le vérifie que s'il est renseigné. */
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "Ce numéro de téléphone semble incorrect.";
  }

  if (availability.length > LIMITS.availability) {
    errors.availability = `Trop long (${LIMITS.availability} caractères maximum).`;
  }

  if (message.length > LIMITS.message) {
    errors.message = `Message trop long (${LIMITS.message} caractères maximum).`;
  }

  if (values.consent !== "on") {
    errors.consent = "Votre accord est nécessaire pour traiter la demande.";
  }

  return errors;
}
