"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Décalage en millisecondes, pour faire apparaître plusieurs blocs en cascade. */
  delay?: number;
  className?: string;
};

/**
 * Fait apparaître son contenu en douceur lorsqu'il entre dans l'écran.
 *
 * ── Pourquoi le contenu est visible par défaut ──────────────────────────
 * La façon habituelle d'écrire cet effet consiste à masquer le contenu en
 * CSS (`opacity: 0`) et à ne le révéler que par JavaScript. Défaut majeur :
 * si le script ne s'exécute pas — pare-feu d'entreprise, erreur
 * d'hydratation, extension de navigateur — la page reste **vide**, sans que
 * personne s'en aperçoive.
 *
 * Ici, la logique est inversée : le contenu est visible tant que rien ne le
 * masque. Au montage, le composant masque le bloc **uniquement s'il est
 * situé sous la partie visible de l'écran** — donc invisible au moment où on
 * le masque, sans le moindre clignotement — puis le révèle au défilement.
 *
 * Résultat : sans JavaScript, ou si le script échoue, tout le contenu reste
 * lisible. L'animation est un bonus, jamais une condition d'affichage.
 */
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    /* Navigateur ancien, ou visiteur qui a demandé moins d'animations :
       on laisse le contenu tel quel, visible. */
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* Déjà dans l'écran : le masquer produirait un clignotement. */
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    setHidden(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHidden(false);
        observer.disconnect(); // l'apparition ne joue qu'une fois
      },
      /* Déclenche un peu avant que le bloc touche le bas de l'écran. */
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${hidden ? "is-hidden" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
