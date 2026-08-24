import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Karla } from "next/font/google";
import { isIndexable, siteUrl } from "@/lib/site-config";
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

const title = "Inès Basrour — Diététicienne-Nutritionniste en téléconsultation";
const description =
  "Diététicienne-nutritionniste diplômée d'État. Accompagnement nutritionnel personnalisé en téléconsultation, partout en France : perte de poids, troubles digestifs, nutrition du sport. Sans régime ni interdit.";

export const metadata: Metadata = {
  /* Base des liens absolus : sans elle, les balises de partage renvoient
     des chemins relatifs, que les réseaux sociaux ignorent. */
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    /* Les autres pages s'affichent « Mentions légales · Inès Basrour ». */
    template: "%s · Inès Basrour",
  },
  description,
  applicationName: "Inès Basrour",
  authors: [{ name: "Inès Basrour" }],
  keywords: [
    "diététicienne",
    "nutritionniste",
    "téléconsultation",
    "diététicienne en ligne",
    "rééquilibrage alimentaire",
    "nutrition du sport",
    "troubles digestifs",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Inès Basrour",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  /* Un seul réglage pilote l'indexation : voir `lib/site-config.ts`. */
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
};

/* La balise `viewport` : elle dit au téléphone d'afficher la page à la
   largeur réelle de l'écran, au lieu de simuler un écran d'ordinateur puis
   de tout réduire (texte minuscule, zoom obligatoire).
   `maximumScale` n'est volontairement pas fixé : bloquer le zoom est un
   défaut d'accessibilité (WCAG 1.4.4) pour les personnes malvoyantes. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* Couleur de la barre du navigateur sur mobile, accordée au fond du site. */
  themeColor: "#fdfbf7",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${karla.variable} ${plexMono.variable}`}
    >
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
