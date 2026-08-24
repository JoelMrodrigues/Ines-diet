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
  message: 1500,
} as const;

/* ==================================================================
   Créneaux de rendez-vous

   Le champ « disponibilités » n'est plus du texte libre : le visiteur
   choisit un jour dans un calendrier, puis une heure parmi celles
   proposées. La valeur transmise a donc une forme fixe —
   `2026-09-14T14:00` — que le serveur peut vérifier au lieu de faire
   confiance à une phrase.
================================================================== */

/** Horaires proposés du lundi au vendredi. */
const WEEKDAY_SLOTS = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"] as const;

/** Le samedi, uniquement le matin. */
const SATURDAY_SLOTS = ["09:00", "10:00", "11:00"] as const;

/**
 * Fenêtre de réservation, en jours à partir d'aujourd'hui.
 *
 * `min: 1` — le premier créneau proposé est demain : la demande doit
 * d'abord être lue et confirmée, ce qui prend jusqu'à 24 h.
 */
export const BOOKING_WINDOW = { min: 1, max: 60 } as const;

/** Écrit une date au format `AAAA-MM-JJ`, dans le fuseau du visiteur. */
export function toIsoDay(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Transforme `AAAA-MM-JJ` en objet `Date` local, à midi.
 *
 * Pourquoi midi : une chaîne *sans heure* est interprétée par JavaScript
 * en temps universel (UTC), pas en heure locale. `new Date("2026-09-14")`
 * donne donc la veille au soir dans plusieurs fuseaux — et le calendrier
 * décale d'un jour. Ajouter une heure force la lecture en heure locale,
 * et midi laisse 12 h de marge des deux côtés d'un changement d'heure.
 */
export function fromIsoDay(iso: string): Date {
  return new Date(`${iso}T12:00:00`);
}

/** Décale une date d'un nombre de jours (négatif pour reculer). */
export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

/** Horaires ouverts ce jour-là ; tableau vide = fermé (dimanche). */
export function slotsForDay(iso: string): readonly string[] {
  const weekday = fromIsoDay(iso).getDay();
  if (weekday === 0) return [];
  if (weekday === 6) return SATURDAY_SLOTS;
  return WEEKDAY_SLOTS;
}

/** Bornes de la fenêtre de réservation, au format `AAAA-MM-JJ`. */
export function bookingBounds(today = new Date()): { min: string; max: string } {
  return {
    min: toIsoDay(addDays(today, BOOKING_WINDOW.min)),
    max: toIsoDay(addDays(today, BOOKING_WINDOW.max)),
  };
}

/** Un jour est réservable s'il est dans la fenêtre et qu'il reste ouvert. */
export function isSelectableDay(iso: string, bounds: { min: string; max: string }): boolean {
  /* Comparaison de chaînes : au format `AAAA-MM-JJ`, l'ordre alphabétique
     est aussi l'ordre chronologique. Pas besoin de convertir en dates. */
  return iso >= bounds.min && iso <= bounds.max && slotsForDay(iso).length > 0;
}

/** Premier jour réservable à partir de la borne basse. */
export function firstSelectableDay(bounds: { min: string; max: string }): string {
  let day = bounds.min;
  while (day <= bounds.max && slotsForDay(day).length === 0) {
    day = toIsoDay(addDays(fromIsoDay(day), 1));
  }
  return day;
}

const AVAILABILITY_PATTERN = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/;

/** Sépare `2026-09-14T14:00` en `{ day, slot }`, ou `null` si la forme est cassée. */
export function parseAvailability(value: string): { day: string; slot: string } | null {
  const match = AVAILABILITY_PATTERN.exec(value.trim());
  if (!match) return null;
  const [, day, slot] = match;
  /* Le motif accepte `2026-13-45` : on vérifie que la date existe vraiment
     en la reconstruisant et en comparant au texte de départ. */
  const date = fromIsoDay(day);
  if (Number.isNaN(date.getTime()) || toIsoDay(date) !== day) return null;
  return { day, slot };
}

/** Version lisible pour un humain : « lundi 14 septembre 2026 à 14:00 ». */
export function formatAvailability(value: string): string {
  const parsed = parseAvailability(value);
  if (!parsed) return "";
  return new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeStyle: "short" }).format(
    new Date(`${parsed.day}T${parsed.slot}`),
  );
}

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

  /* Le créneau est facultatif, mais s'il est là il doit correspondre à une
     case réellement proposée par le calendrier. On ne se fie pas au fait
     que la valeur vienne de notre propre formulaire : n'importe qui peut
     poster ce qu'il veut à cette adresse. */
  if (availability) {
    const parsed = parseAvailability(availability);
    const now = new Date();
    /* Un jour de marge de part et d'autre : le serveur et le visiteur ne
       sont pas forcément dans le même fuseau horaire, et un créneau choisi
       le soir à Paris ne doit pas être refusé parce qu'un serveur en heure
       universelle est déjà « demain ». */
    const bounds = {
      min: toIsoDay(addDays(now, BOOKING_WINDOW.min - 1)),
      max: toIsoDay(addDays(now, BOOKING_WINDOW.max + 1)),
    };

    const valid =
      parsed !== null &&
      isSelectableDay(parsed.day, bounds) &&
      slotsForDay(parsed.day).includes(parsed.slot);

    if (!valid) {
      errors.availability = "Merci de choisir un créneau proposé dans le calendrier.";
    }
  }

  if (message.length > LIMITS.message) {
    errors.message = `Message trop long (${LIMITS.message} caractères maximum).`;
  }

  if (values.consent !== "on") {
    errors.consent = "Votre accord est nécessaire pour traiter la demande.";
  }

  return errors;
}
