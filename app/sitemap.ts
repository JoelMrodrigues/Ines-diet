import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";

/**
 * Génère `/sitemap.xml` : la liste des pages à référencer, fournie aux
 * moteurs de recherche pour qu'ils n'aient pas à les deviner.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
