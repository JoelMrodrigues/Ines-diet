import type { ReactNode } from "react";

/**
 * Largeur max 1080px + marges latérales progressives : 20px sur les petits
 * téléphones (à 320px d'écran, 24px de chaque côté rognaient trop le texte),
 * 24px dès 640px, puis 44px sur grand écran comme la maquette.
 */
export default function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1080px] px-5 sm:px-6 md:px-11 ${className}`}>
      {children}
    </div>
  );
}
