import type { MetadataRoute } from "next";
import { isIndexable, siteUrl } from "@/lib/site-config";

/**
 * Génère `/robots.txt`, le fichier que consultent les moteurs de recherche
 * avant d'explorer un site.
 *
 * Tant que `NEXT_PUBLIC_SITE_INDEXABLE` n'est pas à "true", tout est interdit :
 * le même réglage pilote la balise `robots` des pages, impossible d'avoir des
 * consignes contradictoires.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isIndexable) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      /* Pages sans intérêt pour la recherche. */
      disallow: ["/mentions-legales", "/politique-de-confidentialite", "/cgv"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
