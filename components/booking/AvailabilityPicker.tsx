"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  addDays,
  bookingBounds,
  firstSelectableDay,
  fromIsoDay,
  isSelectableDay,
  parseAvailability,
  slotsForDay,
  toIsoDay,
} from "@/lib/booking";
import { booking } from "@/lib/content";

const texts = booking.fields.availability;

const MONTH_TITLE = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });
const WEEKDAY_SHORT = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
const WEEKDAY_LONG = new Intl.DateTimeFormat("fr-FR", { weekday: "long" });
const DAY_FULL = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

/* Le 1ᵉʳ janvier 2024 était un lundi : en partant de là, sept jours de suite
   donnent les en-têtes de colonnes dans l'ordre français (lundi → dimanche). */
const WEEK_HEADS = Array.from({ length: 7 }, (_, index) => {
  const date = new Date(2024, 0, 1 + index);
  return {
    short: WEEKDAY_SHORT.format(date).replace(".", ""),
    long: WEEKDAY_LONG.format(date),
  };
});

/** Découpe un mois (`AAAA-MM`) en semaines complètes commençant le lundi. */
function weeksOfMonth(monthKey: string): string[][] {
  const [year, month] = monthKey.split("-").map(Number);
  const first = new Date(year, month - 1, 1, 12);

  /* `getDay()` compte à partir du dimanche (0). Ce décalage le ramène à une
     semaine qui démarre le lundi, comme sur un calendrier français. */
  const offset = (first.getDay() + 6) % 7;
  /* Jour 0 du mois suivant = dernier jour de celui-ci. */
  const length = new Date(year, month, 0).getDate();

  const start = addDays(first, -offset);
  const cellCount = Math.ceil((offset + length) / 7) * 7;

  const weeks: string[][] = [];
  for (let index = 0; index < cellCount; index += 7) {
    weeks.push(Array.from({ length: 7 }, (_, day) => toIsoDay(addDays(start, index + day))));
  }
  return weeks;
}

type AvailabilityPickerProps = {
  /** Valeur ressaisie après une erreur d'envoi, au format `AAAA-MM-JJTHH:MM`. */
  defaultValue?: string;
  error?: string;
};

/**
 * Choix d'un créneau : un calendrier mensuel, puis les horaires du jour retenu.
 *
 * Le champ envoyé au serveur reste un simple champ caché (`availability`) :
 * tout le reste du formulaire, la validation et l'action serveur continuent
 * de travailler sur une seule valeur, de forme désormais garantie.
 *
 * Clavier : le calendrier suit le motif ARIA « grille ». Une seule case est
 * atteignable au Tab ; les flèches déplacent ensuite le focus de jour en jour
 * (↑ ↓ = semaine, Origine/Fin = début/fin de semaine, Page ↑ ↓ = mois).
 * Les jours fermés portent `aria-disabled` plutôt que `disabled` : ils restent
 * annoncés et traversables, sinon la navigation buterait sur chaque dimanche.
 */
