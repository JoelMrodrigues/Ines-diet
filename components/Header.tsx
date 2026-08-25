"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { cta, nav, site } from "@/lib/content";
import BookingButton from "@/components/booking/BookingButton";
import Container from "@/components/ui/Container";

/**
 * En-tête : logo, navigation, bouton « Prendre rendez-vous ».
 * Sur mobile la navigation se replie derrière un bouton « Menu »
 * (la maquette ne montre que la version desktop).
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  /* Repère « vous êtes ici ». Ne concerne que « Besoin d'aide » : les autres
     entrées sont des ancres de l'accueil (`/#services`), qui ne correspondent
     jamais à un chemin. `aria-current` l'annonce aux lecteurs d'écran, et la
     couleur le montre — jamais l'un sans l'autre (WCAG 1.4.1). */
  const pathname = usePathname();

  /* L'en-tête se compacte dès qu'on quitte le haut de page, pour que le
     bouton « Prendre rendez-vous » reste accessible tout du long.
     `passive: true` : indique au navigateur qu'on ne bloquera pas le
     défilement, ce qui lui permet de le garder fluide. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Touche Échap : ferme le menu mobile.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  /* `rounded-b-edge` : le bas de l'en-tête est arrondi, comme les
     sections-cartes de la page. Le menu mobile déplié reprend le même rayon
     plus bas — sinon ses angles droits repasseraient par-dessus. */
  return (
    <header
      className={`sticky top-0 z-40 rounded-b-edge border-b border-line transition-shadow ${
        scrolled ? "bg-cream/90 shadow-[0_1px_12px_rgba(60,50,30,0.06)] backdrop-blur-sm" : "bg-cream"
      }`}
    >
      <Container
        className={`flex items-center justify-between transition-[padding] duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <Link
          href="/"
          aria-label={`${site.name} — accueil`}
          /* `min-w-0` + `truncate` : sur un écran de 320 px, un nom long ne
             pousse plus le bouton « Menu » hors de l'écran. */
          className="min-w-0 truncate font-serif text-xl tracking-[0.2px] text-ink hover:text-ink sm:text-2xl"
        >
          {site.name}
          <span className="text-sage">.</span>
        </Link>

        {/* Navigation desktop */}
        {/* Bascule à `lg` et non `md` : à 768 px, logo + liens + bouton
            ne tiennent pas sur une ligne. */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`nav-link text-sm transition-colors hover:text-forest ${
                pathname === item.href ? "text-forest" : "text-ink-soft"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <BookingButton size="sm">{cta.book.label}</BookingButton>
        </nav>

        {/* Bouton menu mobile (44px : zone tactile confortable) */}
        <button
          type="button"
          className="btn-motion flex h-11 w-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-full border border-line-button hover:border-forest hover:bg-sage-soft active:bg-sage-soft-deep lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-[1.5px] w-4 bg-ink transition-transform ${
              open ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span className={`h-[1.5px] w-4 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-[1.5px] w-4 bg-ink transition-transform ${
              open ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </Container>

      {/* Menu mobile : toujours présent dans le DOM (pour aria-controls), masqué si fermé */}
      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        /* `max-h` + `overflow-y-auto` : téléphone tenu à l'horizontale, ou
           écran très court, le menu déplié dépassait sous l'écran sans qu'on
           puisse l'atteindre. Il défile désormais tout seul.
           `dvh` = hauteur réellement visible, barres du navigateur déduites ;
           on retire 4,5rem, la hauteur de l'en-tête au-dessus. */
        className={`max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain rounded-b-edge border-t border-line bg-cream lg:hidden ${
          open ? "" : "hidden"
        }`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              /* Menu mobile : pas de filet ici (les entrées sont empilées),
                 donc la graisse prend le relais de la couleur comme second
                 repère — voir `.nav-link[aria-current]` dans globals.css. */
              className={`rounded-lg px-2 py-3 text-base transition-colors hover:bg-sage-soft hover:text-forest active:bg-sage-soft-deep ${
                pathname === item.href ? "font-semibold text-forest" : "text-ink-soft"
              }`}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
          {/* Sur mobile, ouvrir la modale referme d'abord le menu déplié. */}
          <BookingButton size="sm" className="mt-3 self-start" onOpen={close}>
            {cta.book.label}
          </BookingButton>
        </Container>
      </nav>
    </header>
  );
}
