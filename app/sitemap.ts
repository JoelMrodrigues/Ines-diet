import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";

/**
 * Génère `/sitemap.xml` : la liste des pages à référencer, fournie aux
 * moteurs de recherche pour qu'ils n'aient pas à les deviner.
 *
 * Les pages légales en sont absentes : elles sont en `noindex`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      /* Date du build : indique à Google quand recontrôler la page. */
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
