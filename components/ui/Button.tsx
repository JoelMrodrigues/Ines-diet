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

const base = "inline-flex items-center justify-center rounded-full text-center transition-colors";

const variants: Record<Variant, string> = {
  /* Vert plein — bouton principal */
  primary: "bg-forest text-white font-bold hover:bg-[#345030] hover:text-white",
  /* Contour — bouton secondaire. `line-button` est plus foncé que le filet
     décoratif `line-strong` : un contour de bouton doit rester perceptible
     (WCAG 1.4.11, contraste minimum 3:1). */
  secondary:
    "border border-line-button text-forest font-semibold hover:border-forest hover:text-forest",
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
