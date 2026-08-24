import Link from "next/link";
import { contact, cta, site } from "@/lib/content";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

/** Bloc d'appel à l'action vert + pied de page, fusionnés comme sur la maquette. */
export default function ContactFooter() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-6">
      <div className="mx-auto max-w-[1080px] bg-forest text-white">
        <Container className="py-16 text-center">
          <h2 id="contact-title" className="mb-[14px] font-serif text-[34px] md:text-[42px]">
            {contact.title}
          </h2>
          <p className="mx-auto mb-7 max-w-[46ch] text-base opacity-80">{contact.text}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button href={cta.book.href} variant="light" className="px-7">
              {cta.book.label}
            </Button>
            <Button href={cta.profile.href} variant="ghost-light" className="px-7">
              {cta.profile.label}
            </Button>
          </div>

          <footer className="mt-10 flex flex-col gap-2 border-t border-white/20 pt-[22px] text-[12.5px] text-white/85 sm:flex-row sm:justify-between">
            <span>{site.domain}</span>
            <span>
              {site.address} · {site.phone}
            </span>
            <Link href="/mentions-legales" className="text-white hover:text-white hover:underline">
              Mentions légales
            </Link>
          </footer>
        </Container>
      </div>
    </section>
  );
}
