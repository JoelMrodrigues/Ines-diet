import type { Metadata } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Karla } from "next/font/google";
import "./globals.css";

/* Polices chargées par Next.js : auto-hébergées au build, donc aucune
   requête vers Google au chargement de la page (RGPD + performance). */
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const karla = Karla({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-karla",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Inès Basrour — Diététicienne-Nutritionniste · Téléconsultation",
  description:
    "Diététicienne-nutritionniste diplômée d'État. Accompagnement nutritionnel personnalisé en téléconsultation, partout en France, sans régime ni interdit.",
     robots: { index: false, follow: false }, // à retirer à la mise en ligne finale
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${karla.variable} ${plexMono.variable}`}
    >
      <head>
        {/* Sans JavaScript, les blocs animés à l'apparition doivent rester visibles. */}
        <noscript>
          <style>{`.reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
      </head>
      <body>
        {/* Lien d'évitement : visible uniquement au clavier (accessibilité) */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-white"
        >
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
