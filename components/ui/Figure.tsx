import Image from "next/image";

type FigureProps = {
  /** Chemin de la photo (ex. "/images/hero.jpg"), ou `null` tant qu'elle manque. */
  src?: string | null;
  /** Description de la photo pour les lecteurs d'écran et le référencement. */
  alt: string;
  /** Étiquette affichée dans l'encart d'attente, quand la photo manque. */
  caption: string;
  /** Classes de mise en forme du cadre (hauteur, arrondis…). */
  className?: string;
  /** Taille rendue, pour que Next.js serve la bonne résolution. */
  sizes?: string;
  /** `true` pour une image visible d'emblée, sans défilement : elle se charge en priorité.
   *  (Plus utilisé sur l'accueil depuis le retrait de la photo du hero, 01/09/2026.) */
  priority?: boolean;
  /** Cadrage de la photo dans son cadre (ex. "object-top" pour un portrait). */
  objectPosition?: string;
};

/**
 * Affiche une photo — ou, tant qu'elle n'est pas fournie, un encart d'attente
 * discret aux couleurs du site. Le jour où la photo arrive, il suffit de
 * renseigner son chemin dans `lib/content.ts` : rien d'autre à changer.
 */
export default function Figure({
  src,
  alt,
  caption,
  className = "",
  sizes = "100vw",
  priority = false,
  objectPosition = "object-center",
}: FigureProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={`Photo à venir : ${caption}`}
        className={`placeholder-stripes flex items-end justify-center p-4 ${className}`}
      >
        <span className="rounded-full bg-cream/85 px-3 py-1 font-mono text-[11px] text-ink-soft">
          {caption}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${objectPosition}`}
      />
    </div>
  );
}
