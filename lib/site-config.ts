/**
 * Réglages techniques du site, pilotés par variables d'environnement.
 *
 * Les définir dans `.env.local` en développement, et dans le tableau de bord
 * de l'hébergeur (Vercel) en production.
 */

/**
 * Adresse publique du site. Sert à construire les liens absolus des balises
 * de partage (Open Graph) et du plan de site — un réseau social ne sait pas
 * quoi faire d'un chemin relatif.
 *
 * ⚠️ À remplacer par le vrai domaine une fois choisi.
 */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ines-basrour.fr";

/**
 * Autorise ou non les moteurs de recherche à référencer le site.
 *
 * Volontairement `false` par défaut : tant que la variable n'est pas
 * explicitement passée à "true", le site reste invisible de Google. On évite
 * ainsi qu'une version de travail se retrouve dans les résultats de recherche.
 *
 * 👉 Le jour de la mise en ligne : définir `NEXT_PUBLIC_SITE_INDEXABLE=true`
 *    chez l'hébergeur. Un seul réglage pilote à la fois la balise `robots`
 *    des pages et le fichier `robots.txt`.
 */
export const isIndexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
