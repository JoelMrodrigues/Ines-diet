import type { NextConfig } from "next";

/* En-têtes de sécurité envoyés avec chaque page. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  /* Politique de sécurité du contenu, volontairement limitée aux règles qui
     ne cassent rien : interdire l'intégration du site dans une page tierce,
     bloquer les greffons, et empêcher la réécriture de l'URL de base. Une
     CSP complète (`script-src`) demanderait des jetons à usage unique
     générés à chaque requête : à envisager en phase 3, avec les paiements. */
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
