"use client";

import Link from "next/link";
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

  return (
    <header
      className={`sticky top-0 z-40 border-b border-line transition-shadow ${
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
          className="font-serif text-2xl tracking-[0.2px] text-ink hover:text-ink"
        >
          {site.name}
          <span className="text-sage">.</span>
        </Link>

        {/* Navigation desktop */}
        {/* Bascule à `lg` et non `md` : à 768 px, logo + 5 liens + bouton
            ne tiennent pas sur une ligne. */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
          <BookingButton size="sm">{cta.book.label}</BookingButton>
        </nav>

        {/* Bouton menu mobile (44px : zone tactile confortable) */}
        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-line-button lg:hidden"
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
        className={`border-t border-line bg-cream lg:hidden ${open ? "" : "hidden"}`}
      >
        <Container className="flex flex-col gap-1 py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-2 py-3 text-base text-ink-soft hover:bg-sand hover:text-forest"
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
