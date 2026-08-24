"use server";

import { headers } from "next/headers";
import {
  type BookingState,
  type BookingValues,
  formatAvailability,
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
const RATE_LIMIT = { maxRequests: 5, windowMs: 60 * 60 * 1000 } as const;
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

/**
 * Identifie le visiteur pour le quota.
 *
 * `x-forwarded-for` est une liste construite au fil des relais :
 * `client, proxy1, proxy2`. Le début est fourni par le client et se falsifie
 * trivialement — un robot qui change de valeur à chaque envoi annulerait le
 * quota. Seule la **dernière** entrée est écrite par le relais le plus proche
 * du serveur, donc la seule que l'on puisse considérer comme fiable.
 */
async function getClientIp(): Promise<string> {
  const headerList = await headers();

  /* En-tête posé par la plateforme d'hébergement : le plus sûr quand il existe. */
  const platformIp = headerList.get("x-real-ip") ?? headerList.get("cf-connecting-ip");
  if (platformIp) return platformIp.trim();

  const forwarded = headerList.get("x-forwarded-for");
  if (forwarded) {
    const chain = forwarded.split(",");
    return chain[chain.length - 1].trim();
  }

  return "inconnue";
}

/** Un champ de formulaire peut contenir un fichier : seul le texte nous intéresse. */
function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Traite une demande de rendez-vous envoyée depuis la modale.
 *
 * S'exécute uniquement sur le serveur : aucune clé ni logique sensible
 * n'atteint le navigateur.
 *
 * 🚧 ÉTAPE SUIVANTE — l'envoi réel n'est pas encore branché. En développement,
 * la demande validée s'affiche dans le terminal `npm run dev`, ce qui permet
 * de vérifier toute la chaîne. En production, rien n'est journalisé : des
 * coordonnées en clair dans les logs de l'hébergeur constitueraient un
 * traitement de données personnelles non déclaré, à durée de conservation
 * non maîtrisée.
 *
 * ⚠️ Tant que ce branchement n'est pas fait, le formulaire annonce un succès
 * sans que personne ne reçoive la demande. À traiter AVANT toute mise en ligne.
 */
export async function submitBooking(
  _previousState: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const values: Partial<BookingValues> = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    phone: readField(formData, "phone"),
    availability: readField(formData, "availability"),
    message: readField(formData, "message"),
    consent: readField(formData, "consent"),
  };

  /* Le quota est vérifié EN PREMIER, avant le piège à robots et la
     validation : sinon il suffirait d'envoyer des données invalides pour
     marteler le serveur sans jamais faire avancer le compteur. */
  const rateLimited = isRateLimited(await getClientIp());

  /* Champ piège : hors écran, donc jamais rempli par un humain. S'il contient
     quelque chose, c'est un robot. On répond « succès » sans rien traiter :
     inutile de lui indiquer qu'il a été repéré.
     La trace serveur permet de détecter d'éventuels faux positifs — un
     gestionnaire de mots de passe qui remplirait le champ ferait perdre une
     vraie demande, en silence. */
  if (readField(formData, "company-ref").trim() !== "") {
    console.warn("[rendez-vous] piège anti-robot déclenché");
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

  if (rateLimited) {
    return {
      status: "error",
      message:
        "Vous avez déjà envoyé plusieurs demandes. Merci de patienter avant de réessayer, ou d'écrire directement par e-mail.",
      values: { ...values, consent: "" },
    };
  }

  // ────────────────────────────────────────────────────────────────
  // 🚧 À REMPLACER par l'envoi d'e-mail (Resend) en fin de phase 2.
  if (process.env.NODE_ENV !== "production") {
    console.info("[rendez-vous] demande valide reçue", {
      name: values.name?.trim(),
      email: values.email?.trim(),
      phone: values.phone?.trim() || "(non renseigné)",
      /* Le créneau arrive sous forme technique (`2026-09-14T14:00`) : on le
         réécrit en clair, c'est cette version qui partira dans l'e-mail. */
      creneau: formatAvailability(values.availability ?? "") || "(non renseigné)",
      message: values.message?.trim() || "(aucun)",
    });
  }
  // ────────────────────────────────────────────────────────────────

  return { status: "success" };
}
