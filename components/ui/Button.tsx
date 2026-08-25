import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";
type Size = "sm" | "md";

type ButtonProps = {
  /** Avec `href` : rend un lien. Sans : rend un vrai `<button>`. */
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
  /** `"dialog"` sur un bouton qui ouvre une fenêtre modale. */
  ariaHasPopup?: "dialog";
};

/* `max-w-full` : un libellé long ne peut jamais rendre le bouton plus large
   que la colonne qui le contient — il passe à la ligne à l'intérieur. */
/* `btn-motion` (globals.css) porte le soulèvement au survol et l'enfoncement
   au clic, communs à tous les boutons du site. */
const base =
  "btn-motion inline-flex max-w-full cursor-pointer items-center justify-center rounded-full text-center";

const variants: Record<Variant, string> = {
  /* Vert plein — bouton principal. Au survol : vert plus foncé et une ombre
     verte diffuse qui le décolle du fond ; au clic, il fonce encore. */
  primary:
    "bg-forest text-white font-bold shadow-[0_1px_2px_rgba(35,37,32,0.10)] hover:bg-forest-hover hover:text-white hover:shadow-[0_8px_18px_-8px_rgba(63,92,58,0.75)] active:bg-forest-active",
  /* Contour — bouton secondaire. `line-button` est plus foncé que le filet
     décoratif `line-strong` : un contour de bouton doit rester perceptible
     (WCAG 1.4.11, contraste minimum 3:1).
     Au survol, le fond se teinte de vert clair : sur un bouton blanc/beige,
     le seul changement de contour ne se remarquait pas. */
  secondary:
    "border border-line-button text-forest font-semibold hover:border-forest hover:bg-sage-soft hover:text-forest hover:shadow-[0_6px_16px_-10px_rgba(63,92,58,0.7)] active:bg-sage-soft-deep",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-[11px] text-[13.5px]",
  md: "px-[26px] py-4 text-[15px]",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  ariaHasPopup,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  /* Un bouton qui ouvre une fenêtre n'est pas un lien : il doit rester un
     `<button>`, sans quoi il apparaît comme un lien mort aux lecteurs
     d'écran et au clic droit « ouvrir dans un nouvel onglet ». */
  if (!href) {
    return (
      <button type="button" onClick={onClick} aria-haspopup={ariaHasPopup} className={classes}>
        {children}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  );
}
