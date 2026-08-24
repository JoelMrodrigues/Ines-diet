"use server";

import { headers } from "next/headers";
import {
  type BookingState,
  type BookingValues,
  validateBooking,
} from "@/lib/booking";

/* ------------------------------------------------------------------
   Limitation de débit (« rate limiting »)

   Un formulaire public sans protection se fait inonder de spam en
   quelques jours. On garde en mémoire, par adresse IP, l'horodatage des
   dernières demandes, et on refuse au-delà du quota.

   ⚠️ Limite connue : cette mémoire est propre à chaque instance du
   serveur et disparaît à chaque redéploiement. C'est suffisant pour un
   site vitrine ; en cas de trafic important, il faudra un stockage
   partagé (Redis, Upstash).
------------------------------------------------------------------- */
const RATE_LIMIT = { maxRequests: 3, windowMs: 60 * 60 * 1000 } as const;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (requestLog.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT.windowMs,
  );

  if (recent.length >= RATE_LIMIT.maxRequests) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);

  /* Purge des adresses inactives, pour que la mémoire ne gonfle pas indéfiniment. */
  if (requestLog.size > 5000) {
    for (const [key, timestamps] of requestLog) {
      if (timestamps.every((t) => now - t >= RATE_LIMIT.windowMs)) requestLog.delete(key);
    }
  }

  return false;
}

async function getClientIp(): Promise<string> {
  const headerList = await headers();
  /* `x-forwarded-for` peut contenir une chaîne de relais : la première
     adresse est celle du visiteur. */
  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headerList.get("x-real-ip") ?? "inconnue";
}

/**
 * Traite une demande de rendez-vous envoyée depuis la modale.
 *
 * S'exécute uniquement sur le serveur : aucune clé ni logique sensible
 * n'atteint le navigateur.
 *
 * 🚧 ÉTAPE SUIVANTE — l'envoi réel n'est pas encore branché. Pour l'instant
 * la demande validée est écrite dans la console du serveur (visible dans le
 * terminal `npm run dev`), ce qui permet de vérifier toute la chaîne. Le
 * branchement de l'envoi d'e-mail (Resend) se fera à la fin de la phase 2 :
 * il suffira de remplacer le bloc `console.info` ci-dessous.
 */
export async function submitBooking(
  _previousState: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const values: Partial<BookingValues> = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    availability: String(formData.get("availability") ?? ""),
    message: String(formData.get("message") ?? ""),
    consent: String(formData.get("consent") ?? ""),
  };

  /* Champ piège : invisible à l'écran, donc jamais rempli par un humain.
     S'il contient quelque chose, c'est un robot. On répond « succès » sans
     rien traiter : inutile de lui indiquer qu'il a été repéré. */
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const errors = validateBooking(values);
  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Merci de corriger les champs signalés.",
      errors,
      /* On ne renvoie pas le consentement : la case doit être recochée. */
      values: { ...values, consent: "" },
    };
  }

  if (isRateLimited(await getClientIp())) {
    return {
      status: "error",
      message:
        "Vous avez déjà envoyé plusieurs demandes. Merci de patienter avant de réessayer, ou d'écrire directement par e-mail.",
      values: { ...values, consent: "" },
    };
  }

  // ────────────────────────────────────────────────────────────────
  // 🚧 À REMPLACER par l'envoi d'e-mail (Resend) en fin de phase 2.
  console.info("[demande de rendez-vous]", {
    name: values.name?.trim(),
    email: values.email?.trim(),
    phone: values.phone?.trim() || "(non renseigné)",
    availability: values.availability?.trim() || "(non renseigné)",
    message: values.message?.trim() || "(aucun)",
  });
  // ────────────────────────────────────────────────────────────────

  return { status: "success" };
}
