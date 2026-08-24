import Link from "next/link";
import { site } from "@/lib/content";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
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
          <ul className="flex flex-wrap gap-x-[22px] gap-y-2 text-[13px]">
            {site.social.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-soft hover:text-forest"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {site.legal.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="text-ink-soft hover:text-forest">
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
