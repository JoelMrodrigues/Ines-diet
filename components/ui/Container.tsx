import type { ReactNode } from "react";

/** Largeur max 1080px + marges latérales (24px mobile, 44px desktop) comme la maquette. */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[1080px] px-6 md:px-11 ${className}`}>{children}</div>;
}