export default function AvailabilityPicker({
  defaultValue = "",
  error,
}: AvailabilityPickerProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const monthId = `${id}-month`;

  /* Les bornes dépendent de la date du jour : on les fige au premier rendu,
     sinon chaque re-rendu recalculerait un calendrier légèrement différent. */
  const bounds = useMemo(() => bookingBounds(), []);

  /* Après une erreur de formulaire, on ne restaure la sélection que si elle
     est toujours valable — un créneau peut avoir expiré entre-temps. */
  const initial = useMemo(() => {
    const parsed = parseAvailability(defaultValue);
    if (!parsed) return null;
    if (!isSelectableDay(parsed.day, bounds)) return null;
    if (!slotsForDay(parsed.day).includes(parsed.slot)) return null;
    return parsed;
  }, [defaultValue, bounds]);

  const [day, setDay] = useState<string | null>(initial?.day ?? null);
  const [slot, setSlot] = useState<string | null>(initial?.slot ?? null);

  /* `cursor` = la case du calendrier atteignable au Tab. Son mois est aussi
     le mois affiché : une seule valeur, donc jamais de désaccord entre le
     titre du calendrier et la case qui a le focus. */
  const [cursor, setCursor] = useState<string>(() => initial?.day ?? firstSelectableDay(bounds));

  const gridRef = useRef<HTMLTableElement>(null);
  /* Déplacer le focus n'a de sens qu'après une touche du clavier : à la
     souris, forcer le focus ferait sauter la page. Ce drapeau distingue
     les deux cas. */
  const shouldFocus = useRef(false);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-day="${cursor}"]`)?.focus();
  }, [cursor]);

  const monthKey = cursor.slice(0, 7);
  const weeks = useMemo(() => weeksOfMonth(monthKey), [monthKey]);
  const daySlots = day ? slotsForDay(day) : [];

  /* Le curseur ne sort jamais de la fenêtre de réservation. */
  const clamp = (iso: string) => (iso < bounds.min ? bounds.min : iso > bounds.max ? bounds.max : iso);

  const moveCursor = (days: number) => {
    shouldFocus.current = true;
    setCursor((current) => clamp(toIsoDay(addDays(fromIsoDay(current), days))));
  };

  const shiftMonth = (delta: number, focus = false) => {
    shouldFocus.current = focus;
    setCursor((current) => {
      const date = fromIsoDay(current);
      const target = new Date(date.getFullYear(), date.getMonth() + delta, 1, 12);
      /* Le 31 n'existe pas partout : on retombe sur le dernier jour du mois. */
      const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      target.setDate(Math.min(date.getDate(), lastDay));
      return clamp(toIsoDay(target));
    });
  };

  const selectDay = (iso: string) => {
    /* Clic souris : le navigateur place déjà le focus sur le bouton cliqué,
       inutile d'y toucher. Remettre le drapeau à zéro évite qu'un
       déplacement clavier resté sans effet (curseur bloqué sur une borne)
       ne vienne déplacer le focus au clic suivant. */
    shouldFocus.current = false;
    setCursor(iso);
    setDay(iso);
    /* On garde l'heure déjà choisie si elle existe aussi ce jour-là : changer
       de jour ne doit pas obliger à tout resélectionner. */
    setSlot((current) => (current && slotsForDay(iso).includes(current) ? current : null));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTableElement>) => {
    const steps: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };

    if (event.key in steps) {
      event.preventDefault();
      moveCursor(steps[event.key]);
      return;
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const weekday = (fromIsoDay(cursor).getDay() + 6) % 7;
      moveCursor(event.key === "Home" ? -weekday : 6 - weekday);
      return;
    }

    if (event.key === "PageUp" || event.key === "PageDown") {
      event.preventDefault();
      shiftMonth(event.key === "PageUp" ? -1 : 1, true);
    }
  };

  const canGoBack = monthKey > bounds.min.slice(0, 7);
  const canGoForward = monthKey < bounds.max.slice(0, 7);

  return (
    <fieldset
      aria-describedby={[hintId, error ? errorId : null].filter(Boolean).join(" ")}
      className="min-w-0"
    >
      <legend className="mb-[6px] text-[14px] font-semibold">
        {texts.label}
        <span className="ml-2 font-normal text-ink-muted">({booking.optionalMark})</span>
      </legend>

      <p id={hintId} className="mb-2 text-[13px] leading-[1.5] text-ink-muted">
        {texts.hint}
      </p>

      <div
        className={`rounded-xl border bg-white p-3 ${error ? "border-error" : "border-line-strong"}`}
      >
        {/* En-tête : mois affiché et navigation */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <NavButton
            label={texts.previousMonth}
            disabled={!canGoBack}
            onClick={() => shiftMonth(-1)}
            direction="left"
          />
          {/* `aria-live` : au clavier, franchir un mois avec les flèches change
              le titre sans que rien ne le signale autrement. */}
          <span
            id={monthId}
            aria-live="polite"
            className="text-[15px] font-semibold capitalize"
          >
            {MONTH_TITLE.format(fromIsoDay(cursor))}
          </span>
          <NavButton
            label={texts.nextMonth}
            disabled={!canGoForward}
            onClick={() => shiftMonth(1)}
            direction="right"
          />
        </div>

        <table
          ref={gridRef}
          role="grid"
          aria-labelledby={monthId}
          onKeyDown={handleKeyDown}
          className="w-full table-fixed border-collapse"
        >
          <thead>
            <tr>
              {WEEK_HEADS.map((head) => (
                <th
                  key={head.long}
                  scope="col"
                  abbr={head.long}
                  className="pb-1 text-[12px] font-medium capitalize text-ink-muted"
                >
                  {head.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week) => (
              <tr key={week[0]}>
                {week.map((iso) => {
                  /* Les débordements sur les mois voisins restent vides : ils
                     n'ajoutent rien et alourdissent la lecture. Les flèches du
                     clavier changent de mois toutes seules. */
                  if (iso.slice(0, 7) !== monthKey) return <td key={iso} className="p-[2px]" />;

                  const selectable = isSelectableDay(iso, bounds);
                  const isSelected = iso === day;

                  return (
                    <td key={iso} role="gridcell" aria-selected={isSelected} className="p-[2px]">
                      <button
                        type="button"
                        data-day={iso}
                        tabIndex={iso === cursor ? 0 : -1}
                        aria-disabled={!selectable}
                        aria-label={DAY_FULL.format(fromIsoDay(iso))}
                        onClick={() => selectable && selectDay(iso)}
                        className={dayStyles(selectable, isSelected)}
                      >
                        {Number(iso.slice(8))}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Horaires du jour retenu */}
      <div className="mt-3">
        {!day && <p className="text-[13px] leading-[1.5] text-ink-muted">{texts.pickDay}</p>}

        {day && daySlots.length === 0 && (
          <p className="text-[13px] leading-[1.5] text-ink-muted">{texts.closed}</p>
        )}

        {day && daySlots.length > 0 && (
          <>
            <p className="mb-2 text-[14px] font-semibold">
              {texts.slotsFor}{" "}
              <span className="font-normal text-ink-soft">
                — {DAY_FULL.format(fromIsoDay(day))}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {daySlots.map((value) => {
                const isSelected = value === slot;
                return (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSlot(isSelected ? null : value)}
                    className={`btn-motion min-w-[74px] cursor-pointer rounded-full border px-4 py-2 text-[14px] font-semibold ${
                      isSelected
                        ? "border-forest bg-forest text-white"
                        : "border-line-strong bg-white text-ink hover:border-forest hover:bg-sage-soft"
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Récapitulatif : annoncé aux lecteurs d'écran dès que le choix est complet. */}
      <p role="status" className="mt-3 text-[13px] leading-[1.5] text-ink-soft">
        {day && slot ? (
          <>
            <span className="font-semibold text-ink">{texts.selected}</span>{" "}
            {DAY_FULL.format(fromIsoDay(day))} à {slot} — {texts.note}
          </>
        ) : (
          texts.note
        )}
      </p>

      {/* La seule valeur réellement envoyée. Vide tant que jour ET heure ne
          sont pas tous deux choisis : un jour sans horaire n'aiderait pas. */}
      <input type="hidden" name="availability" value={day && slot ? `${day}T${slot}` : ""} />

      {error && (
        <p id={errorId} role="alert" className="mt-[6px] text-[13px] font-medium text-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}

/** Classes d'une case du calendrier, selon qu'elle est ouverte ou retenue. */
function dayStyles(selectable: boolean, selected: boolean): string {
  const base =
    "flex h-10 w-full items-center justify-center rounded-lg text-[14px] transition-colors";

  if (selected) return `${base} cursor-pointer bg-forest font-bold text-white`;
  if (!selectable) return `${base} cursor-not-allowed text-ink-muted opacity-45`;
  return `${base} cursor-pointer font-medium text-ink hover:bg-sage-soft hover:text-forest`;
}

function NavButton({
  label,
  disabled,
  onClick,
  direction,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  direction: "left" | "right";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      /* `p-2,5` + icône : environ 40 px de zone tactile, sans écraser l'en-tête. */
      className="btn-motion shrink-0 cursor-pointer rounded-full p-[10px] text-ink-soft hover:bg-sage-soft hover:text-forest disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-ink-soft"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={direction === "left" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"} />
      </svg>
    </button>
  );
}
