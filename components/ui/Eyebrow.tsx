import type { ReactNode } from "react";

/** Petit sur-titre en monospace vert, majuscules espacées. */
export default function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`font-mono text-xs font-medium uppercase tracking-[0.14em] text-forest ${className}`}
    >
      {children}
    </p>
  );
}
