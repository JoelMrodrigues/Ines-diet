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
 * Utilise `IntersectionObserver`, fourni par le navigateur : aucune
 * bibliothèque d'animation n'est nécessaire (Framer Motion pèserait ~50 Ko
 * pour ce seul effet).
 *
 * Deux garde-fous pour ne jamais laisser du contenu invisible :
 *   - si le visiteur a réglé son système sur « animations réduites »,
 *     le contenu s'affiche immédiatement, sans transition ;
 *   - si JavaScript est désactivé, une règle `<noscript>` dans le gabarit
 *     rend `.reveal` visible.
 */
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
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
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
