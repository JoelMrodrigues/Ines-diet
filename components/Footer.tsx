import Link from "next/link";
import { site } from "@/lib/content";
import Container from "@/components/ui/Container";

/**
 * Pied de page.
 *
 * Fond sable + hauteur resserrée : il se lit comme une bande de clôture,
 * distincte du contenu, sans venir concurrencer le bloc « Contact » juste
 * au-dessus.
 */
export default function Footer() {
  /* `rounded-t-edge` : le haut du pied de page est arrondi, en écho au bas de
     l'en-tête — la page est encadrée par deux bords adoucis. */
  return (
    <footer className="rounded-t-edge border-t border-line bg-sand">
      <Container className="flex flex-col gap-5 py-7 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-xl">
            {site.name}
            <span className="text-sage">.</span>
          </p>
          <p className="mt-[6px] text-[12.5px] text-ink-muted">
            © {site.year} {site.name}. Tous droits réservés.
          </p>
        </div>

        <nav aria-label="Liens de pied de page">
          {/* `gap-y-3` + `inline-block py-1` : au doigt, des liens de 13 px
              empilés sur plusieurs lignes se manquent facilement. Chaque lien
              gagne quelques pixels de zone tactile sans changer d'aspect. */}
          <ul className="flex flex-wrap gap-x-[22px] gap-y-3 text-[13px] [&_a]:inline-block [&_a]:py-1">
            {site.social.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nav-link text-ink-soft transition-colors hover:text-forest"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {site.legal.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="nav-link text-ink-soft transition-colors hover:text-forest"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
