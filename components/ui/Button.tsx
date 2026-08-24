import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "ghost-light";
type Size = "sm" | "md";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  onClick?: () => void;
};

const base =
  "inline-flex items-center justify-center rounded-full whitespace-nowrap transition-colors";

const variants: Record<Variant, string> = {
  /* Vert plein — bouton principal */
  primary: "bg-forest text-white font-bold hover:bg-[#345030] hover:text-white",
  /* Contour beige — bouton secondaire sur fond clair */
  secondary:
    "border border-line-strong text-forest font-semibold hover:border-forest hover:text-forest",
  /* Blanc plein — bouton principal sur fond vert */
  light: "bg-white text-forest font-bold hover:bg-cream hover:text-forest",
  /* Contour blanc — bouton secondaire sur fond vert */
  "ghost-light":
    "border border-white/60 text-white font-semibold hover:border-white hover:text-white",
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
