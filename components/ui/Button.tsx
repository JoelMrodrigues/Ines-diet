import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";
type Size = "sm" | "md";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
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
}: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
